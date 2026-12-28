import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MENU_GROUPS = [
  {
    key: "bookings",
    label: "🪔 Manage Bookings",
    links: [{ to: "/admin/bookings", label: "✦ View All Bookings" }],
  },
  {
    key: "inquiry",
    label: "📞 Manage Inquiries",
    links: [{ to: "/admin/inquiries", label: "✦ View Contact Inquiries" }],
  },
  {
    key: "users",
    label: "👥 Manage Users",
    links: [{ to: "/admin/users", label: "✦ View All Devotees" }],
  },
  {
    key: "samagri",
    label: "🌿 Manage Samagri",
    links: [
      { to: "/admin/samagri-items", label: "✦ Samagri Items" },
      { to: "/admin/quantity-types", label: "✦ Quantity Types" },
      { to: "/admin/manage-samagri", label: "✦ Samagri Lists" },
    ],
  },
  {
    key: "pooja",
    label: "✨ Manage Pooja",
    links: [
      { to: "/admin/pooja-categories", label: "✦ Pooja Categories" },
      { to: "/admin/poojas", label: "✦ Pooja Packages" },
    ],
  },
  {
    key: "mantra",
    label: "🕉️ Manage Mantra",
    links: [{ to: "/admin/mantras", label: "✦ Daily Mantras" }],
  },
  {
    key: "books",
    label: "📖 Devotional Books",
    links: [{ to: "/admin/books", label: "✦ Manage Books" }],
  },
  {
    key: "pandits",
    label: "🙏 Pandits (Soon)",
    links: [{ to: "/admin/pandits", label: "✦ Panditji Profiles" }],
  },
];

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "AD";
};

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [openMenus, setOpenMenus] = useState({
    bookings: true,
    pooja: true,
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleDropdown = (menuKey) => {
    setOpenMenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Top Navbar */}
      <header
        className="admin-navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.8rem 1.5rem",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle sidebar"
            style={{
              background: "transparent",
              border: "1px solid rgba(212, 175, 55, 0.45)",
              color: "var(--gold-bright, #fbbf24)",
              borderRadius: "6px",
              padding: "0.3rem 0.55rem",
              cursor: "pointer",
            }}
          >
            ☰
          </button>

          <Link
            to="/admin"
            className="nav-brand"
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <span className="symbol" style={{ fontSize: "1.4rem" }}>🪔</span>
            <span
              className="title"
              style={{
                fontFamily: "Cinzel, serif",
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--gold-bright, #fbbf24)",
              }}
            >
              PoojaDekho Admin
            </span>
          </Link>
        </div>

        {/* Right Action Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link
            to="/"
            style={{
              padding: "0.42rem 0.95rem",
              background: "rgba(251, 191, 36, 0.12)",
              border: "1px solid var(--gold-border, #d4af37)",
              color: "var(--gold-bright, #fbbf24)",
              borderRadius: "20px",
              textDecoration: "none",
              fontSize: "0.82rem",
              fontWeight: 600,
            }}
          >
            🌐 Portal
          </Link>

          <div className="admin-profile-badge" style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
            <div
              className="admin-avatar"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #d4af37, #b8860b)",
                color: "#2b0006",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.82rem",
              }}
            >
              {getInitials(user?.fullName)}
            </div>
            <div>
              <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#fff" }}>
                {user?.fullName || "Administrator"}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--gold-bright, #fbbf24)" }}>
                {user?.email || "Admin"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              padding: "0.42rem 0.9rem",
              background: "rgba(220, 38, 38, 0.16)",
              border: "1px solid rgba(248, 113, 113, 0.5)",
              color: "#fca5a5",
              borderRadius: "6px",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Admin Layout */}
      <div className="admin-layout" style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {sidebarOpen && (
          <aside className="sidebar" style={{ width: "260px", overflowY: "auto", flexShrink: 0 }}>
            <ul className="sidebar-menu">
              <li className="sidebar-item">
                <Link
                  to="/admin"
                  className={`sidebar-link ${location.pathname === "/admin" ? "active" : ""}`}
                >
                  <span>📊 Dashboard Overview</span>
                </Link>
              </li>

              {MENU_GROUPS.map((group) => {
                const hasActiveChild = group.links.some(
                  (link) => location.pathname === link.to
                );
                const isOpen = openMenus[group.key] || hasActiveChild;
                return (
                  <li
                    key={group.key}
                    className={`sidebar-item ${isOpen ? "open" : ""}`}
                  >
                    <div
                      className="sidebar-link"
                      onClick={() => toggleDropdown(group.key)}
                    >
                      <span>{group.label}</span>
                      <span className="arrow">▼</span>
                    </div>
                    <ul className="submenu">
                      {group.links.map((link) => {
                        const isActive = location.pathname === link.to;
                        return (
                          <li key={link.to} className="submenu-item">
                            <Link
                              to={link.to}
                              className={`submenu-link ${isActive ? "active" : ""}`}
                              style={
                                isActive
                                  ? { color: "var(--gold-bright, #fbbf24)", fontWeight: 600 }
                                  : undefined
                              }
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        <main className="main-content" style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
