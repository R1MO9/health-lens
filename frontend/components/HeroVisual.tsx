"use client";

import { motion } from "framer-motion";

export function HeroVisual() {
  return (
    <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
      <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-ring" />
      <div className="absolute inset-6 rounded-full bg-primary/10" />
      <div className="animate-float">
        <svg
          viewBox="0 0 200 200"
          className="h-48 w-48 sm:h-56 sm:w-56 drop-shadow-xl"
          aria-hidden
        >
          <circle cx="100" cy="100" r="90" fill="white" stroke="#E2E8F0" strokeWidth="2" />
          <path
            d="M30 100 A70 70 0 0 1 170 100"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.path
            d="M30 100 A70 70 0 0 1 170 100"
            fill="none"
            stroke="#0F766E"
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
            <line x1="100" y1="100" x2="100" y2="40" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          </motion.g>
          <circle cx="100" cy="100" r="8" fill="#1E293B" />
          <text x="100" y="150" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1E293B">
            Low Risk
          </text>
        </svg>
      </div>
    </div>
  );
}
