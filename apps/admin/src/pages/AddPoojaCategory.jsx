import React, { useState, useEffect, useCallback } from "react";

const API_BASE_URL = "http://localhost:8000/api/v1/poojaCategory";

const AddPoojaCategory = () => {
  // Categories & Backend Pagination State
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalCategories: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Modal Visibility States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Form Field States
  const [addFormData, setAddFormData] = useState({
    categoryName: "",
    description: "",
    showOnHomepage: false,
  });
  const [editFormData, setEditFormData] = useState({
    id: "",
    categoryName: "",
    description: "",
    showOnHomepage: false,
  });
  const [deleteItem, setDeleteItem] = useState({ id: "", name: "" });

  // 1. FETCH ALL CATEGORIES WITH BACKEND PAGINATION (GET)
  const fetchCategories = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${API_BASE_URL}/getAll-pooja-category?page=${page}&limit=10`);
      const data = await res.json();

      if (res.ok) {
        const categoryList = Array.isArray(data)
          ? data
          : data.categories || data.data || [];
        setCategories(categoryList);

        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalCategories: data.pagination.totalPoojaCategory || categoryList.length,
            totalPages: data.pagination.totalPages || 1,
          });
        } else {
          setPagination((prev) => ({
            ...prev,
            currentPage: page,
            totalCategories: categoryList.length,
            totalPages: Math.ceil(categoryList.length / 10) || 1,
          }));
        }
      } else {
        setErrorMessage(data.message || "Failed to fetch categories.");
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchCategories(1);
  }, [fetchCategories]);

  // Page change handler - Explicitly fetches the requested page number
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchCategories(newPage);
    }
  };

  // 2. CREATE NEW CATEGORY HANDLERS (POST)
  const openAddModal = () => {
    setAddFormData({ categoryName: "", description: "", showOnHomepage: false });
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setAddFormData({ categoryName: "", description: "", showOnHomepage: false });
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!addFormData.categoryName.trim() || !addFormData.description.trim()) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/create-pooja-category`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addFormData),
      });
      const data = await res.json();

      if (res.ok) {
        closeAddModal();
        fetchCategories(pagination.currentPage);
      } else {
        setErrorMessage(data.message || "Failed to create category.");
      }
    } catch (err) {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  // 3. EDIT CATEGORY HANDLERS (PUT)
  const openEditModal = (category) => {
    setEditFormData({
      id: category._id,
      categoryName: category.categoryName,
      description: category.description,
      showOnHomepage: Boolean(category.showOnHomepage),
    });
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditFormData({ id: "", categoryName: "", description: "", showOnHomepage: false });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editFormData.categoryName.trim() || !editFormData.description.trim()) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/update-pooja-category/${editFormData.id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryName: editFormData.categoryName,
          description: editFormData.description,
          showOnHomepage: Boolean(editFormData.showOnHomepage),
        }),
      });
      const data = await res.json();

      if (res.ok) {
        closeEditModal();
        fetchCategories(pagination.currentPage);
      } else {
        setErrorMessage(data.message || "Failed to update category.");
      }
    } catch (err) {
      setErrorMessage("Network error during update.");
    } finally {
      setActionLoading(false);
    }
  };

  // 4. DELETE CATEGORY HANDLERS (DELETE)
  const openDeleteModal = (id, name) => {
    setDeleteItem({ id, name });
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem({ id: "", name: "" });
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem.id) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/delete-pooja-category/${deleteItem.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        if (categories.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchCategories(prevPage);
        } else {
          fetchCategories(pagination.currentPage);
        }
      } else {
        setErrorMessage(data.message || "Failed to delete category.");
      }
    } catch (err) {
      setErrorMessage("Network error. Could not delete category.");
    } finally {
      setActionLoading(false);
    }
  };

  // Memory Search Filter
  const filteredCategories = categories.filter(
    (cat) =>
      cat.categoryName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              🪔 Manage Pooja Categories
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Organize and edit sacred ceremony classifications.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Add New Category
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
          <div className="search-box" style={{ flex: 1, minWidth: "240px", maxWidth: "400px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search category name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalCategories || filteredCategories.length}</strong> category(ies)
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

      {/* Error Alert */}
      {errorMessage && (
        <div
          style={{
            background: "rgba(220, 38, 38, 0.2)",
            border: "1px solid var(--danger-red)",
            color: "#9b2c2c",
            padding: "0.8rem 1.2rem",
            borderRadius: "8px",
            marginBottom: "1.5rem",
          }}
        >
          ⚠️ {errorMessage}
        </div>
      )}

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="panel-card" style={{ minHeight: "400px" }}>
        {loading && categories.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          /* Empty State */
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>🪔</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No categories found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Add your first pooja category to get started.
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Add Category
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW (TABLE) */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "80px", textAlign: "center" }}>S.No</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th style={{ width: "120px", textAlign: "center" }}>Homepage</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map((cat, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  return (
                    <tr key={cat._id}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        {cat.categoryName}
                      </td>
                      <td>{cat.description}</td>
                      <td style={{ textAlign: "center" }}>
                        {cat.showOnHomepage ? (
                          <span
                            style={{
                              display: "inline-block",
                              padding: "0.2rem 0.65rem",
                              borderRadius: "999px",
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              background: "rgba(196, 106, 36, 0.14)",
                              color: "var(--saffron-gold, #c46a24)",
                              border: "1px solid rgba(196, 106, 36, 0.35)",
                            }}
                          >
                            Shown
                          </span>
                        ) : (
                          <span style={{ fontSize: "0.78rem", color: "#8a7968" }}>Hidden</span>
                        )}
                      </td>
                      <td>
                        <button className="btn-sm-edit" onClick={() => openEditModal(cat)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={() => openDeleteModal(cat._id, cat.categoryName)}>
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
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {filteredCategories.map((cat) => (
              <div
                key={cat._id}
                style={{
                  background: "var(--card-bg)",
                  border: "1.5px solid var(--gold-border)",
                  borderRadius: "14px",
                  padding: "1.2rem",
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
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <div style={{ fontSize: "2rem" }}>🪔</div>
                    {cat.showOnHomepage && (
                      <span
                        style={{
                          padding: "0.18rem 0.6rem",
                          borderRadius: "999px",
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          background: "rgba(196, 106, 36, 0.14)",
                          color: "#c46a24",
                          border: "1px solid rgba(196, 106, 36, 0.35)",
                        }}
                      >
                        Homepage
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                    {cat.categoryName}
                  </h3>
                  <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", lineHeight: "1.4", marginBottom: "1rem" }}>
                    {cat.description}
                  </p>
                </div>

                <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", display: "flex", justifyContent: "flex-end", gap: "0.4rem" }}>
                  <button className="btn-sm-edit" onClick={() => openEditModal(cat)}>
                    Edit
                  </button>
                  <button className="btn-sm-delete" onClick={() => openDeleteModal(cat._id, cat.categoryName)}>
                    Delete
                  </button>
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

      {/* ---------------- 1. ADD MODAL OVERLAY ---------------- */}
      {isAddModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 2000, padding: "1rem",
          }}
          onClick={closeAddModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "16px",
              width: "100%", maxWidth: "550px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>Add New Pooja Category</h2>
              <button onClick={closeAddModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleAddSubmit}>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="addCategoryName">Category Name *</label>
                <input
                  type="text"
                  id="addCategoryName"
                  value={addFormData.categoryName}
                  onChange={(e) => setAddFormData({ ...addFormData, categoryName: e.target.value })}
                  placeholder="e.g. Griha Shanti & Vastu"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="addCategoryDesc">Description *</label>
                <textarea
                  id="addCategoryDesc"
                  rows="3"
                  value={addFormData.description}
                  onChange={(e) => setAddFormData({ ...addFormData, description: e.target.value })}
                  placeholder="Brief details about rituals covered under this category..."
                  required
                />
              </div>

              <label
                htmlFor="addShowOnHomepage"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  marginBottom: "1.8rem",
                  padding: "0.75rem 0.9rem",
                  borderRadius: "10px",
                  border: "1px solid var(--gold-border)",
                  background: "rgba(248, 238, 216, 0.55)",
                  cursor: "pointer",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "var(--gold-bright)",
                }}
              >
                <input
                  type="checkbox"
                  id="addShowOnHomepage"
                  checked={Boolean(addFormData.showOnHomepage)}
                  onChange={(e) =>
                    setAddFormData({ ...addFormData, showOnHomepage: e.target.checked })
                  }
                  style={{ width: "16px", height: "16px", accentColor: "#c46a24", cursor: "pointer" }}
                />
                <span>Display on Homepage</span>
              </label>

              <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-sm-delete"
                  onClick={closeAddModal}
                  disabled={actionLoading}
                  style={{ padding: "0.65rem 1.4rem", fontSize: "0.9rem" }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action" disabled={actionLoading}>
                  {actionLoading ? "Saving..." : "+ Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 2. EDIT MODAL OVERLAY ---------------- */}
      {isEditModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 2000, padding: "1rem",
          }}
          onClick={closeEditModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "16px",
              width: "100%", maxWidth: "550px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>✏️ Update Pooja Category</h2>
              <button onClick={closeEditModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleUpdateSubmit}>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="editCategoryName">Category Name *</label>
                <input
                  type="text"
                  id="editCategoryName"
                  value={editFormData.categoryName}
                  onChange={(e) => setEditFormData({ ...editFormData, categoryName: e.target.value })}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="editCategoryDesc">Description *</label>
                <textarea
                  id="editCategoryDesc"
                  rows="3"
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  required
                />
              </div>

              <label
                htmlFor="editShowOnHomepage"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  marginBottom: "1.8rem",
                  padding: "0.75rem 0.9rem",
                  borderRadius: "10px",
                  border: "1px solid var(--gold-border)",
                  background: "rgba(248, 238, 216, 0.55)",
                  cursor: "pointer",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "var(--gold-bright)",
                }}
              >
                <input
                  type="checkbox"
                  id="editShowOnHomepage"
                  checked={Boolean(editFormData.showOnHomepage)}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, showOnHomepage: e.target.checked })
                  }
                  style={{ width: "16px", height: "16px", accentColor: "#c46a24", cursor: "pointer" }}
                />
                <span>Display on Homepage</span>
              </label>

              <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-sm-delete"
                  onClick={closeEditModal}
                  disabled={actionLoading}
                  style={{ padding: "0.65rem 1.4rem", fontSize: "0.9rem" }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action" disabled={actionLoading}>
                  {actionLoading ? "Updating..." : "Update Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 3. DELETE CONFIRMATION MODAL OVERLAY ---------------- */}
      {isDeleteModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 2000, padding: "1rem",
          }}
          onClick={closeDeleteModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--danger-red)",
              borderRadius: "16px",
              width: "100%", maxWidth: "450px",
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
              Are you sure you want to delete <strong style={{ color: "var(--gold-bright)" }}>"{deleteItem.name}"</strong>?
              <br />
              This action cannot be undone.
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

export default AddPoojaCategory;