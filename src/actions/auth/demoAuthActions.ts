"use server";

import { signIn } from "@/auth";
import {
  DemoAccountError,
  demoAuthEnabled,
  registerDemoAccount,
} from "@/lib/demo-auth/accounts";
import { CredentialsSignin } from "next-auth";
import { headers } from "next/headers";

type Result =
  | { ok: true }
  | {
      ok: false;
      code: "invalid" | "duplicate" | "unavailable" | "try_later";
    };

export async function registerDemoUser(formData: FormData): Promise<Result> {
  if (!demoAuthEnabled()) return { ok: false, code: "unavailable" };
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return { ok: false, code: "invalid" };
  }
  try {
    await registerDemoAccount({ name, email, password }, await headers());
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      code: error instanceof DemoAccountError ? error.code : "unavailable",
    };
  }
}

export async function signInDemoUser(email: string, password: string): Promise<Result> {
  if (!demoAuthEnabled()) return { ok: false, code: "unavailable" };
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length > 254 ||
    password.length > 256
  )
    return { ok: false, code: "invalid" };
  try {
    await signIn("demo-email-credential", { email, password, redirect: false });
    return { ok: true };
  } catch (error) {
    if (error instanceof CredentialsSignin) {
      return {
        ok: false,
        code:
          error.code === "unavailable"
            ? "unavailable"
            : error.code === "try_later"
              ? "try_later"
              : "invalid",
      };
    }
    return { ok: false, code: "unavailable" };
  }
}
