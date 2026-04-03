import { useEffect, useRef, useState } from "react";

interface MagnifyingCursorProps {
  active: boolean;
}

const TEAL = "hsl(178 100% 55%)";
const TEAL_DIM = "hsl(178 80% 55% / 0.45)";
const TEAL_GLOW = "hsl(178 100% 65% / 0.55)";

export function MagnifyingCursor({ active }: MagnifyingCursorProps) {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const frameRef = useRef<number | null>(null);
  const pendingPos = useRef({ x: -300, y: -300 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pendingPos.current = { x: e.clientX, y: e.clientY };
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(() => {
          setPos({ ...pendingPos.current });
          frameRef.current = null;
        });
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  if (!active) return null;

  const size = 64;
  const cx = 32;
  const cy = 32;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: pos.x - size / 2,
        top: pos.y - size / 2,
        width: size,
        height: size,
        pointerEvents: "none",
        zIndex: 99999,
        overflow: "visible",
      }}
    >
      {/* Glow halo */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          filter: "blur(7px)",
          overflow: "visible",
        }}
      >
        <circle cx={cx} cy={cy} r={21} stroke={TEAL_GLOW} strokeWidth={4} fill="none" />
      </svg>

      {/* Outer dashed ring — rotates */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          animation: "magnify-rotate 3.5s linear infinite",
          transformOrigin: "center",
          overflow: "visible",
        }}
      >
        <circle
          cx={cx}
          cy={cy}
          r={28}
          stroke={TEAL}
          strokeWidth={1.4}
          strokeDasharray="5 3.5"
          fill="none"
          opacity={0.82}
        />
        {[45, 135, 225, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * 23;
          const y1 = cy + Math.sin(rad) * 23;
          const x2 = cx + Math.cos(rad) * 30;
          const y2 = cy + Math.sin(rad) * 30;
          return (
            <line
              key={deg}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={TEAL}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.95}
            />
          );
        })}
      </svg>

      {/* Static inner layers */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {/* Mid ring */}
        <circle cx={cx} cy={cy} r={19} stroke={TEAL} strokeWidth={1} fill="none" opacity={0.55} />
        {/* Inner ring */}
        <circle cx={cx} cy={cy} r={11} stroke={TEAL_DIM} strokeWidth={0.9} fill="none" opacity={0.85} />
        {/* Cross-hair N */}
        <line x1={cx} y1={cy - 30} x2={cx} y2={cy - 21} stroke={TEAL} strokeWidth={1.3} strokeLinecap="round" opacity={0.9} />
        {/* Cross-hair S */}
        <line x1={cx} y1={cy + 21} x2={cx} y2={cy + 30} stroke={TEAL} strokeWidth={1.3} strokeLinecap="round" opacity={0.9} />
        {/* Cross-hair W */}
        <line x1={cx - 30} y1={cy} x2={cx - 21} y2={cy} stroke={TEAL} strokeWidth={1.3} strokeLinecap="round" opacity={0.9} />
        {/* Cross-hair E */}
        <line x1={cx + 21} y1={cy} x2={cx + 30} y2={cy} stroke={TEAL} strokeWidth={1.3} strokeLinecap="round" opacity={0.9} />
        {/* Tiny data tick marks between mid and inner ring */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * 13;
          const y1 = cy + Math.sin(rad) * 13;
          const x2 = cx + Math.cos(rad) * 16;
          const y2 = cy + Math.sin(rad) * 16;
          return (
            <line
              key={deg}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={TEAL}
              strokeWidth={0.9}
              strokeLinecap="round"
              opacity={0.6}
            />
          );
        })}
        {/* Centre dot */}
        <circle cx={cx} cy={cy} r={2.2} fill={TEAL} opacity={0.95} />
        {/* Centre ring */}
        <circle cx={cx} cy={cy} r={4.5} stroke={TEAL} strokeWidth={0.7} fill="none" opacity={0.45} />
      </svg>
    </div>
  );
}
