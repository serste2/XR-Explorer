import { useState } from "react";
import { ImageCluster } from "@/components/ImageCluster";
import { PaperLabel } from "@/components/PaperLabel";
import { usePaperSound } from "@/hooks/usePaperSound";
import deskBg from "@assets/desk-bg.png";

import img01 from "@assets/XR-Explorer_0021_Layer-29_1775200518773.png";
import img02 from "@assets/XR-Explorer_0020_Layer-28_1775200518773.png";
import img03 from "@assets/XR-Explorer_0019_Layer-27_1775200566530.png";
import img04 from "@assets/XR-Explorer_0002_Layer-37_1775202730411.png";
import img05 from "@assets/XR-Explorer_0000_Layer-35_1775202799135.png";
import img06 from "@assets/XR-Explorer_0015_Layer-24_1775202799136.png";
import img07 from "@assets/XR-Explorer_0005_Layer-33_1775202850615.png";
import img08 from "@assets/XR-Explorer_0004_Layer-34_1775202850616.png";
import img10 from "@assets/XR-Explorer_0002_Layer-15_1775202850616.png";
import img11 from "@assets/XR-Explorer_0001_Layer-14_1775202850616.png";
import img13 from "@assets/XR-Explorer_0014_Layer-23_1775202947629.png";
import img14 from "@assets/XR-Explorer_0013_Layer-22_1775202947629.png";
import img15 from "@assets/XR-Explorer_0012_Layer-21_1775202947629.png";
import img16 from "@assets/XR-Explorer_0011_Layer-20_1775202947629.png";
import img17 from "@assets/XR-Explorer_0010_Layer-18_1775202947630.png";
import img18 from "@assets/XR-Explorer_0009_Layer-17_1775202947630.png";
import img19 from "@assets/XR-Explorer_0008_Layer-16_1775202947630.png";

import newA from "@assets/XR-Explorer_0024_Layer-32_1775204154564.png";
import newB from "@assets/XR-Explorer_0018_Layer-5_1775204154564.png";
import newC from "@assets/XR-Explorer_0016_Layer-25_1775204154565.png";
import newD from "@assets/XR-Explorer_0023_Layer-31_1775204215405.png";
import newE from "@assets/XR-Explorer_0022_Layer-30_1775204215405.png";
import newF from "@assets/XR-Explorer_0007_Layer-12_1775204260456.png";
import newG from "@assets/XR-Explorer_0006_Layer-11_1775204260456.png";
import newH from "@assets/XR-Explorer_0003_Layer-1_1775204260456.png";
import newI from "@assets/XR-Explorer_0000_Layer-13_1775204260456.png";
import ccijNew from "@assets/XR-Explorer_0003_Layer-36_1775206350949.png";

import b1 from "@assets/XR-Explorer_0004_Layer-9_1775206942114.png";
import b2 from "@assets/22_1775207467987.png";
import b3 from "@assets/44_1775207467987.png";
import b4 from "@assets/55_1775207494847.png";
import b5 from "@assets/66_1775207494848.png";
import b6 from "@assets/77_1775207494848.png";

const BG = "hsl(38 20% 94%)";
const TEXT_DARK = "hsl(220 18% 12%)";
const TEXT_MID = "hsl(220 8% 45%)";
const TEXT_DIM = "hsl(220 8% 62%)";
const ACCENT = "hsl(4 78% 44%)";
const BORDER = "hsl(36 14% 80%)";

