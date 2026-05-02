import { Suspense } from "react";
import Link from "next/link";
import EQBars from "@/components/EQBars";
import FadeIn from "@/components/FadeIn";
import FloatingDisc from "@/components/FloatingDisc";
import SectionLabel from "@/components/SectionLabel";
import SectionDivider from "@/components/SectionDivider";
import GetStarted from "@/components/GetStarted";
import ScrollToAbout from "@/components/ScrollToAbout";
import { SERVICE_OVERVIEW, HOW_I_WORK } from "@/lib/data";

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function HomePage() {
  return (
    <>
      <Suspense>
        <ScrollToAbout />
      </Suspense>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "120px 24px 80px",
          position: "relative",
          overflow: "hidden",
          background: "transparent",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(68,114,196,0.08) 0%, transparent 70%)",
            animation: "heroPulse 6s ease-in-out infinite",
          }}
        />
        <FloatingDisc size={260} top="8%" right="-3%" opacity={0.05} />
        <FloatingDisc size={140} top="65%" left="3%" opacity={0.04} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: NOISE }} />

        <FadeIn delay={0.12}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="BobbyYo"
            style={{
              height: "clamp(100px, 18vw, 200px)",
              width: "auto",
              display: "block",
              margin: "0 auto",
              mixBlendMode: "multiply",
            }}
          />
        </FadeIn>
        <FadeIn delay={0.25}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "28px 0 32px" }}>
            <div style={{ width: 40, height: 1, background: "rgba(68,114,196,0.4)" }} />
            <EQBars count={7} height={28} color="rgba(68,114,196,0.5)" />
            <div style={{ width: 40, height: 1, background: "rgba(68,114,196,0.4)" }} />
          </div>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(18px, 2.5vw, 24px)",
              color: "#4472C4",
              fontStyle: "italic",
              maxWidth: 600,
              lineHeight: 1.5,
              margin: "0 auto 24px",
              letterSpacing: 0.5,
            }}
          >
            Good music. Great energy.<br />Curated sound for events worth showing up to.
          </p>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 17,
              color: "#706860",
              maxWidth: 500,
              lineHeight: 1.7,
              margin: "0 auto 36px",
            }}
          >
            Every set is personal. Every booking is intentional. The kind of night your guests won&apos;t stop talking about.
          </p>
        </FadeIn>
        <FadeIn delay={0.5}>
          <Link href="/contact" className="gold-link">
            BOOK YOUR EVENT
          </Link>
        </FadeIn>
      </section>

      {/* Services Overview */}
      <section
        style={{
          padding: "100px 24px",
          background: "transparent",
          borderTop: "1px solid rgba(68,114,196,0.06)",
          position: "relative",
        }}
      >
        <FloatingDisc size={180} top="10%" right="-2%" opacity={0.03} />
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel>What&apos;s Available</SectionLabel>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(30px, 5vw, 46px)",
                fontWeight: 700,
                color: "#1A1714",
                margin: "0 0 16px",
              }}
            >
              Your Event. <span style={{ color: "#4472C4", fontStyle: "italic" }}>Your Sound.</span>
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: "#706860",
                maxWidth: 520,
                lineHeight: 1.7,
                margin: "0 0 48px",
              }}
            >
              Every booking gets full attention — from the first conversation to the final song. A look at what&apos;s on the calendar.
            </p>
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
            {SERVICE_OVERVIEW.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.06}>
                <div
                  className="service-item"
                  style={{
                    padding: "24px 32px",
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                  }}
                >
                  <EQBars count={3} height={18} color="rgba(68,114,196,0.35)" />
                  <div style={{ flex: 1 }}>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 19,
                        fontWeight: 600,
                        color: "#1A1714",
                        margin: "0 0 4px",
                      }}
                    >
                      {item.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 14,
                        color: "#706860",
                        margin: 0,
                        lineHeight: 1.6,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Link href="/services" className="ghost-link">
                VIEW PRICING & PACKAGES <span style={{ fontSize: 18, lineHeight: 1 }}>→</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        style={{
          padding: "100px 24px",
          background: "linear-gradient(180deg, #EDE9E2 0%, #F8F6F2 100%)",
          borderTop: "1px solid rgba(68,114,196,0.06)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <FloatingDisc size={300} top="-5%" left="-8%" opacity={0.03} />
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel>About</SectionLabel>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 4.5vw, 44px)",
                fontWeight: 700,
                color: "#1A1714",
                margin: "0 0 12px",
                lineHeight: 1.15,
              }}
            >
              Selective about the gig.<br />
              <span style={{ color: "#4472C4", fontStyle: "italic" }}>Intentional about the sound.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: "#706860",
                lineHeight: 1.8,
                maxWidth: 640,
                marginBottom: 56,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <p style={{ margin: 0 }}>
                BobbyYo — San Antonio DJ. The approach is simple: fewer events, done better. When a booking makes the
                calendar, it gets full investment — preparation, presence, and energy from the first song to the last.
              </p>
              <p style={{ margin: 0 }}>
                Reading the room. Programming the energy. Moving across genres without whiplash — grown grooves into
                steppers into Afrobeats into throwbacks, all in the same pocket. Guests don&apos;t need to know how it
                works. They just need to feel it.
              </p>
              <p style={{ margin: 0 }}>
                U.S. military veteran. The same discipline, punctuality, and accountability from service — applied to
                every event. If there&apos;s a timeline, it gets respected.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <SectionDivider label="What to Expect" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {HOW_I_WORK.map((item, i) => (
              <FadeIn key={item.title} delay={0.25 + i * 0.08}>
                <div
                  className="about-card"
                  style={{ padding: "28px", height: "100%" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <EQBars count={2} height={12} color="rgba(68,114,196,0.4)" />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#1A1714" }}>
                      {item.title}
                    </span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#8A7E70", lineHeight: 1.7, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "80px 24px", background: "transparent", borderTop: "1px solid rgba(68,114,196,0.06)" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <SectionLabel>What People Are Saying</SectionLabel>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 26,
                fontStyle: "italic",
                color: "#9A9080",
                lineHeight: 1.6,
                margin: "24px 0",
              }}
            >
              &ldquo;Reviews from real clients dropping soon.&rdquo;
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#B8B0A8", margin: 0 }}>
              Currently booking events — testimonials will live here.
            </p>
          </FadeIn>
        </div>
      </section>

      <GetStarted />
    </>
  );
}
