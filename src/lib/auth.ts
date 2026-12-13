"use server";

import { db } from "@/src/db";
import { usersTable } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { compare, hash } from "bcryptjs";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export type AuthActionState = {
  success: boolean | null;
  message: string;
};

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) return null;

  const [username, signature] = session.split(";");

  if (!username || !signature) return null;

  const secret = process.env.SECRET;
  if (!secret) throw new Error("SECRET is not defined");

  const isValid = await compare(secret + username, signature);

  if (!isValid) return null;

  const users = await db
    .select({
      id: usersTable.id,
      username: usersTable.username,
    })
    .from(usersTable)
    .where(eq(usersTable.username, username));

  return users[0] ?? null;
}

export async function signup(
  _prevState: AuthActionState,
  form: FormData,
): Promise<AuthActionState> {
  const username = form.get("username")?.toString();
  const password = form.get("password")?.toString();
  const confirmPassword = form.get("confirmPassword")?.toString();

  if (!username || !password || !confirmPassword) {
    return { success: false, message: "Missing fields" };
  }

  if (password !== confirmPassword) {
    return { success: false, message: "Passwords do not match" };
  }

  try {
    const existingUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username));

    if (existingUser.length > 0) {
      return { success: false, message: "Username already exists" };
    }

    await db.insert(usersTable).values({
      username,
      password: await hash(password, 10),
    });

    return {
      success: true,
      message: "Account created successfully!",
    };
  } catch (error) {
    console.error("Failed to sign up:", error);
    return {
      success: false,
      message: "Unable to create account. Please try again.",
    };
  }
}

export async function login(
  _prevState: AuthActionState,
  form: FormData,
): Promise<AuthActionState> {
  const username = form.get("username")?.toString();
  const password = form.get("password")?.toString();

  if (!username || !password) {
    return { success: false, message: "Missing fields" };
  }

  try {
    const users = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username));

    if (users.length === 0) {
      return { success: false, message: "Invalid credentials" };
    }

    const loggedIn = await compare(password, users[0].password);

    if (!loggedIn) {
      return { success: false, message: "Invalid credentials" };
    }

    const secret = process.env.SECRET;
    if (!secret) throw new Error("SECRET is not defined");

    const signature = await hash(secret + username, 10);
    const cookieStore = await cookies();

    cookieStore.set("session", `${username};${signature}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    redirect("/blog");
  } catch (error) {
    // redirect() lance une exception interne dans Next.js.
    // Il ne faut donc pas intercepter cette exception ici.
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("Failed to log in:", error);
    return {
      success: false,
      message: "Unable to log in. Please try again.",
    };
  }
}

export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete("session");

  redirect("/auth");
}
