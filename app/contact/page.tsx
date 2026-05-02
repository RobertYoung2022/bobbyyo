import FadeIn from "@/components/FadeIn";
import FloatingDisc from "@/components/FloatingDisc";
import SectionLabel from "@/components/SectionLabel";
import ContactForm from "@/components/ContactForm";

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

interface ContactPageProps {
  searchParams: Promise<{ name?: string; email?: string; promo?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;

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
        <FloatingDisc size={180} top="5%" right="-3%" opacity={0.04} />
        <FadeIn>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="BobbyYo" style={{ height: "clamp(60px, 10vw, 100px)", width: "auto", display: "block", margin: "0 auto 28px", mixBlendMode: "multiply" }} />
          <SectionLabel>Book Your Event</SectionLabel>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 700,
              color: "#1A1714",
              margin: "0 0 16px",
            }}
          >
            Let&apos;s Make It <span style={{ color: "#4472C4", fontStyle: "italic" }}>Sound Right</span>
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 17,
              color: "#706860",
              maxWidth: 480,
              lineHeight: 1.7,
              margin: "0 auto",
            }}
          >
            Tell me about your event. I&apos;ll get back to you as soon as I can.
          </p>
        </FadeIn>
      </section>

      <section
        id="contact"
        style={{ padding: "40px 24px 100px", background: "transparent", position: "relative" }}
      >
        <FloatingDisc size={160} top="20%" right="5%" opacity={0.025} />
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <ContactForm name={params.name || ""} email={params.email || ""} promo={params.promo} />
        </div>
      </section>
    </>
  );
}
