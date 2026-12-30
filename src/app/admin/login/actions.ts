"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { loginAdmin } from "@/lib/cms/auth";

export interface LoginState {
  error?: string;
}

function clientKeyFromHeaders(forwardedFor: string | null): string {
  if (!forwardedFor) return "local";
  return forwardedFor.split(",")[0]?.trim() || "local";
}

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  let clientKey = "local";
  try {
    const headerList = await headers();
    clientKey = clientKeyFromHeaders(headerList.get("x-forwarded-for"));
  } catch {
    /* headers unavailable — keep generic key */
  }
  const result = await loginAdmin(email, password, clientKey);
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}
