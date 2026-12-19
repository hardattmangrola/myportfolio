"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const STATS_LINES = [
  {
    label: "Backend & DB",
    color: "#FF4D1A",
    points: [
      [16, 78],
      [48, 72],
      [78, 60],
      [108, 64],
      [138, 44],
      [168, 38],
      [198, 22],
      [226, 18],
    ],
  },
  {
    label: "DSA & CP",
    color: "#B8F500",
    points: [
      [16, 86],
      [48, 68],
      [78, 70],
      [108, 48],
      [138, 52],
      [168, 34],
      [198, 30],
      [226, 26],
    ],
  },
  {
    label: "AI & RAG",
    color: "#1BB1FF",
    points: [
      [16, 94],
      [48, 88],
      [78, 80],
      [108, 68],
      [138, 60],
      [168, 48],
      [198, 38],
      [226, 34],
    ],
  },
  {
    label: "Frontend UI",
    color: "#8364FF",
    points: [
      [16, 98],
      [48, 92],
      [78, 84],
      [108, 74],
      [138, 68],
      [168, 56],
      [198, 48],
      [226, 42],
    ],
  },
];

const YEARS = ["2023", "2024", "2025", "2026"];

const SERVICE_THEMES = [
  { bg: "#FF4D1A", text: "#0a0a0a", iconBg: "rgba(0,0,0,0.12)" },
  { bg: "#B8F500", text: "#0a0a0a", iconBg: "rgba(0,0,0,0.12)" },
  { bg: "#1BB1FF", text: "#0a0a0a", iconBg: "rgba(0,0,0,0.12)" },
  { bg: "#8364FF", text: "#0a0a0a", iconBg: "rgba(0,0,0,0.12)" },
];

function toPath(points: number[][]) {
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-6">
        <p className="font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
          // ABOUT ME
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 md:grid-cols-6"
      >
        {/* Main Bio Panel */}
        <motion.div
          variants={cardVariants}
          className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-6 md:col-span-3"
        >
          {/* Subtle halftone dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />

          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase">
              <Sparkles size={12} />
              <span>Arc 04 · Final-Year CS</span>
            </div>

            <div>
              <h2 className="text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl">
                Passionate about crafting clean systems &amp; intuitive
                software.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                I&apos;m a final-year Computer Science student who enjoys
                building scalable backend systems, solving challenging
                algorithmic problems, and exploring AI integration into everyday
                tools.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Line Chart Growth Panel */}
        <motion.div
          variants={cardVariants}
          className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-5 md:col-span-3"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
              // Growth
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px]">
              {STATS_LINES.map((series) => (
                <span
                  key={series.label}
                  className="inline-flex items-center gap-1.5 text-neutral-400"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: series.color }}
                  />
                  {series.label}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full">
            <svg
              viewBox="0 0 242 118"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Growth line chart for Backend & DB, DSA & CP, AI & RAG, and Frontend UI"
            >
              {/* Horizontal grid lines */}
              {[20, 44, 68, 92].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="230"
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Animated lines */}
              {STATS_LINES.map((series, idx) => {
                const lastPoint = series.points[series.points.length - 1];
                return (
                  <g key={series.label}>
                    <motion.path
                      d={toPath(series.points)}
                      fill="none"
                      stroke={series.color}
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 1.0,
                        delay: 0.15 + idx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    <motion.circle
                      cx={lastPoint[0]}
                      cy={lastPoint[1]}
                      r="3"
                      fill={series.color}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 1.05 + idx * 0.12,
                      }}
                    />
                  </g>
                );
              })}

              {/* Year labels */}
              {YEARS.map((year, idx) => (
                <text
                  key={year}
                  x={16 + idx * 70}
                  y="112"
                  fill="#737373"
                  fontSize="8"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {year}
                </text>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* What I Do Section Label */}
        <motion.div variants={cardVariants} className="pt-2 md:col-span-6">
          <p className="font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
            // WHAT I DO
          </p>
        </motion.div>

        {/* Equal-size 3D Flip Cards in 1 row, 4 columns */}
        <motion.div
          variants={cardVariants}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-6 lg:grid-cols-4"
        >
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            const theme = SERVICE_THEMES[idx % SERVICE_THEMES.length];

            return (
              <div key={item.title} className="group h-40 [perspective:1000px]">
                <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Face: Icon + Title */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl p-5 text-center [backface-visibility:hidden]"
                    style={{ backgroundColor: theme.bg, color: theme.text }}
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: theme.iconBg }}
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="text-base font-semibold tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Back Face: Description */}
                  <div
                    className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center rounded-2xl p-5 text-center [backface-visibility:hidden]"
                    style={{ backgroundColor: theme.bg, color: theme.text }}
                  >
                    <p className="text-xs leading-relaxed font-medium sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
