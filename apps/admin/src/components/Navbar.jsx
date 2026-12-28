import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Read Logged-In User from localStorage / sessionStorage
  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const storedUser = localStorage.getItem("user") || sessionStorage.getItem("user");

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user session");
      }
    } else {
      setUser(null);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Helper: Get Initials from Full Name
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setUser(null);
    setIsMenuOpen(false);
    navigate("/login");
  };

  // Helper: Check if current user is an Admin
  const isAdmin = user && (user.userType === "admin" || user.role === "admin");

  return (
    <nav className="navbar" style={{ position: "relative" }}>
      <Link to="/" className="nav-brand">
        <span className="symbol">🕉️</span>
        <span className="title">Divine Pooja</span>
      </Link>

      <ul className="nav-links">
        <li><Link to="/view-book">Books</Link></li>
        <li><a href="/samagri-list">Samagri List</a></li>
        <li><Link to="/view-pooja">Book Pooja</Link></li>
        <li><Link to="/contact-us">Consult Panditji</Link></li>
        <li><Link to="/gift-pooja">Gift a Pooja</Link></li>
        <li><Link to="/about-us">About Us</Link></li>
      </ul>

      {/* PROFILE AVATAR & DROPDOWN MENU */}
      <div ref={dropdownRef} style={{ position: "relative" }}>
        <div
          className="profile-avatar"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          title={user ? user.fullName : "Account Profile"}
          style={{
            cursor: "pointer",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #d4af37, #b8860b)",
            color: "#000",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.9rem",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            userSelect: "none"
          }}
        >
          {user ? getInitials(user.fullName) : "👤"}
        </div>

        {/* DROPDOWN CONTAINER */}
        {isMenuOpen && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "50px",
              width: "220px",
              background: "var(--card-bg, #1a0004)",
              border: "1px solid var(--gold-border, rgba(212, 175, 55, 0.5))",
              borderRadius: "12px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.8)",
              zIndex: 1000,
              overflow: "hidden",
              padding: "0.5rem 0"
            }}
          >
            {user ? (
              // LOGGED IN MENU
              <>
                <div style={{ padding: "0.8rem 1rem", borderBottom: "1px solid rgba(212, 175, 55, 0.2)" }}>
                  <div style={{ color: "var(--gold-bright, #fbbf24)", fontWeight: "bold", fontSize: "0.95rem" }}>
                    {user.fullName}
                  </div>
                  <div style={{ color: "var(--text-gold, #9ca3af)", fontSize: "0.8rem", wordBreak: "break-all" }}>
                    {user.email}
                  </div>
                </div>

                {/* SHOW ADMIN PANEL LINK IF USER IS ADMIN */}
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                      ...dropdownItemStyle,
                      color: "var(--gold-bright, #fbbf24)",
                      fontWeight: "bold"
                    }}
                  >
                    🛡️ Admin Panel
                  </Link>
                )}

                <Link
                  to="/my-profile"
                  onClick={() => setIsMenuOpen(false)}
                  style={dropdownItemStyle}
                >
                  👤 My Profile
                </Link>

                <Link
                  to="/my-bookings"
                  onClick={() => setIsMenuOpen(false)}
                  style={dropdownItemStyle}
                >
                  🪔 My Bookings
                </Link>

                <Link
                  to="/change-password"
                  onClick={() => setIsMenuOpen(false)}
                  style={dropdownItemStyle}
                >
                  🔑 Change Password
                </Link>

                <div style={{ borderTop: "1px solid rgba(212, 175, 55, 0.2)", marginTop: "0.3rem" }}>
                  <button
                    onClick={handleLogout}
                    style={{
                      ...dropdownItemStyle,
                      width: "100%",
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      color: "#f87171",
                      cursor: "pointer"
                    }}
                  >
                    🚪 Logout
                  </button>
                </div>
              </>
            ) : (
              // LOGGED OUT MENU
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  style={dropdownItemStyle}
                >
                  🔑 Login
                </Link>

                <Link
                  to="/track-booking"
                  onClick={() => setIsMenuOpen(false)}
                  style={dropdownItemStyle}
                >
                  📍 Track Booking
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

// Inline Style Helper for Dropdown Items
const dropdownItemStyle = {
  display: "block",
  padding: "0.7rem 1rem",
  color: "#fff",
  textDecoration: "none",
  fontSize: "0.88rem",
  transition: "background 0.2s",
};

export default Navbar;