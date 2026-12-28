import React, { useState, useEffect, useCallback } from "react";

// API Base configuration
const API_BASE_URL = "http://localhost:8000/api/v1/book";
const SERVER_URL = "http://localhost:8000";

// Fallback SVG image in case an image fails to load or is missing
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='140' viewBox='0 0 100 140'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>📖 No Cover</text></svg>";

/**
 * Helper to convert backend file paths into absolute URLs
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

const AddBook = () => {
  // Books & Pagination Data State
  const [books, setBooks] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalBooks: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Modal Visibility States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingBook, setDeletingBook] = useState(null);

  // Form Fields State (Used inside Add/Edit Modal)
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formCoverImage, setFormCoverImage] = useState(null);
  const [formPdfFile, setFormPdfFile] = useState(null);

  // File Preview Helpers
  const [imagePreview, setImagePreview] = useState("");
  const [pdfFileName, setPdfFileName] = useState("");

  // 1. FETCH BOOKS WITH BACKEND PAGINATION (GET)
  const fetchBooks = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${API_BASE_URL}/get-all-books?page=${page}&limit=10`);
      const data = await res.json();

      if (res.ok) {
        setBooks(data.books || []);
        if (data.pagination) {
          setPagination(data.pagination);
        }
      } else {
        setErrorMessage(data.message || "Failed to fetch books.");
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks(pagination.currentPage);
  }, [fetchBooks, pagination.currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  // 2. ADD & EDIT FORM MODAL HANDLERS (POST / PUT)
  const openAddModal = () => {
    setEditingBook(null);
    setFormTitle("");
    setFormDescription("");
    setFormCoverImage(null);
    setFormPdfFile(null);
    setImagePreview("");
    setPdfFileName("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormTitle(book.bookTitle || "");
    setFormDescription(book.bookDescription || "");
    setFormCoverImage(null);
    setFormPdfFile(null);
    setImagePreview(getMediaUrl(book.bookCoverImage));
    setPdfFileName(book.bookPdfUrl ? book.bookPdfUrl.split("/").pop() : "");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingBook(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormCoverImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormPdfFile(file);
      setPdfFileName(file.name);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) return;

    if (!editingBook && (!formCoverImage || !formPdfFile)) {
      setErrorMessage("Book cover image and PDF file are required.");
      return;
    }

    setActionLoading(true);
    setErrorMessage("");

    const formData = new FormData();
    formData.append("bookTitle", formTitle.trim());
    formData.append("bookDescription", formDescription.trim());
    if (formCoverImage) formData.append("bookCoverImage", formCoverImage);
    if (formPdfFile) formData.append("bookPdf", formPdfFile);

    try {
      let res, data;
      if (editingBook) {
        res = await fetch(`${API_BASE_URL}/update-book/${editingBook._id}`, {
          method: "PUT",
          body: formData,
        });
      } else {
        res = await fetch(`${API_BASE_URL}/create-book`, {
          method: "POST",
          body: formData,
        });
      }

      data = await res.json();

      if (res.ok) {
        closeFormModal();
        fetchBooks(pagination.currentPage);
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
  const openDeleteModal = (book) => {
    setDeletingBook(book);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingBook(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;

    setActionLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/delete-book/${deletingBook._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        closeDeleteModal();
        if (books.length === 1 && pagination.currentPage > 1) {
          setPagination((prev) => ({ ...prev, currentPage: prev.currentPage - 1 }));
        } else {
          fetchBooks(pagination.currentPage);
        }
      } else {
        setErrorMessage(data.message || "Failed to delete book.");
      }
    } catch (err) {
      setErrorMessage("Network error during deletion.");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredBooks = books.filter(
    (b) =>
      b.bookTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.bookDescription?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: "1rem 0" }}>
      {/* TOOLBAR */}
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
              📖 Manage Devotional Books
            </h1>
            <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Create, view, and organize your digital scriptures.
            </p>
          </div>

          <button className="btn-action" onClick={openAddModal}>
            + Add New Book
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
              placeholder="Search by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total: <strong style={{ color: "var(--gold-bright)" }}>{pagination.totalBooks}</strong> book(s)
            </span>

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

      {/* MAIN CONTENT */}
      <div className="panel-card" style={{ minHeight: "400px" }}>
        {loading && books.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading devotional books...
          </div>
        ) : filteredBooks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>📚</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "0.4rem" }}>
              No books found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Add your first book to get started.
            </p>
            <button className="btn-action" onClick={openAddModal}>
              + Add Book
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "60px", textAlign: "center" }}>S.No</th>
                  <th style={{ width: "80px" }}>Cover</th>
                  <th>Book Title</th>
                  <th>Description</th>
                  <th style={{ width: "110px" }}>PDF File</th>
                  <th style={{ width: "140px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const coverUrl = getMediaUrl(book.bookCoverImage);
                  const pdfUrl = getMediaUrl(book.bookPdfUrl);

                  return (
                    <tr key={book._id}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td>
                        <div
                          style={{
                            width: "50px",
                            height: "70px",
                            background: "#fffdf7",
                            borderRadius: "4px",
                            border: "1px solid var(--gold-border)",
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <img
                            src={coverUrl || FALLBACK_IMAGE}
                            alt={book.bookTitle}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_IMAGE;
                            }}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                            }}
                          />
                        </div>
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        {book.bookTitle}
                      </td>
                      <td style={{ maxWidth: "300px", whiteSpace: "normal", wordBreak: "break-word" }}>
                        {book.bookDescription}
                      </td>
                      <td>
                        {pdfUrl ? (
                          <a
                            href={pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "var(--saffron-gold)",
                              textDecoration: "underline",
                              fontWeight: "600",
                              fontSize: "0.85rem",
                            }}
                          >
                            📄 View PDF
                          </a>
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td>
                        <button className="btn-sm-edit" onClick={() => openEditModal(book)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={() => openDeleteModal(book)}>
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
          /* GRID VIEW */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {filteredBooks.map((book) => {
              const coverUrl = getMediaUrl(book.bookCoverImage);
              const pdfUrl = getMediaUrl(book.bookPdfUrl);

              return (
                <div
                  key={book._id}
                  style={{
                    background: "var(--card-bg)",
                    border: "1.5px solid var(--gold-border)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
                    transition: "transform 0.25s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ height: "220px", background: "#fffdf7", overflow: "hidden", padding: "8px" }}>
                    <img
                      src={coverUrl || FALLBACK_IMAGE}
                      alt={book.bookTitle}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </div>

                  <div style={{ padding: "1.2rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.5rem", lineHeight: "1.3" }}>
                        {book.bookTitle}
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
                        {book.bookDescription}
                      </p>
                    </div>

                    <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      {pdfUrl ? (
                        <a
                          href={pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--saffron-gold)", fontWeight: "600", fontSize: "0.85rem", textDecoration: "underline" }}
                        >
                          📄 Open PDF
                        </a>
                      ) : (
                        <span style={{ fontSize: "0.8rem", color: "#9c8b72" }}>No PDF</span>
                      )}

                      <div>
                        <button className="btn-sm-edit" onClick={() => openEditModal(book)}>
                          Edit
                        </button>
                        <button className="btn-sm-delete" onClick={() => openDeleteModal(book)}>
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

        {/* PAGINATION */}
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

      {/* ADD / EDIT MODAL */}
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
              maxWidth: "580px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>{editingBook ? "✏️ Update Devotional Book" : "📖 Add New Devotional Book"}</h2>
              <button onClick={closeFormModal} style={{ background: "transparent", border: "none", color: "var(--text-gold)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="modalBookTitle">Book Title *</label>
                <input
                  type="text"
                  id="modalBookTitle"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Shree Ramcharitmanas"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="modalBookDesc">Description *</label>
                <textarea
                  id="modalBookDesc"
                  rows="3"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Brief summary or chapters covered in this scripture..."
                  required
                />
              </div>

              <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                <div className="form-group">
                  <label htmlFor="modalCoverInput">
                    Cover Image {editingBook ? "(Optional)" : "*"}
                  </label>
                  <input
                    type="file"
                    id="modalCoverInput"
                    accept="image/*"
                    onChange={handleImageChange}
                    required={!editingBook}
                  />

                  {/* FIXED PREVIEW BOX */}
                  {imagePreview && (
                    <div
                      style={{
                        marginTop: "0.8rem",
                        width: "100%",
                        height: "180px",
                        background: "#fffdf7",
                        border: "1px solid var(--gold-border)",
                        borderRadius: "8px",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "6px",
                      }}
                    >
                      <img
                        src={imagePreview}
                        alt="Preview"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="modalPdfInput">
                    Book PDF File {editingBook ? "(Optional)" : "*"}
                  </label>
                  <input
                    type="file"
                    id="modalPdfInput"
                    accept="application/pdf"
                    onChange={handlePdfChange}
                    required={!editingBook}
                  />
                  {pdfFileName && (
                    <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "var(--saffron-gold)", wordBreak: "break-all" }}>
                      📄 {pdfFileName}
                    </div>
                  )}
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
                  {actionLoading ? "Processing..." : editingBook ? "Update Book" : "+ Save Book"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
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
              Are you sure you want to delete <strong style={{ color: "var(--gold-bright)" }}>"{deletingBook?.bookTitle}"</strong>?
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

export default AddBook;