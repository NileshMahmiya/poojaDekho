// src/pages/ClientSingleSamagriList.jsx
import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SAMAGRI_LIST_API = "http://localhost:8000/api/v1/samagriList";

export const ClientSingleSamagriList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pdfRef = useRef(null);

  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    fetchSingleList();
  }, [id]);

  const fetchSingleList = async () => {
    try {
      const res = await fetch(`${SAMAGRI_LIST_API}/get-single/${id}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setList(data.data);
      }
    } catch (err) {
      console.error("Error fetching list:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!pdfRef.current || !list) return;
    setDownloading(true);

    try {
      let html2pdf = window.html2pdf;
      if (!html2pdf) {
        const module = await import("html2pdf.js");
        html2pdf = module.default || module;
      }

      const opt = {
        margin: [8, 8, 8, 8],
        filename: `${list.samagriListTitle.replace(/[^a-zA-Z0-9]/g, "_")}_Samagri_List.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      await html2pdf().set(opt).from(pdfRef.current).save();
    } catch (err) {
      console.error("PDF Export Error:", err);
      alert("Failed to generate PDF.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8eed8", color: "#c46a24", display: "flex", alignItems: "center", justifyContent: "center" }}>
        🪔 Loading Samagri List...
      </div>
    );
  }

  if (!list) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8eed8", color: "#472d22", padding: "4rem 1rem", textAlign: "center" }}>
        <h2>⚠️ Samagri List Not Found</h2>
        <button onClick={() => navigate(-1)} style={{ marginTop: "1rem", padding: "0.6rem 1.2rem", background: "#c46a24", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 700 }}>
          ← Go Back
        </button>
      </div>
    );
  }

  const headers = list.headers || [];
  const isSingleHeader = headers.length <= 1;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%)", color: "#472d22", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "2rem auto 5rem auto", width: "92%", flex: 1 }}>
        {/* Action Controls */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <button
            onClick={() => navigate(-1)}
            style={{ background: "transparent", border: "1px solid rgba(212,175,55,0.4)", color: "#c46a24", padding: "0.5rem 1.2rem", borderRadius: "20px", cursor: "pointer", fontWeight: 600 }}
          >
            ← Back to All Lists
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            style={{
              padding: "0.75rem 1.8rem",
              background: "linear-gradient(135deg, #c46a24 0%, #c46a24 100%)",
              border: "none",
              color: "#f8eed8",
              fontWeight: 800,
              fontFamily: "Cormorant Garamond, Georgia, serif",
              borderRadius: "25px",
              cursor: downloading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 15px rgba(251, 191, 36, 0.4)",
            }}
          >
            {downloading ? "⏳ Preparing PDF..." : "📥 Download as A4 PDF"}
          </button>
        </div>

        {/* ---------------- A4 PDF CANVAS ---------------- */}
        <div
          ref={pdfRef}
          style={{
            background: "#ffffff",
            color: "#1f2937",
            padding: "24px",
            borderRadius: "8px",
            boxShadow: "0 10px 30px rgba(71, 45, 34, 0.42)",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {/* Website Branding */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #b45309", paddingBottom: "10px", marginBottom: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "28px" }}>🕉️</span>
              <div>
                <h2 style={{ margin: 0, fontFamily: "Cormorant Garamond, Georgia, serif", color: "#78350f", fontSize: "20px", fontWeight: "800" }}>
                  DIVINE POOJA RITUALS
                </h2>
                <div style={{ fontSize: "11px", color: "#6b7280" }}>Authentic Vedic Ceremonies & Puja Samagri</div>
              </div>
            </div>

            <div style={{ textAlign: "right", fontSize: "11px", color: "#4b5563" }}>
              <div>🌐 <strong>www.divinepooja.com</strong></div>
              <div>📞 Support: +91 98765 43210</div>
              <div>📅 Date: {new Date().toLocaleDateString("en-IN")}</div>
            </div>
          </div>

          {/* Title & Description Highlight */}
          <div style={{ background: "#f8eed8", border: "1px solid #c46a24", borderRadius: "6px", padding: "12px 16px", marginBottom: "16px" }}>
            <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "#78350f", fontSize: "18px", margin: "0 0 4px 0", fontWeight: "800", textTransform: "uppercase" }}>
              {list.samagriListTitle}
            </h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#451a03", lineHeight: "1.4" }}>
              {list.samagriListDescription}
            </p>
          </div>

          {/* Items Content Layout */}
          {isSingleHeader ? (
            /* Single Section -> 2-Column Table */
            <div>
              {headers.map((h, hIdx) => {
                const items = h.samagriItems || [];
                const mid = Math.ceil(items.length / 2);
                const col1 = items.slice(0, mid);
                const col2 = items.slice(mid);

                return (
                  <div key={hIdx}>
                    {h.headerTitle && (
                      <div style={{ background: "#78350f", color: "#472d22", padding: "6px 12px", borderRadius: "4px", fontWeight: "700", fontSize: "13px", marginBottom: "8px" }}>
                        ❖ {h.headerTitle.toUpperCase()}
                      </div>
                    )}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                        <thead>
                          <tr style={{ background: "#f3f4f6", borderBottom: "1px solid #7c5e4e" }}>
                            <th style={{ textAlign: "left", padding: "5px" }}>Samagri Item</th>
                            <th style={{ textAlign: "right", padding: "5px" }}>Quantity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {col1.map((it, i) => (
                            <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e" }}>
                              <td style={{ padding: "5px", color: "#111827" }}>{i + 1}. {it.itemName}</td>
                              <td style={{ padding: "5px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                                {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                        <thead>
                          <tr style={{ background: "#f3f4f6", borderBottom: "1px solid #7c5e4e" }}>
                            <th style={{ textAlign: "left", padding: "5px" }}>Samagri Item</th>
                            <th style={{ textAlign: "right", padding: "5px" }}>Quantity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {col2.map((it, i) => (
                            <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e" }}>
                              <td style={{ padding: "5px", color: "#111827" }}>{mid + i + 1}. {it.itemName}</td>
                              <td style={{ padding: "5px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                                {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Multiple Sections -> Side-by-Side Table Layout */
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "start" }}>
              {headers.map((h, hIdx) => (
                <div key={hIdx} style={{ border: "1px solid #7c5e4e", borderRadius: "6px", overflow: "hidden", background: "#fafafa" }}>
                  <div style={{ background: "#78350f", color: "#472d22", padding: "6px 10px", fontWeight: "700", fontSize: "12px" }}>
                    ❖ {h.headerTitle.toUpperCase()}
                  </div>

                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                    <tbody>
                      {(h.samagriItems || []).map((it, i) => (
                        <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e", background: i % 2 === 0 ? "#fff" : "#f9fafb" }}>
                          <td style={{ padding: "5px 8px", color: "#111827" }}>{i + 1}. {it.itemName}</td>
                          <td style={{ padding: "5px 8px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                            {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: "20px", paddingTop: "8px", borderTop: "1px dashed #7c5e4e", textAlign: "center", fontSize: "10px", color: "#6b7280" }}>
            ✦ Please ensure all ingredients are clean and prepared before ritual commencement. ✦
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};