import Link from "next/link";
import Navbar from "@/app/components/navbar";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

function DotCluster({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none grid grid-cols-6 gap-2 ${className}`}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-slate-500/45"
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070b16] text-white">
      <Navbar />

      <main className="flex flex-1">
        {/* Reference-Inspired Editorial Hero */}
        <section className="relative flex w-full flex-1 items-center overflow-hidden px-4 py-10 sm:px-6 lg:px-10">
          {/* Corner dot accents */}
          <DotCluster className="absolute left-6 top-8 hidden sm:grid" />
          <DotCluster className="absolute right-6 top-16 hidden sm:grid" />

          {/* Subtle corner organic shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 bottom-24 h-16 w-28 rounded-tr-[32px] rounded-bl-[32px] bg-violet-500/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[42%] top-12 hidden h-12 w-24 rounded-tl-[28px] rounded-br-[28px] bg-slate-700/20 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-12 hidden h-14 w-28 rounded-tr-[30px] rounded-bl-[30px] bg-blue-500/10 lg:block"
          />

          <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: Circular Code Showcase + Overlapping Circular Action Badge */}
            <div className="flex justify-center lg:col-span-6">
              <div className="relative flex h-[320px] w-[320px] items-center justify-center rounded-full border border-slate-700/80 bg-gradient-to-br from-[#0e162b] via-[#0a1020] to-[#070b16] p-6 shadow-2xl shadow-violet-950/30 sm:h-[420px] sm:w-[420px] xl:h-[460px] xl:w-[460px]">
                {/* Inner circular subtle ring */}
                <div className="pointer-events-none absolute inset-3 rounded-full border border-white/5" />

                {/* Code window neatly framed inside the circle */}
                <div className="relative z-10 w-[86%] overflow-hidden rounded-2xl border border-slate-800 bg-[#070b16]/95 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1120] px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      two-sum.cpp
                    </span>
                    <span className="text-[11px] font-medium text-emerald-400">
                      Accepted
                    </span>
                  </div>

                  <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-5 text-slate-300 sm:p-4 sm:text-xs sm:leading-6">
                    <code>{`vector<int> twoSum(vector<int>& a, int t) {
  unordered_map<int, int> seen;
  for (int i = 0; i < a.size(); i++) {
    if (seen.count(t - a[i]))
      return {seen[t - a[i]], i};
    seen[a[i]] = i;
  }
  return {};
}`}</code>
                  </pre>

                  <div className="flex items-center justify-between border-t border-slate-800 bg-[#0b1120] px-3.5 py-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 size={13} />
                      3 / 3 Passed
                    </span>
                    <span className="font-mono">2 ms · 18 MB</span>
                  </div>
                </div>

                {/* Overlapping Circular CTA Badge */}
                <Link
                  href="/problems"
                  aria-label="Explore Problems"
                  className="group absolute -bottom-3 right-3 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#070b16] bg-violet-600 text-center shadow-xl shadow-violet-900/40 transition hover:scale-105 hover:bg-violet-500 sm:bottom-2 sm:right-4 sm:h-32 sm:w-32"
                >
                  <ArrowUpRight
                    size={28}
                    className="text-white transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="mt-1 px-2 text-[10px] font-semibold uppercase tracking-widest text-violet-100">
                    Explore Problems
                  </span>
                </Link>
              </div>
            </div>

            {/* Right: Centered Editorial Copy + Pill CTA + Bottom Dots */}
            <div className="flex flex-col items-center text-center lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-400 sm:text-sm">
                Code · Compete · Conquer
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
                Make Your Coding
                <span className="mt-1 block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  Skills Unstoppable
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                Solve structured DSA problems, run code against automated test
                cases, track your daily streak, and prepare for technical
                interviews in one clean workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/register"
                  className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#070b16] shadow-lg shadow-white/10 transition hover:-translate-y-0.5 hover:bg-slate-200"
                >
                  Start Practicing
                </Link>

                <Link
                  href="/dashboard"
                  className="rounded-full border border-slate-700 bg-[#0d1424] px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Open Dashboard
                </Link>
              </div>

              <DotCluster className="mt-10" />
            </div>
          </div>
        </section>
      </main>

      {/* Clean Solid Footer */}
      <footer className="border-t border-slate-800 bg-[#090e1b]">
        <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/codearena-logo.svg"
                alt="CodeArena"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <span className="hidden text-xs text-slate-500 sm:inline">
              Online Judge &amp; Assessment Platform
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs sm:text-sm">
            <Link href="/problems" className="transition hover:text-white">
              Problems
            </Link>
            <Link href="/dashboard" className="transition hover:text-white">
              Dashboard
            </Link>
            <Link href="/login" className="transition hover:text-white">
              Sign In
            </Link>
            <Link href="/register" className="transition hover:text-white">
              Register
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} CodeArena. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
