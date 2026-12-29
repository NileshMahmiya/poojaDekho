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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        className={`no-print sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? "border-rule bg-white/95 backdrop-blur-md"
            : "border-rule/70 bg-cream"
        }`}
      >
        <Container className="flex h-[74px] items-center justify-between gap-4">
          <BrandLogo />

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
                  className={`sacred-focus relative rounded-sm py-1 text-[14px] whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-semibold text-saffron"
                      : "font-medium text-ink-muted hover:text-brown"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute right-0 -bottom-[22px] left-0 h-[2px] bg-saffron"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {loading ? (
              <div className="h-10 w-10 animate-pulse rounded-full bg-parchment" />
            ) : (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                  className="sacred-focus flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-rule bg-white py-1 pl-1 pr-3 text-sm text-brown transition-colors hover:border-brown/35"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-xs font-semibold text-chalk">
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-[6px] border border-rule bg-white py-1.5 shadow-[var(--shadow-popover)]"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="border-b border-rule px-4 py-3">
                            <p className="truncate text-sm font-semibold text-brown">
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
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-parchment hover:text-brown"
                          >
                            <CalendarCheck className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My bookings
                          </Link>
                          <Link
                            href="/my-profile"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-parchment hover:text-brown"
                          >
                            <User className="h-4 w-4 text-saffron" strokeWidth={1.8} />
                            My profile
                          </Link>
                          <Link
                            href="/change-password"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-parchment hover:text-brown"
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
                            className="block px-4 py-2.5 text-sm font-medium text-brown transition-colors hover:bg-parchment"
                          >
                            Sign in
                          </Link>
                          <Link
                            href="/register"
                            className="block px-4 py-2.5 text-sm text-ink-muted transition-colors hover:bg-parchment hover:text-brown"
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
            className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] border border-rule bg-white text-brown lg:hidden"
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
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-rule bg-white lg:hidden"
            >
              <Container className="flex flex-col gap-1 py-4">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-[4px] px-3 py-3 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-saffron-soft text-saffron"
                        : "text-brown hover:bg-parchment"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-3 flex flex-col gap-2 border-t border-rule pt-4">
                  {isAuthenticated ? (
                    <>
                      <div className="px-3 pb-1">
                        <p className="text-sm font-semibold text-brown">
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
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-brown hover:bg-parchment"
                      >
                        My bookings
                      </Link>
                      <Link
                        href="/my-profile"
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-brown hover:bg-parchment"
                      >
                        My profile
                      </Link>
                      <Link
                        href="/change-password"
                        className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-brown hover:bg-parchment"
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
                        className="flex min-h-[44px] items-center justify-center rounded-[4px] border border-rule bg-parchment px-4 text-sm font-semibold text-saffron"
                      >
                        Booking status
                      </Link>
                      <Link
                        href="/login"
                        className="flex min-h-[44px] items-center justify-center rounded-[4px] border border-brown/25 px-4 text-sm font-semibold text-brown"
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
