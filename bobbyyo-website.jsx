import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const SERVICE_OVERVIEW = [
  { name: "Brunches & Brunch Parties", desc: "Low and warm on arrival, full groove by the second mimosa round." },
  { name: "Day Parties & Rooftops", desc: "The kind of afternoon where nobody checks the time because the music won't let them." },
  { name: "Private Events", desc: "Birthdays, baby showers, graduations — multi-generational crowds that need one DJ who keeps everyone on the same page." },
  { name: "Corporate Functions", desc: "Professional sound that keeps the energy right without getting in the way of business." },
  { name: "Veteran & Military Events", desc: "MWR, military balls, veteran nonprofit galas — I know the coordination, the protocol, and the room." },
  { name: "Evening & Special Occasions", desc: "Select evening bookings for events worth the late set. Not every night — just the right ones." },
];

const DAYTIME_SERVICES = [
  { name: "Brunch Set", price: "Starting at $450", desc: "Brunch parties, restaurant sets, weekend lunch vibes — warm grooves that build as the morning unfolds." },
  { name: "Private Event", price: "Starting at $550", desc: "Birthdays, baby showers, graduations, family gatherings — multi-generational crowds, one DJ who keeps the whole room locked in." },
  { name: "Day Party", price: "Starting at $600", desc: "Rooftops, pool parties, outdoor day parties — the kind of afternoon where nobody checks the time because the music won't let them." },
];

const CORPORATE_SERVICES = [
  { name: "Corporate Event", price: "Starting at $700", desc: "Corporate lunches, brand activations, store openings, office events — professional sound that keeps the energy right without getting in the way of business." },
  { name: "Veteran / Military", price: "Starting at $900", desc: "MWR events, military balls, veteran nonprofit galas, unit functions — I know the coordination, the protocol, and the room." },
  { name: "Corporate Half-Day", price: "Starting at $1,100", desc: "Full corporate events, sponsored activations, charity events — multi-phase programming from networking through entertainment." },
];

const HOW_I_WORK = [
  { title: "Consultation", desc: "Before anything else, I need to hear from you. What's the event? Who's in the room? What do you want people to feel? Give me the must-plays, the do-not-plays, and the energy you're going for — so the playlist is built around what you actually want." },
  { title: "Planning & Prep", desc: "I build a tailored playlist based on our conversation and share it with you for review before the event. You have full input on the direction. If you have a coordinator, planner, or venue contact, I'll sync with them directly on timeline and logistics." },
  { title: "Day Of", desc: "I arrive early, set up, and sound-check before your first guest walks in. Professional sound system, clean booth, wireless mic ready for toasts or announcements. From there, I mix live — real transitions, real-time adjustments based on the room." },
  { title: "After the Event", desc: "I break down, clear out, and follow up. If there's anything we discussed that needs a debrief — feedback, future bookings, referrals — I'm accessible and responsive. The relationship doesn't end when the music stops." },
];

const PORTFOLIO_PLACEHOLDER = [
  { id: 1, type: "Brunch", caption: "Sunday brunch set — neo-soul into Afrobeats" },
  { id: 2, type: "Day Party", caption: "Backyard birthday — 60+ guests, multi-generational" },
  { id: 3, type: "Corporate", caption: "Midday corporate mixer — ambient to social hour" },
  { id: 4, type: "Rooftop", caption: "Golden hour rooftop session" },
  { id: 5, type: "Private", caption: "Family reunion — throwbacks into modern R&B" },
  { id: 6, type: "Brunch", caption: "Weekend lunch set — restaurant lounge" },
];

/* ═══════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════ */

function useInView(t = 0.12) { const r = useRef(null); const [v, s] = useState(false); useEffect(() => { const e = r.current; if (!e) return; const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { s(true); o.unobserve(e); } }, { threshold: t }); o.observe(e); return () => o.disconnect(); }, [t]); return [r, v]; }

function FadeIn({ children, delay = 0 }) { const [r, v] = useInView(); return <div ref={r} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>{children}</div>; }

function EQBars({ count = 5, height = 40, color = "#C4A46A" }) {
  return <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height }}>{Array.from({ length: count }).map((_, i) => <div key={i} style={{ width: 4, background: color, borderRadius: 2, animation: `eqBounce ${0.8 + i * 0.15}s ease-in-out infinite alternate`, animationDelay: `${i * 0.1}s`, minHeight: 6 }} />)}</div>;
}

