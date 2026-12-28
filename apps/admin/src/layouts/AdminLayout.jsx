import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  // Track open state for dropdown menus
  const [openMenus, setOpenMenus] = useState({
    samagri: false,
    pandit: false,
    pooja: false,
    books: false,
    users: false,
    mantra: false,
    bookings: false,
    inquiry: false,
  });

  const location = useLocation();

  const toggleDropdown = (menuKey) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Top Navbar */}
      <header className="admin-navbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.8rem 1.5rem" }}>
        <Link to="/admin" className="nav-brand" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className="symbol" style={{ fontSize: "1.5rem" }}>🕉️</span>
          <span className="title" style={{ fontFamily: "Cinzel, serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--gold-bright, #fbbf24)" }}>
            Divine Pooja Admin
          </span>
        </Link>

        {/* Right Action Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
          {/* Main User Website Button */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.45rem 1rem",
              background: "rgba(251, 191, 36, 0.15)",
              border: "1px solid var(--gold-border, #d4af37)",
              color: "var(--gold-bright, #fbbf24)",
              borderRadius: "20px",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--saffron-gold, #f59e0b)";
              e.currentTarget.style.color = "#2b0006";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(251, 191, 36, 0.15)";
              e.currentTarget.style.color = "var(--gold-bright, #fbbf24)";
            }}
          >
            🌐 View Public Website
          </Link>

          {/* Admin Badge */}
          <div className="admin-profile-badge" style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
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
                fontSize: "0.85rem",
              }}
            >
              AD
            </div>
            <div>
              <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#fff" }}>Acharya Administrator</div>
              <div style={{ fontSize: "0.75rem", color: "var(--gold-bright, #fbbf24)" }}>Super Admin</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Admin Layout */}
      <div className="admin-layout" style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Sidebar */}
        <aside className="sidebar" style={{ width: "260px", overflowY: "auto" }}>
          <ul className="sidebar-menu">
            {/* Dashboard Overview */}
            <li className="sidebar-item">
              <Link
                to="/admin"
                className={`sidebar-link ${location.pathname === "/admin" ? "active" : ""}`}
              >
                <span>📊 Dashboard Overview</span>
              </Link>
            </li>

            {/* 1. MANAGE BOOKINGS */}
            <li className={`sidebar-item ${openMenus.bookings ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("bookings")}>
                <span>🪔 Manage Bookings</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/Admin-bookings" className="submenu-link">
                    ✦ View All Bookings
                  </Link>
                </li>
              </ul>
            </li>

            {/* 2. MANAGE INQUIRIES */}
            <li className={`sidebar-item ${openMenus.inquiry ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("inquiry")}>
                <span>📞 Manage Inquiries</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/manage-Inquiries" className="submenu-link">
                    ✦ View Contact Inquiries
                  </Link>
                </li>
              </ul>
            </li>

            {/* 3. MANAGE USERS */}
            <li className={`sidebar-item ${openMenus.users ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("users")}>
                <span>👥 Manage Users</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/manage-users" className="submenu-link">
                    ✦ View All Devotees
                  </Link>
                </li>
              </ul>
            </li>

            {/* 4. MANAGE SAMAGRI LIST */}
            <li className={`sidebar-item ${openMenus.samagri ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("samagri")}>
                <span>🌿 Manage Samagri List</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/add-samagri-item" className="submenu-link">
                    ✦ Add List Items
                  </Link>
                </li>
                <li className="submenu-item">
                  <Link to="/admin/add-qt-type" className="submenu-link">
                    ✦ Add List Item Qty Type
                  </Link>
                </li>
                <li className="submenu-item">
                  <Link to="/admin/manage-samagri" className="submenu-link">
                    ✦ Add List / View Samagri
                  </Link>
                </li>
              </ul>
            </li>

          

            {/* 6. MANAGE POOJA */}
            <li className={`sidebar-item ${openMenus.pooja ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("pooja")}>
                <span>✨ Manage Pooja</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/add-pooja-category" className="submenu-link">
                    ✦ Add Pooja Category
                  </Link>
                </li>
                <li className="submenu-item">
                  <Link to="/admin/add-pooja" className="submenu-link">
                    ✦ Add New Pooja
                  </Link>
                </li>
              </ul>
            </li>

            {/* 7. MANAGE DAILY MANTRA */}
            <li className={`sidebar-item ${openMenus.mantra ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("mantra")}>
                <span>🕉️ Manage Mantra</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/Add-mantra" className="submenu-link">
                    ✦ Add / View Daily Mantra
                  </Link>
                </li>
              </ul>
            </li>

            {/* 8. DEVOTIONAL BOOKS */}
            <li className={`sidebar-item ${openMenus.books ? "open" : ""}`}>
              <div className="sidebar-link" onClick={() => toggleDropdown("books")}>
                <span>📖 Devotional Books</span>
                <span className="arrow">▼</span>
              </div>
              <ul className="submenu">
                <li className="submenu-item">
                  <Link to="/admin/add-book" className="submenu-link">
                    ✦ Add Devotional Book Page
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </aside>

        {/* Dynamic Route Content Area */}
        <main className="main-content" style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;