"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, LogOut, Menu, Shield, User, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#offerings", label: "Poojas" },
  { href: "/#tradition", label: "Our Tradition" },
  { href: "/#panchang", label: "Panchang" },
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
    toast.success("You have been signed out.");
    router.push("/");
  };

  const initials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase() || "PD";
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-cream/92 backdrop-blur-md">
      {/* Quiet auspicious top hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

      <Container className="flex h-[74px] items-center justify-between gap-6">
        <BrandLogo showTagline={false} />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sacred-focus relative rounded-sm text-sm tracking-[0.03em] transition-colors duration-200 ${
                  isActive
                    ? "font-medium text-saffron"
                    : "text-ink hover:text-brown"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-saffron" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <div className="h-9 w-24 animate-pulse rounded-sm bg-parchment" />
          ) : isAuthenticated ? (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="sacred-focus flex cursor-pointer items-center gap-2.5 rounded-sm border border-gold/35 bg-ivory px-3 py-1.5 text-sm text-brown transition-colors hover:border-saffron/60"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brown font-display text-xs font-semibold tracking-wider text-cream">
                  {initials(user?.fullName)}
                </span>
                <span className="max-w-[120px] truncate font-medium">
                  {user?.fullName}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div className="animate-sacred-in absolute right-0 mt-2 w-56 rounded-sm border border-gold/35 bg-ivory py-1.5 shadow-[var(--shadow-sacred)]">
                  <div className="border-b border-gold/20 px-4 py-2.5">
                    <p className="truncate text-sm font-medium text-brown">
                      {user?.fullName}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {user?.email}
                    </p>
                  </div>
                  {isAdmin && (
                    <a
                      href={
                        process.env.NEXT_PUBLIC_ADMIN_URL ||
                        "http://localhost:5173/admin"
                      }
                      className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-saffron transition-colors hover:bg-parchment/70"
                    >
                      <Shield className="h-4 w-4" strokeWidth={1.7} />
                      Admin Panel
                    </a>
                  )}
                  <Link
                    href="/"
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink transition-colors hover:bg-parchment/70 hover:text-brown"
                  >
                    <User className="h-4 w-4" strokeWidth={1.7} />
                    My Account
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center gap-2.5 border-t border-gold/20 px-4 py-2 text-left text-sm text-kumkum transition-colors hover:bg-kumkum-bg"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.7} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="sacred-focus rounded-sm px-4 py-2 text-sm font-medium text-brown transition-colors hover:text-saffron"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="sacred-focus rounded-sm border border-saffron bg-saffron px-5 py-2 text-sm font-medium text-cream shadow-[var(--shadow-btn)] transition-colors hover:border-saffron-deep hover:bg-saffron-deep"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="sacred-focus cursor-pointer rounded-sm border border-gold/35 p-2 text-brown md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </Container>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="animate-sacred-in border-t border-gold/25 bg-ivory md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-2 py-2.5 text-sm font-medium text-brown transition-colors hover:bg-parchment/70 hover:text-saffron"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-gold/25 pt-4">
              {isAuthenticated ? (
                <>
                  <div className="px-2 pb-1">
                    <p className="text-sm font-medium text-brown">
                      {user?.fullName}
                    </p>
                    <p className="text-xs text-ink-muted">{user?.email}</p>
                  </div>
                  {isAdmin && (
                    <a
                      href={
                        process.env.NEXT_PUBLIC_ADMIN_URL ||
                        "http://localhost:5173/admin"
                      }
                      className="flex items-center gap-2 rounded-sm border border-gold/50 bg-parchment px-4 py-2.5 text-sm font-medium text-saffron hover:bg-saffron/10"
                    >
                      <Shield className="h-4 w-4" strokeWidth={1.7} />
                      Admin Panel
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex cursor-pointer items-center gap-2 rounded-sm border border-kumkum/30 px-4 py-2.5 text-sm font-medium text-kumkum hover:bg-kumkum-bg"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-sm border border-brown/30 px-4 py-2.5 text-center text-sm font-medium text-brown hover:border-saffron hover:text-saffron"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-sm bg-saffron px-4 py-2.5 text-center text-sm font-medium text-cream hover:bg-saffron-deep"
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
