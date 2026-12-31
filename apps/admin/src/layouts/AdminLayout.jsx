import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  CalendarCheck,
  ExternalLink,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Tags,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "../components/BrandMark";

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin/bookings", label: "Bookings & Payments", icon: CalendarCheck },
  { to: "/admin/poojas", label: "Pooja Packages", icon: Flame },
  { to: "/admin/pooja-categories", label: "Pooja Categories", icon: Tags },
  { to: "/admin/inquiries", label: "Consult Inquiries", icon: MessageSquareText },
  { to: "/admin/users", label: "Users & Admins", icon: Users },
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
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const websiteUrl =
    import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

  return (
    <div className="admin-shell">
      {/* Sticky Warm Cream Top Bar */}
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <BrandLogo tone="dark" to="/admin" badge="Admin" />
        </div>

        <div className="admin-topbar-right">
          <a
            href={websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary hide-mobile"
            style={{ minHeight: "36px", padding: "0.35rem 0.9rem", fontSize: "0.78rem" }}
          >
            <span>Live Website</span>
            <ExternalLink size={13} />
          </a>

          <div className="admin-user-pill">
            <div className="admin-avatar">{getInitials(user?.fullName)}</div>
            <div className="hide-mobile" style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#241d18" }}>
                {user?.fullName || "Administrator"}
              </div>
              <div
                style={{
                  fontSize: "0.66rem",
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
        {sidebarOpen && (
          <aside className="admin-sidebar">
            <div>
              <p className="sidebar-label">Operations</p>
              <ul className="sidebar-nav">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = item.exact
                    ? location.pathname === item.to
                    : location.pathname.startsWith(item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={`sidebar-link ${active ? "active" : ""}`}
                      >
                        <Icon size={17} strokeWidth={1.85} />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="sidebar-footer">
              <p
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#e5be73",
                }}
              >
                PoojaDekho Admin
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(251, 244, 230, 0.72)",
                  marginTop: "0.25rem",
                  lineHeight: 1.45,
                }}
              >
                Changes to Homepage Categories and Most Selling poojas update
                the Next.js website immediately.
              </p>
            </div>
          </aside>
        )}

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
