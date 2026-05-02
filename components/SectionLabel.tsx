import { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 3,
        color: "#4472C4",
        marginBottom: 16,
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}
