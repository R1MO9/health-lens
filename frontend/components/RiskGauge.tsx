import { cn } from "@/lib/utils";

type RiskLevel = "Low" | "Medium" | "High";

const LEVEL_STYLES: Record<RiskLevel, { ring: string; text: string; bg: string }> = {
  Low: { ring: "border-success", text: "text-success", bg: "bg-success/10" },
  Medium: { ring: "border-risk-medium", text: "text-risk-medium-foreground", bg: "bg-risk-medium/15" },
  High: { ring: "border-risk", text: "text-risk", bg: "bg-risk/10" },
};

export function RiskGauge({ riskScore, riskLevel }: { riskScore: number; riskLevel: RiskLevel }) {
  const styles = LEVEL_STYLES[riskLevel];
  const percent = Math.round(riskScore * 100);

  return (
    <div className={cn("flex flex-col items-center gap-3 rounded-2xl border-4 p-6", styles.ring, styles.bg)}>
      <span className={cn("font-mono text-4xl font-semibold", styles.text)}>{percent}%</span>
      <span className={cn("font-display text-lg font-semibold", styles.text)}>{riskLevel} Risk</span>
    </div>
  );
}
