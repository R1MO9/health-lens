"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  SlidersHorizontal,
  GitBranch,
  Gauge,
  BarChart3,
  FileCheck2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const INPUT_CHIPS = ["Glucose", "BMI", "Blood pressure", "Age"];

const SHAP_BARS = [
  { label: "Glucose", value: 0.82, push: "up" as const },
  { label: "BMI", value: 0.6, push: "up" as const },
  { label: "Insulin", value: 0.22, push: "down" as const },
];

function InputsVisual() {
  return (
    <div className="flex flex-wrap gap-1.5">
      {INPUT_CHIPS.map((chip, i) => (
        <motion.span
          key={chip}
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.05 * i }}
          className="rounded-full border border-ink-border bg-white/5 px-2 py-0.5 text-[10px] font-medium text-ink-foreground/80"
        >
          {chip}
        </motion.span>
      ))}
      <span className="rounded-full px-2 py-0.5 text-[10px] font-medium text-ink-foreground/40">
        +4 more
      </span>
    </div>
  );
}

function CleanVisual() {
  const rows = ["Missing readings imputed", "Features scaled", "Training rebalanced (SMOTE)"];
  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map((row, i) => (
        <motion.li
          key={row}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.1 * i }}
          className="flex items-start gap-2 text-[11px] text-ink-foreground/70"
        >
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-glow" />
          {row}
        </motion.li>
      ))}
    </ul>
  );
}

function TreeGlyph({ delay }: { delay: number }) {
  return (
    <motion.svg viewBox="0 0 40 32" className="h-7 w-9" initial="hidden" whileInView="show" viewport={{ once: true }}>
      {[
        { d: "M20 4 L8 16", k: 0 },
        { d: "M20 4 L32 16", k: 1 },
        { d: "M8 16 L2 28", k: 2 },
        { d: "M8 16 L14 28", k: 3 },
        { d: "M32 16 L26 28", k: 4 },
        { d: "M32 16 L38 28", k: 5 },
      ].map((line) => (
        <motion.path
          key={line.d}
          d={line.d}
          stroke="hsl(var(--glow))"
          strokeWidth="1.6"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 0.4, delay: delay + line.k * 0.04 }}
        />
      ))}
      {[
        [20, 4],
        [8, 16],
        [32, 16],
        [2, 28],
        [14, 28],
        [26, 28],
        [38, 28],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="2.2"
          fill="hsl(var(--glow))"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: delay + i * 0.05 }}
        />
      ))}
    </motion.svg>
  );
}

function ModelVisual() {
  return (
    <div className="flex items-center gap-2">
      <TreeGlyph delay={0} />
      <TreeGlyph delay={0.15} />
      <span className="text-[10px] font-medium text-ink-foreground/50">+298 more</span>
    </div>
  );
}

function ScoringVisual() {
  const bands = [
    { label: "Low", active: false },
    { label: "Moderate", active: true },
    { label: "High", active: false },
  ];
  return (
    <div className="flex items-center gap-1.5">
      {bands.map((band, i) => (
        <motion.span
          key={band.label}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.1 * i }}
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold",
            band.active ? "bg-risk-medium text-risk-medium-foreground" : "text-ink-foreground/35"
          )}
        >
          {band.label}
        </motion.span>
      ))}
    </div>
  );
}

function ReportVisual() {
  return (
    <div className="flex flex-col gap-1.5">
      {SHAP_BARS.map((bar, i) => (
        <div key={bar.label} className="flex items-center gap-2">
          <span className="w-14 shrink-0 text-[10px] text-ink-foreground/60">{bar.label}</span>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${bar.value * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i, ease: "easeOut" }}
              className={cn("h-full rounded-full", bar.push === "up" ? "bg-risk" : "bg-success")}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 60 36" className="h-9 w-14">
        <path d="M4 32 A26 26 0 0 1 56 32" fill="none" stroke="hsl(var(--ink-border))" strokeWidth="5" strokeLinecap="round" />
        <motion.path
          d="M4 32 A26 26 0 0 1 56 32"
          fill="none"
          stroke="hsl(var(--glow))"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="82"
          initial={{ strokeDashoffset: 82 }}
          whileInView={{ strokeDashoffset: 82 - 82 * 0.32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <span className="inline-flex w-fit items-center rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">
        Low · 32%
      </span>
    </div>
  );
}

const STAGES = [
  {
    icon: ClipboardList,
    title: "Your answers",
    detail: "8 question inputs from a routine checkup.",
    visual: InputsVisual,
  },
  {
    icon: SlidersHorizontal,
    title: "Data preprocessing",
    detail: "Cleans & normalizes inputs the same way training data was prepared.",
    visual: CleanVisual,
  },
  {
    icon: GitBranch,
    title: "Prediction model",
    detail: "A 300-tree XGBoost ensemble scores the pattern, not a single rule.",
    visual: ModelVisual,
  },
  {
    icon: Gauge,
    title: "Risk scoring engine",
    detail: "Converts the model's score into Low, Moderate, or High.",
    visual: ScoringVisual,
  },
  {
    icon: BarChart3,
    title: "Report generation",
    detail: "SHAP explains which factors mattered and builds your report.",
    visual: ReportVisual,
  },
  {
    icon: FileCheck2,
    title: "Your results",
    detail: "Delivered instantly on screen, saved to your history.",
    visual: DashboardVisual,
  },
];

export function PredictionPipeline() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-glow/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-glow">
            The prediction engine
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink-foreground sm:text-4xl">
            What happens when you click &ldquo;Check My Risk&rdquo;
          </h2>
          <p className="mt-4 text-ink-foreground/60">
            A look under the hood, in plain terms — the same six-stage pipeline the model was
            trained and evaluated on, every time.
          </p>
        </motion.div>

        <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
          <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden xl:block">
            <div className="h-px w-full bg-gradient-to-r from-glow/10 via-glow/50 to-glow/10" />
            <div className="animate-flow-pulse absolute top-1/2 h-1.5 w-14 -translate-y-1/2 rounded-full bg-glow/80 blur-[2px]" />
          </div>

          {STAGES.map((stage, i) => {
            const Icon = stage.icon;
            const Visual = stage.visual;
            return (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative flex flex-col gap-3 rounded-2xl border border-ink-border bg-ink-card p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="animate-node-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-glow/10 text-glow">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-foreground/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-sm font-semibold text-ink-foreground">
                  {stage.title}
                </h3>
                <p className="text-[11px] leading-relaxed text-ink-foreground/60">{stage.detail}</p>
                <div className="mt-auto pt-2">
                  <Visual />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
