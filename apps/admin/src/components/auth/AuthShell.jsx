import { Link } from "react-router-dom";
import { BrandLogo, LotusDivider } from "../BrandMark";

export function AuthShell({ eyebrow = "PoojaDekho", title, subtitle, children, footer }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        background: "#fff8e9",
      }}
    >
      {/* Left Editorial Visual Panel */}
      <aside
        style={{
          position: "relative",
          minHeight: "300px",
          background: "#472d22",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2.5rem",
        }}
      >
        <img
          src="/images/sacred-diya.jpg"
          alt="Hand-hammered brass diya lamp with marigold petals on carved sandstone"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.85,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(46,27,19,0.58) 0%, rgba(46,27,19,0.2) 45%, rgba(46,27,19,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "18px",
            border: "1px solid rgba(215, 182, 112, 0.3)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <BrandLogo tone="light" to="/" />
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "400px" }}>
          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.8rem",
              fontStyle: "italic",
              lineHeight: 1.32,
              color: "#fff8e9",
            }}
          >
            &ldquo;Where devotion meets clarity — every ritual performed with
            authentic Vedic vidhi and care.&rdquo;
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#d7b670",
            }}
          >
            Trusted Vedic Services
          </p>
        </div>
      </aside>

      {/* Right Form Column */}
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2rem clamp(1.25rem, 4vw, 4rem)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Link
            to="/"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#7c5e4e",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← Back to Home
          </Link>
        </div>

        <div style={{ maxWidth: "440px", width: "100%", margin: "2rem auto" }}>
          <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#c46a24",
              }}
            >
              {eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "2.5rem",
                fontWeight: 600,
                color: "#472d22",
                marginTop: "0.35rem",
              }}
            >
              {title}
            </h1>
            <LotusDivider style={{ margin: "0.75rem auto" }} />
            {subtitle && (
              <p style={{ fontSize: "0.9rem", color: "#7c5e4e", lineHeight: 1.6 }}>
                {subtitle}
              </p>
            )}
          </div>

          <div className="sacred-frame" style={{ padding: "2rem" }}>
            {children}
          </div>

          {footer && (
            <div
              style={{
                marginTop: "1.4rem",
                textAlign: "center",
                fontSize: "0.86rem",
                color: "#7c5e4e",
              }}
            >
              {footer}
            </div>
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.72rem",
            color: "rgba(124, 94, 78, 0.8)",
          }}
        >
          &copy; {new Date().getFullYear()} PoojaDekho &middot; Sacred rituals with devotion
        </p>
      </main>
    </div>
  );
}
