
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import AuthLayout from "@/app/components/auth-layout";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");

  const passwordStrength =
    password.length === 0
      ? ""
      : password.length < 6
        ? "Weak"
        : password.length < 10
          ? "Medium"
          : "Strong";

  const strengthColor =
    passwordStrength === "Weak"
      ? "bg-red-500"
      : passwordStrength === "Medium"
        ? "bg-yellow-500"
        : "bg-green-500";

  return (
    <AuthLayout mode="register">
      <div>
        <div className="mb-5">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Create Your Account
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Join CodeArena and start your coding journey today.
          </p>
        </div>

        <form className="space-y-4">
          {/* Full name & Username */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                Full name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-3.5 transition hover:border-slate-600 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20">
                <User size={18} className="shrink-0 text-slate-500" />

                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                Username
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-3.5 transition hover:border-slate-600 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20">
                <User size={18} className="shrink-0 text-slate-500" />

                <input
                  type="text"
                  required
                  minLength={3}
                  placeholder="Choose a username"
                  className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-3.5 transition hover:border-slate-600 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20">
              <Mail size={18} className="shrink-0 text-slate-500" />

              <input
                type="email"
                required
                placeholder="you@example.com"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-3.5 transition hover:border-slate-600 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20">
              <Lock size={18} className="shrink-0 text-slate-500" />

              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-500 hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Password strength indicator */}
            {password && (
              <div className="mt-2.5">
                <div className="mb-1.5 flex gap-1.5">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full ${
                        (passwordStrength === "Weak" && level === 1) ||
                        (passwordStrength === "Medium" && level <= 2) ||
                        passwordStrength === "Strong"
                          ? strengthColor
                          : "bg-slate-700"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs text-slate-400">
                  Password strength:{" "}
                  <span
                    className={
                      passwordStrength === "Strong"
                        ? "text-green-400"
                        : passwordStrength === "Medium"
                          ? "text-yellow-400"
                          : "text-red-400"
                    }
                  >
                    {passwordStrength}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Confirm password */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Confirm password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-3.5 transition hover:border-slate-600 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20">
              <Lock size={18} className="shrink-0 text-slate-500" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={8}
                placeholder="Confirm your password"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="text-slate-500 hover:text-white"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Terms */}
          <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-slate-400">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-700 accent-violet-500"
            />

            <span>
              I agree to the{" "}
              <Link
                href="/terms"
                className="text-violet-400 hover:underline"
              >
                Terms and Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-violet-400 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-violet-600/40"
          >
            Create Account
            <ArrowRight
              size={19}
              className="transition group-hover:translate-x-1"
            />
          </button>
        </form>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
          <CheckCircle2 size={15} className="text-green-400" />
          Your coding journey starts with one account.
        </div>

        <p className="mt-4 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-violet-400 hover:text-violet-300"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
