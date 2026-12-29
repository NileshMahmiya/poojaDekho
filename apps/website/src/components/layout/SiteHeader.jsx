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
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL } from "@/components/ui/motion";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";

const NAV_LINKS = [
  { href: "/book-pooja", label: "Book pooja" },
  { href: "/consult-panditji", label: "Consult a panditji" },
  { href: "/panchang", label: "Panchang" },
  { href: "/gift-pooja", label: "Gift a pooja" },
  { href: "/about-us", label: "About us" },
  { href: "/contact-us", label: "Contact us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isAdmin, loading, logout } = useAuth();
  const toast = useToast();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    toast.success("You have signed out.");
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
      <header
        className={`no-print sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-gold/35 bg-white/96 shadow-[0_6px_22px_-16px_rgba(36,34,31,0.22)] backdrop-blur-md"
            : "border-rule bg-cream"
        }`}
      >
        <Container className="flex h-[76px] w-full items-center justify-between gap-3 overflow-x-clip">
          <div className="min-w-0 shrink-0">
            <BrandLogo />
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/book-pooja" && pathname.startsWith("/poojas/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sacred-focus relative rounded-sm py-1 text-[14px] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-saffron"
                      : "font-medium text-ink-muted hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute right-0 -bottom-[24px] left-0 h-[2px] bg-saffron"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {loading ? (
              <div className="h-10 w-10 animate-pulse rounded-full bg-sandstone" />
            ) : (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                  className="sacred-focus flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-gold/45 bg-white py-1 pl-1 pr-3 text-sm text-charcoal transition-colors duration-200 hover:border-saffron"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-semibold text-white">
                    {isAuthenticated ? (
                      initials(user?.fullName)
                    ) : (
                      <User className="h-4 w-4" strokeWidth={1.8} />
                    )}
                  </span>
                  {isAuthenticated && (
                    <span className="max-w-[115px] truncate text-[13px] font-semibold">
                      {user?.fullName}
                    </span>
                  )}
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-[6px] border border-gold/35 bg-white py-1.5 shadow-[var(--shadow-popover)]"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="border-b border-rule px-4 py-3">
                            <p className="truncate text-sm font-semibold text-charcoal">
                              {user?.fullName}
                            </p>
                            <p className="truncate text-xs text-ink-muted">
                              {user?.email}
                            </p>
                          </div>

                          {isAdmin && (
                            <div className="px-2 py-2">
                              <a
                                href={adminUrl}
                                className="flex min-h-[38px] items-center justify-center gap-2 rounded-[4px] bg-saffron px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-saffron-deep"
                              >
                                <Shield className="h-3.5 w-3.5" strokeWidth={2} />
                                Admin panel
                              </a>
                            </div>
                          )}

                          <Link
                            href="/my-bookings"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sandstone/70 hover:text-charcoal"
                          >
                            <CalendarCheck className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My bookings
                          </Link>
                          <Link
                            href="/my-profile"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sandstone/70 hover:text-charcoal"
                          >
                            <User className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My profile
                          </Link>
                          <Link
                            href="/change-password"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sandstone/70 hover:text-charcoal"
                          >
                            <KeyRound className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            Change password
                          </Link>
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="mt-1 flex w-full cursor-pointer items-center gap-2.5 border-t border-rule px-4 py-2.5 text-left text-sm font-medium text-kumkum transition-colors hover:bg-kumkum-bg"
                          >
                            <LogOut className="h-4 w-4" strokeWidth={1.8} />
                            Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/track-booking"
                            className="flex items-center gap-2.5 border-b border-rule px-4 py-2.5 text-sm font-semibold text-saffron transition-colors hover:bg-saffron-soft"
                          >
                            <Search className="h-4 w-4" strokeWidth={2} />
                            Booking status
                          </Link>
                          <Link
                            href="/login"
                            className="block px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-sandstone/70"
                          >
                            Sign in
                          </Link>
                          <Link
                            href="/register"
                            className="block px-4 py-2.5 text-sm text-ink-muted transition-colors hover:bg-sandstone/70 hover:text-charcoal"
                          >
                            Create account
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
            className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-gold/45 bg-white text-charcoal lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>
        </Container>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              className="overflow-hidden border-t border-gold/30 bg-white lg:hidden"
            >
              <Container className="flex flex-col gap-1 py-4">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-[4px] px-3 py-3 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-saffron-soft text-saffron"
                        : "text-charcoal hover:bg-sandstone/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-3 flex flex-col gap-2 border-t border-rule pt-4">
                  {isAuthenticated ? (
                    <>
                      <div className="px-3 pb-1">
                        <p className="text-sm font-semibold text-charcoal">
                          {user?.fullName}
                        </p>
                        <p className="text-xs text-ink-muted">{user?.email}</p>
                      </div>
                      {isAdmin && (
                        <a
                          href={adminUrl}
                          className="flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-saffron px-4 text-sm font-semibold text-white"
                        >
                          <Shield className="h-4 w-4" strokeWidth={2} />
                          Admin panel
                        </a>
                      )}
                      <Link
                        href="/my-bookings"
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-sandstone/70"
                      >
                        My bookings
                      </Link>
                      <Link
                        href="/my-profile"
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-sandstone/70"
                      >
                        My profile
                      </Link>
                      <Link
                        href="/change-password"
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-sandstone/70"
                      >
                        Change password
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-kumkum/30 px-4 text-sm font-medium text-kumkum hover:bg-kumkum-bg"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/track-booking"
                        className="flex min-h-[44px] items-center justify-center rounded-[4px] border border-gold/50 bg-sandstone px-4 text-sm font-semibold text-forest"
                      >
                        Booking status
                      </Link>
                      <Link
                        href="/login"
                        className="flex min-h-[44px] items-center justify-center rounded-[4px] bg-forest px-4 text-sm font-semibold text-white"
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/register"
                        className="flex min-h-[44px] items-center justify-center rounded-[4px] bg-saffron px-4 text-sm font-semibold text-white"
                      >
                        Create account
                      </Link>
                    </>
                  )}
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
