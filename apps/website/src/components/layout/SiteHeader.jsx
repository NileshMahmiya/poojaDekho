"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck,
  ChevronDown,
  KeyRound,
  LogOut,
  Menu,
  Search,
  Shield,
  User,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";

const NAV_LINKS = [
  { href: "/book-pooja", label: "Book Pooja" },
  { href: "/consult-panditji", label: "Consult a Panditji" },
  { href: "/panchang", label: "Panchang" },
  { href: "/gift-pooja", label: "Gift a Pooja" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isAdmin, loading, logout } = useAuth();
  const toast = useToast();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    toast.success("You have been signed out.");
    router.push("/");
  };

  const initials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase() || "PD";
  };

  const adminUrl =
    process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:5173/admin";

  return (
    <>
      <ScrollProgress />
      <header className="no-print fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
        <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B0E18]/78 px-4 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-5">
          <BrandLogo />

          {/* Floating animated nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/book-pooja" && pathname.startsWith("/poojas/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sacred-focus relative rounded-full px-3.5 py-2 text-[13px] whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-semibold text-white"
                      : "font-medium text-mist hover:text-chalk"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-saffron/45 bg-saffron/18"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Profile Trigger */}
          <div className="hidden items-center gap-2 lg:flex">
            {loading ? (
              <div className="h-10 w-10 animate-pulse rounded-full bg-white/10" />
            ) : (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                  className="sacred-focus flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/5 py-1 pl-1 pr-3 text-sm text-chalk transition-all hover:border-saffron/55 hover:bg-white/10"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-gold text-xs font-bold text-[#07080D]">
                    {isAuthenticated ? (
                      initials(user?.fullName)
                    ) : (
                      <User className="h-4 w-4" strokeWidth={2.1} />
                    )}
                  </span>
                  {isAuthenticated && (
                    <span className="max-w-[115px] truncate text-[13px] font-semibold">
                      {user?.fullName}
                    </span>
                  )}
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-mist transition-transform duration-200 ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/12 bg-[#0F1320]/96 py-1.5 shadow-[var(--shadow-popover)] backdrop-blur-2xl"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="border-b border-white/10 px-4 py-3">
                            <p className="truncate text-sm font-semibold text-chalk">
                              {user?.fullName}
                            </p>
                            <p className="truncate text-xs text-mist">
                              {user?.email}
                            </p>
                          </div>

                          {isAdmin && (
                            <div className="px-2 py-2">
                              <a
                                href={adminUrl}
                                className="solar-btn flex min-h-[38px] items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold"
                              >
                                <Shield className="h-3.5 w-3.5" strokeWidth={2} />
                                Admin Panel
                              </a>
                            </div>
                          )}

                          <Link
                            href="/my-bookings"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white/6 hover:text-chalk"
                          >
                            <CalendarCheck className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My Bookings
                          </Link>
                          <Link
                            href="/my-profile"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white/6 hover:text-chalk"
                          >
                            <User className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My Profile
                          </Link>
                          <Link
                            href="/change-password"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white/6 hover:text-chalk"
                          >
                            <KeyRound className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            Change Password
                          </Link>
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="mt-1 flex w-full cursor-pointer items-center gap-2.5 border-t border-white/10 px-4 py-2.5 text-left text-sm font-medium text-kumkum transition-colors hover:bg-kumkum-bg"
                          >
                            <LogOut className="h-4 w-4" strokeWidth={1.8} />
                            Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/track-booking"
                            className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3 text-sm font-semibold text-gold-light transition-colors hover:bg-white/6"
                          >
                            <Search className="h-4 w-4 text-saffron" strokeWidth={2} />
                            Booking Status
                          </Link>
                          <Link
                            href="/login"
                            className="block px-4 py-2.5 text-sm font-medium text-chalk transition-colors hover:bg-white/6"
                          >
                            Sign In
                          </Link>
                          <Link
                            href="/register"
                            className="block px-4 py-2.5 text-sm text-mist transition-colors hover:bg-white/6 hover:text-chalk"
                          >
                            Create Account
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="sacred-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/14 bg-white/5 text-chalk lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/12 bg-[#0C101B]/96 p-4 shadow-[var(--shadow-popover)] backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-xl px-3.5 py-3 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-saffron/18 text-white"
                        : "text-mist hover:bg-white/6 hover:text-chalk"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
                {isAuthenticated ? (
                  <>
                    <div className="px-3 pb-1">
                      <p className="text-sm font-semibold text-chalk">
                        {user?.fullName}
                      </p>
                      <p className="text-xs text-mist">{user?.email}</p>
                    </div>
                    {isAdmin && (
                      <a
                        href={adminUrl}
                        className="solar-btn flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold"
                      >
                        <Shield className="h-4 w-4" strokeWidth={2} />
                        Admin Panel
                      </a>
                    )}
                    <Link
                      href="/my-bookings"
                      className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-white/6"
                    >
                      My Bookings
                    </Link>
                    <Link
                      href="/my-profile"
                      className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-white/6"
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/change-password"
                      className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-white/6"
                    >
                      Change Password
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-kumkum/35 px-4 text-sm font-medium text-kumkum hover:bg-kumkum-bg"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/track-booking"
                      className="flex min-h-[44px] items-center justify-center rounded-xl border border-gold/35 bg-gold/10 px-4 text-sm font-semibold text-gold-light"
                    >
                      Booking Status
                    </Link>
                    <Link
                      href="/login"
                      className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/18 px-4 text-sm font-semibold text-chalk"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      className="solar-btn flex min-h-[44px] items-center justify-center rounded-xl px-4 text-sm font-semibold"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
