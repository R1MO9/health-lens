export type RiskLevel = "Low" | "Medium" | "High";

export interface FactorBreakdown {
  feature: string;
  label: string;
  value: number;
  unit: string;
  referenceRange: string;
  status: "below" | "typical" | "above";
  hasReferenceRange: boolean;
  impact: number;
  isTopContributor: boolean;
}

export interface PredictionReportData {
  breakdown: FactorBreakdown[];
  summary: string;
  suggestions: string[];
  trend: string | null;
  validationNote: string;
}

export interface Prediction {
  id: string;
  riskScore: number;
  riskLevel: RiskLevel;
  createdAt: string;
  age: number;
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  diabetesPedigree: number;
}