// Row 1: small · tiny · BIG(right-edge → scatters off-screen right)
// Row 2: tiny  · medium · small
// Row 3: BIG(left-edge → scatters off-screen left) · tiny · small
// Row 4: small · medium · tiny
// Row 5: small · tiny
const clusters = [
  // ── row 1 ──────────────────────────────────────────
  {
    id: "cluster-1",
    title: "An Encroaching Desert Intensifies Nigeria's Farmer-Herder Crisis",
    images: [
      { src: img01, alt: "Voxels immersive room 1" },
      { src: img02, alt: "Voxels immersive room 2" },
    ],
  },
  {
    id: "cluster-8",
    title: "What the World Can Learn from Africa's Cradle of Water Reclamation",
    images: [
      { src: newF, alt: "Blind Eye exhibition" },
    ],
  },
  {
    id: "cluster-4",
    title: "Rivers of Sewage",
    images: [
      { src: img07, alt: "Data Vault Canyon 1" },
      { src: img08, alt: "Data Vault Canyon 2" },
      { src: img10, alt: "Data Vault Canyon 3" },
      { src: img11, alt: "Data Vault Canyon 4" },
      { src: ccijNew, alt: "Data Vault Canyon 5" },
    ],
  },
  // ── row 2 ──────────────────────────────────────────
  {
    id: "cluster-9",
    title: "Blind Eye",
    images: [
      { src: newG, alt: "CCIJ Voxels Wearables" },
    ],
  },
  {
    id: "cluster-12",
    title: "Dreadlocks and Discrimination",
    images: [
      { src: b1, alt: "Data Viz Happenings 1" },
      { src: b2, alt: "Data Viz Happenings 2" },
      { src: b3, alt: "Data Viz Happenings 3" },
    ],
  },
  {
    id: "cluster-2",
    title: "Ship at Sea",
    images: [
      { src: img03, alt: "Ship at Sea 1" },
      { src: img04, alt: "Ship at Sea 2" },
    ],
  },
  // ── row 3 ──────────────────────────────────────────
  {
    id: "cluster-5",
    title: "Shield Your Vote",
    images: [
      { src: img13, alt: "Democracy Deferred 1" },
      { src: img14, alt: "Democracy Deferred 2" },
      { src: img15, alt: "Democracy Deferred 3" },
      { src: img16, alt: "Democracy Deferred 4" },
      { src: img17, alt: "Democracy Deferred 5" },
      { src: img18, alt: "Democracy Deferred 6" },
      { src: img19, alt: "Democracy Deferred 7" },
    ],
  },
  {
    id: "cluster-10",
    title: "Immersive Data Room",
    images: [
      { src: newH, alt: "Windhoek Direct Potable Reuse Plant" },
    ],
  },
  {
    id: "cluster-3",
    title: "Professional Learning Sessions",
    images: [
      { src: img05, alt: "R.O.S. 1" },
      { src: img06, alt: "R.O.S. 2" },
    ],
  },
  // ── row 4 ──────────────────────────────────────────
  {
    id: "cluster-13",
    title: "The CCIJ Hub",
    images: [
      { src: b4, alt: "CCIJ in Web3 — Slideshow Photography Exhibition" },
      { src: b6, alt: "CCIJ in Web3 — Data Visualization Lab" },
    ],
  },
  {
    id: "cluster-6",
    title: "The Data Vault Canyon",
    images: [
      { src: newA, alt: "Glowing Paths 1" },
      { src: newB, alt: "Glowing Paths 2" },
      { src: newC, alt: "Glowing Paths 3" },
    ],
  },
  {
    id: "cluster-11",
    title: "'Not the Kind of Life a Human Being Should Live'",
    images: [
      { src: newI, alt: "Data Puddles WebXR" },
    ],
  },
  // ── row 5 ──────────────────────────────────────────
  {
    id: "cluster-7",
    title: "Forest Is Life",
    images: [
      { src: newD, alt: "Not the Kind of Life 1" },
      { src: newE, alt: "Not the Kind of Life 2" },
    ],
  },
  {
    id: "cluster-14",
    title: "Choose & Wear",
    images: [
      { src: b5, alt: "Choose & Wear — AR Swag CCIJ Hat and Beanie" },
    ],
  },
];

