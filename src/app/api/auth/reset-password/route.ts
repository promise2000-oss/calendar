import crypto from "crypto";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { bad, ok, parseBody } from "@/lib/api";
import { limitAttempts } from "@/lib/rate-limit";
import { toErrorResponse } from "@/lib/route";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const token = typeof body.token === "string" ? body.token.trim() : "";
    const newPassword = typeof body.password === "string" ? body.password : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !token) return bad("Invalid or expired reset link.", 400);
    if (newPassword.length < 8) return bad("Use at least 8 characters.");
    if (Buffer.byteLength(newPassword) > 72) return bad("Password is too long.");

    const emailHash = crypto.createHash("sha256").update(email).digest("hex");
    await limitAttempts("password-reset-confirm-" + emailHash, 5, 15);
    const user = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) return bad("Invalid or expired reset link.", 400);

    const settingId = "password-reset-user:" + user.id;
    const row = await db.setting.findUnique({ where: { id: settingId } });
    if (!row) return bad("Invalid or expired reset link.", 400);
    const stored = JSON.parse(row.value) as { tokenHash: string; expiresAt: number };
    const actual = crypto.createHash("sha256").update(token).digest();
    const expected = Buffer.from(stored.tokenHash, "hex");
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual) || stored.expiresAt < Date.now()) {
      if (stored.expiresAt < Date.now()) await db.setting.deleteMany({ where: { id: settingId } });
      return bad("Invalid or expired reset link.", 400);
    }

    const passwordHash = await hashPassword(newPassword);
    await db.$transaction([
      db.user.update({ where: { id: user.id }, data: { passwordHash } }),
      db.setting.delete({ where: { id: settingId } }),
    ]);
    return ok({ message: "Password updated. Please sign in again." });
  } catch (error) {
    return toErrorResponse(error);
  }
}
