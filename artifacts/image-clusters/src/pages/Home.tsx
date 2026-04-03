import { ImageCluster } from "@/components/ImageCluster";

import img01 from "@assets/XR-Explorer_0021_Layer-29_1775200518773.png";
import img02 from "@assets/XR-Explorer_0020_Layer-28_1775200518773.png";
import img03 from "@assets/XR-Explorer_0019_Layer-27_1775200566530.png";
import img04 from "@assets/XR-Explorer_0002_Layer-37_1775202730411.png";
import img05 from "@assets/XR-Explorer_0000_Layer-35_1775202799135.png";
import img06 from "@assets/XR-Explorer_0015_Layer-24_1775202799136.png";
import img07 from "@assets/XR-Explorer_0005_Layer-33_1775202850615.png";
import img08 from "@assets/XR-Explorer_0004_Layer-34_1775202850616.png";
import img09 from "@assets/XR-Explorer_0003_Layer-36_1775202850616.png";
import img10 from "@assets/XR-Explorer_0002_Layer-15_1775202850616.png";
import img11 from "@assets/XR-Explorer_0001_Layer-14_1775202850616.png";
import img12 from "@assets/XR-Explorer_0017_Layer-26_1775202947629.png";
import img13 from "@assets/XR-Explorer_0014_Layer-23_1775202947629.png";
import img14 from "@assets/XR-Explorer_0013_Layer-22_1775202947629.png";
import img15 from "@assets/XR-Explorer_0012_Layer-21_1775202947629.png";
import img16 from "@assets/XR-Explorer_0011_Layer-20_1775202947629.png";
import img17 from "@assets/XR-Explorer_0010_Layer-18_1775202947630.png";
import img18 from "@assets/XR-Explorer_0009_Layer-17_1775202947630.png";
import img19 from "@assets/XR-Explorer_0008_Layer-16_1775202947630.png";

const clusters = [
  {
    id: "cluster-1",
    label: "01",
    images: [
      { src: img01, alt: "XR scene 1" },
      { src: img02, alt: "XR scene 2" },
    ],
  },
  {
    id: "cluster-2",
    label: "02",
    images: [
      { src: img03, alt: "XR scene 3" },
      { src: img04, alt: "XR scene 4" },
    ],
  },
  {
    id: "cluster-3",
    label: "03",
    images: [
      { src: img05, alt: "XR scene 5" },
      { src: img06, alt: "XR scene 6" },
    ],
  },
  {
    id: "cluster-4",
    label: "04",
    images: [
      { src: img07, alt: "XR scene 7" },
      { src: img08, alt: "XR scene 8" },
      { src: img09, alt: "XR scene 9" },
      { src: img10, alt: "XR scene 10" },
      { src: img11, alt: "XR scene 11" },
      { src: img12, alt: "XR scene 12" },
    ],
  },
  {
    id: "cluster-5",
    label: "05",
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
];

const ROW_OFFSETS = [20, 60, 0, 40, 20];

export default function Home() {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "hsl(32 15% 96%)" }}
    >
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-8">
        <div>
          <span
            className="text-sm tracking-[0.3em] uppercase"
            style={{ color: "hsl(25 12% 45%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Visual
          </span>
          <span
            className="text-sm tracking-[0.3em] uppercase ml-2"
            style={{ color: "hsl(25 60% 35%)", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
          >
            Archive
          </span>
        </div>
        <nav className="flex gap-8">
          {["Index", "Series", "Contact"].map((item) => (
            <span
              key={item}
              className="text-xs tracking-[0.2em] uppercase cursor-pointer transition-opacity hover:opacity-60"
              style={{ color: "hsl(25 12% 45%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              {item}
            </span>
          ))}
        </nav>
      </header>

      <main className="relative min-h-screen flex flex-col items-center justify-center px-8 py-28">
        <div className="text-center mb-16 z-10 pointer-events-none select-none">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-5"
            style={{ color: "hsl(25 12% 55%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Hover to explore
          </p>
          <h1
            className="text-6xl md:text-7xl leading-none"
            style={{ fontFamily: "'Playfair Display', serif", color: "hsl(25 20% 12%)", fontWeight: 400 }}
          >
            Moments
          </h1>
          <h1
            className="text-6xl md:text-7xl leading-none"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "hsl(25 60% 35%)", fontWeight: 400 }}
          >
            in Focus
          </h1>
        </div>

        <div className="relative w-full max-w-7xl">
          <div className="flex flex-wrap justify-center gap-6 md:gap-2 items-start">
            {clusters.map((cluster, idx) => (
              <div
                key={cluster.id}
                className="flex flex-col items-center"
                style={{ marginTop: ROW_OFFSETS[idx] ?? 0 }}
              >
                <ImageCluster images={cluster.images} clusterId={cluster.id} />
                <div className="mt-6 text-center pointer-events-none select-none">
                  <span
                    className="text-xs tracking-[0.3em] uppercase"
                    style={{ color: "hsl(25 12% 50%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                  >
                    {cluster.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none select-none">
          <p
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: "hsl(25 12% 65%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            A curated collection of photographic works
          </p>
        </div>
      </main>

      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, hsl(32 15% 90% / 0.4) 100%)",
          zIndex: 0,
        }}
      />
    </div>
  );
}
