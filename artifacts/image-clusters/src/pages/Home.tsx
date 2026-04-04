import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ImageCluster } from "@/components/ImageCluster";
import { PaperLabel } from "@/components/PaperLabel";
import { ClusterModal, ModalState } from "@/components/ClusterModal";
import { MagnifyingCursor } from "@/components/MagnifyingCursor";
import { usePaperSound } from "@/hooks/usePaperSound";
import { useIsMobile } from "@/hooks/use-mobile";
import { useIsTouch } from "@/hooks/useIsTouch";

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

const TEXT_DARK = "hsl(220 18% 12%)";
const TEXT_MID = "hsl(220 8% 45%)";
const TEXT_DIM = "hsl(220 8% 62%)";
const ACCENT = "hsl(4 78% 44%)";
const BORDER = "hsl(36 14% 80%)";

const deskBgUrl = `${import.meta.env.BASE_URL}desk-bg.png`;

const BG_SHARED = {
  backgroundImage: `url(${deskBgUrl})`,
  backgroundSize: "cover",
  backgroundPosition: "center top",
  backgroundRepeat: "no-repeat" as const,
  backgroundAttachment: "local" as const,
};

const clusters = [
  // ── upper desk ────────────────────────────────────────────────
  {
    id: "cluster-1",
    title: "An Encroaching Desert Intensifies Nigeria's Farmer-Herder Crisis",
    link: "https://www.youtube.com/live/XcOXSm-vvUg?si=FCfomUbLMGcF63rA&t=567",
    linkType: "youtube" as const,
    images: [
      { src: img01, alt: "Voxels immersive room 1" },
      { src: img02, alt: "Voxels immersive room 2" },
    ],
  },
  {
    id: "cluster-8",
    title: "What the World Can Learn from Africa's Cradle of Water Reclamation",
    link: "https://www.voxels.com/play?coords=S@3476E,1958S,2.5U",
    linkType: "portal" as const,
    images: [
      { src: newF, alt: "Blind Eye exhibition" },
    ],
  },
  {
    id: "cluster-4",
    title: "Rivers of Sewage",
    link: "https://www.spatial.io/s/The-CCIJ-ROS-VR-project-63a712e8c43aa50001b2cb3b?share=8558616441614142809",
    linkType: "portal" as const,
    images: [
      { src: img07, alt: "Data Vault Canyon 1" },
      { src: img08, alt: "Data Vault Canyon 2" },
      { src: img10, alt: "Data Vault Canyon 3" },
      { src: img11, alt: "Data Vault Canyon 4" },
      { src: ccijNew, alt: "Data Vault Canyon 5" },
    ],
  },
  // ── middle desk ───────────────────────────────────────────────
  {
    id: "cluster-9",
    title: "Blind Eye",
    link: "https://www.youtube.com/watch?v=DzdxW9FS3uI&list=PLIh-GqoRrwcHljED0m5W8kll652ql6e1E&index=4",
    linkType: "youtube" as const,
    images: [
      { src: newG, alt: "CCIJ Voxels Wearables" },
    ],
  },
  {
    id: "cluster-12",
    title: "Dreadlocks and Discrimination",
    link: "https://retro.voxels.com/play?coords=S@3472E,1951S,0.5U",
    linkType: "portal" as const,
    images: [
      { src: b1, alt: "Data Viz Happenings 1" },
      { src: b2, alt: "Data Viz Happenings 2" },
      { src: b3, alt: "Data Viz Happenings 3" },
    ],
  },
  {
    id: "cluster-2",
    title: "Ship at Sea",
    link: "https://www.spatial.io/s/Ship-at-Sea-Building-data-sets-to-tell-powerful-stories-64661e3935291e90dcc83cb2?share=0",
    linkType: "portal" as const,
    images: [
      { src: img03, alt: "Ship at Sea 1" },
      { src: img04, alt: "Ship at Sea 2" },
    ],
  },
  // ── lower-middle desk ─────────────────────────────────────────
  {
    id: "cluster-5",
    title: "Shield Your Vote",
    link: "https://veza.news/shield-your-vote/",
    linkType: "portal" as const,
    images: [
      { src: img13, alt: "Democracy Deferred 1" },
      { src: img14, alt: "Democracy Deferred 2" },
      { src: img15, alt: "Democracy Deferred 3" },
      { src: img16, alt: "Democracy Deferred 4" },
      { src: img17, alt: "Democracy Deferred 5" },
    ],
  },
  {
    id: "cluster-10",
    title: "Immersive Data Room",
    link: "https://www.spatial.io/s/Immersive-Data-Room-Operating-and-Planned-Direct-Potable-Reuse-Projects-64e5de78230f2cf946ffda02?share=0",
    linkType: "portal" as const,
    images: [
      { src: newH, alt: "Windhoek Direct Potable Reuse Plant" },
    ],
  },
  {
    id: "cluster-3",
    title: "Professional Learning Sessions",
    link: "https://www.spatial.io/s/The-CCIJ-PL-Sessions-at-the-Data-Viz-Meetup-67bd78eea79ce56cedef4fab?share=3636250093955290690",
    linkType: "portal" as const,
    images: [
      { src: img05, alt: "R.O.S. 1" },
      { src: img06, alt: "R.O.S. 2" },
    ],
  },
  // ── lower desk ────────────────────────────────────────────────
  {
    id: "cluster-13",
    title: "The CCIJ Hub",
    link: "https://www.spatial.io/s/The-CCIJ-Hub-653bbc1e23b89f50d6285e4c?share=6468185125382993672",
    linkType: "portal" as const,
    images: [
      { src: b4, alt: "CCIJ in Web3 — Slideshow Photography Exhibition" },
      { src: b6, alt: "CCIJ in Web3 — Data Visualization Lab" },
    ],
  },
  {
    id: "cluster-6",
    title: "The Data Vault Canyon",
    link: "https://www.fortnite.com/@ccij/6120-3593-0647",
    linkType: "portal" as const,
    images: [
      { src: newA, alt: "Glowing Paths 1" },
      { src: newB, alt: "Glowing Paths 2" },
      { src: newC, alt: "Glowing Paths 3" },
    ],
  },
  {
    id: "cluster-11",
    title: "'Not the Kind of Life a Human Being Should Live'",
    link: "https://www.spatial.io/s/Not-the-kind-of-life-a-human-being-should-live-6461c9310c6bee0fddb8c574?share=0",
    linkType: "portal" as const,
    images: [
      { src: newI, alt: "Data Puddles WebXR" },
    ],
  },
  // ── bottom desk ───────────────────────────────────────────────
  {
    id: "cluster-7",
    title: "Forest Is Life",
    link: "https://veza.news/article/2025/10/27/forest-is-life-but-nigerias-last-rainforest-is-falling-fast/",
    linkType: "portal" as const,
    images: [
      { src: newD, alt: "Not the Kind of Life 1" },
      { src: newE, alt: "Not the Kind of Life 2" },
    ],
  },
  {
    id: "cluster-14",
    title: "Choose & Wear",
    link: "https://webxr.run/7VdZLz5JQx8Q6",
    linkType: "portal" as const,
    images: [
      { src: b5, alt: "Choose & Wear — AR Swag CCIJ Hat and Beanie" },
    ],
  },
];

