import { Link } from "react-router-dom";

export function SacredEmblem({ size = 34, color = "#e65d20" }) {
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
        strokeOpacity="0.5"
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

export function BrandLogo({ tone = "dark", to = "/admin", badge = "" }) {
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
      <SacredEmblem size={34} color={isLight ? "#e5be73" : "#e65d20"} />
      <span
        style={{
          fontFamily: "Cormorant Garamond, Georgia, serif",
          fontSize: "1.55rem",
          fontWeight: 600,
          letterSpacing: "0.01em",
          color: isLight ? "#fbf4e6" : "#241d18",
          lineHeight: 1,
        }}
      >
        Pooja
        <span style={{ color: isLight ? "#e5be73" : "#e65d20" }}>Dekho</span>
      </span>
      {badge && (
        <span
          style={{
            padding: "0.18rem 0.6rem",
            fontSize: "0.64rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            borderRadius: "999px",
            border: "1px solid rgba(198, 154, 82, 0.45)",
            background: isLight ? "rgba(229, 190, 115, 0.14)" : "#f5e9d4",
            color: isLight ? "#e5be73" : "#123229",
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

export function LotusDivider({ style = {} }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.65rem",
        ...style,
      }}
    >
      <span
        style={{
          width: "56px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(198,154,82,0.55))",
        }}
      />
      <svg width="24" height="14" viewBox="0 0 28 16" fill="none">
        <path d="M14 2L17.5 8L14 14L10.5 8L14 2Z" stroke="#c69a52" strokeWidth="1.2" />
        <path
          d="M14 5.2C11.2 6.8 8.5 8 4 8C8.5 8 11.2 9.2 14 10.8C16.8 9.2 19.5 8 24 8C19.5 8 16.8 6.8 14 5.2Z"
          stroke="#c69a52"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle cx="14" cy="8" r="1.4" fill="#c69a52" />
      </svg>
      <span
        style={{
          width: "56px",
          height: "1px",
          background: "linear-gradient(90deg, rgba(198,154,82,0.55), transparent)",
        }}
      />
    </div>
  );
}
