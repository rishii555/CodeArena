"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Flame, Bell, Menu, X, LogOut } from "lucide-react";

interface NavUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Problems", href: "/problems" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (!active) return;

        if (res.ok) {
          const data = await res.json();
          setUser(data.user ?? null);
        } else {
          setUser(null);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setAuthChecked(true);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, [pathname]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const query = search.trim();
    setMobileOpen(false);
    router.push(
      query ? `/problems?q=${encodeURIComponent(query)}` : "/problems"
    );
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      setMobileOpen(false);
      router.push("/login");
    }
  }

  const initial = user?.name?.trim().charAt(0).toUpperCase() || "C";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#070b16]/95 text-white backdrop-blur-xl">
      <nav className="flex h-16 w-full items-center gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/codearena-logo.svg"
            alt="CodeArena"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Primary Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-violet-500/15 text-violet-300"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto hidden w-full max-w-md items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0d1424] px-3.5 py-2 transition focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500/40 md:flex"
        >
          <Search className="shrink-0 text-slate-400" size={18} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </form>

        {/* Right section */}
        <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-4">
          {user ? (
            <>
              {/* Streak */}
              <div
                title="Current streak"
                className="hidden items-center gap-1.5 sm:flex"
              >
                <Flame className="text-orange-400" size={20} />
                <span className="text-sm font-semibold">0</span>
              </div>

              {/* Notifications */}
              <button
                type="button"
                aria-label="Notifications"
                className="relative hidden text-slate-300 transition hover:text-violet-400 sm:block"
              >
                <Bell size={20} />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-[#070b16]" />
              </button>

              {/* Profile */}
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 border-l border-slate-800 pl-3 transition hover:opacity-85 sm:pl-4"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-9 w-9 rounded-full border-2 border-violet-500 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-500/50 bg-violet-600/20 text-sm font-bold text-violet-300">
                    {initial}
                  </div>
                )}

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold leading-tight">
                    {user.name}
                  </p>
                  <p className="text-xs text-slate-400">@{user.username}</p>
                </div>
              </Link>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                title="Sign out"
                className="hidden rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-slate-700 hover:bg-slate-800/60 hover:text-white sm:inline-flex"
              >
                <LogOut size={17} />
              </button>
            </>
          ) : (
            <div
              className={`flex items-center gap-2.5 transition-opacity ${
                authChecked ? "opacity-100" : "opacity-80"
              }`}
            >
              <Link
                href="/login"
                className="rounded-xl border border-slate-800 bg-[#0d1424] px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-violet-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#070b16] px-4 py-4 lg:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-3 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0d1424] px-3.5 py-2.5 md:hidden"
          >
            <Search className="shrink-0 text-slate-400" size={18} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </form>

          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-violet-500/15 text-violet-300"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-left text-sm text-rose-300 hover:bg-slate-800/60"
              >
                <LogOut size={16} />
                Sign out (@{user.username})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
