"use client";

import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function sendCode(e: React.FormEvent) {
    e.preventDefault(); setError(""); setMessage(""); setLoading(true);
    try { const response = await fetch("/api/auth/request-password-reset", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }); const data = await response.json(); if (!response.ok) throw new Error(data.message); setMessage(data.message); router.push(`/auth/verify-otp?email=${encodeURIComponent(email)}&purpose=reset`); } catch (err) { setError(err instanceof Error ? err.message : "Unable to send code."); } finally { setLoading(false); }
  }
  return (
    <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2">
      <div className="w-full max-w-md">

        <Link
          href="/auth/login"
          className="mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        <p className="mb-2 text-sm font-semibold text-blue-600">
          Forgot Password 🔒
        </p>

        <h1 className="text-5xl font-bold text-slate-900">
          Reset Password
        </h1>

        <p className="mt-4 text-slate-500 leading-7">
          Enter your registered email address.
          We'll send you a verification code to reset your password.
        </p>

        <form onSubmit={sendCode} className="mt-10 space-y-6">

          <div>
            <label className="mb-2 block font-medium">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">

              <Mail className="text-slate-400" size={18} />

              <input
                type="email"
                required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-4 outline-none"
              />

            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-600">{message}</p>}
          <button
  type="submit" disabled={loading}
  className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700"
>
  {loading ? "Sending..." : "Send Verification Code"}
</button>

        </form>

        <p className="mt-8 text-center text-slate-600">
          Remember your password?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}
