import { useEffect, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PAPERS } from "./PaperLabel";

export type LinkType = "youtube" | "portal";

export interface ModalState {
  idx: number;
  title: string;
  link: string;
  linkType: LinkType;
  origin: { x: number; y: number };
}

interface ClusterModalProps extends ModalState {
  onClose: () => void;
}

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

function toYouTubeEmbed(url: string): string {
  const liveMatch = url.match(/youtube\.com\/live\/([^?&#/]+)/);
  if (liveMatch) {
    const id = liveMatch[1];
    const tMatch = url.match(/[?&]t=(\d+)/);
    const qs = tMatch ? `?start=${tMatch[1]}` : "";
    return `https://www.youtube-nocookie.com/embed/${id}${qs}`;
  }
  const watchMatch = url.match(/[?&]v=([^&#]+)/);
  if (watchMatch) {
    return `https://www.youtube-nocookie.com/embed/${watchMatch[1]}`;
  }
  return url;
}

function PaperTextures({ idx }: { idx: number }) {
  const paper = PAPERS[idx % PAPERS.length];
  const seed = hashId(`cluster-modal-${idx}`);
  const washedJeans = paper.texture === "washedJeans";

  return (
    <>
      {washedJeans && (
        <>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "rgba(215,218,222,0.24)" }} />
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(152deg, rgba(255,255,255,0.13) 0%, rgba(0,0,0,0.06) 100%)" }} />
        </>
      )}
      {paper.texture === "soilStain" && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 18% 78%, rgba(110,68,22,0.20) 0%, transparent 55%)" }} />
      )}
      {paper.texture === "laminateSheen" && (
        <>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(128deg, rgba(255,255,255,0.30) 0%, transparent 48%)" }} />
          <div style={{ position: "absolute", bottom: 14, left: 24, width: 60, height: 40, borderRadius: "50%", border: "1.5px solid rgba(100,160,180,0.22)", pointerEvents: "none" }} />
        </>
      )}
      {paper.texture === "coffeeRing" && (
        <div style={{ position: "absolute", bottom: 14, right: 18, width: 64, height: 44, borderRadius: "50%", border: "1.5px solid rgba(140,85,22,0.18)", pointerEvents: "none" }} />
      )}
      {paper.texture === "tideLines" && (
        <>
          <div style={{ position: "absolute", top: "28%", left: 0, right: 0, height: 2, background: "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.32) 12%, rgba(255,255,255,0.32) 88%, transparent 100%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "52%", left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.22) 20%, rgba(255,255,255,0.22) 80%, transparent 100%)", pointerEvents: "none" }} />
        </>
      )}
      {paper.texture === "halfBurnt" && (
        <>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 92% 95%, rgba(12,4,2,0.88) 0%, rgba(25,8,3,0.50) 28%, transparent 60%)" }} />
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 86% 90%, rgba(190,80,10,0.42) 0%, rgba(140,50,8,0.18) 30%, transparent 55%)" }} />
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 100% 100%, rgba(100,88,82,0.38) 0%, transparent 35%)" }} />
        </>
      )}
      {paper.texture === "foldLine" && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "42%", width: 1, background: "linear-gradient(to bottom, transparent 0%, rgba(80,100,130,0.22) 15%, rgba(80,100,130,0.22) 85%, transparent 100%)", pointerEvents: "none" }} />
      )}
      {paper.texture === "binderCrease" && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "22%", width: 1, background: "linear-gradient(to bottom, transparent 0%, rgba(60,80,130,0.16) 15%, rgba(60,80,130,0.16) 85%, transparent 100%)", pointerEvents: "none" }} />
      )}
      {paper.texture === "cornerCurl" && (
        <>
          <div style={{ position: "absolute", top: 0, right: 0, width: 36, height: 36, background: "linear-gradient(225deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.06) 40%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: 14, left: 40, width: 64, height: 44, background: "rgba(210,195,120,0.13)", border: "1px solid rgba(180,160,80,0.10)", borderRadius: 1, pointerEvents: "none" }} />
        </>
      )}
      {paper.texture === "ribbonHole" && (
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 10, height: 10, borderRadius: "50%", border: "1.5px solid rgba(0,0,0,0.38)", background: "rgba(255,255,255,0.6)", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.22)", pointerEvents: "none" }} />
      )}
      {/* crumple sheen */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: `linear-gradient(${Math.floor(rand(seed * 17) * 150 + 20)}deg, rgba(255,255,255,${(0.07 + rand(seed * 19) * 0.10).toFixed(2)}) 0%, transparent 42%, rgba(0,0,0,${(0.01 + rand(seed * 23) * 0.02).toFixed(3)}) 72%, rgba(0,0,0,${(0.01 + rand(seed * 29) * 0.03).toFixed(3)}) 100%)`,
      }} />
      {paper.ruled && (
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "repeating-linear-gradient(transparent, transparent 21px, rgba(0,0,0,0.055) 22px)",
        }} />
      )}
    </>
  );
}

