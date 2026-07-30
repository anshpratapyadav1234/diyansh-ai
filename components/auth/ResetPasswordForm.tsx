"use client";

import Link from "next/link";
import { ArrowLeft, Lock, Eye } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm() {
    const router = useRouter();
  return (
    <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2">
      <div className="w-full max-w-md">

        <Link
          href="/auth/verify-otp"
          className="mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        <p className="mb-2 text-sm font-semibold text-blue-600">
          Create New Password 🔐
        </p>

       <button
  onClick={() => router.push("/auth/login")}
  className="..."
>
  Reset Password
</button>

        <p className="mt-4 text-slate-500">
          Create a strong password for your account.
        </p>

        <form className="mt-10 space-y-6">

          <div>
            <label className="mb-2 block font-medium">
              New Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">
              <Lock size={18} className="text-slate-400" />

              <input
                type="password"
                placeholder="Enter new password"
                className="w-full bg-transparent px-3 py-4 outline-none"
              />

              <Eye size={18} className="text-slate-400" />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Confirm Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">
              <Lock size={18} className="text-slate-400" />

              <input
                type="password"
                placeholder="Confirm password"
                className="w-full bg-transparent px-3 py-4 outline-none"
              />
            </div>
          </div>

          <button
            className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700 transition"
          >
            Reset Password
          </button>

        </form>

      </div>
    </div>
  );
}