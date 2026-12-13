"use client";

import { useState } from "react";
import LoginForm from "@/src/components/auth/login-form";
import SignupForm from "@/src/components/auth/signup-form";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold text-[#F0E5D8]">
        Account Center
      </h1>

      <div className="mb-6 flex rounded-lg border border-[#A2C2D4]/40 p-1">
        <button
          type="button"
          onClick={() => setActiveTab("login")}
          className={`flex-1 rounded-md py-2 font-semibold ${
            activeTab === "login"
              ? "bg-[#005B5C] text-[#F0E5D8]"
              : "text-[#A2C2D4]"
          }`}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("signup")}
          className={`flex-1 rounded-md py-2 font-semibold ${
            activeTab === "signup"
              ? "bg-[#005B5C] text-[#F0E5D8]"
              : "text-[#A2C2D4]"
          }`}
        >
          Sign Up
        </button>
      </div>

      {activeTab === "login" ? <LoginForm /> : <SignupForm />}
    </main>
  );
}
