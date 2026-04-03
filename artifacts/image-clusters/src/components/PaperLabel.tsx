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

interface PaperStyle {
  bg: string;
  accent: string | null;
  numColor: string;
  text: string;
  edge: "none" | "top" | "bottom" | "both";
  strip: boolean;
  leftBorder?: string;
  ruled?: boolean;
}

const PAPERS: PaperStyle[] = [
  // 0 · An Encroaching Desert — Sahel field notebook, sandy tan, torn top
  {
    bg: "hsl(36 48% 84%)", accent: "hsl(30 42% 60%)", numColor: "hsl(22 65% 38%)",
    text: "hsl(25 38% 22%)", edge: "top", strip: false, leftBorder: "hsl(30 42% 55%)",
  },
  // 1 · Water Reclamation — waterproof aqua notepad, damp sheen
  {
    bg: "hsl(192 38% 88%)", accent: "hsl(192 34% 68%)", numColor: "hsl(192 55% 28%)",
    text: "hsl(200 38% 18%)", edge: "none", strip: true,
  },
  // 2 · Rivers of Sewage — recycled grey-olive plant paper, torn both edges
  {
    bg: "hsl(155 12% 78%)", accent: "hsl(155 12% 60%)", numColor: "hsl(155 30% 28%)",
    text: "hsl(160 18% 22%)", edge: "both", strip: false,
  },
  // 3 · Blind Eye — pristine white memo, corporate grey rule on left
  {
    bg: "hsl(0 0% 97%)", accent: null, numColor: "hsl(220 18% 12%)",
    text: "hsl(220 15% 18%)", edge: "none", strip: false, leftBorder: "hsl(220 10% 72%)", ruled: true,
  },
  // 4 · Dreadlocks & Discrimination — warm marigold sticky note
  {
    bg: "hsl(44 82% 87%)", accent: "hsl(44 72% 64%)", numColor: "hsl(30 62% 32%)",
    text: "hsl(30 42% 18%)", edge: "none", strip: true,
  },
  // 5 · Ship at Sea — salt-weathered nautical log, blue-grey, torn bottom
  {
    bg: "hsl(215 32% 82%)", accent: "hsl(215 38% 60%)", numColor: "hsl(215 52% 28%)",
    text: "hsl(218 38% 16%)", edge: "bottom", strip: false, leftBorder: "hsl(215 38% 55%)",
  },
  // 6 · Shield Your Vote — civic ballot, official cream with red rule bar
  {
    bg: "hsl(42 16% 94%)", accent: "hsl(4 72% 46%)", numColor: "hsl(4 78% 44%)",
    text: "hsl(220 18% 14%)", edge: "none", strip: true, ruled: true,
  },
  // 7 · Immersive Data Room — graph-paper annotation sheet, technical blue
  {
    bg: "hsl(218 26% 89%)", accent: "hsl(218 26% 68%)", numColor: "hsl(218 48% 32%)",
    text: "hsl(220 25% 18%)", edge: "top", strip: false, leftBorder: "hsl(218 30% 62%)", ruled: true,
  },
  // 8 · Professional Learning Sessions — academic pale blue, ruled, punched margin
  {
    bg: "hsl(208 32% 91%)", accent: "hsl(208 28% 72%)", numColor: "hsl(208 45% 30%)",
    text: "hsl(210 28% 18%)", edge: "none", strip: true, leftBorder: "hsl(4 60% 68%)",
  },
  // 9 · The CCIJ Hub — post-it orange, bulletin board energy
  {
    bg: "hsl(36 85% 88%)", accent: "hsl(36 75% 64%)", numColor: "hsl(28 58% 34%)",
    text: "hsl(30 48% 18%)", edge: "none", strip: true,
  },
  // 10 · The Data Vault Canyon — rugged dark-kraft field notebook, torn both
  {
    bg: "hsl(28 38% 74%)", accent: "hsl(28 32% 56%)", numColor: "hsl(22 52% 26%)",
    text: "hsl(25 38% 16%)", edge: "both", strip: false, leftBorder: "hsl(28 32% 48%)",
  },
  // 11 · 'Not the Kind of Life…' — pale lavender diary, intimate, torn top
  {
    bg: "hsl(275 18% 88%)", accent: "hsl(275 16% 68%)", numColor: "hsl(278 30% 36%)",
    text: "hsl(280 22% 18%)", edge: "top", strip: false, leftBorder: "hsl(275 18% 62%)",
  },
  // 12 · Forest Is Life — deep-green recycled field paper
  {
    bg: "hsl(118 18% 84%)", accent: "hsl(118 20% 64%)", numColor: "hsl(128 30% 26%)",
    text: "hsl(130 26% 16%)", edge: "none", strip: true,
  },
  // 13 · Choose & Wear — rose-pink exhibition tag, torn bottom
  {
    bg: "hsl(328 20% 90%)", accent: "hsl(328 20% 68%)", numColor: "hsl(322 32% 36%)",
    text: "hsl(320 20% 18%)", edge: "bottom", strip: false,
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

  const paper = PAPERS[idx % PAPERS.length];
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

  const ruledGrad = paper.ruled
    ? `repeating-linear-gradient(
        transparent,
        transparent 17px,
        rgba(0,0,0,0.07) 18px
      )`
    : null;

  const bgImage = [crumpleGrad, ruledGrad].filter(Boolean).join(", ");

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

  const padLeft = paper.leftBorder ? 20 : 16;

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
        overflow: "hidden",
        clipPath,
        filter: hardShadow,
        boxShadow,
        backgroundColor: paper.bg,
        backgroundImage: bgImage,
        paddingTop: padTop,
        paddingBottom: padBot,
        paddingLeft: padLeft,
        paddingRight: 16,
      }}
    >
      {/* top accent strip */}
      {paper.strip && paper.accent && (
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: 9,
            backgroundColor: paper.accent,
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.0) 100%)`,
          }}
        />
      )}

      {/* left border stripe */}
      {paper.leftBorder && (
        <div
          style={{
            position: "absolute",
            top: 0, bottom: 0, left: 0,
            width: 5,
            backgroundColor: paper.leftBorder,
            opacity: 0.7,
          }}
        />
      )}

      <div
        style={{
          fontFamily: "'DM Serif Display', serif",
          color: paper.numColor,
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
