// src/pages/admin/ManageUsers.jsx
import React, { useState, useEffect, useCallback } from "react";

const USER_API = "http://localhost:8000/api/v1/user";

const ManageUsers = () => {
  // Data States
  const [users, setUsers] = useState([]);

  // Pagination State
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalUsers: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Modal Visibility States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingUser, setDeletingUser] = useState(null);

  // Form Field States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("user");

  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  // 1. FETCH ALL USERS (GET)
  const fetchUsers = useCallback(
    async (page = 1, search = "") => {
      setLoading(true);
      setErrorMessage("");
      try {
        const res = await fetch(
          `${USER_API}/get-all?page=${page}&limit=10&search=${encodeURIComponent(search)}`,
          {
            headers: {
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );
        const data = await res.json();

        if (res.ok) {
          const list = data.users || [];
          setUsers(list);
          if (data.pagination) {
            setPagination({
              currentPage: data.pagination.currentPage || page,
              limit: data.pagination.limit || 10,
              totalUsers: data.pagination.totalUsers || list.length,
              totalPages: data.pagination.totalPages || 1,
            });
          }
        } else {
          setUsers([]);
          setPagination((prev) => ({
            ...prev,
            currentPage: 1,
            totalUsers: 0,
            totalPages: 1,
          }));
        }
      } catch (err) {
        setErrorMessage("Could not connect to backend server.");
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  useEffect(() => {
    fetchUsers(1, searchQuery);
  }, [fetchUsers, searchQuery]);

  // Page Change Handler
  const handlePageChange = (newPage) => {
    if (
      newPage >= 1 &&
      newPage <= pagination.totalPages &&
      newPage !== pagination.currentPage
    ) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchUsers(newPage, searchQuery);
    }
  };

  // 2. ADD & EDIT MODAL HANDLERS (POST / PUT)
  const openAddModal = () => {
    setEditingUser(null);
    setFullName("");
    setEmail("");
    setPassword("");
    setUserType("user");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFullName(user.fullName || "");
    setEmail(user.email || "");
    setPassword(""); // Leave blank if password shouldn't change
    setUserType(user.userType || "user");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingUser(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMessage("Full Name and Email are required.");
      return;
    }

    if (!editingUser && !password.trim()) {
      setErrorMessage("Password is required when creating a user.");
      return;
    }

    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      userType,
      ...(password.trim() ? { password: password.trim() } : {}),
    };

    try {
      let res, data;

      if (editingUser) {
        // UPDATE (PUT)
        res = await fetch(`${USER_API}/update-user/${editingUser._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(payload),
        });
      } else {
        // CREATE (POST)
        res = await fetch(`${USER_API}/create-user`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(payload),
        });
      }

      data = await res.json();

      if (res.ok) {
        setSuccessMessage(data.message || "User operation completed successfully!");
        closeFormModal();
        fetchUsers(pagination.currentPage, searchQuery);
      } else {
        setErrorMessage(data.message || "Operation failed.");
      }
    } catch (err) {
      setErrorMessage("Network error during save operation.");
    } finally {
      setActionLoading(false);
    }
  };

  // 3. DELETE MODAL HANDLERS (DELETE)
  const openDeleteModal = (user) => {
    setDeletingUser(user);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingUser(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${USER_API}/delete-user/${deletingUser._id}`, {
        method: "DELETE",
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        if (users.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchUsers(prevPage, searchQuery);
        } else {
          fetchUsers(pagination.currentPage, searchQuery);
        }
      } else {
        setErrorMessage(data.message || "Failed to delete user.");
      }
    } catch (err) {
      setErrorMessage("Network error during deletion.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ padding: "1rem 0" }}>
      {/* ---------------- TOOLBAR ---------------- */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div
          className="panel-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          <div>
            <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.8rem" }}>
              👥 Manage Devotees & Admins
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Create, view, update roles, and manage registered devotee accounts.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Add New User
          </button>
        </div>

        <div
          className="toolbar-row"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {/* Search Box */}
          <div className="search-box" style={{ flex: 1, minWidth: "240px", maxWidth: "420px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by full name or email address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalUsers || users.length}</strong> user(s)
            </span>

            {/* List / Grid Toggle */}
            <div
              style={{
                display: "flex",
                background: "#fffdf7",
                border: "1px solid var(--gold-border)",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setViewMode("list")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "list" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "list" ? "#f8eed8" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                ☰ List
              </button>
              <button
                onClick={() => setViewMode("grid")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "grid" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "grid" ? "#f8eed8" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                ☷ Grid
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Status Alerts */}
      {successMessage && (
        <div style={{ background: "rgba(74, 222, 128, 0.15)", color: "#2f6b48", border: "1px solid #2f6b48", padding: "0.8rem 1.2rem", borderRadius: "8px", marginBottom: "1.2rem" }}>
          ✓ {successMessage}
        </div>
      )}
      {errorMessage && (
        <div style={{ background: "rgba(220, 38, 38, 0.2)", border: "1px solid var(--danger-red)", color: "#9b2c2c", padding: "0.8rem 1.2rem", borderRadius: "8px", marginBottom: "1.2rem" }}>
          ⚠️ {errorMessage}
        </div>
      )}

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="panel-card" style={{ minHeight: "400px" }}>
        {loading && users.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading registered users...
          </div>
        ) : users.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>👥</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No Users Found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Add a new user account to get started.
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Add User
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW (TABLE) */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "70px", textAlign: "center" }}>S.No</th>
                  <th>Full Name</th>
                  <th>Email Address</th>
                  <th>Role / Type</th>
                  <th>Registered Date</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((item, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const formattedDate = item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "N/A";

                  return (
                    <tr key={item._id}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        {item.fullName}
                      </td>
                      <td style={{ color: "#472d22" }}>{item.email}</td>
                      <td>
                        <span
                          style={{
                            background: item.userType === "admin" ? "rgba(239, 68, 68, 0.2)" : "rgba(74, 222, 128, 0.15)",
                            border: `1px solid ${item.userType === "admin" ? "#9b2c2c" : "#2f6b48"}`,
                            color: item.userType === "admin" ? "#9b2c2c" : "#2f6b48",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "15px",
                            fontSize: "0.78rem",
                            fontWeight: "700",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.userType || "user"}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-gold)" }}>
                        {formattedDate}
                      </td>
                      <td>
                        <button className="btn-sm-edit" onClick={() => openEditModal(item)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={() => openDeleteModal(item)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* GRID VIEW (CARDS) */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {users.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "var(--card-bg)",
                  border: "1.5px solid var(--gold-border)",
                  borderRadius: "14px",
                  padding: "1.3rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
                  transition: "transform 0.25s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, var(--gold-bright), var(--saffron-gold))",
                        color: "#f8eed8",
                        fontWeight: "800",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1rem",
                      }}
                    >
                      {item.fullName ? item.fullName.slice(0, 2).toUpperCase() : "U"}
                    </div>
                    <span
                      style={{
                        background: item.userType === "admin" ? "rgba(239, 68, 68, 0.2)" : "rgba(74, 222, 128, 0.15)",
                        border: `1px solid ${item.userType === "admin" ? "#9b2c2c" : "#2f6b48"}`,
                        color: item.userType === "admin" ? "#9b2c2c" : "#2f6b48",
                        padding: "0.15rem 0.5rem",
                        borderRadius: "12px",
                        fontSize: "0.72rem",
                        fontWeight: "700",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.userType || "user"}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.3rem" }}>
                    {item.fullName}
                  </h3>
                  <p style={{ color: "#472d22", fontSize: "0.85rem", wordBreak: "break-all", marginBottom: "0.5rem" }}>
                    ✉️ {item.email}
                  </p>
                </div>

                <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-gold)" }}>
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN") : ""}
                  </span>
                  <div style={{ display: "flex", gap: "0.4rem" }}>
                    <button className="btn-sm-edit" onClick={() => openEditModal(item)}>
                      Edit
                    </button>
                    <button className="btn-sm-delete" onClick={() => openDeleteModal(item)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION CONTROLS */}
        {pagination.totalPages > 1 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid var(--gold-border)",
                background: pagination.currentPage === 1 ? "rgba(255,255,255,0.05)" : "#fffdf7",
                color: pagination.currentPage === 1 ? "#666" : "var(--gold-bright)",
                cursor: pagination.currentPage === 1 ? "not-allowed" : "pointer",
                fontSize: "0.85rem",
              }}
            >
              Previous
            </button>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                style={{
                  padding: "0.5rem 0.9rem",
                  borderRadius: "6px",
                  border: "1px solid var(--gold-border)",
                  background: p === pagination.currentPage ? "var(--gold-bright)" : "#fffdf7",
                  color: p === pagination.currentPage ? "#f8eed8" : "var(--text-gold)",
                  fontWeight: p === pagination.currentPage ? "700" : "500",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                }}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid var(--gold-border)",
                background: pagination.currentPage === pagination.totalPages ? "rgba(255,255,255,0.05)" : "#fffdf7",
                color: pagination.currentPage === pagination.totalPages ? "#666" : "var(--gold-bright)",
                cursor: pagination.currentPage === pagination.totalPages ? "not-allowed" : "pointer",
                fontSize: "0.85rem",
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* ---------------- 1. ADD / EDIT USER MODAL ---------------- */}
      {isFormModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "1rem",
          }}
          onClick={closeFormModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "520px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>{editingUser ? "✏️ Edit User Account" : "👤 Add New User Account"}</h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label>Full Name *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label>Email Address *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                <div className="form-group">
                  <label>Password {editingUser ? "(Leave blank to keep same)" : "*"}</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={editingUser ? "••••••••" : "Enter password"}
                    required={!editingUser}
                  />
                </div>

                <div className="form-group">
                  <label>User Type / Role *</label>
                  <select
                    value={userType}
                    onChange={(e) => setUserType(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      background: "#fffdf7",
                      border: "1px solid var(--gold-border)",
                      borderRadius: "8px",
                      color: "var(--gold-bright)",
                      fontSize: "0.95rem",
                    }}
                  >
                    <option value="user" style={{ background: "#f8eed8", color: "#472d22" }}>User (Devotee)</option>
                    <option value="admin" style={{ background: "#f8eed8", color: "#472d22" }}>Admin (Administrator)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-sm-delete"
                  onClick={closeFormModal}
                  disabled={actionLoading}
                  style={{ padding: "0.65rem 1.4rem", fontSize: "0.9rem" }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action" disabled={actionLoading}>
                  {actionLoading ? "Processing..." : editingUser ? "Update User" : "+ Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 2. DELETE CONFIRMATION MODAL ---------------- */}
      {isDeleteModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "1rem",
          }}
          onClick={closeDeleteModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--danger-red)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "450px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🗑️</div>
            <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "#9b2c2c", marginBottom: "0.8rem" }}>
              Confirm Deletion
            </h2>
            <p style={{ color: "var(--text-gold)", fontSize: "0.95rem", marginBottom: "1.8rem" }}>
              Are you sure you want to delete user{" "}
              <strong style={{ color: "var(--gold-bright)" }}>"{deletingUser?.fullName}"</strong> (
              {deletingUser?.email})?
              <br />
              This will permanently revoke their access.
            </p>

            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button
                type="button"
                className="btn-sm-edit"
                onClick={closeDeleteModal}
                disabled={actionLoading}
                style={{ padding: "0.65rem 1.5rem", fontSize: "0.9rem" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={actionLoading}
                style={{
                  padding: "0.65rem 1.5rem",
                  background: "var(--danger-red)",
                  color: "#472d22",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: actionLoading ? "not-allowed" : "pointer",
                }}
              >
                {actionLoading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;