// labelTop = imageStackBottom − 35 → ~35 px of label top hidden under the last photo.
// imageStackBottom ≈ 225 + numImages × 6  (derived from ImageCluster buildPositions).
// Constraint: clusterTop + labelTop + 80 ≤ nextRowMinTop.
const SCATTER: { left: string; top: number; rotate: number; labelTop: number }[] = [
  // row 1 — next row min top 340
  { left: "2%",  top: 10,   rotate: -1.4, labelTop: 202 }, // 2 imgs  → overlap 35 px
  { left: "35%", top: 50,   rotate:  0.7, labelTop: 196 }, // 1 img   → overlap 35 px
  { left: "65%", top: 0,    rotate: -0.5, labelTop: 220 }, // 5 imgs  → overlap 35 px
  // row 2 — next row min top 720
  { left: "10%", top: 390,  rotate:  1.3, labelTop: 196 }, // 1 img   → overlap 35 px
  { left: "44%", top: 340,  rotate: -0.9, labelTop: 208 }, // 3 imgs  → overlap 35 px
  { left: "68%", top: 410,  rotate:  1.7, labelTop: 202 }, // 2 imgs  → overlap 35 px
  // row 3 — next row min top 1080
  { left: "1%",  top: 770,  rotate: -0.4, labelTop: 229 }, // 7 imgs  → overlap 38 px (max 230)
  { left: "32%", top: 720,  rotate:  1.1, labelTop: 196 }, // 1 img   → overlap 35 px
  { left: "63%", top: 750,  rotate: -1.6, labelTop: 202 }, // 2 imgs  → overlap 35 px
  // row 4 — next row min top 1460
  { left: "13%", top: 1120, rotate:  0.6, labelTop: 202 }, // 2 imgs  → overlap 35 px
  { left: "45%", top: 1080, rotate: -1.3, labelTop: 208 }, // 3 imgs  → overlap 35 px
  { left: "65%", top: 1140, rotate:  0.8, labelTop: 196 }, // 1 img   → overlap 35 px
  // row 5 — last row, no next-row constraint
  { left: "18%", top: 1480, rotate: -0.7, labelTop: 202 }, // 2 imgs  → overlap 35 px
  { left: "52%", top: 1460, rotate:  1.5, labelTop: 196 }, // 1 img   → overlap 35 px
];

