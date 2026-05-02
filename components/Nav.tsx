"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import EQBars from "./EQBars";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setScrolled(false);
    setPastHero(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      if (pathname === "/") {
        setPastHero(window.scrollY > window.innerHeight * 0.7);
      } else {
        setPastHero(window.scrollY > 200);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleLogoClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  const scrollToAbout = () => {
    if (pathname !== "/") {
      router.push("/?scrollTo=about");
    } else {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLink = (label: string, action: () => void, active = false) => (
    <button
      key={label}
      onClick={action}
      style={{
        background: "none",
        border: "none",
        outline: "none",
        color: active ? "#4472C4" : "#3A3632",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        letterSpacing: 0.5,
        padding: "4px 0",
        borderBottom: active ? "1px solid #4472C4" : "1px solid transparent",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderBottomColor = "#4472C4"; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderBottomColor = "transparent"; }}
    >
      {label}
    </button>
  );

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "12px 32px" : "20px 32px",
          background: scrolled ? "rgba(232,227,216,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          transition: "all 0.4s ease",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: scrolled ? "1px solid rgba(68,114,196,0.12)" : "none",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <button
          onClick={handleLogoClick}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: 0 }}
        >
          <EQBars count={4} height={scrolled ? 18 : 22} color="rgba(68,114,196,0.5)" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="BobbyYo"
            style={{
              height: scrolled ? 44 : 56,
              width: "auto",
              display: "block",
              transition: "height 0.3s",
              mixBlendMode: "multiply",
            }}
          />
        </button>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {navLink("Services", () => router.push("/services"), pathname === "/services")}
          {navLink("Portfolio", () => router.push("/portfolio"), pathname === "/portfolio")}
          {navLink("About", scrollToAbout)}
          {navLink("Contact", () => router.push("/contact"), pathname === "/contact")}
        </div>
      </nav>

      <div
        style={{
          position: "fixed",
          top: pastHero ? (scrolled ? 68 : 96) : -60,
          left: 0,
          right: 0,
          zIndex: 99,
          background: "#4472C4",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "11px 24px",
          transition: "top 0.4s ease",
          cursor: "pointer",
        }}
        onClick={() => router.push("/contact")}
        onMouseEnter={(e) => { e.currentTarget.style.background = "#3560B0"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "#4472C4"; }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: "#F8F6F2",
            letterSpacing: 2.5,
            textTransform: "uppercase",
          }}
        >
          Ready to book? Let&apos;s talk →
        </span>
      </div>
    </>
  );
}
