
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";
import AuthLayout from "@/app/components/auth-layout";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout mode="login">
      <div>
        <div className="mb-9">
          <h2 className="text-4xl font-bold tracking-tight">
            Welcome <span className="text-violet-400">Back!</span>
          </h2>

          <p className="mt-3 text-slate-400">
            Sign in to continue to your CodeArena account.
          </p>
        </div>

        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/10">
              <Mail size={19} className="text-slate-500" />

              <input
                type="email"
                required
                placeholder="you@example.com"
                className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>

              <Link
                href="/forgot-password"
                className="text-sm text-violet-400 transition hover:text-violet-300"
              >
                Forgot password?
              </Link>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101629] px-4 transition focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/10">
              <Lock size={19} className="text-slate-500" />

              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter your password"
                className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-500 transition hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-400">
            <input
              type="checkbox"
              className="h-4 w-4 accent-violet-500"
            />
            Remember me
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-violet-600/40"
          >
            Sign In
            <ArrowRight
              size={19}
              className="transition group-hover:translate-x-1"
            />
          </button>
        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-sm text-slate-500">or continue with</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        {/* Google button - visual only until OAuth is integrated */}
        <button
          type="button"
          className="flex h-14 w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-[#101629] text-sm font-medium transition hover:border-slate-500 hover:bg-slate-800"
        >
          <span className="text-lg font-bold text-blue-400">G</span>
          Continue with Google
        </button>

        <p className="mt-9 text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-violet-400 hover:text-violet-300"
          >
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
