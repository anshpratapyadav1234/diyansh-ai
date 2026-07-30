"use client";

import LoginLeft from "./LoginLeft";
import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        {/* Left Side */}
        <LoginLeft />

        {/* Right Side */}
        <ResetPasswordForm />
      </div>
    </main>
  );
}