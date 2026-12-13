"use server";

import { db } from "@/src/db";
import { usersTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { compare, hash } from "bcryptjs";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signup(form: FormData) {
  const username = form.get("username")?.toString();
  const password = form.get("password")?.toString();

  if (!username || !password) {
    return { success: false, message: "Missing fields" };
  }

  // Check if username already exists
  const existingUser = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, username));

  if (existingUser.length > 0) {
    return { success: false, message: "Username already exists" };
  }

  // Insert user
  await db.insert(usersTable).values({
    username,
    password: await hash(password, 10),
  });

  return { success: true };
}

export async function login(form: FormData) {
  const username = form.get("username")?.toString();
  const password = form.get("password")?.toString();

  if (!username || !password) {
    return { success: false, message: "Missing fields" };
  }

  // Find user
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, username));

  if (users.length === 0) {
    return { success: false, message: "Invalid credentials" };
  }

  const loggedIn =
    users.length > 0 ? await compare(password, users[0].password) : false;

  if (loggedIn) {
    const secret = process.env.SECRET!; // ! Non-null assertion
    const signature = await hash(secret + username, 10);
    const cookieStore = await cookies();
    cookieStore.set("session", `${login};${signature}`);
    redirect((await headers()).get("referer") ?? "/");
  } else {
    return { success: false, message: "Invalid credentials" };
  }
}

export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete("session");

  redirect("/login");
}
