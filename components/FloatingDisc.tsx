interface FloatingDiscProps {
  size?: number;
  top?: string | number;
  right?: string | number;
  left?: string | number;
  opacity?: number;
}

export default function FloatingDisc({ size = 180, top, right, left, opacity = 0.06 }: FloatingDiscProps) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        right,
        left,
        width: size,
        height: size,
        borderRadius: "50%",
        opacity,
        pointerEvents: "none",
        background: `conic-gradient(from 0deg, rgba(68,114,196,0.3), transparent, rgba(68,114,196,0.15), transparent, rgba(68,114,196,0.3))`,
        animation: "spin 20s linear infinite",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: size * 0.15,
          height: size * 0.15,
          borderRadius: "50%",
          background: "rgba(68,114,196,0.4)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: size * 0.55,
          height: size * 0.55,
          borderRadius: "50%",
          border: "1px solid rgba(68,114,196,0.2)",
        }}
      />
    </div>
  );
}
