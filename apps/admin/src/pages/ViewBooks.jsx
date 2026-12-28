import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar"; // Adjust import path to match your project

const API_BASE_URL = "http://localhost:8000/api/v1/book";
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='140' viewBox='0 0 100 140'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>📖 No Cover</text></svg>";

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

const ViewBooks = () => {
  const [books, setBooks] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalBooks: 0,
    totalPages: 1,
  });

  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Embedded Reader Modal State
  const [selectedPdf, setSelectedPdf] = useState(null);

  const fetchBooks = useCallback(async (page = 1) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${API_BASE_URL}/get-all-books?page=${page}&limit=10`);
      const data = await res.json();

      if (res.ok) {
        const bookList = data.books || [];
        setBooks(bookList);

        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalBooks: data.pagination.totalBooks || bookList.length,
            totalPages: data.pagination.totalPages || 1,
          });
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
    fetchBooks(1);
  }, [fetchBooks]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchBooks(newPage);
    }
  };

  const filteredBooks = books.filter(
    (b) =>
      b.bookTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.bookDescription?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ background: "var(--main-bg)", minHeight: "100vh", color: "var(--text-light)" }}>
      {/* Public Navbar */}
      <Navbar />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem" }}>
        {/* Banner Section */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "2.3rem" }}>
            🕉️ Sacred Devotional Library
          </h1>
          <p style={{ color: "var(--text-gold)", fontSize: "1rem", marginTop: "0.4rem" }}>
            Explore holy scriptures, stotrams, and spiritual texts.
          </p>
        </div>

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.5rem",
            background: "var(--card-bg)",
            padding: "1rem",
            borderRadius: "12px",
            border: "1px solid var(--gold-border)",
          }}
        >
          <div className="search-box" style={{ flex: 1, minWidth: "240px", maxWidth: "450px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search books by title or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Showing {filteredBooks.length} of {pagination.totalBooks} book(s)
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
                  cursor: "pointer",
                }}
              >
                ☰ List
              </button>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div style={{ background: "rgba(220, 38, 38, 0.2)", border: "1px solid var(--danger-red)", color: "#9b2c2c", padding: "0.8rem", borderRadius: "8px", marginBottom: "1.5rem" }}>
            ⚠️ {errorMessage}
          </div>
        )}

        {/* Content Section */}
        {loading && books.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            ⌛ Loading scripture library...
          </div>
        ) : filteredBooks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem", background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--gold-border)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📖</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)" }}>No Books Found</h3>
            <p style={{ color: "var(--text-gold)" }}>Try searching for a different scripture title.</p>
          </div>
        ) : viewMode === "grid" ? (
          /* GRID VIEW */
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem" }}>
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
                  }}
                >
                  <div style={{ height: "230px", background: "#fffdf7", padding: "10px" }}>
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
                      <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                        {book.bookTitle}
                      </h3>
                      <p style={{ color: "var(--text-gold)", fontSize: "0.85rem", lineHeight: "1.4", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", marginBottom: "1rem" }}>
                        {book.bookDescription}
                      </p>
                    </div>

                    <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem" }}>
                      {pdfUrl ? (
                        <button
                          onClick={() => setSelectedPdf({ url: pdfUrl, title: book.bookTitle })}
                          className="btn-action"
                          style={{ width: "100%", padding: "0.5rem", fontSize: "0.85rem" }}
                        >
                          📖 Read Online
                        </button>
                      ) : (
                        <span style={{ fontSize: "0.85rem", color: "#9c8b72", textAlign: "center", display: "block" }}>
                          PDF Unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="table-responsive" style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--gold-border)" }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "60px", textAlign: "center" }}>S.No</th>
                  <th style={{ width: "80px" }}>Cover</th>
                  <th>Book Title</th>
                  <th>Description</th>
                  <th style={{ width: "160px", textAlign: "center" }}>Action</th>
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
                        <div style={{ width: "50px", height: "70px", background: "#fffdf7", borderRadius: "4px", border: "1px solid var(--gold-border)", overflow: "hidden" }}>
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
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>{book.bookTitle}</td>
                      <td style={{ maxWidth: "350px", whiteSpace: "normal" }}>{book.bookDescription}</td>
                      <td style={{ textAlign: "center" }}>
                        {pdfUrl ? (
                          <button
                            onClick={() => setSelectedPdf({ url: pdfUrl, title: book.bookTitle })}
                            className="btn-action"
                            style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                          >
                            📖 Read Book
                          </button>
                        ) : (
                          "N/A"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        {pagination.totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "2rem" }}>
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid var(--gold-border)", background: "#fffdf7", color: "var(--gold-bright)", cursor: "pointer" }}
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
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid var(--gold-border)", background: "#fffdf7", color: "var(--gold-bright)", cursor: "pointer" }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* EMBEDDED PDF READER MODAL */}
      {selectedPdf && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(71, 45, 34, 0.42)",
            zIndex: 3000,
            display: "flex",
            flexDirection: "column",
            padding: "1rem",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem", padding: "0 0.5rem" }}>
            <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.2rem" }}>
              📖 {selectedPdf.title}
            </h2>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <a
                href={selectedPdf.url}
                download
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: "var(--gold-bright)", color: "#f8eed8", padding: "0.4rem 1rem", borderRadius: "6px", fontWeight: "600", textDecoration: "none" }}
              >
                ⬇️ Download PDF
              </a>
              <button
                onClick={() => setSelectedPdf(null)}
                style={{ background: "var(--danger-red)", color: "#472d22", border: "none", padding: "0.4rem 1rem", borderRadius: "6px", fontWeight: "600", cursor: "pointer" }}
              >
                ✕ Close
              </button>
            </div>
          </div>

          <iframe
            src={selectedPdf.url}
            title={selectedPdf.title}
            style={{ width: "100%", height: "100%", border: "1px solid var(--gold-border)", borderRadius: "8px", background: "#fff" }}
          />
        </div>
      )}
    </div>
  );
};

export default ViewBooks;