"use client";

import { motion } from "framer-motion";

const CHIPS = [
  { label: "Glucose", value: "142 mg/dL", className: "-left-4 top-4 sm:-left-10", delay: 1.1 },
  { label: "BMI", value: "28.4", className: "-right-2 top-16 sm:-right-8", delay: 1.3 },
  { label: "SHAP", value: "5 factors ranked", className: "-left-6 bottom-6 sm:-left-14", delay: 1.5 },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      <div className="absolute -inset-6 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-ring" />
      <div className="absolute inset-6 rounded-full bg-primary/10" />

      {CHIPS.map((chip) => (
        <motion.div
          key={chip.label}
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: chip.delay, ease: "easeOut" }}
          className={`absolute z-10 hidden flex-col rounded-xl border border-border bg-card px-3 py-2 shadow-md sm:flex ${chip.className}`}
        >
          <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            {chip.label}
          </span>
          <span className="font-mono text-sm font-semibold text-foreground">{chip.value}</span>
        </motion.div>
      ))}

      <div className="animate-float">
        <svg
          viewBox="0 0 200 200"
          className="h-48 w-48 sm:h-56 sm:w-56 drop-shadow-xl"
          aria-hidden
        >
          <circle cx="100" cy="100" r="90" fill="white" stroke="#C8D8D6" strokeWidth="2" />
          <path
            d="M30 100 A70 70 0 0 1 170 100"
            fill="none"
            stroke="#C8D8D6"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.path
            d="M30 100 A70 70 0 0 1 170 100"
            fill="none"
            stroke="#0E7C7B"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="220"
            initial={{ strokeDashoffset: 220 }}
            animate={{ strokeDashoffset: 60 }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
          />
          <motion.g
            initial={{ rotate: -90 }}
            animate={{ rotate: -20 }}
            transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
            style={{ transformOrigin: "100px 100px" }}
          >
            <line x1="100" y1="100" x2="100" y2="40" stroke="#12313A" strokeWidth="4" strokeLinecap="round" />
          </motion.g>
          <circle cx="100" cy="100" r="8" fill="#12313A" />
          <text
            x="100"
            y="150"
            textAnchor="middle"
            fontSize="20"
            fontWeight="600"
            fill="#12313A"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Low Risk
          </text>
        </svg>
      </div>
    </div>
  );
}
