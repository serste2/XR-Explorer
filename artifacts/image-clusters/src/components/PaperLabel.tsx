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

function burntPolygon(seed: number): string {
  const r = (n: number) => rand(seed * n);
  const pts = [
    "0% 0%",
    "100% 0%",
    `100% ${60 + r(7) * 6}%`,
    `${97 - r(11) * 2}% ${67 + r(13) * 4}%`,
    `${99 - r(17) * 1}% ${72 + r(19) * 3}%`,
    `${92 - r(23) * 5}% ${77 + r(29) * 4}%`,
    `${96 - r(31) * 2}% ${83 + r(37) * 3}%`,
    `${87 - r(41) * 7}% ${87 + r(43) * 5}%`,
    `${92 - r(47) * 4}% ${93 + r(53) * 4}%`,
    `${78 - r(59) * 9}% 100%`,
    `${60 - r(61) * 6}% 100%`,
    "0% 100%",
  ].join(", ");
  return `polygon(${pts})`;
}

type TextureKind =
  | "plain"
  | "washedJeans"
  | "halfBurnt"
  | "tideLines"
  | "foldLine"
  | "cornerCurl"
  | "ribbonHole"
  | "coffeeRing"
  | "soilStain"
  | "laminateSheen"
  | "binderCrease";

interface PaperStyle {
  bg: string;
  accent: string | null;
  numColor: string;
  text: string;
  edge: "none" | "top" | "bottom" | "both" | "burnt";
  strip: boolean;
  leftBorder?: string;
  ruled?: boolean;
  texture: TextureKind;
}

