interface EQBarsProps {
  count?: number;
  height?: number;
  color?: string;
}

export default function EQBars({ count = 5, height = 40, color = "#4472C4" }: EQBarsProps) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 4,
            background: color,
            borderRadius: 2,
            animation: `eqBounce ${0.8 + i * 0.15}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.1}s`,
            minHeight: 6,
          }}
        />
      ))}
    </div>
  );
}