function FloatingDisc({ size = 180, top, right, left, opacity = 0.06 }) {
  return <div style={{ position: "absolute", top, right, left, width: size, height: size, borderRadius: "50%", opacity, pointerEvents: "none", background: `conic-gradient(from 0deg, rgba(196,164,106,0.3), transparent, rgba(196,164,106,0.15), transparent, rgba(196,164,106,0.3))`, animation: "spin 20s linear infinite" }}><div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: size * 0.15, height: size * 0.15, borderRadius: "50%", background: "rgba(196,164,106,0.4)" }} /><div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: size * 0.55, height: size * 0.55, borderRadius: "50%", border: "1px solid rgba(196,164,106,0.2)" }} /></div>;
}

function SectionLabel({ children }) { return <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: 4, color: "#C4A46A", marginBottom: 16, textTransform: "uppercase" }}>{children}</div>; }

function SectionDivider({ label }) { return <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: 3, color: "#706859", marginBottom: 16, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 20, height: 1, background: "#C4A46A" }} />{label}</div>; }

function GoldButton({ children, onClick, ghost = false }) {
  const b = ghost ? { background: "transparent", color: "#C4A46A", border: "1px solid rgba(196,164,106,0.35)" } : { background: "#C4A46A", color: "#12100E", border: "none" };
  return <button onClick={onClick} style={{ ...b, padding: "16px 44px", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: ghost ? 500 : 600, letterSpacing: 1.5, cursor: "pointer", transition: "all 0.3s" }}
    onMouseEnter={(e) => { if (ghost) { e.target.style.borderColor = "#C4A46A"; e.target.style.background = "rgba(196,164,106,0.06)"; } else { e.target.style.background = "#D4B87A"; e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(196,164,106,0.25)"; } }}
    onMouseLeave={(e) => { if (ghost) { e.target.style.borderColor = "rgba(196,164,106,0.35)"; e.target.style.background = "transparent"; } else { e.target.style.background = "#C4A46A"; e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; } }}
  >{children}</button>;
}

const IS = { width: "100%", padding: "14px 16px", background: "rgba(245,240,232,0.04)", border: "1px solid rgba(196,164,106,0.12)", color: "#F5F0E8", fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: "none", transition: "border-color 0.3s, background 0.3s", boxSizing: "border-box" };
const LS = { fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: 1.5, color: "#706859", textTransform: "uppercase", marginBottom: 8, display: "block" };
const fh = (e) => { e.target.style.borderColor = "#C4A46A"; e.target.style.background = "rgba(196,164,106,0.04)"; };
const bh = (e) => { e.target.style.borderColor = "rgba(196,164,106,0.12)"; e.target.style.background = "rgba(245,240,232,0.04)"; };

/* ─── NAV ─── */
function Nav({ scrolled, navigate, currentPage, pastHero }) {
  const scrollTo = (id) => {
    if (currentPage !== "home") { navigate("home"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); }
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const nl = (label, action, active = false) => <button onClick={action} style={{ background: "none", border: "none", color: active ? "#C4A46A" : "#E8E0D0", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", letterSpacing: 0.5, padding: "4px 0", borderBottom: active ? "1px solid #C4A46A" : "1px solid transparent", transition: "all 0.3s" }} onMouseEnter={(e) => { if (!active) e.target.style.borderBottomColor = "#C4A46A"; }} onMouseLeave={(e) => { if (!active) e.target.style.borderBottomColor = "transparent"; }}>{label}</button>;

  return (<>
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? "12px 32px" : "20px 32px", background: scrolled ? "rgba(18,16,14,0.96)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", transition: "all 0.4s ease", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: scrolled ? "1px solid rgba(196,164,106,0.12)" : "none" }}>
      <button onClick={() => navigate("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: 0 }}>
        <EQBars count={4} height={scrolled ? 18 : 22} />
        <div style={{ fontFamily: "'Sacramento', cursive", fontSize: scrolled ? 26 : 30, fontWeight: 400, color: "#C4A46A", transition: "font-size 0.3s" }}>BobbyYo</div>
      </button>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {nl("Services", () => navigate("services"), currentPage === "services")}
        {nl("Portfolio", () => navigate("portfolio"), currentPage === "portfolio")}
        {nl("About", () => scrollTo("about"))}
        {nl("Contact", () => navigate("contact"), currentPage === "contact")}
      </div>
    </nav>
    <div style={{ position: "fixed", top: pastHero ? (scrolled ? 52 : 62) : -50, left: 0, right: 0, zIndex: 99, background: "#C4A46A", display: "flex", justifyContent: "center", alignItems: "center", padding: "8px 24px", transition: "top 0.4s ease", cursor: "pointer" }}
      onClick={() => navigate("contact")}
      onMouseEnter={(e) => e.currentTarget.style.background = "#D4B87A"}
      onMouseLeave={(e) => e.currentTarget.style.background = "#C4A46A"}
    ><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: "#12100E", letterSpacing: 2, textTransform: "uppercase" }}>Ready to book? Let's talk →</span></div>
  </>);
}

/* ─── FOOTER ─── */
function Footer({ navigate }) {
  return (
    <footer style={{ padding: "48px 24px", background: "#0A0908", borderTop: "1px solid rgba(196,164,106,0.06)" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <EQBars count={3} height={14} color="rgba(196,164,106,0.4)" />
          <div>
            <div style={{ fontFamily: "'Sacramento', cursive", fontSize: 22, color: "#C4A46A" }}>BobbyYo</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#3A3632" }}>DJ Entertainment · San Antonio, TX</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[["Services", "services"], ["Portfolio", "portfolio"], ["Contact", "contact"]].map(([l, p]) => (
            <button key={p} onClick={() => navigate(p)} style={{ background: "none", border: "none", color: "#5A5248", fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer", transition: "color 0.3s" }} onMouseEnter={(e) => e.target.style.color = "#C4A46A"} onMouseLeave={(e) => e.target.style.color = "#5A5248"}>{l}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 28, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#5A5248" }}>
          <span>bookings@bobbyyo.com</span><span>@bobbyyo</span>
        </div>
      </div>
      <div style={{ maxWidth: 860, margin: "20px auto 0", paddingTop: 20, borderTop: "1px solid rgba(196,164,106,0.04)", fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#2A2824", textAlign: "center" }}>
        © {new Date().getFullYear()} BobbyYo. U.S. Military Veteran-Owned.
      </div>
    </footer>
  );
}


/* ═══════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════ */

function Hero({ navigate }) {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden", background: "#12100E" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(196,164,106,0.06) 0%, transparent 70%)", animation: "heroPulse 6s ease-in-out infinite" }} />
      <FloatingDisc size={260} top="8%" right="-3%" opacity={0.05} />
      <FloatingDisc size={140} top="65%" left="3%" opacity={0.04} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      <FadeIn delay={0.12}>
        <h1 style={{ fontFamily: "'Sacramento', cursive", fontSize: "clamp(72px, 14vw, 160px)", fontWeight: 400, color: "#F5F0E8", margin: 0, lineHeight: 0.9 }}>
          Bobby<span style={{ color: "#C4A46A" }}>Yo</span>
        </h1>
      </FadeIn>
      <FadeIn delay={0.25}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "28px 0 32px" }}>
          <div style={{ width: 40, height: 1, background: "rgba(196,164,106,0.4)" }} />
          <EQBars count={7} height={28} color="rgba(196,164,106,0.5)" />
          <div style={{ width: 40, height: 1, background: "rgba(196,164,106,0.4)" }} />
        </div>
      </FadeIn>
      <FadeIn delay={0.3}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 2.5vw, 24px)", color: "#C4A46A", fontStyle: "italic", maxWidth: 600, lineHeight: 1.5, margin: "0 auto 24px", letterSpacing: 0.5 }}>
          Good music. Great energy.<br />Curated sound for events worth showing up to.
        </p>
      </FadeIn>
      <FadeIn delay={0.4}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#8A8070", maxWidth: 500, lineHeight: 1.7, margin: "0 auto 36px" }}>
          Every set is personal. Every booking is intentional. I'm here to make an unforgettable experience — not just fill a time slot.
        </p>
      </FadeIn>
      <FadeIn delay={0.5}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <GoldButton onClick={() => navigate("contact")}>BOOK YOUR EVENT</GoldButton>
          <GoldButton ghost onClick={() => navigate("services")}>VIEW PRICING</GoldButton>
        </div>
      </FadeIn>
      <FadeIn delay={0.65}>
        <div style={{ display: "flex", gap: 20, marginTop: 72, flexWrap: "wrap", justifyContent: "center" }}>
          {["Hip-Hop", "R&B", "Afrobeats", "Latin", "House", "Soul", "Pop"].map((g, i) => (
            <span key={g} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#706859", padding: "6px 14px", border: "1px solid rgba(196,164,106,0.08)", animation: `tagFloat ${3 + i * 0.4}s ease-in-out infinite alternate`, animationDelay: `${i * 0.2}s` }}>{g}</span>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

function HomeServices({ navigate }) {
  return (
    <section style={{ padding: "100px 24px", background: "#12100E", borderTop: "1px solid rgba(196,164,106,0.06)", position: "relative" }}>
      <FloatingDisc size={180} top="10%" right="-2%" opacity={0.03} />
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <FadeIn>
          <SectionLabel>What I Do</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5vw, 46px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 16px" }}>
            Your Event. <span style={{ color: "#C4A46A", fontStyle: "italic" }}>Your Sound.</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#8A8070", maxWidth: 520, lineHeight: 1.7, margin: "0 0 48px" }}>
            I'm selective about what I book so every client gets my full attention and energy. Here's what I work.
          </p>
        </FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
          {SERVICE_OVERVIEW.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.06}>
              <div style={{ padding: "24px 32px", border: "1px solid rgba(196,164,106,0.08)", transition: "all 0.4s ease", display: "flex", alignItems: "center", gap: 24, cursor: "default" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(196,164,106,0.25)"; e.currentTarget.style.background = "rgba(196,164,106,0.03)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(196,164,106,0.08)"; e.currentTarget.style.background = "transparent"; }}>
                <EQBars count={3} height={18} color="rgba(196,164,106,0.35)" />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 600, color: "#F5F0E8", margin: "0 0 4px" }}>{item.name}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#7A7168", margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button onClick={() => navigate("services")} style={{ background: "transparent", color: "#C4A46A", border: "1px solid rgba(196,164,106,0.35)", padding: "14px 40px", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: 1.5, cursor: "pointer", transition: "all 0.3s", display: "flex", alignItems: "center", gap: 10 }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C4A46A"; e.currentTarget.style.background = "rgba(196,164,106,0.06)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(196,164,106,0.35)"; e.currentTarget.style.background = "transparent"; }}
            >VIEW PRICING & PACKAGES <span style={{ fontSize: 18, lineHeight: 1 }}>→</span></button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ padding: "100px 24px", background: "linear-gradient(180deg, #1A1714 0%, #12100E 100%)", borderTop: "1px solid rgba(196,164,106,0.06)", position: "relative", overflow: "hidden" }}>
      <FloatingDisc size={300} top="-5%" left="-8%" opacity={0.03} />
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <FadeIn>
          <SectionLabel>About</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4.5vw, 44px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 12px", lineHeight: 1.15 }}>
            Selective about the gig.<br /><span style={{ color: "#C4A46A", fontStyle: "italic" }}>Intentional about the sound.</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#8A8070", lineHeight: 1.8, maxWidth: 640, marginBottom: 56, display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ margin: 0 }}>I'm BobbyYo — a San Antonio DJ who's particular about what I book. I don't chase volume. I take the events I can invest in fully, bring my best to, and make unforgettable. When I say yes to your event, you're getting someone who actually wants to be there.</p>
            <p style={{ margin: 0 }}>I read the room. I program the energy. I move across genres without whiplash — grown grooves into steppers into Afrobeats into throwbacks, all in the same set, all in the same pocket. Your guests don't need to know how the music works. They just need to feel it.</p>
            <p style={{ margin: 0 }}>U.S. military veteran. Same discipline, punctuality, and accountability I carried in uniform — applied to every booking. Your event runs on a schedule. I respect that.</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}><SectionDivider label="What to Expect" /></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {HOW_I_WORK.map((item, i) => (
            <FadeIn key={item.title} delay={0.25 + i * 0.08}>
              <div style={{ padding: "28px", height: "100%", border: "1px solid rgba(196,164,106,0.08)", transition: "border-color 0.3s" }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(196,164,106,0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(196,164,106,0.08)"}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <EQBars count={2} height={12} color="rgba(196,164,106,0.4)" />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#F5F0E8" }}>{item.title}</span>
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#706859", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section style={{ padding: "80px 24px", background: "#12100E", borderTop: "1px solid rgba(196,164,106,0.06)" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <SectionLabel>What People Are Saying</SectionLabel>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontStyle: "italic", color: "#5A5248", lineHeight: 1.6, margin: "24px 0" }}>"Reviews from real clients dropping soon."</div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#3A3632", margin: 0 }}>Currently booking events — testimonials will live here.</p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── HOME: Get Started (mini lead capture) ─── */
function GetStarted({ navigate, setLeadData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleGo = () => {
    setLeadData({ name, email });
    navigate("contact");
  };

  return (
    <section style={{ padding: "100px 24px", background: "linear-gradient(180deg, #12100E 0%, #0E0D0B 100%)", borderTop: "1px solid rgba(196,164,106,0.06)", position: "relative" }}>
      <FloatingDisc size={160} top="10%" right="5%" opacity={0.025} />
      <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <SectionLabel>Get Started</SectionLabel>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 12px" }}>
            Let's Make It <span style={{ color: "#C4A46A", fontStyle: "italic" }}>Sound Right</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#8A8070", margin: "0 0 36px", lineHeight: 1.6 }}>
            Drop your name and email — I'll take it from there.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ textAlign: "left" }}>
                <label style={LS}>Name</label>
                <input type="text" style={IS} value={name} onChange={(e) => setName(e.target.value)} onFocus={fh} onBlur={bh} placeholder="Your name" />
              </div>
              <div style={{ textAlign: "left" }}>
                <label style={LS}>Email</label>
                <input type="email" style={IS} value={email} onChange={(e) => setEmail(e.target.value)} onFocus={fh} onBlur={bh} placeholder="your@email.com" />
              </div>
            </div>
            <button onClick={handleGo} style={{
              width: "100%", padding: "18px", background: "#C4A46A", color: "#12100E", border: "none",
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: 1.5, cursor: "pointer", transition: "all 0.3s",
            }}
              onMouseEnter={(e) => { e.target.style.background = "#D4B87A"; e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 6px 24px rgba(196,164,106,0.2)"; }}
              onMouseLeave={(e) => { e.target.style.background = "#C4A46A"; e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
            >LET'S GO →</button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#5A5248", margin: 0 }}>
              Or reach out directly: bookings@bobbyyo.com
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function HomePage({ navigate, setLeadData }) {
  return (<>
    <Hero navigate={navigate} />
    <HomeServices navigate={navigate} />
    <AboutSection />
    <TestimonialsSection />
    <GetStarted navigate={navigate} setLeadData={setLeadData} />
  </>);
}


/* ═══════════════════════════════════════════
   SERVICES PAGE
   ═══════════════════════════════════════════ */

function ServiceRow({ item, delay, index }) {
  const [h, sH] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div onMouseEnter={() => sH(true)} onMouseLeave={() => sH(false)}
        style={{ padding: "28px 32px", border: `1px solid ${h ? "rgba(196,164,106,0.3)" : "rgba(196,164,106,0.08)"}`, background: h ? "rgba(196,164,106,0.04)" : "transparent", transition: "all 0.4s ease", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 700, color: h ? "rgba(196,164,106,0.08)" : "rgba(196,164,106,0.04)", transition: "color 0.4s", lineHeight: 1, pointerEvents: "none" }}>{String(index + 1).padStart(2, "0")}</div>
        <div style={{ flex: 1, paddingLeft: 48 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, fontWeight: 600, color: "#F5F0E8", margin: "0 0 6px" }}>{item.name}</h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#7A7168", margin: 0, lineHeight: 1.6, maxWidth: 560 }}>{item.desc}</p>
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#C4A46A", whiteSpace: "nowrap" }}>{item.price}</div>
      </div>
    </FadeIn>
  );
}

function ServicesPage({ navigate }) {
  return (<>
    <section style={{ padding: "140px 24px 60px", background: "#12100E", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      <FloatingDisc size={200} top="5%" right="-3%" opacity={0.04} />
      <FadeIn>
        <SectionLabel>Services & Pricing</SectionLabel>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 16px" }}>
          The Sound Your Event <span style={{ color: "#C4A46A", fontStyle: "italic" }}>Deserves</span>
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#8A8070", maxWidth: 520, lineHeight: 1.7, margin: "0 auto" }}>
          Every booking includes pre-event consultation, professional sound, wireless mic, full setup and breakdown. No hidden fees. No surprises.
        </p>
      </FadeIn>
    </section>

    <section style={{ padding: "40px 24px 100px", background: "#12100E" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <FadeIn><SectionDivider label="Events" /></FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48 }}>
          {DAYTIME_SERVICES.map((item, i) => <ServiceRow key={item.name} item={item} delay={i * 0.08} index={i} />)}
        </div>
        <FadeIn><SectionDivider label="Corporate & Veteran-Connected" /></FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48 }}>
          {CORPORATE_SERVICES.map((item, i) => <ServiceRow key={item.name} item={item} delay={i * 0.08} index={i + 3} />)}
        </div>

        <FadeIn>
          <div style={{ padding: "24px 32px", border: "1px solid rgba(196,164,106,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#F5F0E8" }}>Overtime</span><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#706859", marginLeft: 16 }}>Additional time beyond your package</span></div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#C4A46A" }}>$125 / hour</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ padding: "24px 32px", border: "1px solid rgba(196,164,106,0.08)", background: "rgba(196,164,106,0.02)", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
            <div><span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#B8AFA0", fontStyle: "italic" }}>Weddings</span><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#5A5248", marginLeft: 16 }}>Available by referral only</span></div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, color: "#8A8070" }}>Starting at $1,300 · Inquire for details</span>
          </div>
        </FadeIn>

        <FadeIn>
          <div style={{ padding: 32, border: "1px solid rgba(196,164,106,0.1)", background: "rgba(196,164,106,0.02)", marginBottom: 24 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#C4A46A", letterSpacing: 1.5, marginBottom: 20 }}>EVERY BOOKING INCLUDES</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {["Professional-grade sound system", "Wireless microphone for announcements & toasts", "Pre-event playlist consultation", "Setup & breakdown included"].map((item) => (
                <span key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#8A8070", display: "flex", alignItems: "flex-start", gap: 10, lineHeight: 1.5 }}><span style={{ color: "#C4A46A", marginTop: 2 }}>✓</span> {item}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ padding: 32, position: "relative", overflow: "hidden", border: "1px solid rgba(196,164,106,0.25)", background: "linear-gradient(135deg, rgba(196,164,106,0.06) 0%, rgba(196,164,106,0.02) 100%)" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: "#C4A46A" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <EQBars count={3} height={16} color="#C4A46A" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#C4A46A", letterSpacing: 1.5 }}>LAUNCH SPECIAL — LIMITED AVAILABILITY</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#B8AFA0", margin: 0, lineHeight: 1.6 }}>20% off your first booking. Limited to the first 3 clients. Message me to claim your spot.</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ textAlign: "center", marginTop: 56 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#706859", marginBottom: 20 }}>Final pricing based on event details, duration, and requirements.</p>
            <GoldButton onClick={() => navigate("contact")}>GET A CUSTOM QUOTE</GoldButton>
          </div>
        </FadeIn>
      </div>
    </section>
  </>);
}


/* ═══════════════════════════════════════════
   PORTFOLIO PAGE
   ═══════════════════════════════════════════ */

function PortfolioPage({ navigate }) {
  const [filter, setFilter] = useState("All");
  const types = ["All", ...new Set(PORTFOLIO_PLACEHOLDER.map(p => p.type))];
  const filtered = filter === "All" ? PORTFOLIO_PLACEHOLDER : PORTFOLIO_PLACEHOLDER.filter(p => p.type === filter);

  return (<>
    <section style={{ padding: "140px 24px 60px", background: "#12100E", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      <FloatingDisc size={220} top="0%" left="-4%" opacity={0.04} />
      <FadeIn>
        <SectionLabel>Portfolio</SectionLabel>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 16px" }}>
          The <span style={{ color: "#C4A46A", fontStyle: "italic" }}>Vibe</span> in Action
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#8A8070", maxWidth: 480, lineHeight: 1.7, margin: "0 auto" }}>Real events. Real energy. Photos from gigs around San Antonio.</p>
      </FadeIn>
    </section>

    <section style={{ padding: "40px 24px 100px", background: "#12100E" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap", justifyContent: "center" }}>
            {types.map((t) => (
              <button key={t} onClick={() => setFilter(t)} style={{ padding: "8px 20px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: 1, cursor: "pointer", transition: "all 0.3s", background: filter === t ? "#C4A46A" : "transparent", color: filter === t ? "#12100E" : "#706859", border: `1px solid ${filter === t ? "#C4A46A" : "rgba(196,164,106,0.15)"}` }}
                onMouseEnter={(e) => { if (filter !== t) e.target.style.borderColor = "rgba(196,164,106,0.4)"; }}
                onMouseLeave={(e) => { if (filter !== t) e.target.style.borderColor = "rgba(196,164,106,0.15)"; }}
              >{t}</button>
            ))}
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {filtered.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.06}>
              <div style={{ aspectRatio: "4/3", position: "relative", overflow: "hidden", border: "1px solid rgba(196,164,106,0.08)", background: "linear-gradient(135deg, rgba(196,164,106,0.04) 0%, rgba(196,164,106,0.01) 100%)", transition: "border-color 0.3s", cursor: "pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(196,164,106,0.3)"; e.currentTarget.querySelector('.ov').style.opacity = 1; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(196,164,106,0.08)"; e.currentTarget.querySelector('.ov').style.opacity = 0; }}>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <EQBars count={5 + (i % 3)} height={40 + (i * 5)} color="rgba(196,164,106,0.12)" />
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#3A3632", letterSpacing: 2, textTransform: "uppercase" }}>{item.type}</div>
                  </div>
                </div>
                <div className="ov" style={{ position: "absolute", inset: 0, background: "rgba(18,16,14,0.85)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 20, opacity: 0, transition: "opacity 0.3s" }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#C4A46A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{item.type}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#F5F0E8", lineHeight: 1.4 }}>{item.caption}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 56, padding: "40px 32px", border: "1px solid rgba(196,164,106,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}><EQBars count={5} height={24} color="rgba(196,164,106,0.3)" /></div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontStyle: "italic", color: "#5A5248", margin: "0 0 8px" }}>More coming soon.</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#3A3632", margin: 0 }}>Building this gallery with real photos from real gigs.</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.35}>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <GoldButton onClick={() => navigate("contact")}>BOOK YOUR EVENT</GoldButton>
          </div>
        </FadeIn>
      </div>
    </section>
  </>);
}


/* ═══════════════════════════════════════════
   CONTACT PAGE (full form, pre-populated)
   ═══════════════════════════════════════════ */

function ContactPage({ leadData }) {
  const [formData, setFormData] = useState({ name: leadData.name || "", email: leadData.email || "", phone: "", eventType: "", eventDate: "", details: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData(prev => ({ ...prev, name: leadData.name || prev.name, email: leadData.email || prev.email }));
  }, [leadData]);

  return (<>
    <section style={{ padding: "140px 24px 60px", background: "#12100E", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      <FloatingDisc size={180} top="5%" right="-3%" opacity={0.04} />
      <FadeIn>
        <SectionLabel>Book Your Event</SectionLabel>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 700, color: "#F5F0E8", margin: "0 0 16px" }}>
          Let's Make It <span style={{ color: "#C4A46A", fontStyle: "italic" }}>Sound Right</span>
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#8A8070", maxWidth: 480, lineHeight: 1.7, margin: "0 auto" }}>
          Tell me about your event. I'll get back to you as soon as I can.
        </p>
      </FadeIn>
    </section>

    <section id="contact" style={{ padding: "40px 24px 100px", background: "#12100E", position: "relative" }}>
      <FloatingDisc size={160} top="20%" right="5%" opacity={0.025} />
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {submitted ? (
          <FadeIn>
            <div style={{ textAlign: "center", padding: "64px 32px", border: "1px solid rgba(196,164,106,0.2)" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}><EQBars count={5} height={32} color="#C4A46A" /></div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#C4A46A", marginBottom: 12 }}>Message Received</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#8A8070", margin: 0 }}>I'll be in touch soon. Appreciate you reaching out.</p>
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div><label style={LS}>Name</label><input type="text" style={{ ...IS, ...(formData.name ? { borderColor: "rgba(196,164,106,0.3)" } : {}) }} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} onFocus={fh} onBlur={bh} placeholder="Your name" /></div>
                <div><label style={LS}>Email</label><input type="email" style={{ ...IS, ...(formData.email ? { borderColor: "rgba(196,164,106,0.3)" } : {}) }} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} onFocus={fh} onBlur={bh} placeholder="your@email.com" /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div><label style={LS}>Phone</label><input type="tel" style={IS} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} onFocus={fh} onBlur={bh} placeholder="(210) 555-0000" /></div>
                <div><label style={LS}>Event Date</label><input type="text" style={IS} value={formData.eventDate} onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })} onFocus={fh} onBlur={bh} placeholder="MM/DD/YYYY or flexible" /></div>
              </div>
              <div><label style={LS}>Event Type</label>
                <select style={{ ...IS, cursor: "pointer", appearance: "none" }} value={formData.eventType} onChange={(e) => setFormData({ ...formData, eventType: e.target.value })} onFocus={(e) => e.target.style.borderColor = "#C4A46A"} onBlur={(e) => e.target.style.borderColor = "rgba(196,164,106,0.12)"}>
                  {["Select your event type", "Brunch Set", "Day Party", "Private Event", "Corporate Event", "Veteran / Military Event", "Evening / Special Occasion", "Wedding (Referral Only)", "Other"].map((o, i) => (
                    <option key={o} value={i === 0 ? "" : o.toLowerCase().replace(/\s/g, "-")} style={{ background: "#12100E" }}>{o}</option>
                  ))}
                </select></div>
              <div><label style={LS}>Tell Me About Your Event</label>
                <textarea rows={5} style={{ ...IS, resize: "vertical" }} value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} onFocus={fh} onBlur={bh} placeholder="Location, guest count, vibe, must-play songs, and anything else I should know." /></div>
              <button onClick={() => setSubmitted(true)} style={{ width: "100%", padding: "18px", background: "#C4A46A", color: "#12100E", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: 1.5, cursor: "pointer", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.target.style.background = "#D4B87A"; e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 6px 24px rgba(196,164,106,0.2)"; }}
                onMouseLeave={(e) => { e.target.style.background = "#C4A46A"; e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
              >SEND INQUIRY</button>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#5A5248", textAlign: "center", margin: 0 }}>Or reach out directly: bookings@bobbyyo.com</p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  </>);
}


/* ═══════════════════════════════════════════
   APP
   ═══════════════════════════════════════════ */

export default function App() {
  const [page, setPage] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [leadData, setLeadData] = useState({ name: "", email: "" });

  const navigate = useCallback((p) => {
    setPage(p);
    setPastHero(p !== "home");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (<>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Sacramento&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { background: #12100E; }
      ::selection { background: rgba(196,164,106,0.3); color: #F5F0E8; }
      input::placeholder, textarea::placeholder { color: #5A5248; }
      @keyframes eqBounce { 0% { height: 6px; } 100% { height: 100%; } }
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes heroPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.05); } }
      @keyframes tagFloat { 0% { transform: translateY(0); } 100% { transform: translateY(-4px); } }
      @media (max-width: 768px) {
        div[style*="grid-template-columns: 1fr 1fr"], div[style*="repeat(3"] { grid-template-columns: 1fr !important; }
      }
    `}</style>
    <Nav scrolled={scrolled} navigate={navigate} currentPage={page} pastHero={pastHero} />
    {page === "home" && <HomePage navigate={navigate} setLeadData={setLeadData} />}
    {page === "services" && <ServicesPage navigate={navigate} />}
    {page === "portfolio" && <PortfolioPage navigate={navigate} />}
    {page === "contact" && <ContactPage leadData={leadData} />}
    <Footer navigate={navigate} />
  </>);
}