const PAPERS: PaperStyle[] = [
  // 0 · An Encroaching Desert — sandy Sahel field notebook, soil-stained
  {
    bg: "hsl(36 48% 84%)", accent: "hsl(30 42% 60%)", numColor: "hsl(22 65% 38%)",
    text: "hsl(25 38% 28%)", edge: "top", strip: false, leftBorder: "hsl(30 42% 55%)",
    texture: "soilStain",
  },
  // 1 · Water Reclamation — waterproof laminate aqua notepad, water ring
  {
    bg: "hsl(192 38% 88%)", accent: "hsl(192 34% 68%)", numColor: "hsl(192 55% 28%)",
    text: "hsl(200 38% 18%)", edge: "none", strip: true,
    texture: "laminateSheen",
  },
  // 2 · Rivers of Sewage — recycled grey-olive pulp, washed in jeans, torn both
  {
    bg: "hsl(155 10% 80%)", accent: "hsl(155 10% 62%)", numColor: "hsl(155 22% 40%)",
    text: "hsl(160 10% 38%)", edge: "both", strip: false,
    texture: "washedJeans",
  },
  // 3 · Blind Eye — pristine white memo, coffee ring ghost
  {
    bg: "hsl(0 0% 97%)", accent: null, numColor: "hsl(220 18% 12%)",
    text: "hsl(220 15% 18%)", edge: "none", strip: false, leftBorder: "hsl(220 10% 72%)", ruled: true,
    texture: "coffeeRing",
  },
  // 4 · Dreadlocks & Discrimination — marigold sticky note, washed in jeans
  {
    bg: "hsl(44 70% 88%)", accent: "hsl(44 60% 68%)", numColor: "hsl(30 52% 40%)",
    text: "hsl(30 32% 30%)", edge: "none", strip: true,
    texture: "washedJeans",
  },
  // 5 · Ship at Sea — salt-weathered nautical log, tide-lines, torn bottom
  {
    bg: "hsl(215 32% 82%)", accent: "hsl(215 38% 60%)", numColor: "hsl(215 52% 28%)",
    text: "hsl(218 38% 16%)", edge: "bottom", strip: false, leftBorder: "hsl(215 38% 55%)",
    texture: "tideLines",
  },
  // 6 · Shield Your Vote — civic ballot, half-burnt bottom-right corner
  {
    bg: "hsl(42 16% 94%)", accent: "hsl(4 72% 46%)", numColor: "hsl(4 78% 44%)",
    text: "hsl(220 18% 14%)", edge: "burnt", strip: true, ruled: true,
    texture: "halfBurnt",
  },
  // 7 · Immersive Data Room — graph-paper annotation, fold line
  {
    bg: "hsl(218 26% 89%)", accent: "hsl(218 26% 68%)", numColor: "hsl(218 48% 32%)",
    text: "hsl(220 25% 18%)", edge: "top", strip: false, leftBorder: "hsl(218 30% 62%)", ruled: true,
    texture: "foldLine",
  },
  // 8 · Professional Learning — pale blue ruled notebook, binder crease, red margin
  {
    bg: "hsl(208 32% 91%)", accent: "hsl(208 28% 72%)", numColor: "hsl(208 45% 30%)",
    text: "hsl(210 28% 18%)", edge: "none", strip: true, leftBorder: "hsl(4 60% 68%)", ruled: true,
    texture: "binderCrease",
  },
  // 9 · The CCIJ Hub — post-it orange, corner curl
  {
    bg: "hsl(36 85% 88%)", accent: "hsl(36 75% 64%)", numColor: "hsl(28 58% 34%)",
    text: "hsl(30 48% 18%)", edge: "none", strip: true,
    texture: "cornerCurl",
  },
  // 10 · The Data Vault Canyon — dark kraft field notebook, washed in jeans, torn both
  {
    bg: "hsl(28 32% 76%)", accent: "hsl(28 28% 58%)", numColor: "hsl(22 40% 34%)",
    text: "hsl(25 22% 28%)", edge: "both", strip: false, leftBorder: "hsl(28 28% 50%)",
    texture: "washedJeans",
  },
  // 11 · Not the Kind of Life — lavender diary, fold crease
  {
    bg: "hsl(275 18% 88%)", accent: "hsl(275 16% 68%)", numColor: "hsl(278 30% 36%)",
    text: "hsl(280 22% 18%)", edge: "top", strip: false, leftBorder: "hsl(275 18% 62%)",
    texture: "foldLine",
  },
  // 12 · Forest Is Life — deep-green recycled paper, washed in jeans
  {
    bg: "hsl(118 14% 85%)", accent: "hsl(118 16% 66%)", numColor: "hsl(128 22% 34%)",
    text: "hsl(130 16% 28%)", edge: "none", strip: true,
    texture: "washedJeans",
  },
  // 13 · Choose & Wear — rose exhibition tag, ribbon hole, torn bottom
  {
    bg: "hsl(328 20% 90%)", accent: "hsl(328 20% 68%)", numColor: "hsl(322 32% 36%)",
    text: "hsl(320 20% 18%)", edge: "bottom", strip: false,
    texture: "ribbonHole",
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
  const isBurnt = paper.edge === "burnt";
  const hasClip = paper.edge !== "none" && paper.edge !== "burnt" || isBurnt;
  const needsTornClip = paper.edge !== "none" && !isBurnt;

  const clipPath = useMemo(() => {
    if (isBurnt) return burntPolygon(seed);
    if (needsTornClip) return tornPolygon(seed, paper.edge as "top" | "bottom" | "both");
    return undefined;
  }, [seed, isBurnt, needsTornClip, paper.edge]);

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
        rgba(0,0,0,0.065) 18px
      )`
    : null;

  const bgImage = [crumpleGrad, ruledGrad].filter(Boolean).join(", ");

  const SHADOW_BOX = "8px 4px 0px rgba(0,0,0,0.52), 15px 8px 16px rgba(0,0,0,0.26), 24px 14px 28px rgba(0,0,0,0.11)";
  const SHADOW_DROP = "drop-shadow(8px 4px 0px rgba(0,0,0,0.52)) drop-shadow(15px 8px 16px rgba(0,0,0,0.26)) drop-shadow(24px 14px 28px rgba(0,0,0,0.11))";

  const useDropShadow = hasClip;
  const hardShadow = useDropShadow ? SHADOW_DROP : undefined;
  const boxShadow  = useDropShadow ? undefined : SHADOW_BOX;

  const padTop = needsTornClip
    ? (paper.edge === "top" || paper.edge === "both" ? 20 : 12)
    : isBurnt ? 12
    : 12;
  const padBot = needsTornClip
    ? (paper.edge === "bottom" || paper.edge === "both" ? 20 : 12)
    : isBurnt ? 20
    : 12;
  const padLeft = paper.leftBorder ? 20 : 16;

  const washedJeans = paper.texture === "washedJeans";
  const leftBorderOpacity = washedJeans ? 0.32 : 0.7;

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
      {/* ── top accent strip ── */}
      {paper.strip && paper.accent && (
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: 9,
            backgroundColor: paper.accent,
            backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.0) 100%)",
          }}
        />
      )}

      {/* ── left border stripe ── */}
      {paper.leftBorder && (
        <div
          style={{
            position: "absolute",
            top: 0, bottom: 0, left: 0,
            width: 5,
            backgroundColor: paper.leftBorder,
            opacity: leftBorderOpacity,
          }}
        />
      )}

      {/* ── washed-jeans overlay: white wash + diagonal fabric sheen ── */}
      {washedJeans && (
        <>
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "rgba(215,218,222,0.24)",
          }} />
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(152deg, rgba(255,255,255,0.13) 0%, rgba(0,0,0,0.06) 100%)",
          }} />
        </>
      )}

      {/* ── soil stain (Desert) ── */}
      {paper.texture === "soilStain" && (
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse at 18% 78%, rgba(110,68,22,0.20) 0%, transparent 55%)",
        }} />
      )}

      {/* ── laminate sheen + water ring (Water Reclamation) ── */}
      {paper.texture === "laminateSheen" && (
        <>
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(128deg, rgba(255,255,255,0.30) 0%, transparent 48%)",
          }} />
          <div style={{
            position: "absolute",
            bottom: 8, left: 12,
            width: 38, height: 26,
            borderRadius: "50%",
            border: "1.5px solid rgba(100,160,180,0.22)",
            pointerEvents: "none",
          }} />
        </>
      )}

      {/* ── coffee ring ghost (Blind Eye) ── */}
      {paper.texture === "coffeeRing" && (
        <div style={{
          position: "absolute",
          bottom: 6, right: 8,
          width: 44, height: 30,
          borderRadius: "50%",
          border: "1.5px solid rgba(140,85,22,0.18)",
          pointerEvents: "none",
        }} />
      )}

      {/* ── tide-lines (Ship at Sea) ── */}
      {paper.texture === "tideLines" && (
        <>
          <div style={{
            position: "absolute",
            top: "32%", left: 0, right: 0, height: 2,
            background: "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.32) 12%, rgba(255,255,255,0.32) 88%, transparent 100%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute",
            top: "58%", left: 0, right: 0, height: 1,
            background: "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.22) 20%, rgba(255,255,255,0.22) 80%, transparent 100%)",
            pointerEvents: "none",
          }} />
        </>
      )}

      {/* ── half-burnt overlay (Shield Your Vote) ── */}
      {paper.texture === "halfBurnt" && (
        <>
          {/* char dark overlay from bottom-right */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse at 92% 95%, rgba(12,4,2,0.88) 0%, rgba(25,8,3,0.50) 28%, transparent 60%)",
          }} />
          {/* ember amber glow */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse at 86% 90%, rgba(190,80,10,0.42) 0%, rgba(140,50,8,0.18) 30%, transparent 55%)",
          }} />
          {/* ash-grey edge */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse at 100% 100%, rgba(100,88,82,0.38) 0%, transparent 35%)",
          }} />
        </>
      )}

      {/* ── fold line (Immersive Data Room, Not the Kind of Life) ── */}
      {paper.texture === "foldLine" && (
        <div style={{
          position: "absolute",
          top: 0, bottom: 0,
          left: "46%",
          width: 1,
          background: "linear-gradient(to bottom, transparent 0%, rgba(80,100,130,0.22) 20%, rgba(80,100,130,0.22) 80%, transparent 100%)",
          pointerEvents: "none",
        }} />
      )}

      {/* ── binder crease (Professional Learning) ── */}
      {paper.texture === "binderCrease" && (
        <div style={{
          position: "absolute",
          top: 0, bottom: 0,
          left: "22%",
          width: 1,
          background: "linear-gradient(to bottom, transparent 0%, rgba(60,80,130,0.16) 15%, rgba(60,80,130,0.16) 85%, transparent 100%)",
          pointerEvents: "none",
        }} />
      )}

      {/* ── corner curl shadow + sticky-residue ghost (CCIJ Hub) ── */}
      {paper.texture === "cornerCurl" && (
        <>
          {/* corner curl shadow */}
          <div style={{
            position: "absolute",
            top: 0, right: 0,
            width: 28, height: 28,
            background: "linear-gradient(225deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.06) 40%, transparent 60%)",
            pointerEvents: "none",
          }} />
          {/* sticky residue ghost — translucent yellowish rectangle where an adhesive note was peeled */}
          <div style={{
            position: "absolute",
            top: 10, left: 30,
            width: 48, height: 32,
            background: "rgba(210,195,120,0.13)",
            border: "1px solid rgba(180,160,80,0.10)",
            borderRadius: 1,
            pointerEvents: "none",
          }} />
        </>
      )}

      {/* ── ribbon hole punch (Choose & Wear) ── */}
      {paper.texture === "ribbonHole" && (
        <div style={{
          position: "absolute",
          top: 7,
          left: "50%",
          transform: "translateX(-50%)",
          width: 8, height: 8,
          borderRadius: "50%",
          border: "1.5px solid rgba(0,0,0,0.38)",
          background: "rgba(255,255,255,0.6)",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.22)",
          pointerEvents: "none",
        }} />
      )}

      {/* ── number ── */}
      <div
        style={{
          fontFamily: "'DM Serif Display', serif",
          color: paper.numColor,
          fontSize: "1.75rem",
          fontWeight: 400,
          lineHeight: 1,
          marginBottom: "0.3rem",
          marginTop: paper.strip ? 6 : 0,
          opacity: washedJeans ? 0.78 : 1,
        }}
      >
        {String(idx + 1).padStart(2, "0")}
      </div>

      {/* ── title ── */}
      <div
        style={{
          fontFamily: "'DM Mono', monospace",
          color: paper.text,
          fontSize: "0.60rem",
          fontWeight: 300,
          letterSpacing: "0.04em",
          lineHeight: 1.5,
          opacity: washedJeans ? 0.72 : 1,
        }}
      >
        {title}
      </div>
    </motion.div>
  );
}
