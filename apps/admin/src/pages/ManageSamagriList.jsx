// src/pages/admin/ManageSamagriList.jsx
import React, { useState, useEffect, useCallback } from "react";

// API Endpoints
const SAMAGRI_LIST_API = "http://localhost:8000/api/v1/samagriList";
const SAMAGRI_ITEM_API = "http://localhost:8000/api/v1/samagri-item";
const QT_TYPE_API = "http://localhost:8000/api/v1/qt-type";

const ManageSamagriList = () => {
  // Data States
  const [samagriLists, setSamagriLists] = useState([]);
  const [availableItems, setAvailableItems] = useState([]);
  const [quantityTypes, setQuantityTypes] = useState([]);

  // Backend Pagination State
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalLists: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [searchQuery, setSearchQuery] = useState("");
  const [itemSearchTerms, setItemSearchTerms] = useState({}); // Per-section search query
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Modal Visibility States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingList, setEditingList] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingList, setDeletingList] = useState(null);

  // Quick Create Item Inside Form Modal
  const [isQuickItemModalOpen, setIsQuickItemModalOpen] = useState(false);
  const [targetHeaderIndex, setTargetHeaderIndex] = useState(0);
  const [newItemName, setNewItemName] = useState("");
  const [newItemQt, setNewItemQt] = useState("");
  const [newItemQtType, setNewItemQtType] = useState("");

  // Form Field States
  const [listTitle, setListTitle] = useState("");
  const [listDescription, setListDescription] = useState("");
  const [headers, setHeaders] = useState([
    { headerTitle: "General Samagri", samagriItems: [] },
  ]);

  // 1. FETCH QUANTITY TYPES
  const fetchQuantityTypes = useCallback(async () => {
    try {
      const res = await fetch(`${QT_TYPE_API}/get-all-quantity-types`);
      const data = await res.json();
      if (res.ok) {
        const typeList = Array.isArray(data)
          ? data
          : data.quantityTypes || data.data || [];
        setQuantityTypes(typeList);
        if (typeList.length > 0) {
          setNewItemQtType(typeList[0]._id);
        }
      }
    } catch (err) {
      console.error("Failed to load quantity types:", err);
    }
  }, []);

  // 2. FETCH AVAILABLE SAMAGRI ITEMS
  const fetchAllSamagriItems = useCallback(async () => {
    try {
      const res = await fetch(`${SAMAGRI_ITEM_API}/get-all-items?limit=300`);
      const data = await res.json();
      if (res.ok) {
        setAvailableItems(data.samagriItems || []);
      }
    } catch (err) {
      console.error("Failed to load items:", err);
    }
  }, []);

  // 3. FETCH SAMAGRI LISTS WITH PAGINATION (GET)
  const fetchSamagriLists = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${SAMAGRI_LIST_API}/get-all?page=${page}&limit=10`);
      const data = await res.json();

      if (res.ok && data.success) {
        const lists = data.data?.lists || [];
        setSamagriLists(lists);

        if (data.data?.pagination) {
          setPagination({
            currentPage: data.data.pagination.currentPage || page,
            limit: data.data.pagination.limit || 10,
            totalLists: data.data.pagination.totalLists || lists.length,
            totalPages: data.data.pagination.totalPages || 1,
          });
        }
      } else {
        setSamagriLists([]);
        setPagination((prev) => ({ ...prev, currentPage: 1, totalLists: 0, totalPages: 1 }));
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSamagriLists(1);
    fetchQuantityTypes();
    fetchAllSamagriItems();
  }, [fetchSamagriLists, fetchQuantityTypes, fetchAllSamagriItems]);

  // Page Change Handler
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchSamagriLists(newPage);
    }
  };

  // Client-Side Search Filter on Lists Table
  const filteredLists = samagriLists.filter((item) => {
    const q = searchQuery.toLowerCase();
    const titleMatch = item.samagriListTitle?.toLowerCase().includes(q);
    const descMatch = item.samagriListDescription?.toLowerCase().includes(q);
    return titleMatch || descMatch;
  });

  // 4. ADD & EDIT MODAL HANDLERS
  const openAddModal = () => {
    setEditingList(null);
    setListTitle("");
    setListDescription("");
    setHeaders([{ headerTitle: "General Samagri", samagriItems: [] }]);
    setItemSearchTerms({});
    setIsFormModalOpen(true);
  };

  const openEditModal = (list) => {
    setEditingList(list);
    setListTitle(list.samagriListTitle || "");
    setListDescription(list.samagriListDescription || "");

    const formattedHeaders = (list.headers || []).map((h) => ({
      headerTitle: h.headerTitle || "",
      samagriItems: (h.samagriItems || []).map((item) =>
        typeof item === "object" ? item._id : item
      ),
    }));

    setHeaders(
      formattedHeaders.length > 0
        ? formattedHeaders
        : [{ headerTitle: "General Samagri", samagriItems: [] }]
    );
    setItemSearchTerms({});
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingList(null);
  };

  // Headers in Form Builder
  const handleAddHeader = () => {
    setHeaders([...headers, { headerTitle: "", samagriItems: [] }]);
  };

  const handleRemoveHeader = (index) => {
    if (headers.length === 1) return;
    setHeaders(headers.filter((_, i) => i !== index));
  };

  const handleHeaderTitleChange = (index, value) => {
    const updated = [...headers];
    updated[index].headerTitle = value;
    setHeaders(updated);
  };

  const handleToggleItemInHeader = (headerIdx, itemId) => {
    const updated = [...headers];
    const items = updated[headerIdx].samagriItems;
    if (items.includes(itemId)) {
      updated[headerIdx].samagriItems = items.filter((id) => id !== itemId);
    } else {
      updated[headerIdx].samagriItems = [...items, itemId];
    }
    setHeaders(updated);
  };

  // Search input per section
  const handleItemSearchChange = (headerIdx, term) => {
    setItemSearchTerms((prev) => ({ ...prev, [headerIdx]: term }));
  };

  // Quick Create Samagri Item
  const handleQuickCreateItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemQt.trim() || !newItemQtType) {
      alert("Please fill all item fields");
      return;
    }

    try {
      const res = await fetch(`${SAMAGRI_ITEM_API}/create-samagri-items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemName: newItemName.trim(),
          itemQuantity: newItemQt.trim(),
          itemQtType: newItemQtType,
        }),
      });

      const data = await res.json();
      if (res.ok && data.samagriItem) {
        const created = data.samagriItem;
        setAvailableItems((prev) => [created, ...prev]);

        // Auto-select for the active header section
        const updated = [...headers];
        updated[targetHeaderIndex].samagriItems.push(created._id);
        setHeaders(updated);

        // Reset
        setNewItemName("");
        setNewItemQt("");
        setIsQuickItemModalOpen(false);
      } else {
        alert(data.message || "Failed to create item.");
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  // Submit Main Samagri List (POST / PUT) - FIXED ID PASSING
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!listTitle.trim() || !listDescription.trim()) {
      setErrorMessage("List Title and Description are required.");
      return;
    }

    setActionLoading(true);
    setErrorMessage("");

    const payload = {
      samagriListTitle: listTitle.trim(),
      samagriListDescription: listDescription.trim(),
      headers: headers.map((h) => ({
        headerTitle: h.headerTitle.trim() || "Samagri Section",
        samagriItems: h.samagriItems,
      })),
    };

    try {
      let res, data;
      if (editingList) {
        // Sends ID in URL parameter and Body to ensure 100% compatibility
        res = await fetch(`${SAMAGRI_LIST_API}/update-list/${editingList._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id: editingList._id }),
        });
      } else {
        res = await fetch(`${SAMAGRI_LIST_API}/add-list`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      data = await res.json();

      if (res.ok && (data.status || data.success)) {
        closeFormModal();
        fetchSamagriLists(pagination.currentPage);
      } else {
        setErrorMessage(data.message || "Operation failed.");
      }
    } catch (err) {
      setErrorMessage("Network error during save operation.");
    } finally {
      setActionLoading(false);
    }
  };

  // 5. DELETE MODAL HANDLERS - FIXED ID PASSING
  const openDeleteModal = (list) => {
    setDeletingList(list);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingList(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingList) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      // Sends ID via both URL param and query param for complete compatibility
      const res = await fetch(`${SAMAGRI_LIST_API}/delete-list/${deletingList._id}?id=${deletingList._id}`, {
        method: "DELETE",
      });
      
      // Fallback check if your route uses GET for delete
      let data;
      if (res.status === 404 || res.status === 405) {
        const fallbackRes = await fetch(`${SAMAGRI_LIST_API}/delete-list?id=${deletingList._id}`);
        data = await fallbackRes.json();
      } else {
        data = await res.json();
      }

      if (data && (data.success || data.status)) {
        closeDeleteModal();
        if (samagriLists.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchSamagriLists(prevPage);
        } else {
          fetchSamagriLists(pagination.currentPage);
        }
      } else {
        setErrorMessage(data?.message || "Failed to delete samagri list.");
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
            <h1 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.8rem" }}>
              🌿 Manage Sacred Samagri Lists
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Create, organize, and manage complete ritual ingredient lists and categorized sections.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Create New Samagri List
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
              placeholder="Search by list title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalLists || filteredLists.length}</strong> list(s)
            </span>

            {/* List / Grid Toggle */}
            <div
              style={{
                display: "flex",
                background: "rgba(20, 0, 4, 0.7)",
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
                  color: viewMode === "list" ? "#2b0006" : "var(--text-gold)",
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
                  color: viewMode === "grid" ? "#2b0006" : "var(--text-gold)",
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
            color: "#fca5a5",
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
        {loading && samagriLists.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading samagri lists...
          </div>
        ) : filteredLists.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>🌿</div>
            <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No samagri lists found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Create your first categorized samagri list to get started.
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Create Samagri List
            </button>
          </div>
        ) : viewMode === "list" ? (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "80px", textAlign: "center" }}>S.No</th>
                  <th>List Title</th>
                  <th>Description</th>
                  <th>Sections Included</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLists.map((item, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const totalItems = (item.headers || []).reduce(
                    (acc, h) => acc + (h.samagriItems?.length || 0),
                    0
                  );

                  return (
                    <tr key={item._id}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)", minWidth: "180px" }}>
                        {item.samagriListTitle}
                      </td>
                      <td style={{ color: "var(--text-gold)", maxWidth: "300px", fontSize: "0.85rem" }}>
                        {item.samagriListDescription}
                      </td>
                      <td>
                        <span
                          style={{
                            background: "rgba(212, 175, 55, 0.15)",
                            border: "1px solid var(--gold-border)",
                            color: "var(--gold-bright)",
                            padding: "0.2rem 0.6rem",
                            borderRadius: "4px",
                            fontSize: "0.82rem",
                            fontWeight: "600",
                          }}
                        >
                          {item.headers?.length || 0} Sections ({totalItems} Items)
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {filteredLists.map((item) => {
              const totalItems = (item.headers || []).reduce(
                (acc, h) => acc + (h.samagriItems?.length || 0),
                0
              );

              return (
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
                    <div style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>🌿</div>
                    <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.15rem", marginBottom: "0.4rem" }}>
                      {item.samagriListTitle}
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-gold)", lineHeight: "1.4", marginBottom: "1rem" }}>
                      {item.samagriListDescription}
                    </p>
                    <div style={{ marginBottom: "1rem" }}>
                      <span
                        style={{
                          background: "rgba(212, 175, 55, 0.15)",
                          border: "1px solid var(--gold-border)",
                          color: "var(--gold-bright)",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "4px",
                          fontSize: "0.78rem",
                          fontWeight: "600",
                        }}
                      >
                        {item.headers?.length || 0} Sections • {totalItems} Items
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
              );
            })}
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
                background: pagination.currentPage === 1 ? "rgba(255,255,255,0.05)" : "rgba(20, 0, 4, 0.8)",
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
                  background: p === pagination.currentPage ? "var(--gold-bright)" : "rgba(20, 0, 4, 0.8)",
                  color: p === pagination.currentPage ? "#2b0006" : "var(--text-gold)",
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
                background: pagination.currentPage === pagination.totalPages ? "rgba(255,255,255,0.05)" : "rgba(20, 0, 4, 0.8)",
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

      {/* ---------------- 1. ADD / EDIT FULL LIST MODAL ---------------- */}
      {isFormModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(5px)",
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
              width: "100%", maxWidth: "780px",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>{editingList ? "✏️ Update Samagri List" : "🌿 Create New Samagri List"}</h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label>List Title *</label>
                <input
                  type="text"
                  value={listTitle}
                  onChange={(e) => setListTitle(e.target.value)}
                  placeholder="e.g. Satyanarayan Puja Samagri List"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                <label>List Description *</label>
                <textarea
                  rows="2"
                  value={listDescription}
                  onChange={(e) => setListDescription(e.target.value)}
                  placeholder="e.g. Essential items and sacred preparations needed for the ceremony..."
                  required
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    background: "rgba(20, 0, 4, 0.8)",
                    border: "1px solid var(--gold-border)",
                    borderRadius: "8px",
                    color: "#fff",
                    outline: "none",
                  }}
                />
              </div>

              {/* Dynamic Header Sections */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.1rem", margin: 0 }}>
                  📜 Sections & Items
                </h3>
                <button
                  type="button"
                  onClick={handleAddHeader}
                  style={{
                    padding: "0.3rem 0.8rem",
                    background: "rgba(212, 175, 55, 0.15)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold-bright)",
                    borderRadius: "6px",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  + Add Section
                </button>
              </div>

              {headers.map((h, hIdx) => {
                const term = (itemSearchTerms[hIdx] || "").toLowerCase().trim();
                const filteredAvailableItems = availableItems.filter((item) => {
                  if (!term) return true;
                  const nameMatch = item.itemName?.toLowerCase().includes(term);
                  const qtMatch = item.itemQuantity?.toLowerCase().includes(term);
                  const unitMatch = item.itemQtType?.typeName?.toLowerCase().includes(term);
                  return nameMatch || qtMatch || unitMatch;
                });

                return (
                  <div
                    key={hIdx}
                    style={{
                      background: "rgba(10, 0, 3, 0.6)",
                      border: "1px solid rgba(212, 175, 55, 0.3)",
                      borderRadius: "10px",
                      padding: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.8rem", marginBottom: "0.8rem" }}>
                      <input
                        type="text"
                        value={h.headerTitle}
                        onChange={(e) => handleHeaderTitleChange(hIdx, e.target.value)}
                        placeholder="Section Title (e.g. Havan Samagri, Dry Fruits)"
                        required
                        style={{
                          flex: 1,
                          padding: "0.5rem 0.8rem",
                          background: "rgba(20, 0, 4, 0.8)",
                          border: "1px solid var(--gold-border)",
                          borderRadius: "6px",
                          color: "var(--gold-bright)",
                          fontSize: "0.85rem",
                        }}
                      />

                      {headers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveHeader(hIdx)}
                          style={{ background: "transparent", border: "none", color: "#f87171", cursor: "pointer", fontSize: "1.1rem" }}
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* LIVE ITEM SEARCH BAR FOR THIS SECTION */}
                    <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "0.6rem" }}>
                      <div style={{ position: "relative", flex: 1 }}>
                        <input
                          type="text"
                          placeholder="🔍 Search items for this section..."
                          value={itemSearchTerms[hIdx] || ""}
                          onChange={(e) => handleItemSearchChange(hIdx, e.target.value)}
                          style={{
                            width: "100%",
                            padding: "0.4rem 0.8rem",
                            background: "rgba(0, 0, 0, 0.6)",
                            border: "1px solid rgba(212, 175, 55, 0.4)",
                            borderRadius: "6px",
                            color: "#fff",
                            fontSize: "0.8rem",
                            outline: "none",
                          }}
                        />
                        {itemSearchTerms[hIdx] && (
                          <button
                            type="button"
                            onClick={() => handleItemSearchChange(hIdx, "")}
                            style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: "0.8rem" }}
                          >
                            ✕
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setTargetHeaderIndex(hIdx);
                          if (itemSearchTerms[hIdx]) {
                            setNewItemName(itemSearchTerms[hIdx]);
                          }
                          setIsQuickItemModalOpen(true);
                        }}
                        style={{
                          background: "rgba(74, 222, 128, 0.15)",
                          border: "1px solid #4ade80",
                          color: "#4ade80",
                          borderRadius: "6px",
                          padding: "0.4rem 0.7rem",
                          fontSize: "0.75rem",
                          fontWeight: "600",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                        }}
                      >
                        + Quick Add Item
                      </button>
                    </div>

                    <div style={{ fontSize: "0.75rem", color: "var(--text-gold)", marginBottom: "0.4rem" }}>
                      Selected: <strong>{h.samagriItems.length}</strong> item(s) {term && <span>(Filtered: {filteredAvailableItems.length} matches)</span>}
                    </div>

                    {/* Available Items Chips with Search */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        maxHeight: "140px",
                        overflowY: "auto",
                        background: "rgba(0, 0, 0, 0.4)",
                        padding: "0.5rem",
                        borderRadius: "6px",
                      }}
                    >
                      {filteredAvailableItems.length > 0 ? (
                        filteredAvailableItems.map((item) => {
                          const isSelected = h.samagriItems.includes(item._id);
                          return (
                            <div
                              key={item._id}
                              onClick={() => handleToggleItemInHeader(hIdx, item._id)}
                              style={{
                                padding: "0.25rem 0.6rem",
                                borderRadius: "15px",
                                fontSize: "0.75rem",
                                cursor: "pointer",
                                border: isSelected ? "1px solid var(--gold-bright)" : "1px solid rgba(212, 175, 55, 0.2)",
                                background: isSelected ? "var(--saffron-gold)" : "rgba(30, 0, 6, 0.6)",
                                color: isSelected ? "#2b0006" : "var(--text-gold)",
                                fontWeight: isSelected ? "700" : "400",
                              }}
                            >
                              {item.itemName} ({item.itemQuantity} {item.itemQtType?.quantityShortForm || ""}) {isSelected ? "✓" : "+"}
                            </div>
                          );
                        })
                      ) : (
                        <div style={{ width: "100%", textAlign: "center", padding: "0.5rem", color: "var(--text-gold)", fontSize: "0.75rem" }}>
                          No items match "{term}".{" "}
                          <button
                            type="button"
                            onClick={() => {
                              setTargetHeaderIndex(hIdx);
                              setNewItemName(term);
                              setIsQuickItemModalOpen(true);
                            }}
                            style={{ background: "transparent", border: "none", color: "var(--gold-bright)", textDecoration: "underline", cursor: "pointer", fontSize: "0.75rem" }}
                          >
                            Add "{term}" as new item
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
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
                  {actionLoading ? "Saving..." : editingList ? "Update List" : "+ Save Samagri List"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 2. QUICK ADD SAMAGRI ITEM SUB-MODAL ---------------- */}
      {isQuickItemModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0, 0, 0, 0.9)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 3000, padding: "1rem",
          }}
          onClick={() => setIsQuickItemModalOpen(false)}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "14px",
              width: "100%", maxWidth: "420px",
              padding: "1.8rem",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", margin: "0 0 1rem 0" }}>
              ✨ Add New Item to Master DB
            </h3>

            <form onSubmit={handleQuickCreateItem}>
              <div className="form-group" style={{ marginBottom: "0.8rem" }}>
                <label>Item Name *</label>
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Kapoor, Haldi"
                  required
                />
              </div>

              <div className="form-grid" style={{ marginBottom: "1.2rem" }}>
                <div className="form-group">
                  <label>Quantity *</label>
                  <input
                    type="text"
                    value={newItemQt}
                    onChange={(e) => setNewItemQt(e.target.value)}
                    placeholder="e.g. 100, 1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Unit Type *</label>
                  <select
                    value={newItemQtType}
                    onChange={(e) => setNewItemQtType(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      background: "rgba(20, 0, 4, 0.8)",
                      border: "1px solid var(--gold-border)",
                      borderRadius: "8px",
                      color: "var(--gold-bright)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {quantityTypes.map((qt) => (
                      <option key={qt._id} value={qt._id} style={{ background: "#2b0006", color: "#fff" }}>
                        {qt.typeName} ({qt.quantityShortForm})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-sm-delete"
                  onClick={() => setIsQuickItemModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action">
                  + Add & Select
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- 3. DELETE CONFIRMATION MODAL ---------------- */}
      {isDeleteModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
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
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🗑️</div>
            <h2 style={{ fontFamily: "Cinzel, serif", color: "#fca5a5", marginBottom: "0.8rem" }}>
              Confirm Deletion
            </h2>
            <p style={{ color: "var(--text-gold)", fontSize: "0.95rem", marginBottom: "1.8rem" }}>
              Are you sure you want to delete <strong style={{ color: "var(--gold-bright)" }}>"{deletingList?.samagriListTitle}"</strong>?
              <br />
              This will permanently delete this ritual list.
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
                  color: "#fff",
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

export default ManageSamagriList;