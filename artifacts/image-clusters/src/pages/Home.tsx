import { ImageCluster } from "@/components/ImageCluster";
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

const clusters = [
  {
    id: "cluster-1",
    images: [
      { src: img01, alt: "XR scene 1" },
      { src: img02, alt: "XR scene 2" },
    ],
  },
  {
    id: "cluster-2",
    images: [
      { src: img03, alt: "XR scene 3" },
      { src: img04, alt: "XR scene 4" },
    ],
  },
  {
    id: "cluster-3",
    images: [
      { src: img05, alt: "XR scene 5" },
      { src: img06, alt: "XR scene 6" },
    ],
  },
  {
    id: "cluster-4",
    images: [
      { src: img07, alt: "XR scene 7" },
      { src: img08, alt: "XR scene 8" },
      { src: img10, alt: "XR scene 10" },
      { src: img11, alt: "XR scene 11" },
      { src: ccijNew, alt: "CCIJ XR scene" },
    ],
  },
  {
    id: "cluster-5",
    images: [
      { src: img13, alt: "XR scene 13" },
      { src: img14, alt: "XR scene 14" },
      { src: img15, alt: "XR scene 15" },
      { src: img16, alt: "XR scene 16" },
      { src: img17, alt: "XR scene 17" },
      { src: img18, alt: "XR scene 18" },
      { src: img19, alt: "XR scene 19" },
    ],
  },
  {
    id: "cluster-6",
    images: [
      { src: newA, alt: "XR scene A1" },
      { src: newB, alt: "XR scene A2" },
      { src: newC, alt: "XR scene A3" },
    ],
  },
  {
    id: "cluster-7",
    images: [
      { src: newD, alt: "XR scene B1" },
      { src: newE, alt: "XR scene B2" },
    ],
  },
  {
    id: "cluster-8",
    images: [
      { src: newF, alt: "XR scene C1" },
    ],
  },
  {
    id: "cluster-9",
    images: [
      { src: newG, alt: "XR scene D1" },
    ],
  },
  {
    id: "cluster-10",
    images: [
      { src: newH, alt: "XR scene E1" },
    ],
  },
  {
    id: "cluster-11",
    images: [
      { src: newI, alt: "XR scene F1" },
    ],
  },
  {
    id: "cluster-12",
    images: [
      { src: b1, alt: "XR scene G1" },
      { src: b2, alt: "XR scene G2" },
      { src: b3, alt: "XR scene G3" },
    ],
  },
  {
    id: "cluster-13",
    images: [
      { src: b4, alt: "XR scene H1" },
    ],
  },
  {
    id: "cluster-14",
    images: [
      { src: b5, alt: "XR scene I1" },
    ],
  },
  {
    id: "cluster-15",
    images: [
      { src: b6, alt: "XR scene J1" },
    ],
  },
];

const SCATTER: { left: string; top: number; rotate: number }[] = [
  { left: "2%",  top: 10,   rotate: -1.4 },
  { left: "35%", top: 50,   rotate:  0.7 },
  { left: "65%", top: 0,    rotate: -0.5 },
  { left: "10%", top: 390,  rotate:  1.3 },
  { left: "44%", top: 340,  rotate: -0.9 },
  { left: "68%", top: 410,  rotate:  1.7 },
  { left: "1%",  top: 770,  rotate: -0.4 },
  { left: "32%", top: 720,  rotate:  1.1 },
  { left: "63%", top: 750,  rotate: -1.6 },
  { left: "13%", top: 1120, rotate:  0.6 },
  { left: "45%", top: 1080, rotate: -1.3 },
  { left: "65%", top: 1140, rotate:  0.8 },
  { left: "4%",  top: 1480, rotate: -0.7 },
  { left: "35%", top: 1510, rotate:  1.5 },
  { left: "63%", top: 1460, rotate: -1.0 },
];

export default function Home() {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "hsl(30 15% 12%)" }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: `url(${deskBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          filter: "blur(3px)",
          transform: "scale(1.04)",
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

        <div className="relative w-full mt-8" style={{ height: 1900 }}>
          {clusters.map((cluster, idx) => {
            const pos = SCATTER[idx] ?? { left: "5%", top: idx * 380, rotate: 0 };
            return (
              <div
                key={cluster.id}
                className="absolute"
                style={{
                  left: pos.left,
                  top: pos.top,
                  transform: `rotate(${pos.rotate}deg)`,
                  transformOrigin: "center center",
                }}
              >
                <ImageCluster images={cluster.images} clusterId={cluster.id} />
                <div className="mt-3 text-center pointer-events-none select-none">
                  <span
                    style={{ color: TEXT_DIM, fontFamily: "'DM Mono', monospace", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.2em" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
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
            XR immersive journalism · bottega di Serste
          </span>
          <div style={{ height: "1px", width: 40, background: BORDER }} />
        </div>
      </main>
    </div>
  );
}
