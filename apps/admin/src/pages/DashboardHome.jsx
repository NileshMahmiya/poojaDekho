import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useSpring } from "framer-motion";
import { ArrowRight, RefreshCw } from "lucide-react";
import apiClient from "../services/apiClient";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/** Smooth animated numeric counter powered by Framer Motion spring physics */
function AnimatedNumber({ value = 0 }) {
  const spring = useSpring(0, { stiffness: 90, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    spring.set(Number(value) || 0);
  }, [value, spring]);

  useEffect(() => {
    return spring.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [spring]);

  return <span className="tabular-nums">{display}</span>;
}

/** Pure static geometric sun-dial SVG (zero SSR/CSR floating-point drift) */
function AstrolabeGraphic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 380"
      fill="none"
      style={{ width: "100%", height: "100%" }}
    >
      <circle cx="190" cy="190" r="176" stroke="#E5BE73" strokeWidth="0.9" strokeDasharray="3 10" opacity="0.45" />
      <circle cx="190" cy="190" r="140" stroke="#E5BE73" strokeWidth="0.9" opacity="0.32" />
      <circle cx="190" cy="190" r="98" stroke="#E65D20" strokeWidth="0.9" opacity="0.35" />
      <ellipse cx="190" cy="190" rx="140" ry="48" stroke="#E5BE73" strokeWidth="0.7" opacity="0.3" transform="rotate(-28 190 190)" />
      <ellipse cx="190" cy="190" rx="140" ry="48" stroke="#E5BE73" strokeWidth="0.7" opacity="0.3" transform="rotate(32 190 190)" />
      <circle cx="190" cy="50" r="4" fill="#E5BE73" opacity="0.9" />
      <circle cx="330" cy="190" r="3.5" fill="#E65D20" opacity="0.85" />
    </svg>
  );
}

/** Custom animated radial completion gauge built from real booking totals */
function CompletionGauge({ completed = 0, total = 0 }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const r = 46;
  const circ = 2 * Math.PI * r;
  const targetOffset = circ - (pct / 100) * circ;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "0.85rem 1.25rem",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(229,190,115,0.28)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div style={{ position: "relative", width: 96, height: 96, flexShrink: 0 }}>
        <svg viewBox="0 0 112 112" width="96" height="96">
          <circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke="rgba(229,190,115,0.2)"
            strokeWidth="8"
          />
          <motion.circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke="#e5be73"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={{ duration: 1.05, delay: 0.2, ease: EASE_EDITORIAL }}
            transform="rotate(-90 56 56)"
          />
        </svg>
        <div
          className="tabular-nums"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          {pct}%
        </div>
      </div>

      <div>
        <div
          style={{
            fontSize: "0.66rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#e5be73",
          }}
        >
          Completion Rate
        </div>
        <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "#ffffff", marginTop: "0.2rem" }}>
          <AnimatedNumber value={completed} /> of <AnimatedNumber value={total} />
        </div>
        <div style={{ fontSize: "0.74rem", color: "rgba(251,244,230,0.68)" }}>
          bookings fulfilled
        </div>
      </div>
    </div>
  );
}

