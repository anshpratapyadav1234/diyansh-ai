"use client";

import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ResetPasswordForm() {
  const router = useRouter(); const [email, setEmail] = useState(""); const [code, setCode] = useState("");
  useEffect(() => { const search = new URLSearchParams(window.location.search); setEmail(search.get("email") || ""); setCode(search.get("code") || ""); }, []);
  const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function reset(e: React.FormEvent) { e.preventDefault(); setError(""); if (password.length < 6) return setError("Password must be at least 6 characters."); if (password !== confirm) return setError("Passwords do not match."); setLoading(true); try { const res = await fetch("/api/auth/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, code, password }) }); const data = await res.json(); if (!res.ok) throw new Error(data.message); router.push("/auth/login?reset=1"); } catch (err) { setError(err instanceof Error ? err.message : "Unable to reset password."); } finally { setLoading(false); } }
  return <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2"><div className="w-full max-w-md"><Link href="/auth/forgot-password" className="mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-blue-600"><ArrowLeft size={18} />Back</Link><p className="mb-2 text-sm font-semibold text-blue-600">Create New Password 🔐</p><h1 className="text-4xl font-bold text-slate-900">Reset Password</h1><p className="mt-4 text-slate-500">Create a strong password for your account.</p><form onSubmit={reset} className="mt-10 space-y-6">{[["New Password", password, setPassword], ["Confirm Password", confirm, setConfirm]].map(([label, value, setter]) => <div key={label as string}><label className="mb-2 block font-medium">{label as string}</label><div className="flex items-center rounded-xl border border-slate-300 px-4"><Lock size={18} className="text-slate-400" /><input type="password" required value={value as string} onChange={(e) => (setter as (value: string) => void)(e.target.value)} className="w-full bg-transparent px-3 py-4 outline-none" /></div></div>)}{error && <p className="text-sm text-red-600">{error}</p>}<button disabled={loading} className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{loading ? "Updating..." : "Reset Password"}</button></form></div></div>;
}
