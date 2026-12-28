import React, { useState, useEffect, useCallback } from "react";

const MANTRA_API = "http://localhost:8000/api/v1/daily-mantra";

const AddMantra = () => {
  // Data States
  const [mantras, setMantras] = useState([]);

  // Backend Pagination State
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalMantras: 0,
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
  const [editingMantra, setEditingMantra] = useState(null);
  const [isBulkMode, setIsBulkMode] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingMantra, setDeletingMantra] = useState(null);

  // Form Field States
  const [singleMantraText, setSingleMantraText] = useState("");
  const [bulkMantraText, setBulkMantraText] = useState("");

  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  // 1. FETCH MANTRAS (GET with Pagination & Search)
  const fetchMantras = useCallback(async (page = 1, search = "") => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(
        `${MANTRA_API}/get-all-mantras?page=${page}&limit=10&search=${encodeURIComponent(search)}`,
        {
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );
      const data = await res.json();

      if (res.ok) {
        const list = data.mantras || [];
        setMantras(list);
        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalMantras: data.pagination.totalMantras || list.length,
            totalPages: data.pagination.totalPages || 1,
          });
        }
      } else {
        if (res.status === 404) {
          setMantras([]);
          setPagination((prev) => ({
            ...prev,
            currentPage: 1,
            totalMantras: 0,
            totalPages: 1,
          }));
        } else {
          setErrorMessage(data.message || "Failed to load mantras.");
        }
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchMantras(1, searchQuery);
  }, [fetchMantras, searchQuery]);

  // Page Change Handler
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchMantras(newPage, searchQuery);
    }
  };

  // 2. ADD & EDIT MODAL HANDLERS (POST / PUT)
  const openAddModal = (bulk = false) => {
    setEditingMantra(null);
    setIsBulkMode(bulk);
    setSingleMantraText("");
    setBulkMantraText("");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingMantra(item);
    setIsBulkMode(false);
    setSingleMantraText(item.mantra || "");
    setErrorMessage("");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingMantra(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      let res, data;

      if (editingMantra) {
        // UPDATE (PUT)
        if (!singleMantraText.trim()) {
          setErrorMessage("Mantra text is required.");
          setActionLoading(false);
          return;
        }

        res = await fetch(`${MANTRA_API}/update-mantra/${editingMantra._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ mantra: singleMantraText.trim() }),
        });
      } else if (isBulkMode) {
        // BULK CREATE (POST with Array)
        const lines = bulkMantraText
          .split("\n")
          .map((l) => l.trim())
          .filter((l) => l.length > 0);

        if (lines.length === 0) {
          setErrorMessage("Please enter at least one mantra.");
          setActionLoading(false);
          return;
        }

        res = await fetch(`${MANTRA_API}/create-mantra`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ mantra: lines }),
        });
      } else {
        // SINGLE CREATE (POST)
        if (!singleMantraText.trim()) {
          setErrorMessage("Mantra text is required.");
          setActionLoading(false);
          return;
        }

        res = await fetch(`${MANTRA_API}/create-mantra`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ mantra: singleMantraText.trim() }),
        });
      }

      data = await res.json();

      if (res.ok) {
        setSuccessMessage(data.message || "Mantra saved successfully!");
        closeFormModal();
        fetchMantras(pagination.currentPage, searchQuery);
      } else {
        setErrorMessage(data.message || "Failed to save mantra.");
      }
    } catch (err) {
      setErrorMessage("Network error during save operation.");
    } finally {
      setActionLoading(false);
    }
  };

  // 3. DELETE MODAL HANDLERS (DELETE)
  const openDeleteModal = (item) => {
    setDeletingMantra(item);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingMantra(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingMantra) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${MANTRA_API}/delete-mantra/${deletingMantra._id}`, {
        method: "DELETE",
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        if (mantras.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchMantras(prevPage, searchQuery);
        } else {
          fetchMantras(pagination.currentPage, searchQuery);
        }
      } else {
        setErrorMessage(data.message || "Failed to delete mantra.");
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
              🕉️ Manage Daily Mantras
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Add, organize, and update sacred chants and daily shlokas for devotees.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
            <button
              className="btn-action"
              onClick={() => openAddModal(true)}
              style={{ background: "rgba(212, 175, 55, 0.2)", border: "1px solid var(--gold-border)", color: "var(--gold-bright)" }}
            >
              📑 Bulk Add Mantras
            </button>
            <button className="btn-action" onClick={() => openAddModal(false)}>
              + Add Single Mantra
            </button>
          </div>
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
              placeholder="Search by mantra chant keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalMantras || mantras.length}</strong> mantra(s)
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
        {loading && mantras.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading sacred mantras...
          </div>
        ) : mantras.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>🕉️</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No Mantras Found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Add your first sacred daily mantra to inspire devotees.
            </p>
            <button className="btn-action" onClick={() => openAddModal(false)}>
              + Add Daily Mantra
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW (TABLE) */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "80px", textAlign: "center" }}>S.No</th>
                  <th>Sacred Mantra Text</th>
                  <th style={{ width: "150px" }}>Added Date</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mantras.map((item, idx) => {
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
                      <td style={{ fontWeight: 500, color: "#472d22", fontSize: "0.95rem", lineHeight: "1.6" }}>
                        {item.mantra}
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
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {mantras.map((item) => (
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
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🕉️</div>
                  <p style={{ color: "#472d22", fontSize: "0.95rem", lineHeight: "1.6", fontWeight: "500", marginBottom: "1rem" }}>
                    "{item.mantra}"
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

      {/* ---------------- 1. ADD / EDIT MANTRA MODAL ---------------- */}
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
              width: "100%", maxWidth: "560px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>
                {editingMantra
                  ? "✏️ Edit Sacred Mantra"
                  : isBulkMode
                  ? "📑 Bulk Add Mantras"
                  : "🕉️ Add Daily Mantra"}
              </h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {isBulkMode ? (
                <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="bulkMantra">Enter Multiple Mantras (One per line) *</label>
                  <textarea
                    id="bulkMantra"
                    rows="6"
                    value={bulkMantraText}
                    onChange={(e) => setBulkMantraText(e.target.value)}
                    placeholder={`ॐ नमः शिवाय\nॐ गं गणपतये नमः\nहरे कृष्ण हरे राम`}
                    required
                    style={{
                      width: "100%",
                      padding: "0.8rem",
                      background: "#fffdf7",
                      border: "1px solid var(--gold-border)",
                      borderRadius: "8px",
                      color: "#472d22",
                      fontSize: "0.95rem",
                      lineHeight: "1.6",
                      outline: "none",
                    }}
                  />
                  <span style={{ fontSize: "0.75rem", color: "var(--text-gold)", marginTop: "0.3rem", display: "block" }}>
                    Each line will be saved as an independent daily chant.
                  </span>
                </div>
              ) : (
                <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="singleMantra">Mantra Chant Text *</label>
                  <textarea
                    id="singleMantra"
                    rows="3"
                    value={singleMantraText}
                    onChange={(e) => setSingleMantraText(e.target.value)}
                    placeholder="e.g. ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥"
                    required
                    style={{
                      width: "100%",
                      padding: "0.8rem",
                      background: "#fffdf7",
                      border: "1px solid var(--gold-border)",
                      borderRadius: "8px",
                      color: "#472d22",
                      fontSize: "0.95rem",
                      lineHeight: "1.6",
                      outline: "none",
                    }}
                  />
                </div>
              )}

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
                  {actionLoading ? "Processing..." : editingMantra ? "Update Mantra" : isBulkMode ? "Save All Mantras" : "+ Save Mantra"}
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
              Are you sure you want to delete this mantra:
              <br />
              <strong style={{ color: "var(--gold-bright)", display: "block", marginTop: "0.5rem" }}>
                "{deletingMantra?.mantra}"
              </strong>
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

export default AddMantra;