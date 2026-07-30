"use client";

import LoginLeft from "./LoginLeft";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen">

        {/* Left Side */}
        <LoginLeft />

        {/* Right Side */}
        <LoginForm />

      </div>
    </main>
  );
}