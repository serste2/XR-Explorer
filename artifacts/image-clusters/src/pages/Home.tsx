import { ImageCluster } from "@/components/ImageCluster";

import img1_1 from "@/assets/cluster1-img1.png";
import img1_2 from "@/assets/cluster1-img2.png";
import img1_3 from "@/assets/cluster1-img3.png";
import img1_4 from "@/assets/cluster1-img4.png";
import img2_1 from "@/assets/cluster2-img1.png";
import img2_2 from "@/assets/cluster2-img2.png";
import img2_3 from "@/assets/cluster2-img3.png";
import img2_4 from "@/assets/cluster2-img4.png";
import img3_1 from "@/assets/cluster3-img1.png";
import img3_2 from "@/assets/cluster3-img2.png";

const clusters = [
  {
    id: "cluster-1",
    label: "Architecture",
    images: [
      { src: img1_1, alt: "Brutalist architecture" },
      { src: img1_2, alt: "Woven textile macro" },
      { src: img1_3, alt: "Editorial fashion portrait" },
      { src: img1_4, alt: "Botanical flat lay" },
    ],
  },
  {
    id: "cluster-2",
    label: "Atmosphere",
    images: [
      { src: img2_1, alt: "Neon cityscape at night" },
      { src: img2_2, alt: "Ceramic pottery still life" },
      { src: img2_3, alt: "Misty mountain landscape" },
      { src: img2_4, alt: "Dried flower portrait detail" },
    ],
  },
  {
    id: "cluster-3",
    label: "Abstraction",
    images: [
      { src: img3_1, alt: "Abstract fluid art" },
      { src: img3_2, alt: "Cinematic train station" },
      { src: img1_3, alt: "Fashion editorial" },
      { src: img2_2, alt: "Ceramic still life" },
    ],
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "hsl(32 15% 96%)" }}>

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

      <main className="relative min-h-screen flex flex-col items-center justify-center px-8 py-24">

        <div className="text-center mb-20 z-10 pointer-events-none select-none">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: "hsl(25 12% 55%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Hover to explore
          </p>
          <h1
            className="text-6xl md:text-8xl leading-none"
            style={{ fontFamily: "'Playfair Display', serif", color: "hsl(25 20% 12%)", fontWeight: 400 }}
          >
            Moments
          </h1>
          <h1
            className="text-6xl md:text-8xl leading-none"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "hsl(25 60% 35%)", fontWeight: 400 }}
          >
            in Focus
          </h1>
        </div>

        <div className="relative w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 items-start justify-items-center py-8">
            {clusters.map((cluster, idx) => (
              <div
                key={cluster.id}
                className="flex flex-col items-center"
                style={{ marginTop: idx === 1 ? "5rem" : "0" }}
              >
                <ImageCluster
                  images={cluster.images}
                  clusterId={cluster.id}
                />
                <div className="mt-8 text-center pointer-events-none select-none">
                  <span
                    className="text-xs tracking-[0.3em] uppercase"
                    style={{ color: "hsl(25 12% 50%)", fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                  >
                    {String(idx + 1).padStart(2, "0")} — {cluster.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute bottom-8 left-0 right-0 text-center pointer-events-none select-none"
        >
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
