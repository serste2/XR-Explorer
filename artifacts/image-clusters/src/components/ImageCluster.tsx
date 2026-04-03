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
    x: side * (6 + row * 12),
    y: row * 8 - total * 3,
    rotate: side * (2 + index * 2),
    scale: 1 - index * 0.025,
    zIndex: total - index,
  };
}

function getScatterPosition(index: number, total: number) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const radius = 160 + (index % 3) * 45;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    rotate: (index % 2 === 0 ? -1 : 1) * (8 + index * 5),
    scale: 0.96 + (index % 3) * 0.02,
  };
}

export function ImageCluster({ images, clusterId }: ImageClusterProps) {
  const [hovered, setHovered] = useState(false);
  const total = images.length;

  return (
    <div
      className="relative flex items-center justify-center cursor-pointer"
      style={{ width: 380, height: 320 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`cluster-${clusterId}`}
    >
      {images.map((img, i) => {
        const base = getBasePosition(i, total);
        const scatter = getScatterPosition(i, total);

        return (
          <motion.div
            key={`${clusterId}-img-${i}`}
            className="absolute"
            style={{
              zIndex: hovered ? Math.round(scatter.scale * 10 + i) : base.zIndex,
              boxShadow: hovered
                ? "0 16px 48px rgba(0,0,0,0.22), 0 4px 14px rgba(0,0,0,0.12)"
                : "0 4px 16px rgba(0,0,0,0.14), 0 1px 4px rgba(0,0,0,0.08)",
            }}
            animate={
              hovered
                ? { x: scatter.x, y: scatter.y, rotate: scatter.rotate, scale: scatter.scale }
                : { x: base.x, y: base.y, rotate: base.rotate, scale: base.scale }
            }
            transition={{
              type: "spring",
              stiffness: hovered ? 90 : 75,
              damping: hovered ? 26 : 32,
              mass: 1.1,
              delay: i * 0.045,
            }}
            data-testid={`cluster-image-${clusterId}-${i}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                display: "block",
                transition: "filter 0.5s ease",
                filter: hovered
                  ? "brightness(1.05) contrast(1.02)"
                  : "brightness(0.9) contrast(0.97)",
              }}
            />
          </motion.div>
        );
      })}

      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        style={{ zIndex: 20 }}
      >
        <div
          className="flex items-center justify-center"
          style={{
            width: 44,
            height: 44,
            border: "1px solid hsl(4 78% 44% / 0.55)",
            background: "hsl(38 20% 94% / 0.72)",
            backdropFilter: "blur(8px)",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="hsl(4 78% 44%)" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
