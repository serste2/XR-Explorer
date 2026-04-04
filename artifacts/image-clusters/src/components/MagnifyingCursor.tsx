import { useEffect, useRef, useState } from "react";

interface MagnifyingCursorProps {
  active: boolean;
}

const RING = "hsl(30 92% 60%)";
const GLOW = "hsl(30 92% 60% / 0.45)";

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

  useEffect(() => {
    if (active) {
      document.body.style.cursor = "none";
    } else {
      document.body.style.cursor = "";
    }
    return () => { document.body.style.cursor = ""; };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: pos.x - 20,
        top: pos.y - 20,
        width: 56,
        height: 56,
        pointerEvents: "none",
        zIndex: 99999,
        overflow: "visible",
      }}
    >
      <svg width={56} height={56} viewBox="0 0 56 56" style={{ overflow: "visible" }}>
        <circle cx={20} cy={20} r={17} fill="none" style={{ stroke: GLOW, strokeWidth: 8, filter: "blur(5px)" }} />
        <circle cx={20} cy={20} r={17} fill="none" style={{ stroke: RING, strokeWidth: 1.6 }} />
        <circle cx={20} cy={20} r={11} fill="none" style={{ stroke: GLOW, strokeWidth: 2.5, filter: "blur(2px)" }} />
        <circle cx={20} cy={20} r={11} fill="none" style={{ stroke: RING, strokeWidth: 0.9, opacity: 0.7 }} />
        <line x1={33} y1={33} x2={50} y2={50} strokeLinecap="round" style={{ stroke: RING, strokeWidth: 2.8 }} />
      </svg>
    </div>
  );
}