// ── organic scatter positions ──────────────────────────────────────────────
// labelOffsetY: px from cluster top where the paper label badge sits,
//               overlapping the TOP portion of the first image.
const SCATTER: { left: string; top: number; rotate: number; labelOffsetY: number }[] = [
  // ── upper desk — lamp sits top-left, coffee cup is mid-left (~x 12–26%)
  //   clusters 0/1/2 spread in a triangle so none are cramped together
  // 0: Desert (2 imgs) — right of the coffee cup, top-left anchor
  { left: "34%", top:  20, rotate: -3.2, labelOffsetY: 68 },
  // 1: Water (1 img) — center, tucked lower between 0 and 2
  { left: "57%", top: 130, rotate:  2.1, labelOffsetY: 75 },
  // 2: Sewage (5 imgs, LARGE) — far right, top-right anchor
  { left: "67%", top:   5, rotate: -1.0, labelOffsetY: 65 },

  // ── middle desk — coffee cup ends at ~y 315; clusters start below it ───────
  // 3: Blind Eye (1 img) — left side, below the cup
  { left:  "5%", top: 350, rotate:  4.5, labelOffsetY: 82 },
  // 4: Dreadlocks (3 imgs) — center-left, overlaps 0 bottom-left / 3 right
  { left: "30%", top: 265, rotate: -2.8, labelOffsetY: 70 },
  // 5: Ship (2 imgs) — right of center, overlaps 2 bottom
  { left: "63%", top: 340, rotate:  3.4, labelOffsetY: 74 },

  // ── lower-middle desk ─────────────────────────────────────────────────────
  // 6: Shield Vote (5 imgs, LARGE) — left-center, large sprawling pile
  { left: "13%", top: 590, rotate:  1.8, labelOffsetY: 65 },
  // 7: Immersive (1 img) — center, overlaps 4 bottom-right / 5 left
  { left: "46%", top: 550, rotate: -4.8, labelOffsetY: 85 },
  // 8: Professional (2 imgs) — right, slight overlap with 5 bottom
  { left: "67%", top: 605, rotate:  1.2, labelOffsetY: 72 },

  // ── lower desk ────────────────────────────────────────────────────────────
  // 9: CCIJ Hub (2 imgs) — left, overlaps 6 bottom-left
  { left:  "3%", top: 878, rotate: -2.0, labelOffsetY: 75 },
  // 10: Data Vault (3 imgs) — center-right, overlaps 7 bottom / 8 bottom
  { left: "39%", top: 840, rotate:  2.6, labelOffsetY: 70 },
  // 11: Not Kind (1 img) — far right, overlaps 8 bottom-right
  { left: "68%", top: 905, rotate: -3.5, labelOffsetY: 80 },

  // ── bottom desk ───────────────────────────────────────────────────────────
  // 12: Forest (2 imgs) — center-left, overlaps 9 bottom / 10 left
  { left: "20%", top: 1155, rotate:  1.5, labelOffsetY: 72 },
  // 13: Choose & Wear (1 img) — center, overlaps 10 bottom
  { left: "52%", top: 1140, rotate: -2.2, labelOffsetY: 80 },
];

