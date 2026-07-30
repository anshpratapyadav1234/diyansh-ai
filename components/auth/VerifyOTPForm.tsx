"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function VerifyOTPForm() {
    const router = useRouter();
  return (
    <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2">
      <div className="w-full max-w-md">

        <Link
          href="/auth/forgot-password"
          className="mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        <p className="mb-2 text-sm font-semibold text-blue-600">
          Email Verification ✉️
        </p>

        

        <p className="mt-4 text-slate-500 leading-7">
          Enter the 6-digit verification code sent to your email address.
        </p>

        <div className="mt-10 flex justify-between gap-3">

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

          <input
            maxLength={1}
            className="h-16 w-16 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none focus:border-blue-600"
          />

        </div>

        <p className="mt-6 text-center text-slate-500">
          Didn't receive the code?{" "}
         <button
  type="button"
  onClick={() => alert("OTP resent successfully!")}
  className="font-semibold text-blue-600 hover:underline"
>
  Resend OTP
</button>
        </p>

       <button
  type="button"
  onClick={() => router.push("/auth/reset-password")}
  className="mt-8 w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700"
>
  Verify OTP
</button>

      </div>
    </div>
  );
}