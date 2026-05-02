"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import EQBars from "./EQBars";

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

const fh = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "#4472C4";
  e.target.style.background = "rgba(68,114,196,0.05)";
};
const bh = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "rgba(68,114,196,0.15)";
  e.target.style.background = "#FFFFFF";
};

interface ContactFormProps {
  name?: string;
  email?: string;
  promo?: string;
}

export default function ContactForm({ name = "", email = "", promo }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name,
    email,
    phone: "",
    eventType: "",
    eventDate: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FadeIn>
        <div
          style={{
            textAlign: "center",
            padding: "64px 32px",
            border: "1px solid rgba(68,114,196,0.2)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <EQBars count={5} height={32} color="#4472C4" />
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#4472C4", marginBottom: 12 }}>
            Message Received
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#706860", margin: 0 }}>
            I&apos;ll be in touch soon. Appreciate you reaching out.
          </p>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn delay={0.1}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {promo === "launch-special" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 20px",
              background: "rgba(68,114,196,0.08)",
              borderTop: "1px solid rgba(68,114,196,0.4)",
              borderRight: "1px solid rgba(68,114,196,0.4)",
              borderBottom: "1px solid rgba(68,114,196,0.4)",
              borderLeft: "4px solid #4472C4",
            }}
          >
            <EQBars count={3} height={16} color="#4472C4" />
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#4472C4",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                20% Launch Special — Applied
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#706860" }}>
                Discount applied to your first booking.
              </div>
            </div>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <label style={LS}>Name</label>
            <input
              type="text"
              style={{ ...IS, ...(formData.name ? { borderColor: "rgba(68,114,196,0.3)" } : {}) }}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onFocus={fh}
              onBlur={bh}
              placeholder="Your name"
            />
          </div>
          <div>
            <label style={LS}>Email</label>
            <input
              type="email"
              style={{ ...IS, ...(formData.email ? { borderColor: "rgba(68,114,196,0.3)" } : {}) }}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              onFocus={fh}
              onBlur={bh}
              placeholder="your@email.com"
            />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <label style={LS}>Phone</label>
            <input
              type="tel"
              style={IS}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              onFocus={fh}
              onBlur={bh}
              placeholder="(210) 555-0000"
            />
          </div>
          <div>
            <label style={LS}>Event Date</label>
            <input
              type="text"
              style={IS}
              value={formData.eventDate}
              onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
              onFocus={fh}
              onBlur={bh}
              placeholder="MM/DD/YYYY or flexible"
            />
          </div>
        </div>
        <div>
          <label style={LS}>Event Type</label>
          <select
            style={{ ...IS, cursor: "pointer", appearance: "none" }}
            value={formData.eventType}
            onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
            onFocus={(e) => { e.target.style.borderColor = "#4472C4"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(68,114,196,0.15)"; }}
          >
            {[
              "Select your event type",
              "Brunch Set",
              "Day Party",
              "Private Event",
              "Corporate Event",
              "Veteran / Military Event",
              "Evening / Special Occasion",
              "Wedding (Referral Only)",
              "Other",
            ].map((o, i) => (
              <option
                key={o}
                value={i === 0 ? "" : o.toLowerCase().replace(/\s/g, "-")}
                style={{ background: "#F8F6F2" }}
              >
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={LS}>Tell Me About Your Event</label>
          <textarea
            rows={5}
            style={{ ...IS, resize: "vertical" }}
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            onFocus={fh}
            onBlur={bh}
            placeholder="Location, guest count, vibe, must-play songs, and anything else I should know."
          />
        </div>
        <button
          onClick={() => setSubmitted(true)}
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
          SEND INQUIRY
        </button>
      </div>
    </FadeIn>
  );
}
