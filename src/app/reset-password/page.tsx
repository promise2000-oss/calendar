import type { Metadata } from "next";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = { title: "Reset password", robots: { index: false } };

type Params = { email?: string | string[]; token?: string | string[] };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  return <ResetPasswordForm initialEmail={typeof params.email === "string" ? params.email : ""} initialToken={typeof params.token === "string" ? params.token : ""} />;
}
