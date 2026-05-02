"use client";

import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <footer style={{ padding: "48px 24px", background: "#EDEBE5", borderTop: "1px solid rgba(68,114,196,0.06)" }}>
      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="BobbyYo" style={{ height: 40, width: "auto", display: "block", mixBlendMode: "multiply" }} />
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#9A9080" }}>
              DJ Entertainment · San Antonio, TX
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {([["Services", "/services"], ["Portfolio", "/portfolio"], ["Contact", "/contact"]] as [string, string][]).map(
            ([label, path]) => (
              <button
                key={path}
                onClick={() => router.push(path)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#9A9080",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 15,
                  cursor: "pointer",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#4472C4"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#9A9080"; }}
              >
                {label}
              </button>
            )
          )}
        </div>
        <div style={{ display: "flex", gap: 28, fontFamily: "'DM Sans', sans-serif", fontSize: 15 }}>
          <a
            href="mailto:bookings@bobbyyo.com"
            style={{ color: "#9A9080", textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#4472C4"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#9A9080"; }}
          >
            bookings@bobbyyo.com
          </a>
          <a
            href="https://www.instagram.com/bobbyyo.official/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#9A9080", textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#4472C4"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#9A9080"; }}
          >
            @bobbyyo.official
          </a>
        </div>
      </div>
      <div
        style={{
          maxWidth: 860,
          margin: "20px auto 0",
          paddingTop: 20,
          borderTop: "1px solid rgba(68,114,196,0.04)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          color: "#C0B8B0",
          textAlign: "center",
        }}
      >
        © {new Date().getFullYear()} BobbyYo. U.S. Military Veteran-Owned.
      </div>
    </footer>
  );
}
