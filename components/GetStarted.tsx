"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";
import FloatingDisc from "./FloatingDisc";

const IS: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  background: "#FFFFFF",
  border: "1px solid rgba(68,114,196,0.15)",
  color: "#1A1714",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 15,
  outline: "none",
  transition: "border-color 0.3s, background 0.3s",
  boxSizing: "border-box",
};

const LS: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: 1.5,
  color: "#8A7E70",
  textTransform: "uppercase",
  marginBottom: 8,
  display: "block",
};

const fh = (e: React.FocusEvent<HTMLInputElement>) => {
  e.target.style.borderColor = "#4472C4";
  e.target.style.background = "rgba(68,114,196,0.05)";
};
const bh = (e: React.FocusEvent<HTMLInputElement>) => {
  e.target.style.borderColor = "rgba(68,114,196,0.15)";
  e.target.style.background = "#FFFFFF";
};

export default function GetStarted() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleGo = () => {
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (email) params.set("email", email);
    router.push(`/contact?${params.toString()}`);
  };

  return (
    <section
      style={{
        padding: "100px 24px",
        background: "rgba(68,114,196,0.05)",
        borderTop: "1px solid rgba(68,114,196,0.06)",
        position: "relative",
      }}
    >
      <FloatingDisc size={160} top="10%" right="5%" opacity={0.025} />
      <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <SectionLabel>Get Started</SectionLabel>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#1A1714",
              margin: "0 0 12px",
            }}
          >
            Let&apos;s Make It <span style={{ color: "#4472C4", fontStyle: "italic" }}>Sound Right</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#706860", margin: "0 0 36px", lineHeight: 1.6 }}>
            Drop your name and email — the rest happens from there.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ textAlign: "left" }}>
                <label style={LS}>Name</label>
                <input
                  type="text"
                  style={IS}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={fh}
                  onBlur={bh}
                  placeholder="Your name"
                />
              </div>
              <div style={{ textAlign: "left" }}>
                <label style={LS}>Email</label>
                <input
                  type="email"
                  style={IS}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={fh}
                  onBlur={bh}
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <button
              onClick={handleGo}
              style={{
                width: "100%",
                padding: "18px",
                background: "#4472C4",
                color: "#F8F6F2",
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: 1.5,
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#3560B0";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 24px rgba(68,114,196,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#4472C4";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              LET&apos;S GO →
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
