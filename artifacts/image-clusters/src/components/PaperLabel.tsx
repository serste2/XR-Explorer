import { useMemo } from "react";
import { motion } from "framer-motion";

function hashId(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

function rand(seed: number): number {
  const x = Math.sin(seed + 1) * 73856093;
  return x - Math.floor(x);
}

function tornPolygon(seed: number, edge: "top" | "bottom" | "both"): string {
  const seg = 13;
  const pts: string[] = [];

  const topRow = () => {
    for (let i = 0; i <= seg; i++) {
      const x = (i / seg) * 100;
      const y =
        i === 0 || i === seg
          ? 1 + rand(seed * (i + 1) * 3) * 4
          : rand(seed * (i + 2) * 11) * 11;
      pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
    }
  };

  const bottomRow = (reverse = true) => {
    const range = reverse
      ? Array.from({ length: seg + 1 }, (_, i) => seg - i)
      : Array.from({ length: seg + 1 }, (_, i) => i);
    for (const i of range) {
      const x = (i / seg) * 100;
      const y =
        i === 0 || i === seg
          ? 96 + rand(seed * (i + 5) * 3) * 3
          : 91 + rand(seed * (i + 9) * 7) * 9;
      pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
    }
  };

  if (edge === "top") {
    topRow();
    pts.push("100% 100%", "0% 100%");
  } else if (edge === "bottom") {
    pts.push("0% 0%", "100% 0%");
    bottomRow(true);
  } else {
    topRow();
    pts.push("100% 100%");
    bottomRow(true);
  }

  return `polygon(${pts.join(", ")})`;
}

const PAPERS = [
  {
    bg: "hsl(47 76% 87%)",
    accent: "hsl(40 55% 72%)",
    text: "hsl(35 35% 22%)",
    edge: "none" as const,
    strip: true,
  },
  {
    bg: "hsl(0 0% 97%)",
    accent: null,
    text: "hsl(220 15% 18%)",
    edge: "top" as const,
    strip: false,
  },
  {
    bg: "hsl(200 38% 88%)",
    accent: "hsl(200 30% 74%)",
    text: "hsl(210 35% 18%)",
    edge: "none" as const,
    strip: true,
  },
  {
    bg: "hsl(38 22% 94%)",
    accent: null,
    text: "hsl(30 28% 18%)",
    edge: "bottom" as const,
    strip: false,
  },
  {
    bg: "hsl(118 20% 88%)",
    accent: "hsl(120 20% 74%)",
    text: "hsl(130 28% 16%)",
    edge: "none" as const,
    strip: true,
  },
  {
    bg: "hsl(44 18% 95%)",
    accent: null,
    text: "hsl(220 15% 18%)",
    edge: "both" as const,
    strip: false,
  },
];

interface PaperLabelProps {
  idx: number;
  title: string;
  clusterId: string;
  hovered: boolean;
  numImages: number;
}

export function PaperLabel({ idx, title, clusterId, hovered, numImages }: PaperLabelProps) {
  const seed = useMemo(() => hashId(clusterId), [clusterId]);

  const paper = PAPERS[seed % PAPERS.length];
  const hasClip = paper.edge !== "none";

  const clipPath = useMemo(
    () => (hasClip ? tornPolygon(seed, paper.edge as "top" | "bottom" | "both") : undefined),
    [seed, hasClip, paper.edge]
  );

  const baseRot   = (rand(seed * 41) - 0.5) * 6;
  const hoverRot  = baseRot + (rand(seed * 53) - 0.5) * 4;
  const hoverY    = -(5 + rand(seed * 59) * 7 + (numImages > 3 ? 3 : 0));
  const hoverScale = 1.04 + rand(seed * 67) * 0.025;

  const crumpleGrad = `linear-gradient(
    ${Math.floor(rand(seed * 17) * 150 + 20)}deg,
    rgba(255,255,255,${(0.1 + rand(seed * 19) * 0.2).toFixed(2)}) 0%,
    transparent 42%,
    rgba(0,0,0,${(0.01 + rand(seed * 23) * 0.03).toFixed(3)}) 72%,
    rgba(0,0,0,${(0.02 + rand(seed * 29) * 0.05).toFixed(3)}) 100%
  )`;

  // light from top-center-left → sharp contact + blurred mid + long rightward tail
  const hardShadow = hasClip
    ? "drop-shadow(8px 4px 0px rgba(0,0,0,0.58)) drop-shadow(16px 9px 14px rgba(0,0,0,0.28)) drop-shadow(26px 15px 24px rgba(0,0,0,0.12))"
    : undefined;
  const boxShadow = hasClip
    ? undefined
    : "8px 4px 0px rgba(0,0,0,0.54), 16px 9px 14px rgba(0,0,0,0.26), 26px 15px 24px rgba(0,0,0,0.11)";

  const padTop = hasClip
    ? paper.edge === "top" || paper.edge === "both" ? 20 : 12
    : 12;
  const padBot = hasClip
    ? paper.edge === "bottom" || paper.edge === "both" ? 20 : 12
    : 12;

  return (
    <motion.div
      animate={
        hovered
          ? { y: hoverY, rotate: hoverRot, scale: hoverScale }
          : { y: 0, rotate: baseRot, scale: 1 }
      }
      transition={{
        type: "spring",
        stiffness: 140 + rand(seed * 61) * 70,
        damping: 14 + rand(seed * 71) * 9,
        mass: 0.5 + rand(seed * 79) * 0.5,
      }}
      style={{
        maxWidth: 280,
        margin: "0 auto",
        position: "relative",
        clipPath,
        filter: hardShadow,
        boxShadow,
        backgroundColor: paper.bg,
        backgroundImage: crumpleGrad,
        paddingTop: padTop,
        paddingBottom: padBot,
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      {paper.strip && paper.accent && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 9,
            backgroundColor: paper.accent,
            backgroundImage: `linear-gradient(
              to bottom,
              rgba(0,0,0,0.08) 0%,
              rgba(0,0,0,0.0) 100%
            )`,
          }}
        />
      )}

      <div
        style={{
          fontFamily: "'DM Serif Display', serif",
          color: "hsl(4 78% 44%)",
          fontSize: "1.75rem",
          fontWeight: 400,
          lineHeight: 1,
          marginBottom: "0.3rem",
          marginTop: paper.strip ? 6 : 0,
        }}
      >
        {String(idx + 1).padStart(2, "0")}
      </div>

      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          color: paper.text,
          fontSize: "0.60rem",
          fontWeight: 300,
          letterSpacing: "0.04em",
          lineHeight: 1.5,
        }}
      >
        {title}
      </div>
    </motion.div>
  );
}
