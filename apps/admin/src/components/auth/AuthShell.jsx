import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "../BrandMark";

export function AuthShell({ title, subtitle, children, footer }) {
  const websiteUrl =
    import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        background: "#fbf4e6",
      }}
    >
      {/* Left Deep Forest Editorial Visual */}
      <aside
        style={{
          position: "relative",
          minHeight: "280px",
          background: "#123229",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2.5rem",
        }}
      >
        <img
          src="/images/temple-sunrise.jpg"
          alt="Carved sandstone temple courtyard at sunrise"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.72,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(18,50,41,0.72) 0%, rgba(18,50,41,0.28) 45%, rgba(11,34,27,0.92) 100%)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <BrandLogo tone="light" to="/login" badge="Admin" />
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "420px" }}>
          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "2rem",
              fontWeight: 600,
              lineHeight: 1.2,
              color: "#ffffff",
            }}
          >
            Manage poojas, categories, bookings, payments, and consultation
            requests in one workspace.
          </p>
        </div>
      </aside>

      {/* Right Sign-In Column */}
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2rem clamp(1.25rem, 4vw, 4rem)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <a
            href={websiteUrl}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 0.9rem",
              borderRadius: "999px",
              border: "1px solid rgba(198, 154, 82, 0.35)",
              background: "#fffdf8",
              fontSize: "0.78rem",
              color: "#5d5146",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} />
            <span>Public Website</span>
          </a>
        </div>

        <div style={{ maxWidth: "430px", width: "100%", margin: "2rem auto" }}>
          <div style={{ marginBottom: "1.6rem" }}>
            <h1
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "2.5rem",
                fontWeight: 600,
                color: "#241d18",
                lineHeight: 1.08,
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p style={{ fontSize: "0.9rem", color: "#5d5146", marginTop: "0.4rem" }}>
                {subtitle}
              </p>
            )}
          </div>

          <div
            style={{
              background: "#fffdf8",
              border: "1px solid rgba(198, 154, 82, 0.3)",
              borderRadius: "24px",
              padding: "2rem",
              boxShadow: "0 16px 40px -20px rgba(36, 29, 24, 0.16)",
            }}
          >
            {children}
          </div>

          {footer && (
            <div
              style={{
                marginTop: "1.25rem",
                textAlign: "center",
                fontSize: "0.84rem",
                color: "#5d5146",
              }}
            >
              {footer}
            </div>
          )}
        </div>

        <p style={{ textAlign: "center", fontSize: "0.74rem", color: "#5d5146" }}>
          &copy; {new Date().getFullYear()} PoojaDekho Operations
        </p>
      </main>
    </div>
  );
}
