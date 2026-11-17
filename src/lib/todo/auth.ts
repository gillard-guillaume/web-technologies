"use server";

import { db } from "@/src/db";

export async function login() {}

export async function signup(singupForm: FormData) {
  const username = singupForm.get("username")?.toString();
  const password = singupForm.get("password")?.toString();
  if (db.)
}

export async function logout() {}
