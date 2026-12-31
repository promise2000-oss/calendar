import crypto from "crypto";
import { db } from "@/lib/db";
import { bad, ok, parseBody } from "@/lib/api";
import { limitAttempts } from "@/lib/rate-limit";
import { toErrorResponse } from "@/lib/route";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return bad("Enter a valid email address");
    const emailHash = crypto.createHash("sha256").update(email).digest("hex");
    await limitAttempts("password-reset-request-" + emailHash, 3, 15);

    const user = await db.user.findUnique({ where: { email }, select: { id: true, email: true } });
    if (user) {
      const rawToken = crypto.randomBytes(32).toString("base64url");
      const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
      const expiresAt = Date.now() + 30 * 60 * 1000;
      const settingId = "password-reset-user:" + user.id;
      await db.setting.upsert({
        where: { id: settingId },
        update: { value: JSON.stringify({ tokenHash, expiresAt }) },
        create: { id: settingId, value: JSON.stringify({ tokenHash, expiresAt }) },
      });

      const apiKey = process.env.RESEND_API_KEY;
      const from = process.env.RESEND_FROM_EMAIL || process.env.RESEND_FROM;
      if (apiKey && from) {
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000");
        const link = new URL("/reset-password", baseUrl);
        link.searchParams.set("email", user.email);
        link.searchParams.set("token", rawToken);
        const html = '<div style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;color:#17213b;line-height:1.6"><p style="font-size:12px;letter-spacing:2px;font-weight:700;color:#64748b">DAYMARK · ACCOUNT SECURITY</p><h1>Reset your password</h1><p>We received a request to reset your DAYMARK password.</p><p><a href="' + link.toString() + '" style="background:#8294ff;color:#0c1635;text-decoration:none;padding:13px 20px;border-radius:8px;font-weight:700">Reset password</a></p><p>This link expires in 30 minutes and can only be used once. If you did not request a reset, ignore this email.</p></div>';
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: [user.email], subject: "Reset your DAYMARK password", html }),
        });
        if (!response.ok) {
          await db.setting.deleteMany({ where: { id: settingId } });
          console.error("Password reset email delivery failed:", response.status);
          return bad("We couldn't send the reset email right now. Please try again later.", 503);
        }
      } else {
        console.error("Password reset email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.");
      }
    }
    return ok({ message: "If an account exists for that email, a reset link will be sent." });
  } catch (error) {
    return toErrorResponse(error);
  }
}
