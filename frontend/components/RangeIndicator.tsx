import { cn } from "@/lib/utils";

interface RangeBand {
  max: number;
  label: string;
  color: string;
}

// Purely illustrative reference bands (not diagnostic thresholds) shown as
// a quick visual cue while filling the form. Actual risk still comes from
// the trained model's SHAP-explained prediction, not these bands.
const BANDS: Record<string, RangeBand[]> = {
  glucose: [
    { max: 140, label: "Typical range", color: "bg-success" },
    { max: 199, label: "Above typical", color: "bg-warning" },
    { max: Infinity, label: "Well above typical", color: "bg-destructive" },
  ],
  bmi: [
    { max: 18.5, label: "Below typical", color: "bg-warning" },
    { max: 25, label: "Typical range", color: "bg-success" },
    { max: 30, label: "Above typical", color: "bg-warning" },
    { max: Infinity, label: "Well above typical", color: "bg-destructive" },
  ],
  bloodPressure: [
    { max: 80, label: "Typical range", color: "bg-success" },
    { max: 90, label: "Above typical", color: "bg-warning" },
    { max: Infinity, label: "Well above typical", color: "bg-destructive" },
  ],
};

export function RangeIndicator({ field, value }: { field: string; value: number }) {
  const bands = BANDS[field];
  if (!bands || Number.isNaN(value)) return null;

  const band = bands.find((b) => value <= b.max) ?? bands[bands.length - 1];

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className={cn("h-2 w-2 rounded-full", band.color)} />
      {band.label}
    </span>
  );
}
