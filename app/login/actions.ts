// app/login/actions.ts
"use server";

import { redirect } from "next/navigation";
import { checkCredentials, createSession } from "@/lib/auth";

export async function login(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  const user = checkCredentials(username, password);
  if (!user) {
    redirect("/login?error=1"); // bounce back with an error flag
  }

  await createSession(user.username); // set the session cookie
  redirect("/dashboard");             // send them to their dashboard
}