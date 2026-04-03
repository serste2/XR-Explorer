import { useEffect, useRef, useState } from "react";

interface MagnifyingCursorProps {
  active: boolean;
}

const COOL = "hsl(204 88% 62%)";
const COOL_GLOW = "hsl(204 88% 62% / 0.45)";
const WARM = "hsl(30 92% 60%)";
const WARM_GLOW = "hsl(30 92% 60% / 0.45)";
const TRANSITION = "stroke 0.55s cubic-bezier(0.4,0,0.2,1)";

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
    document.body.style.cursor = "none";
    return () => { document.body.style.cursor = ""; };
  }, []);

  const ring = active ? WARM : COOL;
  const glow = active ? WARM_GLOW : COOL_GLOW;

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
      <svg
        width={56}
        height={56}
        viewBox="0 0 56 56"
        style={{ overflow: "visible" }}
      >
        {/* soft glow halo behind lens frame */}
        <circle
          cx={20} cy={20} r={17}
          fill="none"
          style={{ stroke: glow, strokeWidth: 8, filter: "blur(5px)", transition: TRANSITION }}
        />

        {/* lens frame */}
        <circle
          cx={20} cy={20} r={17}
          fill="none"
          style={{ stroke: ring, strokeWidth: 1.6, transition: TRANSITION }}
        />

        {/* inner glowing ring */}
        <circle
          cx={20} cy={20} r={11}
          fill="none"
          style={{ stroke: glow, strokeWidth: 2.5, filter: "blur(2px)", transition: TRANSITION }}
        />
        <circle
          cx={20} cy={20} r={11}
          fill="none"
          style={{ stroke: ring, strokeWidth: 0.9, opacity: 0.7, transition: TRANSITION }}
        />

        {/* handle */}
        <line
          x1={33} y1={33} x2={50} y2={50}
          strokeLinecap="round"
          style={{ stroke: ring, strokeWidth: 2.8, transition: TRANSITION }}
        />
      </svg>
    </div>
  );
}
