"use client";

import LoginLeft from "./LoginLeft";
import VerifyOTPForm from "./VerifyOTPForm";

export default function VerifyOTPPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        {/* Left Side */}
        <LoginLeft />

        {/* Right Side */}
        <VerifyOTPForm />
      </div>
    </main>
  );
}