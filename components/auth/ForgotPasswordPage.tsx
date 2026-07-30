"use client";

import LoginLeft from "./LoginLeft";
import ForgotPasswordForm from "./ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        {/* Left Side */}
        <LoginLeft />

        {/* Right Side */}
        <ForgotPasswordForm />
      </div>
    </main>
  );
}