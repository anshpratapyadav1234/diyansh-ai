"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function VerifyOTPForm() {
  const router = useRouter();
  const [email, setEmail] = useState(""); const [purpose, setPurpose] = useState("reset");
  useEffect(() => { const search = new URLSearchParams(window.location.search); setEmail(search.get("email") || ""); setPurpose(search.get("purpose") || "reset"); }, []);
  const [code, setCode] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function verify(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (!email || code.length !== 6) { setError("Enter the six-digit code from your email."); return; }
    setLoading(true);
    try {
      const endpoint = purpose === "verify" ? "/api/auth/verify-email" : "/api/auth/reset-password";
      if (purpose === "verify") {
        const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, code }) }); const data = await res.json(); if (!res.ok) throw new Error(data.message); router.push("/auth/login?verified=1");
      } else router.push(`/auth/reset-password?email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`);
    } catch (err) { setError(err instanceof Error ? err.message : "Verification failed."); } finally { setLoading(false); }
  }
  return <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2"><div className="w-full max-w-md">
    <Link href="/auth/forgot-password" className="mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-blue-600"><ArrowLeft size={18} />Back</Link>
    <p className="mb-2 text-sm font-semibold text-blue-600">Email Verification ✉️</p>
    <h1 className="text-4xl font-bold text-slate-900">Enter your code</h1>
    <p className="mt-4 text-slate-500 leading-7">Enter the 6-digit verification code sent to {email || "your email address"}.</p>
    <form onSubmit={verify} className="mt-10 space-y-5"><input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="h-16 w-full rounded-xl border border-slate-300 text-center text-2xl font-bold tracking-[0.5em] outline-none focus:border-blue-600" />
    {error && <p className="text-sm text-red-600">{error}</p>}<button disabled={loading} className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60">{loading ? "Verifying..." : "Verify Code"}</button></form>
  </div></div>;
}
