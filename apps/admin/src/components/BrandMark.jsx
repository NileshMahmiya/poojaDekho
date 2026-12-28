import { Link } from "react-router-dom";

export function SacredEmblem({ size = 34, color = "#c46a24" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M20 9.5C22.4 13.1 24.5 15.8 24.5 18.6C24.5 21.1 22.5 23 20 23C17.5 23 15.5 21.1 15.5 18.6C15.5 15.8 17.6 13.1 20 9.5Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M20 14.5C21 16 21.8 17.3 21.8 18.6C21.8 19.7 21 20.5 20 20.5C19 20.5 18.2 19.7 18.2 18.6C18.2 17.3 19 16 20 14.5Z"
        fill={color}
        fillOpacity="0.85"
      />
      <path
        d="M9.5 23.5C11.8 27.6 15.7 29.5 20 29.5C24.3 29.5 28.2 27.6 30.5 23.5H9.5Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 31.5H24.5"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ tone = "dark", to = "/", badge = "" }) {
  const isLight = tone === "light";

  return (
    <Link
      to={to}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.6rem",
        textDecoration: "none",
      }}
    >
      <SacredEmblem size={34} color={isLight ? "#d7b670" : "#c46a24"} />
      <span
        style={{
          fontFamily: "Cormorant Garamond, Georgia, serif",
          fontSize: "1.55rem",
          fontWeight: 600,
          letterSpacing: "0.01em",
          color: isLight ? "#fff8e9" : "#472d22",
          lineHeight: 1,
        }}
      >
        Pooja
        <span style={{ color: isLight ? "#d7b670" : "#c46a24" }}>Dekho</span>
      </span>
      {badge && (
        <span
          style={{
            marginLeft: "0.15rem",
            padding: "0.18rem 0.5rem",
            fontSize: "0.64rem",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            borderRadius: "3px",
            border: "1px solid rgba(181, 138, 59, 0.55)",
            background: isLight ? "rgba(215, 182, 112, 0.14)" : "#f8eed8",
            color: isLight ? "#d7b670" : "#472d22",
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

export function LotusDivider({ tone = "gold", style = {} }) {
  const isLight = tone === "light";
  const line = isLight ? "rgba(215, 182, 112, 0.35)" : "rgba(181, 138, 59, 0.38)";
  const color = isLight ? "#d7b670" : "#b58a3b";

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        ...style,
      }}
    >
      <span style={{ width: "64px", height: "1px", background: line }} />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path d="M14 2L17.5 8L14 14L10.5 8L14 2Z" stroke={color} strokeWidth="1.2" />
        <path
          d="M14 5.2C11.2 6.8 8.5 8 4 8C8.5 8 11.2 9.2 14 10.8C16.8 9.2 19.5 8 24 8C19.5 8 16.8 6.8 14 5.2Z"
          stroke={color}
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle cx="14" cy="8" r="1.4" fill={color} />
      </svg>
      <span style={{ width: "64px", height: "1px", background: line }} />
    </div>
  );
}

export function MandalaWatermark({ size = 380, color = "#d7b670", opacity = 0.06, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ pointerEvents: "none", opacity, ...style }}
    >
      <circle cx="200" cy="200" r="185" stroke={color} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="152" stroke={color} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="118" stroke={color} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="76" stroke={color} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="32" stroke={color} strokeWidth="0.8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="200"
          y1="168"
          x2="200"
          y2="15"
          stroke={color}
          strokeWidth="0.6"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={`p-${i}`}
          cx="200"
          cy="82"
          rx="18"
          ry="46"
          stroke={color}
          strokeWidth="0.7"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}
    </svg>
  );
}
