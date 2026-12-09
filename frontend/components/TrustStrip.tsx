import { CheckCircle2 } from "lucide-react";

const ITEMS = [
  "82% ROC-AUC on held-out test data",
  "8 clinical markers analyzed per check",
  "SHAP-explained — never a black box",
  "Passwords hashed, sessions signed",
];

export function TrustStrip() {
  return (
    <div className="border-y border-border bg-card/60 py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 sm:px-6">
        {ITEMS.map((item) => (
          <span key={item} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
