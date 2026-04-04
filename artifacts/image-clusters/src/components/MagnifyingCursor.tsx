import { useEffect, useRef, useState } from "react";

interface MagnifyingCursorProps {
  warm: boolean;   // hovering cluster images → warm amber
  hidden: boolean; // hovering a tag or pop-up is open → show native pointer instead
}

// Cold = Veza.news cerulean brand colour
const COLD      = "hsl(196 100% 50%)";
const COLD_GLOW = "hsl(196 100% 50% / 0.48)";
// Warm = amber — activates on cluster image hover
const WARM      = "hsl(30 96% 58%)";
const WARM_GLOW = "hsl(30 96% 58% / 0.48)";

// Lens geometry (all values in SVG units, viewBox 90x90)
const CX = 30; const CY = 30; // lens centre
const R1 = 28; // outer ring radius
const R2 = 17; // inner ring radius

export function MagnifyingCursor({ warm, hidden }: MagnifyingCursorProps) {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const frameRef = useRef<number | null>(null);
  const pendingPos = useRef({ x: -400, y: -400 });

  // always track mouse for smooth transitions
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

  // toggle native cursor: hidden when lens is active, restored when tag/pop-up
  useEffect(() => {
    document.body.style.cursor = hidden ? "" : "none";
    return () => { document.body.style.cursor = ""; };
  }, [hidden]);

  if (hidden) return null;

  const ring = warm ? WARM : COLD;
  const glow = warm ? WARM_GLOW : COLD_GLOW;
  const T = "stroke 0.42s cubic-bezier(0.4,0,0.2,1)";

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: pos.x - CX,
        top: pos.y - CY,
        width: 90,
        height: 90,
        pointerEvents: "none",
        zIndex: 99999,
        overflow: "visible",
      }}
    >
      <svg width={90} height={90} viewBox="0 0 90 90" style={{ overflow: "visible" }}>
        {/* wide soft halo behind the lens */}
        <circle cx={CX} cy={CY} r={R1 + 6}
          fill="none"
          style={{ stroke: glow, strokeWidth: 14, filter: "blur(10px)", transition: T }}
        />
        {/* outer lens ring */}
        <circle cx={CX} cy={CY} r={R1}
          fill="none"
          style={{ stroke: ring, strokeWidth: 1.8, transition: T }}
        />
        {/* inner glow ring */}
        <circle cx={CX} cy={CY} r={R2}
          fill="none"
          style={{ stroke: glow, strokeWidth: 4, filter: "blur(3px)", transition: T }}
        />
        {/* inner crisp ring */}
        <circle cx={CX} cy={CY} r={R2}
          fill="none"
          style={{ stroke: ring, strokeWidth: 0.9, opacity: 0.65, transition: T }}
        />
        {/* handle glow */}
        <line x1={50} y1={50} x2={78} y2={78}
          strokeLinecap="round"
          style={{ stroke: glow, strokeWidth: 7, filter: "blur(4px)", transition: T }}
        />
        {/* handle crisp */}
        <line x1={50} y1={50} x2={78} y2={78}
          strokeLinecap="round"
          style={{ stroke: ring, strokeWidth: 2.8, transition: T }}
        />
      </svg>
    </div>
  );
}
