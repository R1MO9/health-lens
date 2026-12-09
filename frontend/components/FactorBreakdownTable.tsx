import { cn } from "@/lib/utils";
import { FactorBreakdown } from "@/lib/types";

const STATUS_STYLES: Record<FactorBreakdown["status"], string> = {
  typical: "text-success",
  above: "text-risk",
  below: "text-warning",
};

const STATUS_LABEL: Record<FactorBreakdown["status"], string> = {
  typical: "Typical",
  above: "Above typical",
  below: "Below typical",
};

export function FactorBreakdownTable({ breakdown }: { breakdown: FactorBreakdown[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="py-2 pr-4">Factor</th>
            <th className="py-2 pr-4">Your Value</th>
            <th className="py-2 pr-4">Typical Range</th>
            <th className="py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {breakdown.map((f) => (
            <tr key={f.feature} className={cn("border-b border-border/60", f.isTopContributor && "bg-secondary/50")}>
              <td className="py-2 pr-4 font-medium">{f.label}</td>
              <td className="py-2 pr-4 font-mono">
                {f.value}
                {f.unit ? ` ${f.unit}` : ""}
              </td>
              <td className="py-2 pr-4 text-muted-foreground">{f.referenceRange}</td>
              <td className={cn("py-2 font-medium", STATUS_STYLES[f.status])}>
                {f.hasReferenceRange ? STATUS_LABEL[f.status] : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
