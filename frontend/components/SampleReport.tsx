import { TrendingUp } from "lucide-react";
import { RiskGauge } from "@/components/RiskGauge";
import { FactorBreakdownTable } from "@/components/FactorBreakdownTable";
import { Card, CardContent } from "@/components/ui/card";
import { FactorBreakdown } from "@/lib/types";

const SAMPLE_BREAKDOWN: FactorBreakdown[] = [
  {
    feature: "Glucose",
    label: "Glucose",
    value: 162,
    unit: "mg/dL",
    referenceRange: "70–140 mg/dL",
    status: "above",
    hasReferenceRange: true,
    impact: 0.82,
    isTopContributor: true,
  },
  {
    feature: "BMI",
    label: "BMI",
    value: 31.2,
    unit: "",
    referenceRange: "18.5–25",
    status: "above",
    hasReferenceRange: true,
    impact: 0.6,
    isTopContributor: true,
  },
  {
    feature: "BloodPressure",
    label: "Blood pressure",
    value: 78,
    unit: "mmHg",
    referenceRange: "< 80 mmHg",
    status: "typical",
    hasReferenceRange: true,
    impact: 0.12,
    isTopContributor: false,
  },
  {
    feature: "Age",
    label: "Age",
    value: 47,
    unit: "years",
    referenceRange: "—",
    status: "typical",
    hasReferenceRange: false,
    impact: 0.31,
    isTopContributor: false,
  },
];

const SAMPLE_SUGGESTIONS = [
  "Consider a fasting blood glucose test with your doctor",
  "Aim for 150 minutes of moderate activity per week",
  "Re-check your risk in 6 months",
];

export function SampleReport() {
  return (
    <Card className="overflow-hidden rounded-2xl border-none shadow-lg">
      <div className="border-b border-border bg-secondary/40 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        Example report — not a real result
      </div>
      <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <RiskGauge riskScore={0.58} riskLevel="Medium" />
          <p className="max-w-sm text-sm text-muted-foreground">
            Your inputs point to a moderate diabetes risk, driven mostly by glucose and BMI. This
            is what your own report will look like — built from your numbers, not a template.
          </p>
        </div>

        <div>
          <h3 className="mb-1 text-sm font-semibold text-foreground">Summary</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Based on your answers, glucose and BMI are the largest contributors to a moderate risk
            reading. Blood pressure and age are within typical ranges for this model.
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5" />
            This would be your first check — re-check periodically to track how your risk trends.
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-foreground">Per-Factor Breakdown</h3>
          <FactorBreakdownTable breakdown={SAMPLE_BREAKDOWN} />
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-foreground">
            General Wellness Suggestions
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              (general information, not medical advice)
            </span>
          </h3>
          <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            {SAMPLE_SUGGESTIONS.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="text-primary">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
