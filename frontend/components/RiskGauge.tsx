import { cn } from "@/lib/utils";

type RiskLevel = "Low" | "Medium" | "High";

const LEVEL_STYLES: Record<RiskLevel, { ring: string; text: string; bg: string }> = {
  Low: { ring: "border-green-500", text: "text-green-700", bg: "bg-green-50" },
  Medium: { ring: "border-amber-500", text: "text-amber-700", bg: "bg-amber-50" },
  High: { ring: "border-red-500", text: "text-red-700", bg: "bg-red-50" },
};

export function RiskGauge({ riskScore, riskLevel }: { riskScore: number; riskLevel: RiskLevel }) {
  const styles = LEVEL_STYLES[riskLevel];
  const percent = Math.round(riskScore * 100);

  return (
    <div className={cn("flex flex-col items-center gap-3 rounded-lg border-4 p-6", styles.ring, styles.bg)}>
      <span className={cn("text-4xl font-bold", styles.text)}>{percent}%</span>
      <span className={cn("text-lg font-semibold", styles.text)}>{riskLevel} Risk</span>
    </div>
  );
}
