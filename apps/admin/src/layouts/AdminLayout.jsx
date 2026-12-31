import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "../components/BrandMark";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

// Pure typographic editorial navigation — zero emojis, zero generic icon clutter
const NAV_ITEMS = [
  { num: "01", to: "/admin", label: "Dashboard Overview", exact: true },
  { num: "02", to: "/admin/bookings", label: "Bookings & Payments" },
  { num: "03", to: "/admin/poojas", label: "Pooja Packages" },
  { num: "04", to: "/admin/pooja-categories", label: "Pooja Categories" },
  { num: "05", to: "/admin/inquiries", label: "Consult Inquiries" },
  { num: "06", to: "/admin/users", label: "Users & Admins" },
];

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "AD";
};

function SidebarLattice() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      style={{
        position: "absolute",
        right: -76,
        bottom: -76,
        width: 240,
        height: 240,
        opacity: 0.14,
        pointerEvents: "none",
      }}
    >
      <circle cx="120" cy="120" r="108" stroke="#E5BE73" strokeWidth="0.9" strokeDasharray="3 10" />
      <circle cx="120" cy="120" r="78" stroke="#E5BE73" strokeWidth="0.9" />
      <rect
        x="68"
        y="68"
        width="104"
        height="104"
        stroke="#E5BE73"
        strokeWidth="0.8"
        transform="rotate(45 120 120)"
      />
    </svg>
  );
}

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 960 : false
  );
  const [sidebarOpen, setSidebarOpen] = useState(
    typeof window !== "undefined" ? window.innerWidth > 960 : true
  );

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth <= 960;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
  }, [location.pathname, isMobile]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const websiteUrl =
    import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

  return (
    <div className="admin-shell">
      {/* Top Bar */}
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.04 }}
            className="icon-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={sidebarOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={sidebarOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "flex" }}
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <BrandLogo tone="dark" to="/admin" badge="Admin" />
        </div>

        <div className="admin-topbar-right">
          <a
            href={websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary hide-mobile"
            style={{
              minHeight: "36px",
              padding: "0.35rem 0.95rem",
              fontSize: "0.78rem",
            }}
          >
            <span>Live Website</span>
            <ExternalLink size={13} />
          </a>

          <div className="admin-user-pill">
            <div className="admin-avatar">{getInitials(user?.fullName)}</div>
            <div className="hide-mobile" style={{ lineHeight: 1.2 }}>
              <div
                style={{ fontSize: "0.8rem", fontWeight: 700, color: "#241d18" }}
              >
                {user?.fullName || "Administrator"}
              </div>
              <div
                style={{
                  fontSize: "0.64rem",
                  fontWeight: 700,
                  color: "#e65d20",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Admin
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn-danger-outline"
          >
            <LogOut size={14} />
            <span className="hide-mobile">Sign Out</span>
          </button>
        </div>
      </header>

      <div className="admin-body">
        {/* Animated mobile scrim */}
        <AnimatePresence>
          {isMobile && sidebarOpen && (
            <motion.div
              key="sidebar-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSidebarOpen(false)}
              className="sidebar-backdrop"
            />
          )}
        </AnimatePresence>

        {/* Smooth spring-animated sidebar (desktop collapse + mobile drawer) */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.div
              key="admin-sidebar-shell"
              className="admin-sidebar-shell"
              initial={
                isMobile
                  ? { x: -272, opacity: 0.95 }
                  : { width: 0, opacity: 0 }
              }
              animate={
                isMobile
                  ? { x: 0, opacity: 1 }
                  : { width: 264, opacity: 1 }
              }
              exit={
                isMobile
                  ? { x: -272, opacity: 0 }
                  : { width: 0, opacity: 0 }
              }
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            >
              <motion.aside
                className="admin-sidebar"
                initial={{ x: isMobile ? 0 : -18 }}
                animate={{ x: 0 }}
                exit={{ x: isMobile ? 0 : -18 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              >
                <SidebarLattice />

                <div style={{ position: "relative", zIndex: 2 }}>
                  <p className="sidebar-label">Index</p>
                  <nav aria-label="Admin Navigation">
                    <ul className="sidebar-nav">
                      {NAV_ITEMS.map((item, idx) => {
                        const active = item.exact
                          ? location.pathname === item.to
                          : location.pathname.startsWith(item.to);
                        return (
                          <motion.li
                            key={item.to}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: 0.04 + idx * 0.035,
                              ease: EASE_EDITORIAL,
                            }}
                          >
                            <Link
                              to={item.to}
                              className={`sidebar-link ${active ? "active" : ""}`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="admin-sidebar-active-bg"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }}
                                  style={{
                                    position: "absolute",
                                    inset: 0,
                                    borderRadius: "14px",
                                    background:
                                      "linear-gradient(90deg, rgba(230,93,32,0.95) 0%, rgba(201,75,22,0.92) 100%)",
                                    boxShadow:
                                      "0 10px 24px -10px rgba(230,93,32,0.6)",
                                    zIndex: 0,
                                  }}
                                />
                              )}
                              {active && (
                                <motion.span
                                  layoutId="admin-sidebar-rail"
                                  transition={{
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 34,
                                  }}
                                  style={{
                                    position: "absolute",
                                    left: "-12px",
                                    top: "20%",
                                    bottom: "20%",
                                    width: "3px",
                                    borderRadius: "999px",
                                    background: "#e5be73",
                                  }}
                                />
                              )}
                              <span style={{ position: "relative", zIndex: 1 }}>
                                {item.label}
                              </span>
                              <span
                                className="sidebar-link-index"
                                style={{ position: "relative", zIndex: 1 }}
                              >
                                {item.num}
                              </span>
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                <div className="sidebar-footer">
                  <p
                    style={{
                      fontSize: "0.66rem",
                      fontWeight: 700,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "#e5be73",
                    }}
                  >
                    Live Sync
                  </p>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "rgba(251, 244, 230, 0.72)",
                      marginTop: "0.28rem",
                      lineHeight: 1.45,
                    }}
                  >
                    Homepage categories and Most Selling poojas update the
                    public website immediately.
                  </p>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated route content */}
        <main className="admin-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
