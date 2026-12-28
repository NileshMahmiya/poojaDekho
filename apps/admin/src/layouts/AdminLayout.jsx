import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BrandLogo, MandalaWatermark } from "../components/BrandMark";

const MENU_GROUPS = [
  {
    key: "bookings",
    label: "Bookings",
    links: [{ to: "/admin/bookings", label: "All Bookings" }],
  },
  {
    key: "inquiry",
    label: "Inquiries",
    links: [{ to: "/admin/inquiries", label: "Contact Inquiries" }],
  },
  {
    key: "users",
    label: "Devotees & Users",
    links: [{ to: "/admin/users", label: "Manage Users" }],
  },
  {
    key: "samagri",
    label: "Samagri Catalog",
    links: [
      { to: "/admin/samagri-items", label: "Samagri Items" },
      { to: "/admin/quantity-types", label: "Quantity Types" },
      { to: "/admin/manage-samagri", label: "Samagri Lists" },
    ],
  },
  {
    key: "pooja",
    label: "Pooja Catalog",
    links: [
      { to: "/admin/pooja-categories", label: "Pooja Categories" },
      { to: "/admin/poojas", label: "Pooja Packages" },
    ],
  },
  {
    key: "mantra",
    label: "Daily Mantras",
    links: [{ to: "/admin/mantras", label: "Manage Mantras" }],
  },
  {
    key: "books",
    label: "Devotional Books",
    links: [{ to: "/admin/books", label: "Manage Books" }],
  },
  {
    key: "pandits",
    label: "Panditji (Soon)",
    links: [{ to: "/admin/pandits", label: "Panditji Profiles" }],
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
    samagri: true,
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleDropdown = (menuKey) => {
    setOpenMenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const websiteUrl =
    import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff8e9",
      }}
    >
      {/* Top Heritage Hairline */}
      <div className="sacred-top-rule" />

      {/* Top Admin Navbar (Cream + Antique Gold) */}
      <header
        className="admin-navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.7rem 1.5rem",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle sidebar"
            style={{
              width: "36px",
              height: "36px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#fffdf7",
              border: "1px solid rgba(181, 138, 59, 0.45)",
              color: "#472d22",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            ☰
          </button>

          <BrandLogo tone="dark" to="/admin" badge="Admin" />
        </div>

        {/* Right Action Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
          <a
            href={websiteUrl}
            style={{
              padding: "0.42rem 0.9rem",
              background: "#fffdf7",
              border: "1px solid rgba(181, 138, 59, 0.45)",
              color: "#472d22",
              borderRadius: "4px",
              textDecoration: "none",
              fontSize: "0.8rem",
              fontWeight: 500,
            }}
          >
            Public Website
          </a>

          <Link
            to="/"
            style={{
              padding: "0.42rem 0.9rem",
              background: "#f8eed8",
              border: "1px solid rgba(181, 138, 59, 0.45)",
              color: "#472d22",
              borderRadius: "4px",
              textDecoration: "none",
              fontSize: "0.8rem",
              fontWeight: 500,
            }}
          >
            Portal View
          </Link>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              padding: "0.28rem 0.75rem 0.28rem 0.35rem",
              background: "#fffdf7",
              border: "1px solid rgba(181, 138, 59, 0.38)",
              borderRadius: "4px",
            }}
          >
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "999px",
                background: "#472d22",
                color: "#fff8e9",
                fontFamily: "Cormorant Garamond, serif",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.82rem",
              }}
            >
              {getInitials(user?.fullName)}
            </div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#472d22" }}>
                {user?.fullName || "Administrator"}
              </div>
              <div style={{ fontSize: "0.68rem", color: "#c46a24", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Administrator
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              padding: "0.44rem 0.95rem",
              background: "transparent",
              border: "1px solid rgba(155, 44, 44, 0.42)",
              color: "#9b2c2c",
              borderRadius: "4px",
              fontSize: "0.8rem",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="admin-layout">
        {sidebarOpen && (
          <aside className="sidebar" style={{ position: "relative" }}>
            <MandalaWatermark
              size={280}
              opacity={0.05}
              style={{ position: "fixed", bottom: -90, left: -90, zIndex: 0 }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <p className="sidebar-section-label">Workspace</p>
              <ul className="sidebar-menu">
                <li className="sidebar-item">
                  <Link
                    to="/admin"
                    className={`sidebar-link ${location.pathname === "/admin" ? "active" : ""}`}
                  >
                    <span>Dashboard Overview</span>
                  </Link>
                </li>
              </ul>

              <p className="sidebar-section-label" style={{ marginTop: "0.9rem" }}>
                Operations
              </p>
              <ul className="sidebar-menu">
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
            </div>
          </aside>
        )}

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
