import { useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface ClusterImage {
  src: string;
  alt: string;
}

interface ImageClusterProps {
  images: ClusterImage[];
  clusterId: string;
}

const BASE_POSITIONS = [
  { x: -10, y: -8, rotate: -6, scale: 1, zIndex: 2 },
  { x: 55, y: -30, rotate: 8, scale: 0.92, zIndex: 1 },
  { x: -55, y: 15, rotate: -12, scale: 0.88, zIndex: 3 },
  { x: 30, y: 35, rotate: 5, scale: 0.95, zIndex: 4 },
];

const SCATTER_POSITIONS = [
  { x: -180, y: -160, rotate: -30, scale: 1.08 },
  { x: 200, y: -140, rotate: 25, scale: 1.04 },
  { x: -160, y: 140, rotate: -20, scale: 1.0 },
  { x: 170, y: 160, rotate: 18, scale: 1.06 },
];

const SIZES = [
  { width: 190, height: 240 },
  { width: 160, height: 200 },
  { width: 140, height: 175 },
  { width: 170, height: 210 },
];

export function ImageCluster({ images, clusterId }: ImageClusterProps) {
  const [hovered, setHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center cursor-pointer"
      style={{ width: 300, height: 320 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`cluster-${clusterId}`}
    >
      {images.map((img, i) => {
        const base = BASE_POSITIONS[i] || BASE_POSITIONS[0];
        const scatter = SCATTER_POSITIONS[i] || SCATTER_POSITIONS[0];
        const size = SIZES[i] || SIZES[0];

        return (
          <motion.div
            key={`${clusterId}-img-${i}`}
            className="absolute overflow-hidden"
            style={{
              width: size.width,
              height: size.height,
              zIndex: hovered ? scatter.scale * 10 : base.zIndex,
              boxShadow: hovered
                ? "0 20px 60px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.14)"
                : "0 8px 24px rgba(0,0,0,0.14), 0 2px 6px rgba(0,0,0,0.08)",
            }}
            animate={
              hovered
                ? {
                    x: scatter.x,
                    y: scatter.y,
                    rotate: scatter.rotate,
                    scale: scatter.scale,
                  }
                : {
                    x: base.x,
                    y: base.y,
                    rotate: base.rotate,
                    scale: base.scale,
                  }
            }
            transition={{
              type: "spring",
              stiffness: hovered ? 220 : 180,
              damping: hovered ? 22 : 26,
              delay: i * 0.04,
            }}
            data-testid={`cluster-image-${clusterId}-${i}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
              style={{
                transition: "filter 0.4s ease",
                filter: hovered ? "brightness(1.04) contrast(1.02)" : "brightness(0.95) contrast(0.98)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: hovered
                  ? "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)"
                  : "linear-gradient(135deg, rgba(0,0,0,0.08) 0%, transparent 60%)",
                transition: "background 0.4s ease",
                mixBlendMode: "overlay",
              }}
            />
          </motion.div>
        );
      })}

      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        style={{ zIndex: 10 }}
      >
        <div
          className="rounded-full border flex items-center justify-center"
          style={{
            width: 56,
            height: 56,
            borderColor: "hsl(25 60% 35% / 0.25)",
            background: "hsl(35 18% 98% / 0.6)",
            backdropFilter: "blur(4px)",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="hsl(25 60% 35%)" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
