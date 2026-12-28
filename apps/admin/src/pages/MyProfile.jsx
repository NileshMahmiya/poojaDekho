import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const MyProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Edit Mode Form States
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  
  // Feedback Banners
  const [updating, setUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Load User Data on Mount
  useEffect(() => {
    loadUserFromSession();
  }, []);

  const loadUserFromSession = () => {
    const storedUser = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setFullName(parsed.fullName || "");
        setEmail(parsed.email || "");
      } catch (e) {
        console.error("Failed to parse user session");
      }
    }
    setLoading(false);
  };

  // Helper: Get Initials
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Open Edit Modal / Mode
  const handleOpenEdit = () => {
    if (user) {
      setFullName(user.fullName || "");
      setEmail(user.email || "");
    }
    setErrorMsg("");
    setSuccessMsg("");
    setIsEditing(true);
  };

  // Handle Form Submission
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!fullName.trim() || !email.trim()) {
      setErrorMsg("Full Name and Email cannot be empty.");
      return;
    }

    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      setErrorMsg("Authentication token not found. Please login again.");
      return;
    }

    setUpdating(true);

    try {
      // API Request to PUT /api/v1/user/update-user
      const response = await axios.put(
        `${API_BASE_URL}/user/update-user`,
        {
          fullName: fullName.trim(),
          email: email.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data && response.data.status) {
        const updatedUser = {
          ...user,
          fullName: response.data.user?.fullName || fullName.trim(),
          email: response.data.user?.email || email.trim(),
        };

        // Update Local State
        setUser(updatedUser);

        // Sync local storage & session storage so Navbar & App state update automatically
        if (localStorage.getItem("user")) {
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
        if (sessionStorage.getItem("user")) {
          sessionStorage.setItem("user", JSON.stringify(updatedUser));
        }

        setSuccessMsg(response.data.message || "Profile updated successfully!");
        setIsEditing(false);
      } else {
        setErrorMsg(response.data?.message || "Failed to update profile.");
      }
    } catch (err) {
      console.error("Update Profile Error:", err);
      setErrorMsg(
        err.response?.data?.message || "Something went wrong while updating your profile."
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="my-profile-page">
      <style>{`
        :root {
          --primary-maroon: #4a000b;
          --secondary-maroon: #2b0006;
          --saffron-gold: #f59e0b;
          --gold-bright: #fbbf24;
          --gold-border: #d4af37;
          --text-gold: #f3e5ab;
          --text-light: #fffdf5;
        }

        .my-profile-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #2b0006 0%, #4a000b 50%, #1a0004 100%);
          color: var(--text-light);
          font-family: 'Poppins', sans-serif;
          display: flex;
          flex-direction: column;
        }

        .mp-header {
          text-align: center;
          padding: 3.5rem 1.5rem 1.5rem 1.5rem;
        }

        .mp-header h1 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 2.3rem;
          margin-bottom: 0.5rem;
        }

        .mp-container {
          max-width: 750px;
          margin: 0 auto 5rem auto;
          width: 90%;
        }

        .mp-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 20px;
          padding: 2.5rem;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.6);
          position: relative;
        }

        /* AVATAR BANNER */
        .mp-avatar-banner {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          border-bottom: 1px dashed rgba(212, 175, 55, 0.3);
          padding-bottom: 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .mp-avatar-circle {
          width: 85px;
          height: 85px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--gold-bright), var(--saffron-gold));
          color: #2b0006;
          font-size: 2.2rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
          border: 2px solid var(--gold-bright);
        }

        .mp-user-title h2 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.6rem;
          margin: 0 0 0.2rem 0;
        }

        .mp-user-title p {
          color: var(--text-gold);
          font-size: 0.9rem;
          margin: 0;
        }

        /* DETAILS GRID */
        .mp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .mp-info-box {
          background: rgba(15, 0, 3, 0.6);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 12px;
          padding: 1.1rem;
        }

        .mp-label {
          color: var(--text-gold);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.3rem;
        }

        .mp-val {
          color: var(--text-light);
          font-size: 1rem;
          font-weight: 600;
          word-break: break-all;
        }

        /* BUTTONS */
        .mp-btn-edit {
          padding: 0.8rem 2rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, #d97706 100%);
          border: 1px solid var(--gold-bright);
          color: #2b0006;
          font-family: 'Cinzel', serif;
          font-weight: 800;
          font-size: 0.95rem;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .mp-btn-edit:hover {
          background: linear-gradient(135deg, var(--gold-bright) 0%, var(--saffron-gold) 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
        }

        /* MODAL POPUP FOR EDITING */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(5px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .modal-card {
          background: rgba(31, 2, 6, 0.98);
          border: 1px solid var(--gold-border);
          border-radius: 20px;
          max-width: 500px;
          width: 100%;
          padding: 2rem;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.9);
          position: relative;
        }

        .modal-card h3 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.5rem;
          margin-top: 0;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.2rem;
        }

        .form-group label {
          display: block;
          color: var(--gold-bright);
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 0.4rem;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          border-radius: 8px;
          color: #fff;
          font-size: 0.95rem;
          outline: none;
        }

        .form-input:focus {
          border-color: var(--gold-bright);
          box-shadow: 0 0 8px rgba(251, 191, 36, 0.3);
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1.8rem;
        }

        .btn-cancel {
          padding: 0.7rem 1.5rem;
          background: transparent;
          border: 1px solid var(--gold-border);
          color: var(--text-gold);
          border-radius: 25px;
          cursor: pointer;
        }

        .btn-save {
          padding: 0.7rem 1.8rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, #d97706 100%);
          border: 1px solid var(--gold-bright);
          color: #2b0006;
          font-weight: 800;
          border-radius: 25px;
          cursor: pointer;
        }

        /* BANNERS */
        .msg-banner {
          padding: 0.8rem 1.2rem;
          border-radius: 10px;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .msg-banner.success {
          background: rgba(74, 222, 128, 0.15);
          border: 1px solid #4ade80;
          color: #4ade80;
        }

        .msg-banner.error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid #f87171;
          color: #f87171;
        }
      `}</style>

      <Navbar />

      <header className="mp-header">
        <h1>My Account Profile</h1>
        <p>Manage your account settings and personal details</p>
      </header>

      <main className="mp-container">
        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--gold-bright)" }}>
            🪔 Loading account profile...
          </div>
        ) : !user ? (
          <div style={{ textAlign: "center", padding: "3rem", background: "rgba(31, 2, 6, 0.85)", borderRadius: "16px", border: "1px solid var(--gold-border)" }}>
            <p style={{ color: "#f87171" }}>⚠️ No active user session found. Please login to view your profile.</p>
          </div>
        ) : (
          <div className="mp-card">
            {/* SUCCESS OR ERROR BANNER */}
            {successMsg && <div className="msg-banner success">✓ {successMsg}</div>}
            {errorMsg && !isEditing && <div className="msg-banner error">⚠️ {errorMsg}</div>}

            {/* AVATAR HEADER */}
            <div className="mp-avatar-banner">
              <div className="mp-avatar-circle">
                {getInitials(user.fullName)}
              </div>
              <div className="mp-user-title">
                <h2>{user.fullName || "User Account"}</h2>
                <p>✉️ {user.email}</p>
              </div>
            </div>

            {/* DETAILS GRID */}
            <div className="mp-grid">
              <div className="mp-info-box">
                <div className="mp-label">Full Name</div>
                <div className="mp-val">{user.fullName || "N/A"}</div>
              </div>

              <div className="mp-info-box">
                <div className="mp-label">Email Address</div>
                <div className="mp-val">{user.email || "N/A"}</div>
              </div>

              <div className="mp-info-box">
                <div className="mp-label">Account Role</div>
                <div className="mp-val" style={{ textTransform: "capitalize", color: "var(--gold-bright)" }}>
                  {user.userType || user.role || "Devotee"}
                </div>
              </div>

              {user.createdAt && (
                <div className="mp-info-box">
                  <div className="mp-label">Member Since</div>
                  <div className="mp-val">
                    {new Date(user.createdAt).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* ACTION BUTTON */}
            <div style={{ textAlign: "right" }}>
              <button className="mp-btn-edit" onClick={handleOpenEdit}>
                ✏️ Edit Profile
              </button>
            </div>
          </div>
        )}
      </main>

      {/* EDIT PROFILE MODAL */}
      {isEditing && (
        <div className="modal-overlay" onClick={() => setIsEditing(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Account Profile</h3>

            {errorMsg && <div className="msg-banner error">⚠️ {errorMsg}</div>}

            <form onSubmit={handleUpdateProfile}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsEditing(false)}
                  disabled={updating}
                >
                  Cancel
                </button>

                <button type="submit" className="btn-save" disabled={updating}>
                  {updating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default MyProfile;