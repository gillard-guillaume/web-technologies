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
        className="form-input"
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="form-input"
      />

      <button type="submit" disabled={isPending} className="form-button">
        {isPending ? "Logging in..." : "Login"}
      </button>

      {state.success === false && (
        <p className="text-sm text-red-400">{state.message}</p>
      )}
    </form>
  );
}
