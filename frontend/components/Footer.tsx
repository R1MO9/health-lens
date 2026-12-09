import Link from "next/link";
import { Activity } from "lucide-react";

const PRODUCT_LINKS = [
  { href: "/predict", label: "Check my risk" },
  { href: "/history", label: "History" },
  { href: "/#how-it-works", label: "How it predicts" },
];

const ACCOUNT_LINKS = [
  { href: "/login", label: "Log in" },
  { href: "/signup", label: "Sign up" },
  { href: "/profile", label: "Profile" },
];

const INFO_LINKS = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-3">
            <span className="flex items-center gap-2.5 font-display text-lg font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-glow/15 text-glow">
                <Activity className="h-4 w-4" />
              </span>
              HealthLens
            </span>
            <p className="max-w-xs text-sm text-ink-foreground/60">
              An explainable, ML-powered health risk platform. Diabetes Risk is Module 1 — built
              on an XGBoost model with SHAP explainability.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-foreground/40">
              Product
            </span>
            {PRODUCT_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-ink-foreground/70 hover:text-ink-foreground">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-foreground/40">
              Account
            </span>
            {ACCOUNT_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-ink-foreground/70 hover:text-ink-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ink-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-foreground/40">
            &copy; {new Date().getFullYear()} HealthLens. Not a certified medical device.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {INFO_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-ink-foreground/50 hover:text-ink-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