export function ClusterModal({ idx, title, link, linkType, origin, onClose }: ClusterModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const paper = PAPERS[idx % PAPERS.length];
  const embedUrl = linkType === "youtube" ? toYouTubeEmbed(link) : null;
  const num = String(idx + 1).padStart(2, "0");
  const isYoutube = linkType === "youtube";

  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;

  const modalW = Math.min(isYoutube ? 700 : 500, vw - 24);
  const isMobileModal = vw < 640;

  const startX = `calc(-50% + ${origin.x - vw / 2}px)`;
  const startY = `calc(-50% + ${origin.y - vh / 2}px)`;

  const padLeft = paper.leftBorder ? 28 : 24;
  const washedJeans = paper.texture === "washedJeans";

  return (
    <motion.div
      style={{ position: "fixed", inset: 0, zIndex: 4000 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      {/* backdrop — pointer-events: none so clicks fall through to the outer wrapper */}
      <div
        style={{ position: "absolute", inset: 0, background: "rgba(14,10,6,0.78)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", pointerEvents: "none" }}
      />

      {/* modal panel — pops from tag position to center */}
      <motion.div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: modalW,
          maxHeight: isMobileModal ? "88dvh" : "92dvh",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          backgroundColor: paper.bg,
          boxShadow: "0 40px 100px rgba(0,0,0,0.65), 0 10px 30px rgba(0,0,0,0.45)",
        }}
        initial={{ scale: 0.05, x: startX, y: startY, opacity: 0 }}
        animate={{ scale: 1, x: "-50%", y: "-50%", opacity: 1 }}
        exit={{ scale: 0.05, x: startX, y: startY, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.85 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── paper textures ── */}
        <PaperTextures idx={idx} />

        {/* ── accent strip ── */}
        {paper.strip && paper.accent && (
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, backgroundColor: paper.accent, backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.08), rgba(0,0,0,0))", zIndex: 1 }} />
        )}

        {/* ── left border ── */}
        {paper.leftBorder && (
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 6, backgroundColor: paper.leftBorder, opacity: washedJeans ? 0.32 : 0.7, zIndex: 1 }} />
        )}

        {/* ── header ── */}
        <div style={{ position: "relative", zIndex: 2, padding: `${paper.strip ? 24 : 18}px ${24}px 16px ${padLeft}px`, marginTop: paper.strip ? 10 : 0 }}>

          {/* close button */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            style={{
              position: "absolute",
              top: paper.strip ? 16 : 8,
              right: 10,
              background: "none",
              border: "none",
              cursor: "pointer",
              color: paper.numColor,
              fontSize: isMobileModal ? "1.2rem" : "1rem",
              lineHeight: 1,
              opacity: 0.65,
              padding: isMobileModal ? 12 : 6,
              minWidth: 44,
              minHeight: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            ✕
          </button>

          {/* number */}
          <div style={{ fontFamily: "'DM Serif Display', serif", color: paper.numColor, fontSize: isMobileModal ? "2.8rem" : "3.5rem", fontWeight: 400, lineHeight: 1, opacity: washedJeans ? 0.78 : 1 }}>
            {num}
          </div>

          {/* title */}
          <div style={{ fontFamily: "'DM Mono', monospace", color: paper.text, fontSize: isMobileModal ? "0.82rem" : "0.78rem", fontWeight: 300, letterSpacing: "0.04em", lineHeight: 1.55, marginTop: 10, maxWidth: 460, opacity: washedJeans ? 0.72 : 1 }}>
            {title}
          </div>

          {/* PORTAL label for portal type */}
          {linkType === "portal" && (
            <div style={{ fontFamily: "'DM Serif Display', serif", color: paper.numColor, fontSize: "1.1rem", fontWeight: 400, letterSpacing: "0.22em", marginTop: 14, opacity: 0.82 }}>
              PORTAL
            </div>
          )}
        </div>

        {/* ── youtube embed ── */}
        {isYoutube && embedUrl && (
          <div style={{ position: "relative", zIndex: 2, aspectRatio: "16/9", width: "100%" }}>
            <iframe
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ display: "block", width: "100%", height: "100%", border: "none" }}
            />
          </div>
        )}

        {/* ── portal enter button ── */}
        {linkType === "portal" && (
          <div style={{ position: "relative", zIndex: 2, padding: isMobileModal ? "16px 20px 32px" : "14px 24px 28px", paddingLeft: padLeft }}>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "'DM Mono', monospace",
                fontSize: isMobileModal ? "0.75rem" : "0.65rem",
                fontWeight: 300,
                letterSpacing: "0.16em",
                color: paper.bg,
                backgroundColor: paper.numColor,
                padding: isMobileModal ? "14px 28px" : "11px 22px",
                textDecoration: "none",
                textTransform: "uppercase",
                minHeight: 44,
              }}
            >
              Enter Portal →
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
