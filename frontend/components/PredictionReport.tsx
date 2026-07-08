"use client";

import { useState } from "react";
import { Download, Loader2, TrendingUp } from "lucide-react";
import { RiskGauge } from "@/components/RiskGauge";
import { FactorBreakdownTable } from "@/components/FactorBreakdownTable";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/axios";
import { Prediction, PredictionReportData } from "@/lib/types";

export function PredictionReport({
  prediction,
  report,
}: {
  prediction: Prediction;
  report: PredictionReportData;
}) {
  const [downloading, setDownloading] = useState(false);

  async function downloadReport() {
    setDownloading(true);
    try {
      const res = await api.get(`/api/predictions/${prediction.id}/report`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `healthlens-report-${prediction.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <RiskGauge riskScore={prediction.riskScore} riskLevel={prediction.riskLevel} />
        <Button variant="outline" onClick={downloadReport} disabled={downloading}>
          {downloading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          Download Report
        </Button>
      </div>

      <div>
        <h3 className="mb-1 text-sm font-semibold text-foreground">Summary</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{report.summary}</p>
        {report.trend && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5" />
            {report.trend}
          </p>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">Per-Factor Breakdown</h3>
        <FactorBreakdownTable breakdown={report.breakdown} />
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">
          General Wellness Suggestions
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            (general information, not medical advice)
          </span>
        </h3>
        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          {report.suggestions.map((s, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-primary">•</span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-muted-foreground">{report.validationNote}</p>

      <MedicalDisclaimer />
    </div>
  );
}
