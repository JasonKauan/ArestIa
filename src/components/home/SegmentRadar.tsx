"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const rings = [60, 110, 160, 210];
const signals = [
  { x: 227, y: 281 },
  { x: 293, y: 281 },
  { x: 339, y: 199 },
];

function RadarSignal({ x, y, progress }: { x: number; y: number; progress: MotionValue<number> }) {
  const crossing = Math.atan2(400 - y, 400 - x) / (Math.PI / 2);
  const opacity = useTransform(progress, [crossing - 0.08, crossing, crossing + 0.15], [0, 1, 0.4]);

  return (
    <motion.g className="motion-safe-only" style={{ opacity }}>
      <circle cx={x} cy={y} r="7" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx={x} cy={y} r="3" fill="currentColor" />
    </motion.g>
  );
}

export function SegmentRadar() {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start 0.95", "end 0.6"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.87, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={target}
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-12 -right-12 w-[26rem] text-royal"
    >
      <svg viewBox="0 0 400 400" className="block w-full" fill="none">
        <g stroke="currentColor" strokeOpacity="0.18">
          {rings.map((radius) => <circle key={radius} cx="400" cy="400" r={radius} />)}
        </g>

        <motion.g
          className="motion-safe-only"
          style={{ rotate, opacity, transformBox: "view-box", originX: "400px", originY: "400px" }}
        >
          <path d="M400 400H170A230 230 0 0 0 184 479Z" fill="currentColor" opacity="0.11" />
          <path d="M400 400H170A230 230 0 0 0 176 452Z" fill="currentColor" opacity="0.17" />
          <path d="M400 400H170" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2" />
        </motion.g>

        {signals.map(({ x, y }) => <RadarSignal key={x} x={x} y={y} progress={scrollYProgress} />)}
      </svg>
    </div>
  );
}
