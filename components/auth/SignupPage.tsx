"use client";

import LoginLeft from "./LoginLeft";
import SignupForm from "./SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="flex min-h-screen">

        {/* Left Side */}
        <LoginLeft />

        {/* Right Side */}
        <SignupForm />

      </div>
    </main>
  );
}