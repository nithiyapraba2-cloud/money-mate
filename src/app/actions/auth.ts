"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "../../prisma/db";
import { createSession, deleteSession } from "../../lib/session";

export type FormState = { error?: string } | undefined;

export async function signup(
  state: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) {
    return { error: "Please fill in all fields." };
  }
  if (!email.includes("@")) {
    return { error: "Please enter a valid email." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const existing = await db.orm.public.User.where({ email }).first();
  if (existing) {
    return { error: "This email is already registered." };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await db.orm.public.User.create({ name, email, passwordHash });

  await createSession(user.id);
  redirect("/dashboard");
}

export async function login(
  state: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Please enter your email and password." };
  }

  const user = await db.orm.public.User.where({ email }).first();
  const valid = user && (await bcrypt.compare(password, user.passwordHash));

  if (!user || !valid) {
    return { error: "Invalid email or password." };
  }

  await createSession(user.id);
  redirect("/dashboard");
}
export async function logout() {
  await deleteSession();
  redirect("/login");
}
