// src/pages/ClientSamagriLists.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SAMAGRI_LIST_API = "http://localhost:8000/api/v1/samagriList";

export const ClientSamagriLists = () => {
  const navigate = useNavigate();
  const [lists, setLists] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalLists: 0 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchLists();
  }, [page, search]);

  const fetchLists = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${SAMAGRI_LIST_API}/get-all?page=${page}&limit=9&search=${search}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setLists(data.data?.lists || []);
        if (data.data?.pagination) {
          setPagination(data.data.pagination);
        }
      }
    } catch (err) {
      console.error("Fetch lists error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%)", color: "#472d22", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <div style={{ maxWidth: "1100px", margin: "0 auto 5rem auto", width: "90%", flex: 1, paddingTop: "2.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontSize: "2.2rem", margin: "0 0 0.5rem 0" }}>
            🌿 Vedic Pooja Samagri Lists
          </h1>
          <p style={{ color: "var(--text-gold, #5a3e31)", fontSize: "0.95rem" }}>
            Explore ritual ingredient lists and download ready-to-print PDFs
          </p>

          <input
            type="text"
            placeholder="Search samagri list by title or keyword..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            style={{
              marginTop: "1.2rem",
              padding: "0.75rem 1.4rem",
              width: "100%",
              maxWidth: "500px",
              background: "#fffdf7",
              border: "1px solid var(--gold-border, #b58a3b)",
              borderRadius: "25px",
              color: "#472d22",
              outline: "none",
            }}
          />
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--gold-bright, #c46a24)" }}>
            🪔 Loading sacred lists...
          </div>
        ) : lists.length > 0 ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {lists.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/samagri-list/${item._id}`)}
                  style={{
                    background: "rgba(31, 2, 6, 0.85)",
                    border: "1px solid var(--gold-border, #b58a3b)",
                    borderRadius: "14px",
                    padding: "1.5rem",
                    cursor: "pointer",
                    transition: "transform 0.2s ease, border-color 0.2s ease",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div>
                    <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontSize: "1.25rem", margin: "0 0 0.5rem 0" }}>
                      {item.samagriListTitle}
                    </h3>
                    <p style={{ color: "var(--text-gold, #5a3e31)", fontSize: "0.88rem", lineHeight: "1.5", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {item.samagriListDescription}
                    </p>
                  </div>
                  <div style={{ marginTop: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed rgba(212, 175, 55, 0.2)", paddingTop: "0.8rem" }}>
                    <span style={{ fontSize: "0.78rem", color: "var(--gold-bright, #c46a24)" }}>
                      {item.headers?.length || 0} Sections
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "#2f6b48", fontWeight: "700" }}>
                      View & Download PDF →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "2.5rem" }}>
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  style={{ padding: "0.5rem 1.2rem", background: "#fffdf7", border: "1px solid var(--gold-border, #b58a3b)", color: "var(--gold-bright, #c46a24)", borderRadius: "8px", cursor: page === 1 ? "not-allowed" : "pointer" }}
                >
                  ← Previous
                </button>
                <span style={{ alignSelf: "center", color: "var(--text-gold, #5a3e31)" }}>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  disabled={page === pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  style={{ padding: "0.5rem 1.2rem", background: "#fffdf7", border: "1px solid var(--gold-border, #b58a3b)", color: "var(--gold-bright, #c46a24)", borderRadius: "8px", cursor: page === pagination.totalPages ? "not-allowed" : "pointer" }}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem", background: "rgba(31, 2, 6, 0.7)", borderRadius: "14px", border: "1px dashed var(--gold-border, #b58a3b)" }}>
            No samagri lists found matching your search.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};