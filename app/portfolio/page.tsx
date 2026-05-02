"use client";

import { useRouter } from "next/navigation";
import FadeIn from "@/components/FadeIn";
import FloatingDisc from "@/components/FloatingDisc";
import SectionLabel from "@/components/SectionLabel";
import GoldButton from "@/components/GoldButton";
import EQBars from "@/components/EQBars";
import { PORTFOLIO_ITEMS } from "@/lib/data";

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function PortfolioPage() {
  const router = useRouter();
  const types = ["All", ...Array.from(new Set(PORTFOLIO_ITEMS.map((p) => p.type)))];
  const hasItems = PORTFOLIO_ITEMS.length > 0;

  return (
    <>
      <section
        style={{
          padding: "140px 24px 60px",
          background: "transparent",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: NOISE }} />
        <FloatingDisc size={220} top="0%" left="-4%" opacity={0.04} />
        <FadeIn>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="BobbyYo" style={{ height: "clamp(60px, 10vw, 100px)", width: "auto", display: "block", margin: "0 auto 28px", mixBlendMode: "multiply" }} />
          <SectionLabel>Portfolio</SectionLabel>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 700,
              color: "#1A1714",
              margin: "0 0 16px",
            }}
          >
            The <span style={{ color: "#4472C4", fontStyle: "italic" }}>Vibe</span> in Action
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 17,
              color: "#706860",
              maxWidth: 560,
              lineHeight: 1.7,
              margin: "0 auto",
            }}
          >
            Real events. Real energy. Documented live.
          </p>
        </FadeIn>
      </section>

      <section style={{ padding: "40px 24px 100px", background: "transparent" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>

          {hasItems ? (
            <>
              {/* Filter tabs — only shown when there are items */}
              <FadeIn>
                <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap", justifyContent: "center" }}>
                  {types.map((t) => (
                    <button
                      key={t}
                      style={{
                        padding: "8px 20px",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: 1,
                        cursor: "pointer",
                        background: "transparent",
                        color: "#8A7E70",
                        border: "1px solid rgba(68,114,196,0.15)",
                        transition: "all 0.3s",
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </FadeIn>

              {/* Photo grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {PORTFOLIO_ITEMS.map((item, i) => (
                  <FadeIn key={item.id} delay={i * 0.06}>
                    <div
                      style={{
                        aspectRatio: "4/3",
                        position: "relative",
                        overflow: "hidden",
                        border: "1px solid rgba(68,114,196,0.08)",
                        transition: "border-color 0.3s",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(68,114,196,0.3)";
                        const overlay = e.currentTarget.querySelector<HTMLDivElement>(".ov");
                        if (overlay) overlay.style.opacity = "1";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(68,114,196,0.08)";
                        const overlay = e.currentTarget.querySelector<HTMLDivElement>(".ov");
                        if (overlay) overlay.style.opacity = "0";
                      }}
                    >
                      {item.src && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.src} alt={item.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      )}
                      <div
                        className="ov"
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "rgba(18,16,14,0.85)",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                          padding: 20,
                          opacity: 0,
                          transition: "opacity 0.3s",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: 11,
                            color: "#4472C4",
                            letterSpacing: 2,
                            textTransform: "uppercase",
                            marginBottom: 6,
                          }}
                        >
                          {item.type}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 16,
                            color: "#F5F0E8",
                            lineHeight: 1.4,
                          }}
                        >
                          {item.caption}
                        </span>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </>
          ) : (
            /* Empty state */
            <FadeIn delay={0.1}>
              <div
                style={{
                  textAlign: "center",
                  padding: "80px 32px",
                  border: "1px solid rgba(68,114,196,0.08)",
                  maxWidth: 560,
                  margin: "0 auto",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                  <EQBars count={7} height={40} color="rgba(68,114,196,0.2)" />
                </div>
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 22,
                    fontStyle: "italic",
                    color: "#9A9080",
                    margin: "0 0 12px",
                    lineHeight: 1.5,
                  }}
                >
                  Gallery coming soon.
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    color: "#B8B0A8",
                    margin: "0 0 32px",
                    lineHeight: 1.6,
                  }}
                >
                  Events are being booked — photos will populate here as gigs go down.
                </p>
                <GoldButton onClick={() => router.push("/contact")}>BOOK YOUR EVENT</GoldButton>
              </div>
            </FadeIn>
          )}
        </div>
      </section>
    </>
  );
}
