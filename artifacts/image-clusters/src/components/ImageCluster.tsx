import { useState, useMemo } from "react";
import { motion } from "framer-motion";

interface ClusterImage {
  src: string;
  alt: string;
}

interface ImageClusterProps {
  images: ClusterImage[];
  clusterId: string;
  onHoverChange?: (hovered: boolean) => void;
  onPlay?: (delaysMs: number[]) => void;
  scatterBias?: number;
  isMobile?: boolean;
  scatterScale?: number;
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

type ScatterPos = { x: number; y: number; rotate: number; scale: number; delay?: number };

function applyBiasToScatter(positions: ScatterPos[], biasAngle: number, strength = 55): ScatterPos[] {
  const bx = Math.cos(biasAngle) * strength;
  const by = Math.sin(biasAngle) * strength;
  return positions.map(s => ({ ...s, x: s.x + bx, y: s.y + by }));
}

function buildPositions(total: number, clusterSeed: number) {
  const basePositions = Array.from({ length: total }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2);
    const rx = (rand(clusterSeed * 3 + i * 7) - 0.5) * 10;
    const ry = (rand(clusterSeed * 5 + i * 11) - 0.5) * 8;
    const rr = (rand(clusterSeed * 7 + i * 13) - 0.5) * 5;
    return {
      x: side * (5 + row * 11) + rx,
      y: row * 9 - total * 3 + ry,
      rotate: side * (1.5 + i * 1.8) + rr,
      scale: 1 - i * 0.022,
      zIndex: 200 + total - i,
    };
  });

  const scatterPositions: ScatterPos[] = Array.from({ length: total }, (_, i) => {
    if (total === 1) {
      const tx = (rand(clusterSeed + 1) - 0.5) * 28;
      const ty = (rand(clusterSeed + 2) - 0.5) * 18 - 10;
      const tr = (rand(clusterSeed + 3) - 0.5) * 14;
      return { x: tx, y: ty, rotate: tr, scale: 1.03, delay: 0 };
    }

    if (total === 2) {
      const side = i === 0 ? -1 : 1;
      const x = side * (135 + rand(clusterSeed * 3 + i * 7) * 25);
      const y = (rand(clusterSeed * 5 + i * 11) - 0.5) * 28;
      const rotate = side * (3 + rand(clusterSeed * 7 + i * 13) * 10);
      const scale = 0.97 + rand(clusterSeed * 9 + i * 17) * 0.04;
      return { x, y, rotate, scale, delay: i * 0.09 };
    }

    const baseAngle = (i / total) * 2 * Math.PI - Math.PI / 2;
    const angleNoise = (rand(clusterSeed * 11 + i * 17) - 0.5) * 0.75;
    const angle = baseAngle + angleNoise;

    const baseRadius = 130 + (rand(clusterSeed * 13 + i * 19) * 80);
    const x = Math.cos(angle) * baseRadius;
    const y = Math.sin(angle) * baseRadius;

    const baseRotate = (i % 2 === 0 ? -1 : 1) * (6 + i * 4);
    const rotNoise = (rand(clusterSeed * 17 + i * 23) - 0.5) * 28;
    const rotate = baseRotate + rotNoise;

    const scale = 0.94 + rand(clusterSeed * 19 + i * 29) * 0.08;

    const delay = i * 0.07 + rand(clusterSeed * 23 + i * 31) * 0.025;

    return { x, y, rotate, scale, delay };
  });

  return { basePositions, scatterPositions };
}

export function ImageCluster({ images, clusterId, onHoverChange, onPlay, scatterBias, isMobile, scatterScale }: ImageClusterProps) {
  const [hovered, setHovered] = useState(false);
  const total = images.length;

  const clusterSeed = useMemo(() => hashId(clusterId), [clusterId]);

  const { basePositions, scatterPositions: rawScatter } = useMemo(
    () => buildPositions(total, clusterSeed),
    [total, clusterSeed]
  );

  const scatterPositions = useMemo(() => {
    const biased = scatterBias != null ? applyBiasToScatter(rawScatter, scatterBias) : rawScatter;
    if (!scatterScale || scatterScale === 1) return biased;
    return biased.map(s => ({ ...s, x: s.x * scatterScale, y: s.y * scatterScale }));
  }, [rawScatter, scatterBias, scatterScale]);

  const spring = useMemo(() => ({
    stiffHover: 38 + rand(clusterSeed * 41) * 18,
    stiffRest:  30 + rand(clusterSeed * 43) * 14,
    dampHover:  20 + rand(clusterSeed * 47) * 10,
    dampRest:   26 + rand(clusterSeed * 53) * 10,
    mass:       1.6 + rand(clusterSeed * 59) * 0.55,
  }), [clusterSeed]);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: isMobile ? 240 : 400, height: isMobile ? 200 : 340 }}
      onMouseEnter={() => {
        setHovered(true);
        onHoverChange?.(true);
        onPlay?.(scatterPositions.map(s => (s.delay ?? 0) * 1000));
      }}
      onMouseLeave={() => { setHovered(false); onHoverChange?.(false); }}
      data-testid={`cluster-${clusterId}`}
    >
      {images.map((img, i) => {
        const base = basePositions[i];
        const scatter = scatterPositions[i];
        const delay = scatter.delay ?? i * 0.07;

        return (
          <motion.div
            key={`${clusterId}-img-${i}`}
            className="absolute"
            style={{
              zIndex: hovered ? 200 + total - i + 1 : base.zIndex,
              boxShadow: hovered
                ? "12px 6px 0px rgba(0,0,0,0.56), 22px 12px 20px rgba(0,0,0,0.30), 34px 20px 36px rgba(0,0,0,0.14)"
                : "8px 4px 0px rgba(0,0,0,0.52), 15px 8px 16px rgba(0,0,0,0.26), 24px 14px 28px rgba(0,0,0,0.11)",
            }}
            animate={
              hovered
                ? { x: scatter.x, y: scatter.y, rotate: scatter.rotate, scale: scatter.scale }
                : { x: base.x, y: base.y, rotate: base.rotate, scale: base.scale }
            }
            transition={{
              type: "spring",
              stiffness: total === 1 ? 40 + rand(clusterSeed * 37) * 10 : hovered ? spring.stiffHover : spring.stiffRest,
              damping:   total === 1 ? 26 + rand(clusterSeed * 61) * 6  : hovered ? spring.dampHover  : spring.dampRest,
              mass: spring.mass,
              delay,
            }}
            data-testid={`cluster-image-${clusterId}-${i}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                display: "block",
                maxWidth: isMobile ? 155 : undefined,
                transition: "filter 0.5s ease",
                filter: hovered
                  ? "brightness(1.06) contrast(1.02)"
                  : "brightness(0.88) contrast(0.97)",
              }}
            />
          </motion.div>
        );
      })}

    </div>
  );
}
