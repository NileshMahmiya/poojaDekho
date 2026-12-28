"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { Container } from "@/components/ui/Container";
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
    <header className="no-print sticky top-0 z-40 border-b border-gold/40 bg-ivory/95 shadow-[0_6px_24px_-16px_rgba(78,25,16,0.28)] backdrop-blur-md">
      <div className="h-[3px] w-full bg-gradient-to-r from-sindoor via-saffron to-gold" />

      <Container className="flex h-[74px] items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop navigation */}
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
                className={`sacred-focus relative rounded-sm px-1 py-1 text-[13px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-sindoor"
                    : "font-medium text-brown/85 hover:text-saffron"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-1.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-sindoor via-saffron to-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Account / Profile Menu */}
        <div className="hidden items-center gap-2 lg:flex">
          {loading ? (
            <div className="h-9 w-9 animate-pulse rounded-full bg-parchment" />
          ) : (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Account menu"
                aria-expanded={menuOpen}
                className="sacred-focus flex cursor-pointer items-center gap-2 rounded-full border border-gold/55 bg-parchment/45 py-1 pl-1.5 pr-3 text-sm text-brown transition-all hover:border-saffron hover:bg-saffron-soft/70"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sindoor to-saffron font-display text-xs font-semibold tracking-wider text-cream shadow-sm">
                  {isAuthenticated ? (
                    initials(user?.fullName)
                  ) : (
                    <User className="h-3.5 w-3.5" strokeWidth={1.8} />
                  )}
                </span>
                {isAuthenticated && (
                  <span className="max-w-[115px] truncate text-[13px] font-medium">
                    {user?.fullName}
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div className="animate-sacred-in absolute right-0 mt-2 w-60 rounded-sm border border-gold/45 bg-ivory py-1.5 shadow-[var(--shadow-sacred)]">
                  {isAuthenticated ? (
                    <>
                      <div className="border-b border-gold/25 bg-parchment/55 px-4 py-2.5">
                        <p className="truncate text-sm font-semibold text-brown">
                          {user?.fullName}
                        </p>
                        <p className="truncate text-xs text-ink-muted">
                          {user?.email}
                        </p>
                      </div>

                      {isAdmin && (
                        <a
                          href={adminUrl}
                          className="mx-2 my-1.5 flex items-center justify-center gap-2 rounded-sm bg-saffron px-3 py-2 text-xs font-semibold tracking-[0.06em] text-cream uppercase transition-colors hover:bg-saffron-deep"
                        >
                          <Shield className="h-3.5 w-3.5" strokeWidth={1.8} />
                          Admin Panel
                        </a>
                      )}

                      <Link
                        href="/my-bookings"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink transition-colors hover:bg-parchment/60 hover:text-brown"
                      >
                        <CalendarCheck className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                        My Bookings
                      </Link>
                      <Link
                        href="/my-profile"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink transition-colors hover:bg-parchment/60 hover:text-brown"
                      >
                        <User className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                        My Profile
                      </Link>
                      <Link
                        href="/change-password"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink transition-colors hover:bg-parchment/60 hover:text-brown"
                      >
                        <KeyRound className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                        Change Password
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-1 flex w-full cursor-pointer items-center gap-2.5 border-t border-gold/25 px-4 py-2.5 text-left text-sm font-medium text-kumkum transition-colors hover:bg-kumkum-bg"
                      >
                        <LogOut className="h-4 w-4" strokeWidth={1.7} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/track-booking"
                        className="flex items-center gap-2.5 border-b border-gold/20 px-4 py-2.5 text-sm font-medium text-sindoor transition-colors hover:bg-parchment/60"
                      >
                        <Search className="h-4 w-4" strokeWidth={1.8} />
                        Booking Status
                      </Link>
                      <Link
                        href="/login"
                        className="block px-4 py-2 text-sm font-medium text-brown transition-colors hover:bg-parchment/60 hover:text-saffron"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/register"
                        className="block px-4 py-2 text-sm text-ink transition-colors hover:bg-parchment/60 hover:text-brown"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="sacred-focus cursor-pointer rounded-sm border border-gold/40 p-2 text-brown lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.7} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.7} />
          )}
        </button>
      </Container>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="animate-sacred-in border-t border-gold/25 bg-ivory lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-2.5 py-2.5 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-parchment/70 text-sindoor"
                    : "text-brown hover:bg-parchment/50"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-gold/25 pt-4">
              {isAuthenticated ? (
                <>
                  <div className="px-2 pb-1">
                    <p className="text-sm font-semibold text-brown">
                      {user?.fullName}
                    </p>
                    <p className="text-xs text-ink-muted">{user?.email}</p>
                  </div>
                  {isAdmin && (
                    <a
                      href={adminUrl}
                      className="flex items-center justify-center gap-2 rounded-sm bg-saffron px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-cream uppercase"
                    >
                      <Shield className="h-4 w-4" strokeWidth={1.7} />
                      Admin Panel
                    </a>
                  )}
                  <Link
                    href="/my-bookings"
                    className="rounded-sm px-2.5 py-2 text-sm text-brown hover:bg-parchment/50"
                  >
                    My Bookings
                  </Link>
                  <Link
                    href="/my-profile"
                    className="rounded-sm px-2.5 py-2 text-sm text-brown hover:bg-parchment/50"
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/change-password"
                    className="rounded-sm px-2.5 py-2 text-sm text-brown hover:bg-parchment/50"
                  >
                    Change Password
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-kumkum/35 px-4 py-2.5 text-sm font-medium text-kumkum hover:bg-kumkum-bg"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/track-booking"
                    className="rounded-sm border border-gold/55 bg-parchment/60 px-4 py-2.5 text-center text-sm font-medium text-sindoor"
                  >
                    Booking Status
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-sm border border-brown/30 px-4 py-2.5 text-center text-sm font-medium text-brown"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-sm bg-saffron px-4 py-2.5 text-center text-sm font-medium text-cream"
                  >
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
