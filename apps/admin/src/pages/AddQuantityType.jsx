import React, { useState, useEffect, useCallback } from "react";

// API Base configuration matching app.use("/api/v1/qt-type")
const API_BASE_URL = "http://localhost:8000/api/v1/qt-type";

const AddQuantityType = () => {
  // Quantity Types & Backend Pagination State
  const [quantityTypes, setQuantityTypes] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalQuantityType: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Modal Visibility States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingType, setEditingType] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingType, setDeletingType] = useState(null);

  // Form Field States
  const [typeName, setTypeName] = useState("");
  const [quantityShortForm, setQuantityShortForm] = useState("");

  // 1. FETCH ALL QUANTITY TYPES WITH BACKEND PAGINATION (GET)
  const fetchQuantityTypes = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${API_BASE_URL}/get-all-quantity-types?page=${page}&limit=10`);
      const data = await res.json();

      if (res.ok) {
        const typeList = data.quantityTypes || [];
        setQuantityTypes(typeList);

        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalQuantityType: data.pagination.totalQuantityType || typeList.length,
            totalPages: data.pagination.totalPages || 1,
          });
        }
      } else {
        // Handle 404 No Quantity Types Found gracefully
        if (res.status === 404) {
          setQuantityTypes([]);
          setPagination((prev) => ({ ...prev, currentPage: 1, totalQuantityType: 0, totalPages: 1 }));
        } else {
          setErrorMessage(data.message || "Failed to fetch quantity types.");
        }
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuantityTypes(1);
  }, [fetchQuantityTypes]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchQuantityTypes(newPage);
    }
  };

  // 2. ADD & EDIT MODAL HANDLERS (POST / PUT - JSON Payload)
  const openAddModal = () => {
    setEditingType(null);
    setTypeName("");
    setQuantityShortForm("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (typeItem) => {
    setEditingType(typeItem);
    setTypeName(typeItem.typeName || "");
    setQuantityShortForm(typeItem.quantityShortForm || "");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingType(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!typeName.trim() || !quantityShortForm.trim()) {
      setErrorMessage("Type Name and Short Form are required.");
      return;
    }

    setActionLoading(true);
    setErrorMessage("");

    const payload = {
      typeName: typeName.trim(),
      quantityShortForm: quantityShortForm.trim(),
    };

    try {
      let res, data;
      if (editingType) {
        // UPDATE (PUT)
        res = await fetch(`${API_BASE_URL}/update-quantity-type/${editingType._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        // CREATE (POST)
        res = await fetch(`${API_BASE_URL}/create-quantity-type`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      data = await res.json();

      if (res.ok) {
        closeFormModal();
        fetchQuantityTypes(pagination.currentPage);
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
  const openDeleteModal = (typeItem) => {
    setDeletingType(typeItem);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingType(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingType) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/delete-quantity-type/${deletingType._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        if (quantityTypes.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchQuantityTypes(prevPage);
        } else {
          fetchQuantityTypes(pagination.currentPage);
        }
      } else {
        setErrorMessage(data.message || "Failed to delete quantity type.");
      }
    } catch (err) {
      setErrorMessage("Network error during deletion.");
    } finally {
      setActionLoading(false);
    }
  };

  // Client-side Memory Search Filter
  const filteredTypes = quantityTypes.filter(
    (item) =>
      item.typeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.quantityShortForm?.toLowerCase().includes(searchQuery.toLowerCase())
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
              ⚖️ Manage Quantity Types
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Configure measurement units for samagri and ritual materials.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Add New Quantity Type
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
          <div className="search-box" style={{ flex: 1, minWidth: "240px", maxWidth: "400px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search type name or short form..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalQuantityType || filteredTypes.length}</strong> unit(s)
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
        {loading && quantityTypes.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading quantity types...
          </div>
        ) : filteredTypes.length === 0 ? (
          /* Empty State */
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>⚖️</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No quantity types found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Add your first quantity measurement type to get started.
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Add Quantity Type
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW (TABLE) */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "80px", textAlign: "center" }}>S.No</th>
                  <th>Type Name</th>
                  <th>Short Form</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTypes.map((item, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  return (
                    <tr key={item._id}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        {item.typeName}
                      </td>
                      <td>
                        <span
                          style={{
                            background: "rgba(212, 175, 55, 0.15)",
                            border: "1px solid var(--gold-border)",
                            color: "var(--gold-bright)",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "4px",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                          }}
                        >
                          {item.quantityShortForm}
                        </span>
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
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {filteredTypes.map((item) => (
              <div
                key={item._id}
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
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⚖️</div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.4rem" }}>
                    {item.typeName}
                  </h3>
                  <div style={{ marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-gold)", display: "block", marginBottom: "0.2rem" }}>
                      SHORT FORM
                    </span>
                    <span
                      style={{
                        background: "rgba(212, 175, 55, 0.15)",
                        border: "1px solid var(--gold-border)",
                        color: "var(--gold-bright)",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "4px",
                        fontSize: "0.9rem",
                        fontWeight: "600",
                        display: "inline-block",
                      }}
                    >
                      {item.quantityShortForm}
                    </span>
                  </div>
                </div>

                <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", display: "flex", justifyContent: "flex-end", gap: "0.4rem" }}>
                  <button className="btn-sm-edit" onClick={() => openEditModal(item)}>
                    Edit
                  </button>
                  <button className="btn-sm-delete" onClick={() => openDeleteModal(item)}>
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

      {/* ---------------- 1. ADD / EDIT MODAL OVERLAY ---------------- */}
      {isFormModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 2000, padding: "1rem",
          }}
          onClick={closeFormModal}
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
              <h2>{editingType ? "✏️ Update Quantity Type" : "⚖️ Add New Quantity Type"}</h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="typeName">Type Name *</label>
                <input
                  type="text"
                  id="typeName"
                  value={typeName}
                  onChange={(e) => setTypeName(e.target.value)}
                  placeholder="e.g. Kilogram, Gram, Litre, Packet, Piece"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1.8rem" }}>
                <label htmlFor="quantityShortForm">Quantity Short Form *</label>
                <input
                  type="text"
                  id="quantityShortForm"
                  value={quantityShortForm}
                  onChange={(e) => setQuantityShortForm(e.target.value)}
                  placeholder="e.g. kg, g, l, pkt, pcs"
                  required
                />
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
                  {actionLoading ? "Processing..." : editingType ? "Update Type" : "+ Save Type"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 2. DELETE CONFIRMATION MODAL OVERLAY ---------------- */}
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
              Are you sure you want to delete <strong style={{ color: "var(--gold-bright)" }}>"{deletingType?.typeName}"</strong> ({deletingType?.quantityShortForm})?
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

export default AddQuantityType;