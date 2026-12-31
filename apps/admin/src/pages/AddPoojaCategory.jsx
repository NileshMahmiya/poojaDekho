import { useState, useEffect, useCallback } from "react";
import { Pencil, Plus, Search, Star, Trash2, X } from "lucide-react";
import apiClient from "../services/apiClient";

const AddPoojaCategory = () => {
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalPoojaCategory: 0,
    totalPages: 1,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);

  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [showOnHomepage, setShowOnHomepage] = useState(false);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.get("/poojaCategory/getAll-pooja-category", {
        params: { page, limit: 10, search: searchQuery.trim() },
      });
      setCategories(data?.categories || []);
      if (data?.pagination) setPagination(data.pagination);
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not load categories."
      );
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openAddModal = () => {
    setEditingCategory(null);
    setCategoryName("");
    setDescription("");
    setShowOnHomepage(false);
    setErrorMessage("");
    setIsFormOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setCategoryName(cat.categoryName || "");
    setDescription(cat.description || "");
    setShowOnHomepage(Boolean(cat.showOnHomepage));
    setErrorMessage("");
    setIsFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryName.trim() || !description.trim()) return;

    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    const payload = {
      categoryName: categoryName.trim(),
      description: description.trim(),
      showOnHomepage: Boolean(showOnHomepage),
    };

    try {
      if (editingCategory) {
        await apiClient.put(
          `/poojaCategory/update-pooja-category/${editingCategory._id}`,
          payload
        );
        setSuccessMessage("Category updated successfully.");
      } else {
        await apiClient.post("/poojaCategory/create-pooja-category", payload);
        setSuccessMessage("Category created successfully.");
      }
      setIsFormOpen(false);
      fetchCategories();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Failed to save category."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCategory?._id) return;
    setActionLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      await apiClient.delete(
        `/poojaCategory/delete-pooja-category/${deletingCategory._id}`
      );
      setSuccessMessage("Category deleted.");
      setDeletingCategory(null);
      if (categories.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchCategories();
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not delete category."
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
          <h1>Pooja Categories</h1>
          <p className="page-subtitle">
            Organize ceremonies and toggle which categories appear in the
            homepage banner.
          </p>
        </div>
        <button type="button" className="btn-action" onClick={openAddModal}>
          <Plus size={16} />
          <span>Add Category</span>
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
              placeholder="Search category name..."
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
              {pagination.totalPoojaCategory ?? categories.length}
            </strong>
          </span>
        </div>

        {loading && categories.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            No categories found.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th style={{ width: "140px" }}>Homepage</th>
                  <th style={{ width: "180px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat._id}>
                    <td style={{ fontWeight: 600, color: "#241d18" }}>
                      {cat.categoryName}
                    </td>
                    <td style={{ color: "#5d5146" }}>{cat.description}</td>
                    <td>
                      {cat.showOnHomepage ? (
                        <span className="status-badge info">
                          <Star size={11} />
                          <span>Displayed</span>
                        </span>
                      ) : (
                        <span className="status-badge gold">Hidden</span>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-sm-edit"
                        onClick={() => openEditModal(cat)}
                      >
                        <Pencil size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        className="btn-sm-delete"
                        onClick={() => setDeletingCategory(cat)}
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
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
      {isFormOpen && (
        <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ borderBottom: "1px solid #eadbc2", paddingBottom: "0.8rem" }}>
              <h2>{editingCategory ? "Edit Category" : "New Category"}</h2>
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
              <div className="form-group">
                <label htmlFor="cat-name">Category Name *</label>
                <input
                  id="cat-name"
                  type="text"
                  required
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="e.g. Griha Pravesh"
                />
              </div>
              <div className="form-group">
                <label htmlFor="cat-desc">Description *</label>
                <textarea
                  id="cat-desc"
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description of ceremonies in this category"
                />
              </div>

              <label
                htmlFor="cat-home"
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
                  id="cat-home"
                  type="checkbox"
                  checked={showOnHomepage}
                  onChange={(e) => setShowOnHomepage(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "#e65d20", cursor: "pointer" }}
                />
                <span>Display on Homepage</span>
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
                  {actionLoading ? "Saving..." : editingCategory ? "Update" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deletingCategory && (
        <div className="modal-overlay" onClick={() => setDeletingCategory(null)}>
          <div
            className="modal-card narrow"
            style={{ textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
              Delete Category?
            </h2>
            <p style={{ color: "#5d5146", fontSize: "0.88rem", marginBottom: "1.35rem" }}>
              Remove <strong>{deletingCategory.categoryName}</strong>? Categories
              linked to existing poojas cannot be deleted.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.65rem" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeletingCategory(null)}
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

export default AddPoojaCategory;
