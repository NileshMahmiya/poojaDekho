import { useState, useEffect, useCallback } from "react";
import { Pencil, Plus, Search, Trash2, X, ShieldCheck, User } from "lucide-react";
import apiClient from "../services/apiClient";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalUsers: 0,
    totalPages: 1,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("user");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.get("/user/get-all", {
        params: { page, limit: 10, search: searchQuery.trim() },
      });
      setUsers(data?.users || []);
      if (data?.pagination) {
        setPagination({
          currentPage: data.pagination.currentPage || page,
          limit: data.pagination.limit || 10,
          totalUsers: data.pagination.totalUsers || 0,
          totalPages: data.pagination.totalPages || 1,
        });
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not load users from API."
      );
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const openAddModal = () => {
    setEditingUser(null);
    setFullName("");
    setEmail("");
    setPassword("");
    setUserType("user");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (u) => {
    setEditingUser(u);
    setFullName(u.fullName || "");
    setEmail(u.email || "");
    setPassword("");
    setUserType(u.userType || "user");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMessage("Full name and email are required.");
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
      if (editingUser) {
        await apiClient.put(`/user/update-user/${editingUser._id}`, payload);
        setSuccessMessage("User updated successfully.");
      } else {
        await apiClient.post("/user/create-user", payload);
        setSuccessMessage("User created successfully.");
      }
      setIsFormModalOpen(false);
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not save user account."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser?._id) return;
    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      await apiClient.delete(`/user/delete-user/${deletingUser._id}`);
      setSuccessMessage("User deleted successfully.");
      setDeletingUser(null);
      if (users.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchUsers();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not delete user account."
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div>
      <div className="page-title-bar">
        <div>
          <p className="page-eyebrow">Accounts</p>
          <h1>Users &amp; Admins</h1>
          <p className="page-subtitle">
            Manage registered devotees and create administrator or user accounts
            directly.
          </p>
        </div>
        <button type="button" className="btn-action" onClick={openAddModal}>
          <Plus size={16} />
          <span>Add User</span>
        </button>
      </div>

      {errorMessage && <div className="alert-banner error">{errorMessage}</div>}
      {successMessage && <div className="alert-banner success">{successMessage}</div>}

      <div className="panel-card">
        <div className="toolbar-row">
          <div className="search-box">
            <span className="search-icon">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search name or email..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <span style={{ fontSize: "0.82rem", color: "#5d5146" }}>
            Total: <strong style={{ color: "#241d18" }}>{pagination.totalUsers}</strong>
          </span>
        </div>

        {loading && users.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            No users found.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created By</th>
                  <th style={{ width: "180px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isAdmin = u.userType === "admin";
                  return (
                    <tr key={u._id}>
                      <td style={{ fontWeight: 600, color: "#241d18" }}>
                        {u.fullName}
                      </td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`status-badge ${isAdmin ? "info" : "gold"}`}>
                          {isAdmin ? <ShieldCheck size={12} /> : <User size={12} />}
                          <span>{isAdmin ? "Admin" : "User"}</span>
                        </span>
                      </td>
                      <td style={{ textTransform: "capitalize", fontSize: "0.82rem", color: "#5d5146" }}>
                        {u.createdBy || "self"}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-sm-edit"
                          onClick={() => openEditModal(u)}
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          className="btn-sm-delete"
                          onClick={() => setDeletingUser(u)}
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="pagination-bar">
            <button
              type="button"
              className="page-btn"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span style={{ fontSize: "0.82rem", color: "#5d5146" }}>
              Page {page} of {pagination.totalPages}
            </span>
            <button
              type="button"
              className="page-btn"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {isFormModalOpen && (
        <div className="modal-overlay" onClick={() => setIsFormModalOpen(false)}>
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ borderBottom: "1px solid #eadbc2", paddingBottom: "0.8rem" }}>
              <h2>{editingUser ? "Edit User" : "Add New User"}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsFormModalOpen(false)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="u-name">Full Name *</label>
                <input
                  id="u-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="u-email">Email Address *</label>
                <input
                  id="u-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="u-pass">
                  {editingUser ? "New Password (optional)" : "Password *"}
                </label>
                <input
                  id="u-pass"
                  type="password"
                  required={!editingUser}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={editingUser ? "Leave blank to keep current" : "Minimum 6 characters"}
                />
              </div>
              <div className="form-group">
                <label htmlFor="u-role">Account Role *</label>
                <select
                  id="u-role"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                >
                  <option value="user">Normal User</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "1.25rem" }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsFormModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action" disabled={actionLoading}>
                  {actionLoading ? "Saving..." : editingUser ? "Update User" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deletingUser && (
        <div className="modal-overlay" onClick={() => setDeletingUser(null)}>
          <div
            className="modal-card narrow"
            style={{ textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontSize: "1.8rem", marginBottom: "0.6rem" }}>
              Delete User?
            </h2>
            <p style={{ color: "#5d5146", fontSize: "0.88rem", marginBottom: "1.4rem" }}>
              Remove <strong>{deletingUser.fullName}</strong> ({deletingUser.email})?
              This action cannot be undone.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.65rem" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeletingUser(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-sm-delete"
                style={{ minHeight: "40px", padding: "0.5rem 1.2rem", fontSize: "0.84rem" }}
                disabled={actionLoading}
                onClick={handleConfirmDelete}
              >
                {actionLoading ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
