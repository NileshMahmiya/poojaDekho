import { useState, useEffect, useCallback } from "react";
import { Flame, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";
import apiClient, { MEDIA_BASE_URL } from "../services/apiClient";

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  return `${MEDIA_BASE_URL}/${filePath.replace(/\\/g, "/").replace(/^\//, "")}`;
};

const AddPooja = () => {
  const [poojas, setPoojas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 12,
    totalPoojas: 0,
    totalPages: 1,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPooja, setEditingPooja] = useState(null);
  const [deletingPooja, setDeletingPooja] = useState(null);

  const [title, setTitle] = useState("");
  const [poojaDescription, setPoojaDescription] = useState("");
  const [price, setPrice] = useState("");
  const [poojaCategory, setPoojaCategory] = useState("");
  const [isMostSelling, setIsMostSelling] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [photoFiles, setPhotoFiles] = useState([]);

  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/poojaCategory/getAll-pooja-category", {
        params: { page: 1, limit: 100 },
      });
      setCategories(data?.categories || []);
    } catch {
      setCategories([]);
    }
  }, []);

  const fetchPoojas = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.get("/pooja-details/get-all-poojas", {
        params: { page, limit: 12, search: searchQuery.trim() },
      });
      setPoojas(data?.poojas || []);
      if (data?.pagination) setPagination(data.pagination);
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not load poojas."
      );
      setPoojas([]);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchPoojas();
  }, [fetchPoojas]);

  const openAddModal = () => {
    setEditingPooja(null);
    setTitle("");
    setPoojaDescription("");
    setPrice("");
    setPoojaCategory(categories[0]?._id || "");
    setIsMostSelling(false);
    setThumbnailFile(null);
    setPhotoFiles([]);
    setErrorMessage("");
    setIsFormOpen(true);
  };

  const openEditModal = (p) => {
    setEditingPooja(p);
    setTitle(p.title || "");
    setPoojaDescription(p.poojaDescription || "");
    setPrice(p.price || "");
    setPoojaCategory(p.poojaCategory?._id || p.poojaCategory || "");
    setIsMostSelling(Boolean(p.isMostSelling));
    setThumbnailFile(null);
    setPhotoFiles([]);
    setErrorMessage("");
    setIsFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !poojaDescription.trim() || !price.trim() || !poojaCategory) {
      setErrorMessage("Title, description, price, and category are required.");
      return;
    }
    if (!editingPooja && (!thumbnailFile || photoFiles.length === 0)) {
      setErrorMessage("Upload a thumbnail and at least one ceremony photo.");
      return;
    }

    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("poojaDescription", poojaDescription.trim());
    formData.append("price", String(price).trim());
    formData.append("poojaCategory", poojaCategory);
    formData.append("isMostSelling", String(Boolean(isMostSelling)));
    if (thumbnailFile) formData.append("poojaThumbnail", thumbnailFile);
    photoFiles.forEach((file) => formData.append("poojaPhotos", file));

    try {
      if (editingPooja) {
        await apiClient.put(
          `/pooja-details/update-pooja/${editingPooja._id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        setSuccessMessage("Pooja updated successfully.");
      } else {
        await apiClient.post("/pooja-details/create-pooja", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setSuccessMessage("Pooja created successfully.");
      }
      setIsFormOpen(false);
      fetchPoojas();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Failed to save pooja package."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPooja?._id) return;
    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      await apiClient.delete(`/pooja-details/delete-pooja/${deletingPooja._id}`);
      setSuccessMessage("Pooja deleted.");
      setDeletingPooja(null);
      if (poojas.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchPoojas();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not delete pooja."
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div>
      <div className="page-title-bar">
        <div>
          <p className="page-eyebrow">Catalog</p>
          <h1>Pooja Packages</h1>
          <p className="page-subtitle">
            Manage ceremonies, photos, pricing, and Most Selling homepage
            highlights.
          </p>
        </div>
        <button type="button" className="btn-action" onClick={openAddModal}>
          <Plus size={16} />
          <span>Add Pooja</span>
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
              placeholder="Search pooja title, description, price..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <span style={{ fontSize: "0.82rem", color: "#5d5146" }}>
            Total:{" "}
            <strong style={{ color: "#241d18" }}>
              {pagination.totalPoojas ?? poojas.length}
            </strong>
          </span>
        </div>

        {loading && poojas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            Loading poojas...
          </div>
        ) : poojas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            No pooja packages yet. Add your first ceremony.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "1.15rem",
            }}
          >
            {poojas.map((p) => {
              const thumb = getMediaUrl(p.poojaThumbnail);
              return (
                <article
                  key={p._id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: "20px",
                    border: "1px solid rgba(198,154,82,0.28)",
                    background: "#fffdf8",
                    padding: "0.6rem",
                    boxShadow: "0 8px 22px -14px rgba(36,29,24,0.14)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16 / 10",
                      borderRadius: "14px",
                      overflow: "hidden",
                      background: "#f5e9d4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={p.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <Flame size={28} color="#c69a52" />
                    )}
                    {p.isMostSelling && (
                      <span
                        className="status-badge"
                        style={{
                          position: "absolute",
                          top: "8px",
                          left: "8px",
                          background: "#123229",
                          color: "#e5be73",
                        }}
                      >
                        Most Selling
                      </span>
                    )}
                  </div>

                  <div style={{ padding: "0.85rem 0.5rem 0.35rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: "#c69a52",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {p.poojaCategory?.categoryName || "Vedic Ritual"}
                    </div>
                    <h3
                      style={{
                        fontFamily: "Cormorant Garamond, Georgia, serif",
                        fontSize: "1.32rem",
                        fontWeight: 600,
                        marginTop: "0.15rem",
                      }}
                    >
                      {p.title}
                    </h3>
                    <div
                      className="tabular-nums"
                      style={{
                        marginTop: "0.3rem",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "#e65d20",
                      }}
                    >
                      ₹{p.price}
                    </div>

                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: "0.75rem",
                        borderTop: "1px solid #eadbc2",
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <button
                        type="button"
                        className="btn-sm-edit"
                        onClick={() => openEditModal(p)}
                      >
                        <Pencil size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        className="btn-sm-delete"
                        onClick={() => setDeletingPooja(p)}
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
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
      {isFormOpen && (
        <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
          <div className="modal-card wide" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ borderBottom: "1px solid #eadbc2", paddingBottom: "0.8rem" }}>
              <h2>{editingPooja ? "Edit Pooja Package" : "New Pooja Package"}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.9rem" }}>
                <div className="form-group">
                  <label htmlFor="p-title">Pooja Title *</label>
                  <input
                    id="p-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Griha Pravesh Pooja"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="p-price">Price (INR) *</label>
                  <input
                    id="p-price"
                    type="text"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 2100"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="p-cat">Category *</label>
                <select
                  id="p-cat"
                  required
                  value={poojaCategory}
                  onChange={(e) => setPoojaCategory(e.target.value)}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.categoryName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="p-desc">Description *</label>
                <textarea
                  id="p-desc"
                  required
                  rows={4}
                  value={poojaDescription}
                  onChange={(e) => setPoojaDescription(e.target.value)}
                  placeholder="Describe vidhi, inclusions, and ceremony benefits."
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.9rem" }}>
                <div className="form-group">
                  <label htmlFor="p-thumb">
                    <Upload size={12} style={{ marginRight: "4px" }} />
                    Thumbnail {!editingPooja && "*"}
                  </label>
                  <input
                    id="p-thumb"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="p-photos">
                    <Upload size={12} style={{ marginRight: "4px" }} />
                    Gallery Photos {!editingPooja && "*"}
                  </label>
                  <input
                    id="p-photos"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setPhotoFiles(Array.from(e.target.files || []))}
                  />
                </div>
              </div>

              <label
                htmlFor="p-most-selling"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  padding: "0.8rem 1rem",
                  borderRadius: "14px",
                  border: "1px solid rgba(198,154,82,0.4)",
                  background: "#fbf4e6",
                  cursor: "pointer",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  marginBottom: "1.25rem",
                }}
              >
                <input
                  id="p-most-selling"
                  type="checkbox"
                  checked={isMostSelling}
                  onChange={(e) => setIsMostSelling(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#e65d20", cursor: "pointer" }}
                />
                <span>Mark as Most Selling (Featured on Homepage Carousel)</span>
              </label>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem" }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsFormOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-action" disabled={actionLoading}>
                  {actionLoading
                    ? "Saving..."
                    : editingPooja
                    ? "Update Pooja"
                    : "Create Pooja"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deletingPooja && (
        <div className="modal-overlay" onClick={() => setDeletingPooja(null)}>
          <div
            className="modal-card narrow"
            style={{ textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
              Delete Pooja?
            </h2>
            <p style={{ color: "#5d5146", fontSize: "0.88rem", marginBottom: "1.35rem" }}>
              Remove <strong>{deletingPooja.title}</strong>? This action cannot
              be undone.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.65rem" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeletingPooja(null)}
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

export default AddPooja;
