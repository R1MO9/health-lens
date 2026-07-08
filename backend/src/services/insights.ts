// Turns the raw ml-service output (a risk score + per-feature SHAP impacts)
// into the richer report shown in the UI and PDF: reference-range framing,
// a plain-language summary, and general wellness suggestions. All of this is
// rule-based (no LLM call) — deterministic and easy to reason about/test.

export interface FactorInput {
  feature: string;
  impact: number;
}

export interface PredictionMetrics {
  age: number;
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  diabetesPedigree: number;
}

type RangeStatus = "below" | "typical" | "above";

interface ReferenceRange {
  label: string;
  unit: string;
  min?: number;
  max?: number;
  displayRange: string;
  metricKey: keyof PredictionMetrics;
}

// Illustrative reference ranges for a general adult population — not
// personalized clinical thresholds. Used to give plain-language context to
// each factor, not as a diagnostic cutoff.
const REFERENCE_RANGES: Record<string, ReferenceRange> = {
  Glucose: { label: "Glucose", unit: "mg/dL", min: 70, max: 140, displayRange: "70–140 mg/dL", metricKey: "glucose" },
  BloodPressure: { label: "Blood Pressure", unit: "mm Hg", min: 60, max: 80, displayRange: "60–80 mm Hg", metricKey: "bloodPressure" },
  BMI: { label: "BMI", unit: "", min: 18.5, max: 24.9, displayRange: "18.5–24.9", metricKey: "bmi" },
  SkinThickness: { label: "Skin Thickness", unit: "mm", min: 10, max: 30, displayRange: "10–30 mm", metricKey: "skinThickness" },
  Insulin: { label: "Insulin", unit: "mu U/mL", min: 16, max: 166, displayRange: "16–166 mu U/mL", metricKey: "insulin" },
  Age: { label: "Age", unit: "years", displayRange: "—", metricKey: "age" },
  Pregnancies: { label: "Pregnancies", unit: "", displayRange: "—", metricKey: "pregnancies" },
  DiabetesPedigreeFunction: { label: "Diabetes Pedigree Function", unit: "", displayRange: "—", metricKey: "diabetesPedigree" },
};

export interface FactorBreakdown {
  feature: string;
  label: string;
  value: number;
  unit: string;
  referenceRange: string;
  status: RangeStatus;
  hasReferenceRange: boolean;
  impact: number;
  isTopContributor: boolean;
}

function classify(value: number, range: ReferenceRange): RangeStatus {
  if (range.min === undefined || range.max === undefined) return "typical";
  if (value < range.min) return "below";
  if (value > range.max) return "above";
  return "typical";
}

export function buildFactorBreakdown(
  metrics: PredictionMetrics,
  factors: FactorInput[]
): FactorBreakdown[] {
  const sorted = [...factors].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
  const topThree = new Set(sorted.slice(0, 3).map((f) => f.feature));

  return sorted.map((f) => {
    const range = REFERENCE_RANGES[f.feature];
    const value = metrics[range.metricKey];
    return {
      feature: f.feature,
      label: range.label,
      value,
      unit: range.unit,
      referenceRange: range.displayRange,
      status: classify(value, range),
      hasReferenceRange: range.min !== undefined,
      impact: f.impact,
      isTopContributor: topThree.has(f.feature),
    };
  });
}

const STATUS_PHRASE: Record<RangeStatus, string> = {
  below: "below the typical range",
  above: "above the typical range",
  typical: "within the typical range",
};

export function buildSummary(riskLevel: string, breakdown: FactorBreakdown[]): string {
  const elevated = breakdown.filter((f) => f.hasReferenceRange && f.status !== "typical" && f.impact > 0);
  const inRange = breakdown.filter((f) => f.hasReferenceRange && f.status === "typical");

  const riskPhrase =
    riskLevel === "High"
      ? "Your risk assessment came back High"
      : riskLevel === "Medium"
      ? "Your risk assessment came back Medium"
      : "Your risk assessment came back Low";

  const drivers = elevated.slice(0, 2).map((f) => f.label.toLowerCase());
  const driverPhrase =
    drivers.length > 0
      ? `, primarily driven by ${drivers.join(" and ")} being ${STATUS_PHRASE[elevated[0].status]}`
      : "";

  const steadyList = inRange.slice(0, 2).map((f) => f.label.toLowerCase());
  const steadyPhrase =
    steadyList.length > 0
      ? steadyList.length > 1
        ? ` ${steadyList.join(" and ")} are within the typical range and are not significant contributors.`
        : ` ${steadyList[0]} is within the typical range and is not a significant contributor.`
      : "";

  return `${riskPhrase}${driverPhrase}.${steadyPhrase}`;
}

const SUGGESTIONS_BY_FACTOR: Record<string, string> = {
  Glucose: "Reducing intake of refined sugars and simple carbohydrates can help support healthier blood glucose levels.",
  BMI: "Maintaining a balanced diet and regular physical activity can help support a healthy BMI.",
  BloodPressure: "Regular physical activity and reducing sodium intake can help support healthy blood pressure.",
  SkinThickness: "Regular physical activity supports overall metabolic health.",
  Insulin: "Regular physical activity and a balanced diet can help support healthy insulin sensitivity.",
};

export function buildSuggestions(breakdown: FactorBreakdown[]): string[] {
  const flagged = breakdown.filter((f) => f.hasReferenceRange && f.status !== "typical" && f.impact > 0);
  const suggestions = flagged
    .map((f) => SUGGESTIONS_BY_FACTOR[f.feature])
    .filter((s): s is string => Boolean(s));

  const unique = Array.from(new Set(suggestions));
  if (unique.length === 0) {
    unique.push("Maintaining a balanced diet, regular physical activity, and routine checkups supports long-term health.");
  }
  return unique.slice(0, 4);
}

// From ml-service/train.py's model comparison — XGBoost was selected with
// this measured performance on the held-out test split. Surfaced so users
// understand the result is probabilistic, not a certainty.
export const MODEL_VALIDATION_NOTE =
  "This model has been validated with approximately 75% accuracy (ROC-AUC 0.82) on historical test data.";

export function buildTrend(
  currentScore: number,
  previous: { riskScore: number; createdAt: Date } | null
): string | null {
  if (!previous) return null;

  const diff = currentScore - previous.riskScore;
  const dateStr = previous.createdAt.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (Math.abs(diff) < 0.03) {
    return `Your risk score has stayed similar since your last checkup on ${dateStr}.`;
  }
  return diff > 0
    ? `Your risk score has increased since your last checkup on ${dateStr}.`
    : `Your risk score has decreased since your last checkup on ${dateStr}.`;
}
