export default function SectionDivider({ label }: { label: string }) {
  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: 2.5,
        color: "#6A6258",
        marginBottom: 18,
        textTransform: "uppercase",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ width: 20, height: 1, background: "#4472C4" }} />
      {label}
    </div>
  );
}
