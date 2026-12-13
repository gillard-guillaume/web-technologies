"use client";

import { useActionState } from "react";
import { signup, type AuthActionState } from "@/src/lib/auth";

const initialState: AuthActionState = {
  success: null,
  message: "",
};

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(signup, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <h2 className="text-xl font-bold text-[#F0E5D8]">Create an account</h2>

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

      <input
        name="confirmPassword"
        type="password"
        placeholder="Confirm password"
        required
        className="rounded-lg border border-[#A2C2D4]/40 bg-[#001F3F] px-4 py-2 text-[#F0E5D8] outline-none"
      />

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#005B5C] px-6 py-2 font-semibold text-[#F0E5D8] hover:bg-[#003B5C] disabled:opacity-50"
      >
        {isPending ? "Creating account..." : "Sign Up"}
      </button>

      {state.success === false && (
        <p className="text-sm text-red-400">{state.message}</p>
      )}

      {state.success === true && (
        <p className="text-sm text-green-400">{state.message}</p>
      )}
    </form>
  );
}
