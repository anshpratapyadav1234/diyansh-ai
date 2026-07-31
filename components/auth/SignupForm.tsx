"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function SignupForm() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  async function handleSignup(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Registration failed."
        );
        return;
      }

      router.push(`/auth/verify-otp?email=${encodeURIComponent(data.email)}&purpose=verify`);
    } catch (err) {
      console.error(err);

      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full items-center justify-center bg-white px-8 py-10 lg:w-1/2">
      <div className="w-full max-w-md">

        <p className="mb-2 text-sm font-semibold text-blue-600">
          Join DIYANSH AI ✨
        </p>

        <h1 className="text-5xl font-bold text-slate-900">
          Create your account
        </h1>

        <p className="mt-4 text-slate-500">
          Start planning smarter trips with AI-powered
          recommendations.
        </p>

        <div className="mt-8 space-y-4">

          <button
            type="button"
            onClick={() => { window.location.href = "/api/auth/google"; }}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 py-3 font-medium transition hover:bg-slate-100"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 py-3 font-medium transition hover:bg-slate-100"
          >
            <FaApple size={20} />
            Continue with Apple
          </button>

        </div>

        <div className="my-8 flex items-center">
          <div className="h-px flex-1 bg-slate-300"></div>
          <span className="mx-4 text-slate-500">
            OR
          </span>
          <div className="h-px flex-1 bg-slate-300"></div>
        </div>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >          <div>
            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4 focus-within:border-blue-600">
              <User
                className="text-slate-400"
                size={18}
              />

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
                className="w-full bg-transparent px-3 py-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4 focus-within:border-blue-600">
              <Mail
                className="text-slate-400"
                size={18}
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full bg-transparent px-3 py-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4 focus-within:border-blue-600">

              <Lock
                className="text-slate-400"
                size={18}
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Create a password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full bg-transparent px-3 py-4 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="text-slate-400"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>
          </div>          <div>
            <label className="mb-2 block font-medium">
              Confirm Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4 focus-within:border-blue-600">

              <Lock
                className="text-slate-400"
                size={18}
              />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                className="w-full bg-transparent px-3 py-4 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="text-slate-400"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>        </form>

        <p className="mt-8 text-center text-slate-600">
          Already have an account?{" "}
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