// ── mobile scatter — single organic column, left 2–12%, ~170px spacing ──
// Labels are maxWidth:280 centred in the 400px wrapper; left ≤ 12% keeps them
// inside the viewport on screens ≥ 350px (blob right edge ≤ 60+280+60 = 400px).
const SCATTER_MOBILE: typeof SCATTER = [
  { left: "10%", top:    20, rotate: -2.5, labelOffsetY: 68 },
  { left:  "3%", top:   190, rotate:  1.8, labelOffsetY: 75 },
  { left: "12%", top:   360, rotate: -1.5, labelOffsetY: 65 },
  { left:  "2%", top:   530, rotate:  3.0, labelOffsetY: 82 },
  { left: "11%", top:   700, rotate: -2.2, labelOffsetY: 70 },
  { left:  "4%", top:   870, rotate:  1.5, labelOffsetY: 74 },
  { left:  "9%", top:  1040, rotate:  2.5, labelOffsetY: 65 },
  { left:  "2%", top:  1210, rotate: -3.0, labelOffsetY: 85 },
  { left: "10%", top:  1380, rotate:  1.8, labelOffsetY: 72 },
  { left:  "3%", top:  1550, rotate: -1.5, labelOffsetY: 75 },
  { left: "11%", top:  1720, rotate:  2.8, labelOffsetY: 70 },
  { left:  "2%", top:  1890, rotate: -2.0, labelOffsetY: 80 },
  { left:  "7%", top:  2060, rotate:  1.5, labelOffsetY: 72 },
  { left: "12%", top:  2230, rotate: -2.5, labelOffsetY: 80 },
];
const CONTAINER_H_MOBILE = 2230 + 340 + 80; // 2650

// ── scatter bias: each cluster fans away from its nearest large neighbour ──
// Computed at module level using a 1440px reference width.
const REF_W = 1440;
const CLUSTER_W = 400;
const CLUSTER_H = 340;
const LARGE_THRESHOLD = 3; // clusters with >= this many images count as "large"

const clusterCenters = clusters.map((cluster, idx) => {
  const pos = SCATTER[idx];
  const leftPx = (parseFloat(pos.left) / 100) * REF_W;
  return {
    x: leftPx + CLUSTER_W / 2,
    y: pos.top + CLUSTER_H / 2,
    numImages: cluster.images.length,
  };
});

const scatterBiasAngles: (number | undefined)[] = clusters.map((_, idx) => {
  const my = clusterCenters[idx];
  let nearestDist = Infinity;
  let nearestCenter: { x: number; y: number } | null = null;

  for (let j = 0; j < clusters.length; j++) {
    if (j === idx) continue;
    if (clusterCenters[j].numImages < LARGE_THRESHOLD) continue;
    const dx = clusterCenters[j].x - my.x;
    const dy = clusterCenters[j].y - my.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestCenter = { x: clusterCenters[j].x, y: clusterCenters[j].y };
    }
  }

  if (!nearestCenter) return undefined;
  // Angle pointing AWAY from the nearest large cluster
  return Math.atan2(my.y - nearestCenter.y, my.x - nearestCenter.x);
});

