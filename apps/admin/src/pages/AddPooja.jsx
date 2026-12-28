import React, { useState, useEffect, useCallback, useRef } from "react";

// API & Server Configuration
const API_BASE_URL = "http://localhost:8000/api/v1/pooja-details";
const CATEGORY_API_URL = "http://localhost:8000/api/v1/poojaCategory";
const SERVER_URL = "http://localhost:8000";

// Fallback SVG image in case an image is missing or fails to load
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='140' viewBox='0 0 100 140'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>🕉️ No Image</text></svg>";

/**
 * Converts relative backend file paths into absolute frontend URLs
 */
const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

const AddPooja = () => {
  // Data States
  const [poojas, setPoojas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalPoojas: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Modal Visibility States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingPooja, setEditingPooja] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingPooja, setDeletingPooja] = useState(null);

  // Admin View Details Modal State (Read-only)
  const [viewingPooja, setViewingPooja] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // Notification Modal State (For Backend Messages)
  const [feedbackModal, setFeedbackModal] = useState({
    isOpen: false,
    type: "info", // "success" | "error" | "info"
    title: "",
    message: "",
  });

  // Form Fields State
  const [title, setTitle] = useState("");
  const [poojaDescription, setPoojaDescription] = useState("");
  const [price, setPrice] = useState("");
  const [poojaCategory, setPoojaCategory] = useState(""); // Selected Category ID
  const [isMostSelling, setIsMostSelling] = useState(false);

  // Custom Searchable Dropdown States
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [categorySearchQuery, setCategorySearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Files State
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [photoFiles, setPhotoFiles] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);

  // Helper function to show styled Feedback Modal
  const showFeedback = (type, title, message) => {
    setFeedbackModal({
      isOpen: true,
      type,
      title,
      message,
    });
  };

  const closeFeedback = () => {
    setFeedbackModal({ isOpen: false, type: "info", title: "", message: "" });
  };

  // Close custom dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 1. FETCH ALL POOJAS WITH BACKEND PAGINATION & SEARCH (GET)
  const fetchPoojas = useCallback(async (page = 1, search = "") => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/get-all-poojas?page=${page}&limit=10&search=${encodeURIComponent(search)}`
      );
      const data = await res.json();

      if (res.ok) {
        setPoojas(data.poojas || []);
        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalPoojas: data.pagination.totalPoojas || 0,
            totalPages: data.pagination.totalPages || 1,
          });
        }
      } else {
        if (res.status === 404) {
          setPoojas([]);
          setPagination((prev) => ({ ...prev, currentPage: page, totalPoojas: 0, totalPages: 1 }));
        } else {
          showFeedback("error", "Error Fetching Poojas", data.message || "Failed to fetch poojas.");
        }
      }
    } catch (err) {
      showFeedback("error", "Connection Error", "Could not connect to the backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. FETCH POOJA CATEGORIES FOR CUSTOM DROPDOWN (GET)
  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${CATEGORY_API_URL}/getAll-pooja-category`);
      const data = await res.json();
      if (res.ok) {
        const catList = Array.isArray(data)
          ? data
          : data.categories || data.data || [];
        setCategories(catList);
      }
    } catch (err) {
      console.log("Error loading pooja categories", err);
    }
  }, []);

  useEffect(() => {
    fetchPoojas(1, searchQuery);
    fetchCategories();
  }, [fetchPoojas, fetchCategories]);

  // Debounced search trigger for toolbar search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPoojas(1, searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchPoojas]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchPoojas(newPage, searchQuery);
    }
  };

  // File Change Handlers
  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const handlePhotosChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setPhotoFiles(files);
      const previews = files.map((f) => URL.createObjectURL(f));
      setPhotoPreviews(previews);
    }
  };

  // Admin View Details Handlers
  const openDetailsModal = (pooja) => {
    setViewingPooja(pooja);
    setIsDetailsModalOpen(true);
  };

  const closeDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setViewingPooja(null);
  };

  // 3. ADD & EDIT MODAL HANDLERS (POST / PUT - FormData)
  const openAddModal = () => {
    setEditingPooja(null);
    setTitle("");
    setPoojaDescription("");
    setPrice("");
    setPoojaCategory("");
    setIsMostSelling(false);
    setCategorySearchQuery("");
    setThumbnailFile(null);
    setThumbnailPreview("");
    setPhotoFiles([]);
    setPhotoPreviews([]);
    setIsFormModalOpen(true);
  };

  const openEditModal = (e, pooja) => {
    e.stopPropagation();
    setEditingPooja(pooja);
    setTitle(pooja.title || "");
    setPoojaDescription(pooja.poojaDescription || "");
    setPrice(pooja.price || "");
    setPoojaCategory(pooja.poojaCategory?._id || pooja.poojaCategory || "");
    setIsMostSelling(Boolean(pooja.isMostSelling));
    setCategorySearchQuery("");

    // Thumbnail Preview
    setThumbnailFile(null);
    setThumbnailPreview(getMediaUrl(pooja.poojaThumbnail));

    // Multiple Photos Previews
    setPhotoFiles([]);
    if (pooja.poojaPhotos && pooja.poojaPhotos.length > 0) {
      setPhotoPreviews(pooja.poojaPhotos.map((path) => getMediaUrl(path)));
    } else {
      setPhotoPreviews([]);
    }

    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingPooja(null);
    setIsCategoryDropdownOpen(false);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !poojaDescription.trim() || !price.trim() || !poojaCategory) {
      showFeedback("error", "Validation Error", "Title, description, price, and pooja category are required.");
      return;
    }

    if (!editingPooja && (!thumbnailFile || photoFiles.length === 0)) {
      showFeedback("error", "Validation Error", "Pooja thumbnail and at least one photo are required.");
      return;
    }

    setActionLoading(true);

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("poojaDescription", poojaDescription.trim());
    formData.append("price", price.trim());
    formData.append("poojaCategory", poojaCategory);
    formData.append("isMostSelling", String(isMostSelling));

    if (thumbnailFile) {
      formData.append("poojaThumbnail", thumbnailFile);
    }

    if (photoFiles.length > 0) {
      photoFiles.forEach((file) => {
        formData.append("poojaPhotos", file);
      });
    }

    try {
      let res, data;
      if (editingPooja) {
        // UPDATE (PUT)
        res = await fetch(`${API_BASE_URL}/update-pooja/${editingPooja._id}`, {
          method: "PUT",
          body: formData,
        });
      } else {
        // CREATE (POST)
        res = await fetch(`${API_BASE_URL}/create-pooja`, {
          method: "POST",
          body: formData,
        });
      }

      data = await res.json();

      if (res.ok) {
        closeFormModal();
        showFeedback("success", "Success", data.message || "Operation completed successfully.");
        fetchPoojas(pagination.currentPage, searchQuery);
      } else {
        showFeedback("error", "Action Failed", data.message || "Failed to process request.");
      }
    } catch (err) {
      showFeedback("error", "Network Error", "An error occurred while saving pooja details.");
    } finally {
      setActionLoading(false);
    }
  };

  // 4. DELETE MODAL HANDLERS (DELETE)
  const openDeleteModal = (e, pooja) => {
    e.stopPropagation();
    setDeletingPooja(pooja);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingPooja(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingPooja) return;

    setActionLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/delete-pooja/${deletingPooja._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        showFeedback("success", "Deleted Successfully", data.message || "Pooja deleted successfully.");

        if (poojas.length === 1 && pagination.currentPage > 1) {
          const prevPage = pagination.currentPage - 1;
          setPagination((prev) => ({ ...prev, currentPage: prevPage }));
          fetchPoojas(prevPage, searchQuery);
        } else {
          fetchPoojas(pagination.currentPage, searchQuery);
        }
      } else {
        showFeedback("error", "Delete Failed", data.message || "Failed to delete pooja.");
      }
    } catch (err) {
      showFeedback("error", "Network Error", "Could not delete pooja details.");
    } finally {
      setActionLoading(false);
    }
  };

  // Custom Dropdown Filtering (Max 6 listings visible with scrollbar)
  const filteredCategoriesForDropdown = categories.filter((cat) =>
    cat.categoryName?.toLowerCase().includes(categorySearchQuery.toLowerCase())
  );

  const selectedCategoryObject = categories.find((c) => c._id === poojaCategory);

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
              🪔 Manage Pooja Details
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Create, view, and organize sacred ritual offerings and pricing.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Add New Pooja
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
              placeholder="Search by pooja title, description, or price..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalPoojas}</strong> pooja(s)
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
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- MAIN CONTENT PANEL ---------------- */}
      <div className="panel-card" style={{ minHeight: "400px" }}>
        {loading && poojas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading poojas...
          </div>
        ) : poojas.length === 0 ? (
          /* Empty State */
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>🪔</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No Poojas Found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              {searchQuery ? "No matching poojas found for your search query." : "Add your first sacred pooja offering to get started."}
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Add Pooja
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* ---------------- LIST VIEW (TABLE) ---------------- */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "60px", textAlign: "center" }}>S.No</th>
                  <th style={{ width: "70px" }}>Thumbnail</th>
                  <th>Pooja Title</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>Description</th>
                  <th style={{ width: "80px" }}>Photos</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {poojas.map((pooja, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const thumbUrl = getMediaUrl(pooja.poojaThumbnail);

                  return (
                    <tr
                      key={pooja._id}
                      style={{ cursor: "pointer" }}
                      onClick={() => openDetailsModal(pooja)}
                    >
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td>
                        <div
                          style={{
                            width: "48px",
                            height: "48px",
                            background: "#fffdf7",
                            borderRadius: "6px",
                            border: "1px solid var(--gold-border)",
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <img
                            src={thumbUrl || FALLBACK_IMAGE}
                            alt={pooja.title}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_IMAGE;
                            }}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </div>
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        <div>{pooja.title}</div>
                        {pooja.isMostSelling && (
                          <span
                            style={{
                              display: "inline-block",
                              marginTop: "0.25rem",
                              padding: "0.1rem 0.45rem",
                              fontSize: "0.66rem",
                              fontWeight: 600,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              borderRadius: "3px",
                              background: "#f6e9ce",
                              border: "1px solid #b58a3b",
                              color: "#6e241c",
                            }}
                          >
                            Most Selling
                          </span>
                        )}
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
                          {pooja.poojaCategory?.categoryName || "N/A"}
                        </span>
                      </td>
                      <td style={{ fontWeight: "700", color: "#2f6b48" }}>
                        ₹{pooja.price}
                      </td>
                      <td style={{ maxWidth: "250px", whiteSpace: "normal", wordBreak: "break-word" }}>
                        {pooja.poojaDescription}
                      </td>
                      <td style={{ textAlign: "center", color: "var(--text-gold)" }}>
                        🖼️ {pooja.poojaPhotos?.length || 0}
                      </td>
                      <td>
                        <button className="btn-sm-edit" onClick={(e) => openEditModal(e, pooja)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={(e) => openDeleteModal(e, pooja)}>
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
          /* ---------------- GRID VIEW (CARDS) ---------------- */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {poojas.map((pooja) => {
              const thumbUrl = getMediaUrl(pooja.poojaThumbnail);

              return (
                <div
                  key={pooja._id}
                  onClick={() => openDetailsModal(pooja)}
                  style={{
                    background: "var(--card-bg)",
                    border: "1.5px solid var(--gold-border)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
                    transition: "transform 0.25s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ height: "180px", background: "#fffdf7", overflow: "hidden", position: "relative" }}>
                    <img
                      src={thumbUrl || FALLBACK_IMAGE}
                      alt={pooja.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: "rgba(71, 45, 34, 0.42)",
                        color: "var(--gold-bright)",
                        border: "1px solid var(--gold-border)",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "6px",
                        fontSize: "0.8rem",
                        fontWeight: "600",
                      }}
                    >
                      ₹{pooja.price}
                    </span>
                  </div>

                  <div style={{ padding: "1.2rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ marginBottom: "0.4rem" }}>
                        <span
                          style={{
                            background: "rgba(212, 175, 55, 0.15)",
                            color: "var(--gold-bright)",
                            padding: "0.15rem 0.5rem",
                            borderRadius: "4px",
                            fontSize: "0.75rem",
                            fontWeight: "600",
                          }}
                        >
                          {pooja.poojaCategory?.categoryName || "Uncategorized"}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                        {pooja.title}
                      </h3>
                      <p
                        style={{
                          color: "var(--text-gold)",
                          fontSize: "0.85rem",
                          lineHeight: "1.4",
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          marginBottom: "1rem",
                        }}
                      >
                        {pooja.poojaDescription}
                      </p>
                    </div>

                    <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-gold)" }}>
                        🖼️ {pooja.poojaPhotos?.length || 0} Photos
                      </span>
                      <div>
                        <button className="btn-sm-edit" onClick={(e) => openEditModal(e, pooja)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={(e) => openDeleteModal(e, pooja)}>
                          Delete
                        </button>
                      </div>
                    </div>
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

      {/* ---------------- ADMIN READ-ONLY DETAILS MODAL ---------------- */}
      {isDetailsModalOpen && viewingPooja && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 2500, padding: "1rem",
          }}
          onClick={closeDetailsModal}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "16px",
              width: "100%", maxWidth: "700px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <span
                style={{
                  background: "rgba(212, 175, 55, 0.15)",
                  color: "var(--gold-bright)",
                  border: "1px solid var(--gold-border)",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                }}
              >
                🪔 {viewingPooja.poojaCategory?.categoryName || "Uncategorized"}
              </span>
              <button
                onClick={closeDetailsModal}
                style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.4rem", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.8rem", marginBottom: "0.5rem" }}>
              {viewingPooja.title}
            </h2>

            <div style={{ fontSize: "1.4rem", fontWeight: "700", color: "#2f6b48", marginBottom: "1.5rem" }}>
              Price: ₹{viewingPooja.price}
            </div>

            {/* Thumbnail Preview */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-gold)", display: "block", marginBottom: "0.4rem" }}>
                Main Thumbnail Image:
              </label>
              <div style={{ height: "200px", background: "#fffdf7", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--gold-border)" }}>
                <img
                  src={getMediaUrl(viewingPooja.poojaThumbnail) || FALLBACK_IMAGE}
                  alt={viewingPooja.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ fontSize: "0.85rem", color: "var(--text-gold)", display: "block", marginBottom: "0.4rem" }}>
                Description:
              </label>
              <p style={{ color: "#472d22", fontSize: "0.95rem", lineHeight: "1.6", background: "#fffdf7", padding: "1rem", borderRadius: "8px", border: "1px solid var(--gold-border)", whiteSpace: "pre-line" }}>
                {viewingPooja.poojaDescription}
              </p>
            </div>

            {/* Category Information */}
            {viewingPooja.poojaCategory?.description && (
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--text-gold)", display: "block", marginBottom: "0.4rem" }}>
                  Category Details:
                </label>
                <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", lineHeight: "1.5", background: "#fffdf7", padding: "0.8rem", borderRadius: "8px", border: "1px dashed var(--gold-border)" }}>
                  {viewingPooja.poojaCategory.description}
                </p>
              </div>
            )}

            {/* Photo Gallery Grid */}
            {viewingPooja.poojaPhotos && viewingPooja.poojaPhotos.length > 0 && (
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--text-gold)", display: "block", marginBottom: "0.6rem" }}>
                  Gallery Photos ({viewingPooja.poojaPhotos.length}):
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "0.6rem" }}>
                  {viewingPooja.poojaPhotos.map((photoPath, idx) => (
                    <div key={idx} style={{ height: "90px", borderRadius: "6px", overflow: "hidden", border: "1px solid var(--gold-border)", background: "#fffdf7" }}>
                      <img
                        src={getMediaUrl(photoPath)}
                        alt={`Gallery ${idx + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.8rem", borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "1rem" }}>
              <button
                type="button"
                className="btn-sm-edit"
                onClick={(e) => {
                  closeDetailsModal();
                  openEditModal(e, viewingPooja);
                }}
                style={{ padding: "0.6rem 1.4rem", fontSize: "0.9rem" }}
              >
                Edit Pooja
              </button>
              <button
                type="button"
                className="btn-action"
                onClick={closeDetailsModal}
                style={{ padding: "0.6rem 1.4rem", fontSize: "0.9rem" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
              width: "100%", maxWidth: "600px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>{editingPooja ? "✏️ Update Pooja Details" : "🪔 Add New Pooja Offering"}</h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {/* Title & Price Grid */}
              <div className="form-grid" style={{ marginBottom: "1.2rem" }}>
                <div className="form-group">
                  <label htmlFor="poojaTitle">Pooja Title *</label>
                  <input
                    type="text"
                    id="poojaTitle"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Mahamrityunjay Jaap"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="poojaPrice">Price (₹) *</label>
                  <input
                    type="text"
                    id="poojaPrice"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 5100"
                    required
                  />
                </div>
              </div>

              {/* Most Selling Toggle */}
              <div
                style={{
                  marginBottom: "1.2rem",
                  padding: "0.85rem 1rem",
                  borderRadius: "6px",
                  background: isMostSelling ? "#f6e9ce" : "#fffdf7",
                  border: `1px solid ${isMostSelling ? "#b58a3b" : "rgba(181, 138, 59, 0.35)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#472d22" }}>
                    Mark as Most Selling Pooja
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#7c5e4e" }}>
                    Featured in the animated Most-Selling carousel on the public homepage.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMostSelling((prev) => !prev)}
                  style={{
                    padding: "0.45rem 0.95rem",
                    borderRadius: "4px",
                    border: "1px solid #b58a3b",
                    background: isMostSelling ? "#c46a24" : "#fffdf7",
                    color: isMostSelling ? "#fff8e9" : "#472d22",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {isMostSelling ? "Featured" : "Mark Featured"}
                </button>
              </div>

              {/* CUSTOM SEARCHABLE POOJA CATEGORY DROPDOWN */}
              <div className="form-group" style={{ marginBottom: "1.2rem", position: "relative" }} ref={dropdownRef}>
                <label>Pooja Category *</label>
                
                {/* Trigger Button */}
                <div
                  onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    background: "#fffdf7",
                    border: "1px solid var(--gold-border)",
                    borderRadius: "8px",
                    color: selectedCategoryObject ? "var(--gold-bright)" : "#9c8b72",
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{selectedCategoryObject ? selectedCategoryObject.categoryName : "-- Select Pooja Category --"}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--gold-border)" }}>{isCategoryDropdownOpen ? "▲" : "▼"}</span>
                </div>

                {/* Searchable Options Menu (Max 6 listings visible) */}
                {isCategoryDropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%", left: 0, right: 0,
                      marginTop: "0.4rem",
                      background: "#1f0005",
                      border: "1.5px solid var(--gold-border)",
                      borderRadius: "8px",
                      boxShadow: "0 10px 30px rgba(71, 45, 34, 0.42)",
                      zIndex: 3000,
                      padding: "0.5rem",
                    }}
                  >
                    {/* Search Input Inside Dropdown */}
                    <input
                      type="text"
                      placeholder="🔍 Search category..."
                      value={categorySearchQuery}
                      onChange={(e) => setCategorySearchQuery(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "0.5rem 0.75rem",
                        background: "rgba(71, 45, 34, 0.42)",
                        border: "1px solid var(--gold-border)",
                        borderRadius: "6px",
                        color: "#472d22",
                        fontSize: "0.85rem",
                        marginBottom: "0.5rem",
                        outline: "none",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />

                    {/* Scrollable Container Max Height Set to Show ~6 Items */}
                    <div
                      style={{
                        maxHeight: "210px",
                        overflowY: "auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.2rem",
                      }}
                    >
                      {filteredCategoriesForDropdown.length === 0 ? (
                        <div style={{ padding: "0.6rem", color: "#9c8b72", fontSize: "0.85rem", textAlign: "center" }}>
                          No categories match search
                        </div>
                      ) : (
                        filteredCategoriesForDropdown.map((cat) => (
                          <div
                            key={cat._id}
                            onClick={() => {
                              setPoojaCategory(cat._id);
                              setIsCategoryDropdownOpen(false);
                            }}
                            style={{
                              padding: "0.6rem 0.8rem",
                              borderRadius: "6px",
                              background: poojaCategory === cat._id ? "var(--saffron-gold)" : "transparent",
                              color: poojaCategory === cat._id ? "#f8eed8" : "var(--text-gold)",
                              fontWeight: poojaCategory === cat._id ? "700" : "500",
                              cursor: "pointer",
                              fontSize: "0.9rem",
                              transition: "background 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              if (poojaCategory !== cat._id) e.currentTarget.style.background = "rgba(212, 175, 55, 0.15)";
                            }}
                            onMouseLeave={(e) => {
                              if (poojaCategory !== cat._id) e.currentTarget.style.background = "transparent";
                            }}
                          >
                            {cat.categoryName}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="poojaDesc">Description *</label>
                <textarea
                  id="poojaDesc"
                  rows="3"
                  value={poojaDescription}
                  onChange={(e) => setPoojaDescription(e.target.value)}
                  placeholder="Detailed explanation of rituals, mantras, and benefits..."
                  required
                />
              </div>

              {/* File Inputs Grid */}
              <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                {/* Thumbnail File & Preview */}
                <div className="form-group">
                  <label htmlFor="thumbnailInput">
                    Pooja Thumbnail Image {editingPooja ? "(Optional)" : "*"}
                  </label>
                  <input
                    type="file"
                    id="thumbnailInput"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    required={!editingPooja}
                  />

                  {thumbnailPreview && (
                    <div
                      style={{
                        marginTop: "0.8rem",
                        width: "100%",
                        height: "120px",
                        background: "#fffdf7",
                        border: "1px solid var(--gold-border)",
                        borderRadius: "8px",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "4px",
                      }}
                    >
                      <img
                        src={thumbnailPreview}
                        alt="Thumbnail Preview"
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    </div>
                  )}
                </div>

                {/* Multiple Photos & Previews */}
                <div className="form-group">
                  <label htmlFor="photosInput">
                    Pooja Photos (Gallery) {editingPooja ? "(Optional)" : "*"}
                  </label>
                  <input
                    type="file"
                    id="photosInput"
                    accept="image/*"
                    multiple
                    onChange={handlePhotosChange}
                    required={!editingPooja}
                  />

                  {photoPreviews.length > 0 && (
                    <div
                      style={{
                        marginTop: "0.8rem",
                        display: "flex",
                        gap: "0.4rem",
                        overflowX: "auto",
                        padding: "4px",
                        background: "#fffdf7",
                        border: "1px solid var(--gold-border)",
                        borderRadius: "8px",
                        height: "120px",
                        alignItems: "center",
                      }}
                    >
                      {photoPreviews.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt={`Photo Preview ${idx + 1}`}
                          style={{ width: "80px", height: "100px", objectFit: "cover", borderRadius: "4px", border: "1px solid var(--gold-border)" }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Form Buttons */}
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
                  {actionLoading ? "Processing..." : editingPooja ? "Update Pooja" : "+ Save Pooja"}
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
              Are you sure you want to delete <strong style={{ color: "var(--gold-bright)" }}>"{deletingPooja?.title}"</strong>?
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

      {/* ---------------- 3. BACKEND NOTIFICATION / FEEDBACK MODAL OVERLAY ---------------- */}
      {feedbackModal.isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 3000, padding: "1rem",
          }}
          onClick={closeFeedback}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: `2px solid ${feedbackModal.type === "error" ? "var(--danger-red)" : "var(--gold-border)"}`,
              borderRadius: "16px",
              width: "100%", maxWidth: "420px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
              {feedbackModal.type === "error" ? "⚠️" : "✨"}
            </div>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                color: feedbackModal.type === "error" ? "#9b2c2c" : "var(--gold-bright)",
                marginBottom: "0.8rem",
              }}
            >
              {feedbackModal.title}
            </h2>
            <p style={{ color: "var(--text-gold)", fontSize: "0.95rem", marginBottom: "1.8rem", lineHeight: "1.4" }}>
              {feedbackModal.message}
            </p>

            <button
              type="button"
              className="btn-action"
              onClick={closeFeedback}
              style={{ padding: "0.6rem 2rem" }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddPooja;