"use client";

import { useActionState } from "react";
import { login, type AuthActionState } from "@/src/lib/auth";

const initialState: AuthActionState = {
  success: null,
  message: "",
};

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <h2 className="text-xl font-bold text-[#F0E5D8]">Login</h2>

      <input
        name="username"
        type="text"
        placeholder="Username"
        required
        className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none"
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none"
      />

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] hover:bg-[#003B5C] disabled:opacity-50"
      >
        {isPending ? "Logging in..." : "Login"}
      </button>

      {state.success === false && (
        <p className="text-sm text-red-400">{state.message}</p>
      )}
    </form>
  );
}
