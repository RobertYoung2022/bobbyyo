"use client";

import { ReactNode } from "react";

interface GoldButtonProps {
  children: ReactNode;
  onClick?: () => void;
  ghost?: boolean;
}

export default function GoldButton({ children, onClick, ghost = false }: GoldButtonProps) {
  const base = ghost
    ? { background: "transparent", color: "#4472C4", border: "1px solid rgba(68,114,196,0.35)" }
    : { background: "#4472C4", color: "#F8F6F2", border: "none" };

  return (
    <button
      onClick={onClick}
      style={{
        ...base,
        padding: "16px 44px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14,
        fontWeight: ghost ? 500 : 600,
        letterSpacing: 1.5,
        cursor: "pointer",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        if (ghost) {
          el.style.borderColor = "#4472C4";
          el.style.background = "rgba(68,114,196,0.06)";
        } else {
          el.style.background = "#3560B0";
          el.style.transform = "translateY(-2px)";
          el.style.boxShadow = "0 8px 32px rgba(68,114,196,0.25)";
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        if (ghost) {
          el.style.borderColor = "rgba(68,114,196,0.35)";
          el.style.background = "transparent";
        } else {
          el.style.background = "#4472C4";
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "none";
        }
      }}
    >
      {children}
    </button>
  );
}
