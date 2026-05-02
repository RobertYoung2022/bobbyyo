"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

interface ServiceItem {
  name: string;
  price: string;
  desc: string;
}

export default function ServiceRow({ item, delay, index }: { item: ServiceItem; delay: number; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: "28px 32px",
          border: `1px solid ${hovered ? "rgba(68,114,196,0.3)" : "rgba(68,114,196,0.08)"}`,
          background: hovered ? "rgba(68,114,196,0.04)" : "transparent",
          transition: "all 0.4s ease",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 32,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'Playfair Display', serif",
            fontSize: 48,
            fontWeight: 700,
            color: hovered ? "rgba(68,114,196,0.08)" : "rgba(68,114,196,0.04)",
            transition: "color 0.4s",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        <div style={{ flex: 1, paddingLeft: 48 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, fontWeight: 600, color: "#1A1714", margin: "0 0 6px" }}>
            {item.name}
          </h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#706860", margin: 0, lineHeight: 1.6, maxWidth: 560 }}>
            {item.desc}
          </p>
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#4472C4", whiteSpace: "nowrap" }}>
          {item.price}
        </div>
      </div>
    </FadeIn>
  );
}
