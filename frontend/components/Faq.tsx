"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    question: "Is this a medical diagnosis?",
    answer:
      "No. HealthLens is a screening tool that estimates risk based on your answers. Only a doctor and clinical tests can diagnose diabetes.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Your password is hashed with bcrypt and your session runs on a signed JWT. Your health data stays tied only to your account and isn't sold.",
  },
  {
    question: "How accurate is the model?",
    answer:
      "The model was trained on real clinical data and evaluated at 82% ROC-AUC on held-out test data. It's built to flag early risk, not to replace clinical testing.",
  },
  {
    question: "What happens after I get my result?",
    answer:
      "You'll get a risk category, the factors that drove it, and general wellness suggestions — including whether to consider talking to a doctor for further testing.",
  },
  {
    question: "Is it free?",
    answer: "Yes, checking your risk is free.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className="overflow-hidden rounded-2xl border border-border bg-card">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-semibold text-foreground">{item.question}</span>
              <ChevronDown
                className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
