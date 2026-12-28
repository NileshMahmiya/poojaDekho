import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "./BrandMark";

const NAV_LINKS = [
  { to: "/view-book", label: "Books" },
  { to: "/samagri-list", label: "Samagri List" },
  { to: "/view-pooja", label: "Book Pooja" },
  { to: "/contact-us", label: "Consult Panditji" },
  { to: "/gift-pooja", label: "Gift a Pooja" },
  { to: "/about-us", label: "About Us" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const { user, isAdmin, logout } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name) => {
    if (!name) return "PD";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
    navigate("/login");
  };

  const showAdminButton =
    isAdmin ||
    String(user?.userType || user?.role || "").toLowerCase() === "admin";

  return (
    <>
      <div className="sacred-top-rule" />
      <nav className="navbar">
        <BrandLogo tone="dark" to="/" />

        <ul className="nav-links">
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  style={{
                    color: active ? "#c46a24" : "#5a3e31",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div ref={dropdownRef} style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            title={user ? user.fullName : "Account Menu"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.55rem",
              padding: user ? "0.28rem 0.75rem 0.28rem 0.35rem" : "0.28rem",
              background: "#fffdf7",
              border: "1px solid rgba(181, 138, 59, 0.45)",
              borderRadius: "4px",
              cursor: "pointer",
              color: "#472d22",
            }}
          >
            <span
              className="profile-avatar"
              style={{ width: "32px", height: "32px", fontSize: "0.8rem" }}
            >
              {user ? getInitials(user.fullName) : "☰"}
            </span>
            {user && (
              <span style={{ fontSize: "0.84rem", fontWeight: 500, maxWidth: "130px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user.fullName}
              </span>
            )}
          </button>

          {isMenuOpen && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "50px",
                width: "240px",
                background: "#fffdf7",
                border: "1px solid rgba(181, 138, 59, 0.48)",
                borderRadius: "4px",
                boxShadow: "0 12px 32px -12px rgba(71, 45, 34, 0.22)",
                zIndex: 1000,
                overflow: "hidden",
                padding: "0.35rem 0",
              }}
            >
              {user ? (
                <>
                  <div
                    style={{
                      padding: "0.75rem 1rem",
                      borderBottom: "1px solid rgba(181, 138, 59, 0.22)",
                      background: "#f8eed8",
                    }}
                  >
                    <div style={{ color: "#472d22", fontWeight: 600, fontSize: "0.9rem" }}>
                      {user.fullName}
                    </div>
                    <div style={{ color: "#7c5e4e", fontSize: "0.76rem", wordBreak: "break-all" }}>
                      {user.email}
                    </div>
                  </div>

                  {/* Prominent Admin Panel button for administrators */}
                  {showAdminButton && (
                    <Link
                      to="/admin"
                      onClick={() => setIsMenuOpen(false)}
                      style={{
                        display: "block",
                        margin: "0.45rem 0.65rem",
                        padding: "0.6rem 0.9rem",
                        background: "#c46a24",
                        color: "#fff8e9",
                        borderRadius: "4px",
                        textDecoration: "none",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                        textAlign: "center",
                        letterSpacing: "0.03em",
                      }}
                    >
                      Admin Panel
                    </Link>
                  )}

                  <Link to="/my-profile" onClick={() => setIsMenuOpen(false)} style={dropdownItemStyle}>
                    My Profile
                  </Link>
                  <Link to="/my-bookings" onClick={() => setIsMenuOpen(false)} style={dropdownItemStyle}>
                    My Bookings
                  </Link>
                  <Link to="/change-password" onClick={() => setIsMenuOpen(false)} style={dropdownItemStyle}>
                    Change Password
                  </Link>

                  <div style={{ borderTop: "1px solid rgba(181, 138, 59, 0.22)", marginTop: "0.3rem" }}>
                    <button
                      type="button"
                      onClick={handleLogout}
                      style={{
                        ...dropdownItemStyle,
                        width: "100%",
                        textAlign: "left",
                        background: "transparent",
                        border: "none",
                        color: "#9b2c2c",
                        fontWeight: 500,
                        cursor: "pointer",
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} style={{ ...dropdownItemStyle, fontWeight: 600, color: "#c46a24" }}>
                    Sign In
                  </Link>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)} style={dropdownItemStyle}>
                    Create Account
                  </Link>
                  <Link to="/track-booking" onClick={() => setIsMenuOpen(false)} style={dropdownItemStyle}>
                    Track Booking
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

const dropdownItemStyle = {
  display: "block",
  padding: "0.62rem 1rem",
  color: "#472d22",
  textDecoration: "none",
  fontSize: "0.86rem",
};

export default Navbar;
