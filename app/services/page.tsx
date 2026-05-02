"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FadeIn from "@/components/FadeIn";
import FloatingDisc from "@/components/FloatingDisc";
import SectionLabel from "@/components/SectionLabel";
import SectionDivider from "@/components/SectionDivider";
import GoldButton from "@/components/GoldButton";
import EQBars from "@/components/EQBars";
import { DAYTIME_SERVICES, CORPORATE_SERVICES } from "@/lib/data";

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function LaunchSpecialBanner() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => router.push("/contact?promo=launch-special")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "20px 28px",
        marginBottom: 60,
        background: hovered ? "rgba(68,114,196,0.13)" : "rgba(68,114,196,0.08)",
        borderTop: `1px solid ${hovered ? "rgba(68,114,196,0.55)" : "rgba(68,114,196,0.35)"}`,
        borderRight: `1px solid ${hovered ? "rgba(68,114,196,0.55)" : "rgba(68,114,196,0.35)"}`,
        borderBottom: `1px solid ${hovered ? "rgba(68,114,196,0.55)" : "rgba(68,114,196,0.35)"}`,
        borderLeft: "4px solid #4472C4",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
    >
      <EQBars count={4} height={20} color="#4472C4" />
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            color: "#4472C4",
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Launch Special
        </div>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            color: "#4A4240",
            lineHeight: 1.5,
          }}
        >
          20% off your first booking. Limited to the first 3 clients — click to claim your spot.
        </div>
      </div>
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          fontWeight: 700,
          color: hovered ? "#4472C4" : "rgba(68,114,196,0.7)",
          letterSpacing: 1.5,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          padding: "6px 12px",
          border: `1px solid ${hovered ? "#4472C4" : "rgba(68,114,196,0.3)"}`,
          transition: "all 0.25s ease",
        }}
      >
        CLAIM OFFER →
      </div>
    </div>
  );
}

function ServiceCard({ item, index, delay }: { item: { name: string; price: string; desc: string }; index: number; delay: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          padding: "32px 28px",
          border: `1px solid ${hovered ? "rgba(68,114,196,0.3)" : "rgba(68,114,196,0.08)"}`,
          background: hovered ? "rgba(68,114,196,0.04)" : "transparent",
          transition: "all 0.35s ease",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          position: "relative",
          height: "100%",
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 44,
            fontWeight: 700,
            color: hovered ? "rgba(68,114,196,0.32)" : "rgba(68,114,196,0.18)",
            lineHeight: 1,
            transition: "color 0.35s",
            userSelect: "none",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        <div>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 600,
              color: "#1A1714",
              margin: "0 0 8px",
            }}
          >
            {item.name}
          </h3>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              color: "#8A7E70",
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            {item.desc}
          </p>
        </div>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            fontWeight: 600,
            color: "#4472C4",
            paddingTop: 10,
            borderTop: "1px solid rgba(68,114,196,0.1)",
            marginTop: "auto",
          }}
        >
          {item.price}
        </div>
      </div>
    </FadeIn>
  );
}

export default function ServicesPage() {
  const router = useRouter();

  return (
    <>
      <section
        style={{
          padding: "165px 24px 72px",
          background: "transparent",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: NOISE }} />
        <FloatingDisc size={200} top="5%" right="-3%" opacity={0.04} />
        <FadeIn>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="BobbyYo" style={{ height: "clamp(60px, 10vw, 100px)", width: "auto", display: "block", margin: "0 auto 28px", mixBlendMode: "multiply" }} />
          <SectionLabel>Services & Pricing</SectionLabel>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(38px, 6vw, 58px)",
              fontWeight: 700,
              color: "#1A1714",
              margin: "0 0 20px",
            }}
          >
            The Sound Your Event <span style={{ color: "#4472C4", fontStyle: "italic" }}>Deserves</span>
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 18,
              color: "#706860",
              maxWidth: 680,
              lineHeight: 1.7,
              margin: "0 auto",
            }}
          >
            Every booking includes pre-event consultation, professional sound, wireless mic, full setup and breakdown — no hidden fees, no surprises.
          </p>
        </FadeIn>
      </section>

      <section style={{ padding: "0 24px 100px", background: "transparent" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>

          {/* Launch Special — prominent notification at top of content */}
          <FadeIn>
            <LaunchSpecialBanner /></FadeIn>

          {/* Events */}
          <FadeIn>
            <SectionDivider label="Events" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 56 }}>
            {DAYTIME_SERVICES.map((item, i) => (
              <ServiceCard key={item.name} item={item} index={i} delay={i * 0.08} />
            ))}
          </div>

          {/* Corporate */}
          <FadeIn>
            <SectionDivider label="Corporate & Veteran-Connected" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 56 }}>
            {CORPORATE_SERVICES.map((item, i) => (
              <ServiceCard key={item.name} item={item} index={i + 3} delay={i * 0.08} />
            ))}
          </div>

          {/* Add-ons */}
          <FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 44 }}>
              <div
                style={{
                  padding: "22px 26px",
                  border: "1px solid rgba(68,114,196,0.1)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(68,114,196,0.25)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(68,114,196,0.1)"; }}
              >
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, color: "#1A1714" }}>
                    Overtime
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9A9080", marginTop: 3 }}>
                    Additional time beyond your package
                  </div>
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, color: "#4472C4" }}>
                  $125 / hr
                </span>
              </div>
              <div
                style={{
                  padding: "22px 26px",
                  border: "1px solid rgba(68,114,196,0.08)",
                  background: "rgba(68,114,196,0.02)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#4A4240",
                      fontStyle: "italic",
                    }}
                  >
                    Weddings
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9A9080", marginTop: 3 }}>
                    By referral only
                  </div>
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, color: "#8A7E70" }}>
                  From $1,300
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Includes */}
          <FadeIn>
            <div
              style={{
                padding: 32,
                border: "1px solid rgba(68,114,196,0.1)",
                background: "rgba(68,114,196,0.02)",
                marginBottom: 52,
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#4472C4",
                  letterSpacing: 1.5,
                  marginBottom: 18,
                  textTransform: "uppercase",
                }}
              >
                Every Booking Includes
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  "Professional-grade sound system",
                  "Wireless microphone for announcements & toasts",
                  "Pre-event playlist consultation",
                  "Setup & breakdown included",
                ].map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 15,
                      color: "#706860",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: "#4472C4", marginTop: 2 }}>✓</span> {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 16,
                  color: "#8A7E70",
                  marginBottom: 24,
                }}
              >
                Final pricing based on event details, duration, and requirements.
              </p>
              <GoldButton onClick={() => router.push("/contact")}>GET A CUSTOM QUOTE</GoldButton>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