export default function Home() {
  const [hoveredCluster, setHoveredCluster] = useState<string | null>(null);
  const { play: playPaper } = usePaperSound();

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "hsl(30 15% 12%)" }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `url(${deskBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "local",
          filter: "blur(2px)",
          transform: "scale(1.04)",
          transformOrigin: "top center",
        }}
      />
      <header
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
        style={{ borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-xs tracking-[0.25em] uppercase"
            style={{ color: ACCENT, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
          >
            bottega di Serste
          </span>
          <span style={{ color: BORDER }}>·</span>
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: TEXT_MID, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
          >
            CCIJ
          </span>
        </div>
        <nav className="flex items-center gap-6">
          {["Index", "Series", "About"].map((item) => (
            <span
              key={item}
              className="text-xs tracking-[0.2em] uppercase cursor-pointer transition-opacity hover:opacity-40"
              style={{ color: TEXT_MID, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
            >
              {item}
            </span>
          ))}
        </nav>
      </header>

      <main className="relative flex flex-col items-center pt-24 pb-20">

        <div
          className="text-center z-10 pointer-events-none select-none px-10 py-8"
          style={{
            backgroundColor: "hsl(38 20% 94% / 0.75)",
            backdropFilter: "blur(3px)",
            WebkitBackdropFilter: "blur(3px)",
          }}
        >
          <div className="mb-4">
            <h1
              className="leading-none"
              style={{
                fontFamily: "'DM Serif Display', serif",
                color: TEXT_DARK,
                fontWeight: 400,
                fontSize: "clamp(4rem, 12vw, 9rem)",
                letterSpacing: "-0.01em",
              }}
            >
              XR Explorer
            </h1>
          </div>

          <div
            className="mb-0 max-w-2xl mx-auto"
            style={{ borderTop: `1px solid ${BORDER}`, paddingTop: "1.25rem", marginTop: "1rem" }}
          >
            <p
              className="text-sm leading-relaxed"
              style={{ color: TEXT_MID, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
            >
              <span style={{ color: ACCENT }}>2D or 3D?</span>
              {" "}Click on the image clusters and explore — some are portals,
              some contain selected media from past CCIJ events in XR.{" "}
              <span style={{ color: ACCENT }}>Have fun!</span>
            </p>
          </div>
        </div>

        <div className="relative w-full mt-8" style={{ height: 2050 }}>

          {/* ── coffee stains ── z-index 5: above desk bg (0), under clusters (30) */}
          {/* stain A: double ring — row-2 open left strip (0–128 px before cluster-4 at 10%) */}
          <div aria-hidden="true" style={{
            position: "absolute", left: 0, top: 505,
            width: 128, height: 96, borderRadius: "50%", zIndex: 5, pointerEvents: "none",
            background: `radial-gradient(ellipse at center,
              transparent 45%, rgba(188,118,42,0.84) 46%,
              rgba(188,118,42,0.94) 54%, rgba(188,118,42,0.26) 62%, transparent 70%)`,
            transform: "rotate(-11deg)",
          }} />
          <div aria-hidden="true" style={{
            position: "absolute", left: 18, top: 540,
            width: 82, height: 62, borderRadius: "50%", zIndex: 5, pointerEvents: "none",
            background: `radial-gradient(ellipse at center,
              transparent 42%, rgba(168,100,28,0.78) 43%,
              rgba(168,100,28,0.88) 52%, rgba(168,100,28,0.18) 60%, transparent 68%)`,
            transform: "rotate(8deg)",
          }} />
          {/* stain B: single ring — row-4 open left strip (0–166 px before cluster-10 at 13%) */}
          <div aria-hidden="true" style={{
            position: "absolute", left: 4, top: 1210,
            width: 154, height: 114, borderRadius: "50%", zIndex: 5, pointerEvents: "none",
            background: `radial-gradient(ellipse at center,
              transparent 47%, rgba(192,122,44,0.86) 48%,
              rgba(192,122,44,0.95) 56%, rgba(192,122,44,0.24) 64%, transparent 73%)`,
            transform: "rotate(12deg)",
          }} />
          <div aria-hidden="true" style={{
            position: "absolute", left: 12, top: 1234,
            width: 132, height: 98, borderRadius: "50%", zIndex: 5, pointerEvents: "none",
            background: `radial-gradient(ellipse at 44% 52%,
              rgba(168,100,28,0.16) 0%, transparent 52%)`,
          }} />

          {/* ── desk props ── android phones & drone ── z-index 8 */}

          {/* Phone 1 — dark graphite Android, right strip between rows 1–2 */}
          <div aria-hidden="true" style={{
            position: "absolute", left: "calc(100% - 86px)", top: 230,
            zIndex: 8, pointerEvents: "none", transform: "rotate(-16deg)",
            filter: "drop-shadow(5px 3px 6px rgba(0,0,0,0.60)) drop-shadow(11px 7px 18px rgba(0,0,0,0.30))",
          }}>
            <svg width="66" height="126" viewBox="0 0 66 126" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="64" height="124" rx="10" fill="#1b1d23" stroke="#2d2f38" strokeWidth="1.5"/>
              <rect x="5" y="9" width="56" height="102" rx="4" fill="#10131a"/>
              <rect x="5" y="9" width="56" height="102" rx="4" fill="url(#ph1sheen)"/>
              <circle cx="33" cy="5.5" r="2.2" fill="#141416" stroke="#252528" strokeWidth="0.5"/>
              <rect x="23" y="117" width="20" height="3" rx="1.5" fill="#26282f"/>
              <rect x="0" y="28" width="1.5" height="11" rx="0.75" fill="#26282f"/>
              <rect x="0" y="43" width="1.5" height="17" rx="0.75" fill="#26282f"/>
              <rect x="64.5" y="36" width="1.5" height="15" rx="0.75" fill="#26282f"/>
              <rect x="26" y="122" width="14" height="3" rx="1.5" fill="#16181f"/>
              <defs>
                <linearGradient id="ph1sheen" x1="5" y1="9" x2="61" y2="111" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(90,110,160,0.22)"/>
                  <stop offset="38%" stopColor="rgba(90,110,160,0.04)"/>
                  <stop offset="100%" stopColor="rgba(0,0,0,0.10)"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Phone 2 — dark navy Android, right strip between rows 4–5 */}
          <div aria-hidden="true" style={{
            position: "absolute", left: "calc(100% - 104px)", top: 1358,
            zIndex: 8, pointerEvents: "none", transform: "rotate(11deg)",
            filter: "drop-shadow(5px 3px 6px rgba(0,0,0,0.60)) drop-shadow(11px 7px 18px rgba(0,0,0,0.30))",
          }}>
            <svg width="66" height="126" viewBox="0 0 66 126" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="64" height="124" rx="9" fill="#181c24" stroke="#272b36" strokeWidth="1.5"/>
              <rect x="5" y="9" width="56" height="102" rx="4" fill="#0d1118"/>
              <rect x="5" y="9" width="56" height="102" rx="4" fill="url(#ph2sheen)"/>
              {/* punch-hole camera */}
              <circle cx="33" cy="16" r="3.4" fill="#080b10"/>
              <circle cx="33" cy="16" r="2.2" fill="#060810"/>
              <circle cx="33" cy="16" r="1.1" fill="#0a0d15"/>
              <rect x="23" y="117" width="20" height="3" rx="1.5" fill="#222530"/>
              <rect x="0" y="30" width="1.5" height="10" rx="0.75" fill="#222530"/>
              <rect x="0" y="44" width="1.5" height="16" rx="0.75" fill="#222530"/>
              <rect x="64.5" y="38" width="1.5" height="14" rx="0.75" fill="#222530"/>
              <rect x="26" y="122" width="14" height="3" rx="1.5" fill="#141820"/>
              <defs>
                <linearGradient id="ph2sheen" x1="5" y1="9" x2="61" y2="111" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(50,80,150,0.24)"/>
                  <stop offset="40%" stopColor="rgba(50,80,150,0.04)"/>
                  <stop offset="100%" stopColor="rgba(0,0,0,0.12)"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Drone — quadcopter top-down, right strip between rows 2–3 */}
          <div aria-hidden="true" style={{
            position: "absolute", left: "calc(100% - 130px)", top: 610,
            zIndex: 8, pointerEvents: "none", transform: "rotate(19deg)",
            filter: "drop-shadow(5px 3px 8px rgba(0,0,0,0.62)) drop-shadow(12px 6px 20px rgba(0,0,0,0.28))",
          }}>
            <svg width="114" height="114" viewBox="0 0 114 114" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* arms */}
              <line x1="57" y1="57" x2="20" y2="20" stroke="#242424" strokeWidth="7" strokeLinecap="round"/>
              <line x1="57" y1="57" x2="94" y2="20" stroke="#242424" strokeWidth="7" strokeLinecap="round"/>
              <line x1="57" y1="57" x2="20" y2="94" stroke="#242424" strokeWidth="7" strokeLinecap="round"/>
              <line x1="57" y1="57" x2="94" y2="94" stroke="#242424" strokeWidth="7" strokeLinecap="round"/>
              {/* motor housings */}
              <circle cx="20" cy="20" r="15" fill="#1e1e1e" stroke="#303030" strokeWidth="1.5"/>
              <circle cx="94" cy="20" r="15" fill="#1e1e1e" stroke="#303030" strokeWidth="1.5"/>
              <circle cx="20" cy="94" r="15" fill="#1e1e1e" stroke="#303030" strokeWidth="1.5"/>
              <circle cx="94" cy="94" r="15" fill="#1e1e1e" stroke="#303030" strokeWidth="1.5"/>
              {/* propeller blades */}
              <ellipse cx="20" cy="20" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(40 20 20)"/>
              <ellipse cx="20" cy="20" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(130 20 20)"/>
              <ellipse cx="94" cy="20" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(-40 94 20)"/>
              <ellipse cx="94" cy="20" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(50 94 20)"/>
              <ellipse cx="20" cy="94" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(-40 20 94)"/>
              <ellipse cx="20" cy="94" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(50 20 94)"/>
              <ellipse cx="94" cy="94" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(40 94 94)"/>
              <ellipse cx="94" cy="94" rx="11" ry="2.8" fill="#2e2e2e" transform="rotate(130 94 94)"/>
              {/* central body */}
              <rect x="43" y="43" width="28" height="28" rx="5" fill="#181818" stroke="#2a2a2a" strokeWidth="1.5"/>
              {/* camera lens */}
              <circle cx="57" cy="57" r="7" fill="#111111" stroke="#222222" strokeWidth="1"/>
              <circle cx="57" cy="57" r="4.5" fill="#0c0c0c"/>
              <circle cx="57" cy="57" r="2.2" fill="#141414"/>
              <circle cx="55.5" cy="55.5" r="0.9" fill="rgba(255,255,255,0.18)"/>
              {/* LED indicators: red front, green front-right, white rear */}
              <circle cx="20" cy="20" r="2.2" fill="rgba(255,50,50,0.80)"/>
              <circle cx="94" cy="20" r="2.2" fill="rgba(60,200,80,0.80)"/>
              <circle cx="20" cy="94" r="2.2" fill="rgba(200,200,220,0.65)"/>
              <circle cx="94" cy="94" r="2.2" fill="rgba(200,200,220,0.65)"/>
            </svg>
          </div>

          {/* ── layer 1: cluster images ── z-index elevato solo sull'hovered */}
          {clusters.map((cluster, idx) => {
            const pos = SCATTER[idx] ?? { left: "5%", top: idx * 380, rotate: 0 };
            const isHovered = hoveredCluster === cluster.id;
            return (
              <div
                key={cluster.id}
                className="absolute"
                style={{
                  left: pos.left,
                  top: pos.top,
                  width: 400,
                  transform: `rotate(${pos.rotate}deg)`,
                  transformOrigin: "center center",
                  zIndex: isHovered ? 999 : undefined,
                }}
              >
                <ImageCluster
                  images={cluster.images}
                  clusterId={cluster.id}
                  onHoverChange={(h) => {
                    setHoveredCluster(h ? cluster.id : null);
                    if (h) playPaper(cluster.images.length);
                  }}
                />
              </div>
            );
          })}

          {/* ── layer 2: paper label badges ── sempre sopra le immagini a riposo */}
          {clusters.map((cluster, idx) => {
            const pos = SCATTER[idx] ?? { left: "5%", top: idx * 380, rotate: 0, labelTop: 300 };
            return (
              <div
                key={`label-${cluster.id}`}
                className="absolute pointer-events-none select-none"
                style={{
                  left: pos.left,
                  top: pos.top,
                  width: 400,
                  paddingTop: pos.labelTop,
                  transform: `rotate(${pos.rotate}deg)`,
                  transformOrigin: "200px 170px",
                  zIndex: hoveredCluster === cluster.id ? 1000 : 100,
                }}
              >
                <PaperLabel
                  idx={idx}
                  title={cluster.title}
                  clusterId={cluster.id}
                  hovered={hoveredCluster === cluster.id}
                  numImages={cluster.images.length}
                />
              </div>
            );
          })}

        </div>

        <div
          className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 pointer-events-none select-none"
        >
          <div style={{ height: "1px", width: 40, background: BORDER }} />
          <span
            style={{ color: TEXT_DIM, fontFamily: "'DM Mono', monospace", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.3em" }}
          >
            XR immersive journalism · bottega di Serste
          </span>
          <div style={{ height: "1px", width: 40, background: BORDER }} />
        </div>
      </main>
    </div>
  );
}