export default function Home() {
  const [hoveredCluster, setHoveredCluster] = useState<string | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState(false);
  const [openModal, setOpenModal] = useState<ModalState | null>(null);
  const { play: playPaper } = usePaperSound();
  const isMobile = useIsMobile();
  const isTouch = useIsTouch();

  const activeScatter = isMobile ? SCATTER_MOBILE : SCATTER;
  const containerH = isMobile ? CONTAINER_H_MOBILE : 1640;

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "hsl(30 15% 12%)" }}
    >
      {/* ── background layer 1: sharp base image ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          ...BG_SHARED,
        }}
      />
      {/* ── background layer 2: 1.5px blur, transparent at focal centre ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          ...BG_SHARED,
          filter: "blur(1.5px)",
          maskImage: "radial-gradient(ellipse 55% 50% at 50% 42%, transparent 0%, white 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 55% 50% at 50% 42%, transparent 0%, white 78%)",
        }}
      />
      {/* ── background layer 3: 3px blur, only far edges ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          ...BG_SHARED,
          filter: "blur(3px)",
          maskImage: "radial-gradient(ellipse 18% 16% at 50% 42%, transparent 0%, white 95%)",
          WebkitMaskImage: "radial-gradient(ellipse 18% 16% at 50% 42%, transparent 0%, white 95%)",
        }}
      />

      <header
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 flex-wrap gap-2"
        style={{ borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-xs tracking-[0.25em] uppercase"
            style={{ color: ACCENT, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
          >
            CCIJ
          </span>
          <span style={{ color: BORDER }}>·</span>
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: TEXT_MID, fontFamily: "'DM Mono', monospace", fontWeight: 300 }}
          >
            Veza
          </span>
        </div>
        <nav className="flex items-center gap-4 sm:gap-6">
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

      <main className="relative flex flex-col items-center pt-20 sm:pt-24 pb-20">

        <div
          className="text-center z-10 pointer-events-none select-none px-5 sm:px-10 py-6 sm:py-8 w-full max-w-2xl mx-auto"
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
                fontSize: "clamp(2rem, 6vw, 4.5rem)",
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

        <div className="relative w-full mt-8" style={{ height: containerH }}>

          {/* ── layer 1: cluster images ── */}
          {clusters.map((cluster, idx) => {
            const pos = activeScatter[idx] ?? { left: "5%", top: idx * 380, rotate: 0, labelOffsetY: 70 };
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
                  zIndex: isHovered ? 50 : 5,
                }}
              >
                <ImageCluster
                  images={cluster.images}
                  clusterId={cluster.id}
                  onHoverChange={(h) => setHoveredCluster(h ? cluster.id : null)}
                  onPlay={playPaper}
                  scatterBias={scatterBiasAngles[idx]}
                />
              </div>
            );
          })}

          {/* ── layer 2: paper label badges ── */}
          {clusters.map((cluster, idx) => {
            const pos = activeScatter[idx] ?? { left: "5%", top: idx * 380, rotate: 0, labelOffsetY: 70 };
            const isHovered = hoveredCluster === cluster.id;
            return (
              <div
                key={`label-${cluster.id}`}
                className="absolute select-none"
                style={{
                  left: pos.left,
                  top: pos.top,
                  width: 400,
                  height: CLUSTER_H,
                  transform: `rotate(${pos.rotate}deg)`,
                  transformOrigin: "200px 170px",
                  zIndex: isHovered ? 200 : 100,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: pos.labelOffsetY,
                    left: 0,
                    right: 0,
                    pointerEvents: "auto",
                    cursor: "pointer",
                    minHeight: 44, // ensure tap target on mobile
                  }}
                  onMouseEnter={() => setHoveredLabel(true)}
                  onMouseLeave={() => setHoveredLabel(false)}
                  onClick={(e) => {
                    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                    setOpenModal({
                      idx,
                      title: cluster.title,
                      link: cluster.link,
                      linkType: cluster.linkType,
                      origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
                    });
                  }}
                >
                  <PaperLabel
                    idx={idx}
                    title={cluster.title}
                    clusterId={cluster.id}
                    hovered={isHovered}
                    numImages={cluster.images.length}
                  />
                </div>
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
            XR immersive journalism · CCIJ · Veza
          </span>
          <div style={{ height: "1px", width: 40, background: BORDER }} />
        </div>
      </main>

      {/* ── global futuristic magnifying cursor ── shown when any cluster is hovered */}
      {!isTouch && (
        <MagnifyingCursor
          warm={hoveredCluster !== null && !hoveredLabel}
          hidden={hoveredLabel || openModal !== null}
        />
      )}

      {/* ── cluster modals ── */}
      <AnimatePresence>
        {openModal && (
          <ClusterModal
            key={`modal-${openModal.idx}`}
            {...openModal}
            onClose={() => setOpenModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