/** Custom multi-segment SVG Donut Chart using real booking status distribution */
function BookingsDonut({ segments = [], total = 0 }) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  let running = 0;

  return (
    <div style={{ position: "relative", width: 164, height: 164, flexShrink: 0 }}>
      <svg viewBox="0 0 164 164" width="164" height="164">
        <circle
          cx="82"
          cy="82"
          r={r}
          fill="none"
          stroke="#f5e9d4"
          strokeWidth="16"
        />
        {total > 0 &&
          segments.map((seg, idx) => {
            const frac = seg.count / total;
            const dashLen = Math.max(0, frac * circ - 2);
            const startOffset = -running * circ;
            running += frac;
            return (
              <motion.circle
                key={seg.key}
                cx="82"
                cy="82"
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth="16"
                strokeDasharray={`${dashLen} ${circ}`}
                initial={{ strokeDashoffset: circ, opacity: 0 }}
                animate={{ strokeDashoffset: startOffset, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + idx * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                transform="rotate(-90 82 82)"
              />
            );
          })}
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <span
          className="tabular-nums"
          style={{ fontSize: "1.9rem", fontWeight: 700, color: "#241d18", lineHeight: 1 }}
        >
          <AnimatedNumber value={total} />
        </span>
        <span style={{ fontSize: "0.68rem", color: "#5d5146", marginTop: "0.2rem", fontWeight: 600 }}>
          Total
        </span>
      </div>
    </div>
  );
}

const DashboardHome = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get("/admin/");
      if (response.data?.status) {
        setData(response.data);
      } else {
        setError("Failed to fetch dashboard data.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect to the API server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalBookings = data?.totalBookings ?? 0;
  const completedBooking = data?.completedBooking ?? 0;
  const totalContacts = data?.totalContacts ?? 0;

  const todayFormatted = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const kpiCards = [
    { num: "01", label: "Total Bookings", value: totalBookings, path: "/admin/bookings", note: "Guest & member orders" },
    { num: "02", label: "Pooja Packages", value: data?.totalPooja ?? 0, path: "/admin/poojas", note: "Live catalog items" },
    { num: "03", label: "Pooja Categories", value: data?.totalCategories ?? 0, path: "/admin/pooja-categories", note: "Homepage & catalog groups" },
    { num: "04", label: "Consult Inquiries", value: totalContacts, path: "/admin/inquiries", note: "Callback requests" },
    { num: "05", label: "Registered Users", value: data?.totalUser ?? 0, path: "/admin/users", note: "Devotees & admins" },
  ];

  // Refined heritage data palette (no cheap neon AI green/red!)
  const bookingSegments = [
    { key: "completed", label: "Completed", count: completedBooking, color: "#123229" },
    { key: "processing", label: "Processing", count: data?.processingBooking ?? 0, color: "#e65d20" },
    { key: "pending", label: "Pending", count: data?.pendingBooking ?? 0, color: "#c69a52" },
    { key: "cancelled", label: "Cancelled", count: data?.cancelledBooking ?? 0, color: "#8c4a3e" },
  ];

  const inquiryStages = [
    { key: "pending", label: "Pending Review", count: data?.pendingContact ?? 0, color: "#c69a52" },
    { key: "contacted", label: "Contacted", count: data?.contactedContact ?? 0, color: "#e65d20" },
    { key: "completed", label: "Resolved", count: data?.completedContact ?? 0, color: "#123229" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
      {/* 1. FOREST-GREEN OPERATIONS MASTHEAD WITH ROTATING ASTROLABE & COMPLETION GAUGE */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "28px",
          background: "linear-gradient(135deg, #173f33 0%, #123229 55%, #0c231c 100%)",
          color: "#fbf4e6",
          padding: "2rem clamp(1.3rem, 3vw, 2.4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          boxShadow: "0 22px 50px -24px rgba(18, 50, 41, 0.45)",
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            right: -60,
            top: "50%",
            width: 340,
            height: 340,
            marginTop: -170,
            opacity: 0.42,
            pointerEvents: "none",
          }}
        >
          <AstrolabeGraphic />
        </motion.div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "520px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.28rem 0.85rem",
              borderRadius: "999px",
              border: "1px solid rgba(229,190,115,0.35)",
              background: "rgba(255,255,255,0.06)",
              fontSize: "0.7rem",
              fontWeight: 600,
              color: "#e5be73",
              letterSpacing: "0.08em",
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: 6,
                height: 6,
                borderRadius: "999px",
                background: "#e65d20",
              }}
            />
            <span>{todayFormatted}</span>
          </div>

          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)",
              fontWeight: 600,
              lineHeight: 1.04,
              color: "#ffffff",
              marginTop: "0.85rem",
            }}
          >
            Operations <span style={{ color: "#e5be73" }}>Overview.</span>
          </h1>
          <p
            style={{
              fontSize: "0.9rem",
              color: "rgba(251,244,230,0.78)",
              marginTop: "0.5rem",
              maxWidth: "44ch",
            }}
          >
            Live snapshot of bookings, consultation requests, pooja packages,
            and devotee accounts across PoojaDekho.
          </p>

          <div style={{ marginTop: "1.2rem", display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              onClick={fetchDashboardData}
              disabled={loading}
              className="btn-action"
            >
              <RefreshCw size={14} className={loading ? "spin" : ""} />
              <span>{loading ? "Syncing..." : "Refresh Metrics"}</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/admin/bookings")}
              className="btn-secondary"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderColor: "rgba(229,190,115,0.45)",
                color: "#ffffff",
              }}
            >
              <span>Review Bookings</span>
              <ArrowRight size={14} />
            </motion.button>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <CompletionGauge completed={completedBooking} total={totalBookings} />
        </div>
      </motion.section>

      {error && <div className="alert-banner error">{error}</div>}

      {/* 2. EDITORIAL TYPOGRAPHIC KPI STRIP (Zero generic icon squares!) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))",
          gap: "1rem",
        }}
      >
        {kpiCards.map((card, idx) => (
          <motion.button
            key={card.label}
            type="button"
            onClick={() => navigate(card.path)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08 + idx * 0.06,
              ease: EASE_EDITORIAL,
            }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.985 }}
            style={{
              position: "relative",
              overflow: "hidden",
              textAlign: "left",
              padding: "1.3rem 1.35rem",
              borderRadius: "22px",
              border: "1px solid rgba(198,154,82,0.28)",
              background: "#fffdf8",
              boxShadow: "0 10px 28px -18px rgba(36,29,24,0.18)",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#c69a52",
              }}
            >
              <span>{card.num}</span>
              <ArrowRight size={13} color="#e65d20" />
            </div>

            <div
              style={{
                fontSize: "2.35rem",
                fontWeight: 700,
                lineHeight: 1.05,
                color: "#241d18",
                marginTop: "0.25rem",
              }}
            >
              {loading && !data ? "—" : <AnimatedNumber value={card.value} />}
            </div>

            <div style={{ fontSize: "0.86rem", fontWeight: 700, color: "#241d18" }}>
              {card.label}
            </div>
            <div style={{ fontSize: "0.74rem", color: "#5d5146" }}>
              {card.note}
            </div>

            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                insetInline: 0,
                bottom: 0,
                height: "3px",
                background: "linear-gradient(90deg, #123229, #c69a52, #e65d20)",
                opacity: 0.72,
              }}
            />
          </motion.button>
        ))}
      </div>

      {/* 3. CUSTOM SVG DATA VISUALIZATIONS (Bookings Donut + Inquiry Funnel Bars) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {/* Bookings Donut Card */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.25, ease: EASE_EDITORIAL }}
          className="panel-card"
          style={{ marginBottom: 0 }}
        >
          <div className="panel-header">
            <div>
              <p className="page-eyebrow">Distribution</p>
              <h2>Bookings Pipeline</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/bookings")}
              className="btn-sm-view"
            >
              <span>All bookings</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1.75rem",
              paddingTop: "0.35rem",
            }}
          >
            <BookingsDonut segments={bookingSegments} total={totalBookings} />

            <div style={{ flex: 1, minWidth: "180px", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {bookingSegments.map((seg) => {
                const pct =
                  totalBookings > 0
                    ? Math.round((seg.count / totalBookings) * 100)
                    : 0;
                return (
                  <motion.button
                    key={seg.key}
                    type="button"
                    whileHover={{ x: 4 }}
                    onClick={() => navigate(`/admin/bookings?status=${seg.key}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "0.55rem 0.75rem",
                      borderRadius: "12px",
                      border: "1px solid rgba(198,154,82,0.2)",
                      background: "#fbf4e6",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem", fontSize: "0.84rem", fontWeight: 600, color: "#241d18" }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "999px",
                          background: seg.color,
                          flexShrink: 0,
                        }}
                      />
                      <span>{seg.label}</span>
                    </span>
                    <span className="tabular-nums" style={{ fontSize: "0.82rem", color: "#5d5146", fontWeight: 700 }}>
                      {seg.count} <span style={{ fontWeight: 500, opacity: 0.8 }}>({pct}%)</span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Consultation Funnel Animated Bars */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.34, ease: EASE_EDITORIAL }}
          className="panel-card"
          style={{ marginBottom: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div className="panel-header">
            <div>
              <p className="page-eyebrow">Consultations</p>
              <h2>Inquiry Progress</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/inquiries")}
              className="btn-sm-view"
            >
              <span>All inquiries</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", flex: 1, justifyContent: "center" }}>
            {inquiryStages.map((stage, idx) => {
              const pct =
                totalContacts > 0
                  ? Math.round((stage.count / totalContacts) * 100)
                  : 0;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => navigate(`/admin/inquiries?status=${stage.key}`)}
                  style={{
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "0.42rem",
                    }}
                  >
                    <span style={{ fontSize: "0.86rem", fontWeight: 600, color: "#241d18" }}>
                      {stage.label}
                    </span>
                    <span className="tabular-nums" style={{ fontSize: "0.84rem", fontWeight: 700, color: "#241d18" }}>
                      {stage.count}{" "}
                      <span style={{ fontSize: "0.74rem", fontWeight: 500, color: "#5d5146" }}>
                        {pct}%
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      height: 11,
                      borderRadius: "999px",
                      background: "#f5e9d4",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: totalContacts > 0 ? pct / 100 : 0 }}
                      transition={{
                        duration: 0.78,
                        delay: 0.25 + idx * 0.12,
                        ease: EASE_EDITORIAL,
                      }}
                      style={{
                        height: "100%",
                        width: "100%",
                        transformOrigin: "left",
                        borderRadius: "999px",
                        background: stage.color,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* 4. QUICK EDITORIAL CONTROL CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => navigate("/admin/pooja-categories")}
          style={{
            textAlign: "left",
            padding: "1.45rem 1.65rem",
            borderRadius: "24px",
            border: "1px solid rgba(198,154,82,0.34)",
            background: "linear-gradient(135deg, #f5e9d4 0%, #fbf4e6 100%)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            cursor: "pointer",
          }}
        >
          <div>
            <p className="page-eyebrow">Homepage Sync</p>
            <h3 style={{ fontSize: "1.65rem", fontWeight: 600 }}>
              Featured Categories
            </h3>
            <p style={{ fontSize: "0.82rem", color: "#5d5146", marginTop: "0.2rem" }}>
              Choose which categories appear in Find Your Perfect Pooja.
            </p>
          </div>
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: "999px",
              background: "#123229",
              color: "#e5be73",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ArrowRight size={18} />
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => navigate("/admin/poojas")}
          style={{
            textAlign: "left",
            padding: "1.45rem 1.65rem",
            borderRadius: "24px",
            border: "1px solid rgba(198,154,82,0.34)",
            background: "linear-gradient(135deg, #fffdf8 0%, #f5e9d4 100%)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            cursor: "pointer",
          }}
        >
          <div>
            <p className="page-eyebrow">Carousel Control</p>
            <h3 style={{ fontSize: "1.65rem", fontWeight: 600 }}>
              Most Selling Poojas
            </h3>
            <p style={{ fontSize: "0.82rem", color: "#5d5146", marginTop: "0.2rem" }}>
              Manage pricing, images, and homepage Popular Poojas highlights.
            </p>
          </div>
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: "999px",
              background: "#e65d20",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ArrowRight size={18} />
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default DashboardHome;
