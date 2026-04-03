import { useState } from "react";
import { motion } from "framer-motion";

interface ClusterImage {
  src: string;
  alt: string;
}

interface ImageClusterProps {
  images: ClusterImage[];
  clusterId: string;
}

function getBasePosition(index: number, total: number) {
  const side = index % 2 === 0 ? -1 : 1;
  const row = Math.floor(index / 2);
  return {
    x: side * (6 + row * 14),
    y: row * 10 - (total * 4),
    rotate: side * (3 + index * 2.5),
    scale: 1 - index * 0.03,
    zIndex: total - index,
  };
}

function getScatterPosition(index: number, total: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const radius = 150 + (index % 3) * 40;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    rotate: (index % 2 === 0 ? -1 : 1) * (12 + index * 6),
    scale: 0.94 + (index % 3) * 0.04,
  };
}

const SIZES = [
  { width: 180, height: 220 },
  { width: 155, height: 190 },
  { width: 165, height: 205 },
  { width: 145, height: 175 },
  { width: 170, height: 210 },
  { width: 150, height: 185 },
  { width: 160, height: 195 },
  { width: 140, height: 170 },
  { width: 175, height: 215 },
  { width: 155, height: 190 },
];

export function ImageCluster({ images, clusterId }: ImageClusterProps) {
  const [hovered, setHovered] = useState(false);
  const total = images.length;

  return (
    <div
      className="relative flex items-center justify-center cursor-pointer"
      style={{ width: 300, height: 300 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`cluster-${clusterId}`}
    >
      {images.map((img, i) => {
        const base = getBasePosition(i, total);
        const scatter = getScatterPosition(i, total);
        const size = SIZES[i % SIZES.length];

        return (
          <motion.div
            key={`${clusterId}-img-${i}`}
            className="absolute overflow-hidden"
            style={{
              width: size.width,
              height: size.height,
              zIndex: hovered ? Math.round(scatter.scale * 10 + i) : base.zIndex,
              boxShadow: hovered
                ? "0 20px 60px rgba(0,0,0,0.25), 0 4px 16px rgba(0,0,0,0.15)"
                : "0 6px 20px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.10)",
            }}
            animate={
              hovered
                ? { x: scatter.x, y: scatter.y, rotate: scatter.rotate, scale: scatter.scale }
                : { x: base.x, y: base.y, rotate: base.rotate, scale: base.scale }
            }
            transition={{
              type: "spring",
              stiffness: hovered ? 200 : 170,
              damping: hovered ? 20 : 28,
              delay: i * 0.035,
            }}
            data-testid={`cluster-image-${clusterId}-${i}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
              style={{
                transition: "filter 0.4s ease",
                filter: hovered
                  ? "brightness(1.06) contrast(1.02)"
                  : "brightness(0.92) contrast(0.98)",
              }}
            />
          </motion.div>
        );
      })}

      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        style={{ zIndex: 20 }}
      >
        <div
          className="rounded-full border flex items-center justify-center"
          style={{
            width: 52,
            height: 52,
            borderColor: "rgba(255,255,255,0.5)",
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(6px)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
