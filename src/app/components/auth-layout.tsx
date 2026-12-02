import Link from "next/link";
import { Code2, Trophy, Layers3, Users } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  mode: "login" | "register";
}

export default function AuthLayout({ children, mode }: AuthLayoutProps) {
  const isLogin = mode === "login";

  return (
    <main className="min-h-screen bg-[#080B16] text-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden overflow-hidden border-r border-white/10 bg-[#0B1022] lg:p-8 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between xl:p-10">
          {/* Background effects */}
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />

          {/* Logo */}
          <Link href="/" className="relative z-10 flex shrink-0 items-center">
            <img
              src="/codearena-logo.svg"
              alt="CodeArena"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Main content */}
          <div className="relative z-10 max-w-xl">
            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight xl:text-5xl">
              {isLogin ? (
                <>
                  Your next coding challenge{" "}
                  <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                    starts here.
                  </span>
                </>
              ) : (
                <>
                  Build skills. Solve problems.{" "}
                  <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                    Become unstoppable.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-md text-base leading-7 text-slate-400">
              {isLogin
                ? "Continue your coding journey, solve challenges, and become a better developer every day."
                : "Join CodeArena to practice programming, track your progress, and prepare for technical interviews."}
            </p>

            {/* Feature illustration */}
            <div className="relative mt-7 flex h-52 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#151B35] to-[#0D1226] xl:h-56">
              <div className="absolute h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />

              <div className="relative w-[75%] rounded-2xl border border-white/10 bg-[#090E1D] p-5 shadow-2xl shadow-violet-950/50">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-slate-500">
                    solution.cpp
                  </span>
                </div>

                <div className="space-y-3 font-mono text-sm">
                  <p className="text-violet-400">#include &lt;iostream&gt;</p>
                  <p className="text-blue-300">using namespace std;</p>
                  <p className="text-slate-400">
                    int <span className="text-yellow-300">main</span>() {"{"}
                  </p>
                  <p className="pl-5 text-green-400">// Keep learning</p>
                  <p className="pl-5 text-cyan-300">
                    cout &lt;&lt; "Hello, Developer!";
                  </p>
                  <p className="text-slate-400">{"}"}</p>
                </div>

                <div className="absolute -right-5 -top-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-600 shadow-xl shadow-violet-600/30">
                  <Code2 size={28} />
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { icon: Trophy, title: "Practice", sub: "Coding problems" },
                { icon: Layers3, title: "Learn", sub: "New concepts" },
                { icon: Users, title: "Grow", sub: "As a developer" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="text-center">
                    <Icon className="mx-auto mb-2 text-violet-400" size={22} />
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="relative z-10 text-sm text-slate-600">
            © {new Date().getFullYear()} CodeArena. Built for developers.
          </p>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-6 sm:px-10 sm:py-8">
          <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]" />

          <div className="relative z-10 w-full max-w-[460px]">
            {/* Mobile logo */}
            <Link
              href="/"
              className="mb-8 flex items-center justify-center gap-2 lg:hidden"
            >
              <Code2 className="text-violet-400" size={30} />
              <span className="text-2xl font-bold">
                Code<span className="text-violet-400">Arena</span>
              </span>
            </Link>

            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
