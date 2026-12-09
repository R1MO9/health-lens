import { Activity, HeartPulse } from "lucide-react";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Activity className="h-6 w-6" />
      </div>
      <h1 className="font-display text-3xl font-semibold">About HealthLens</h1>
      <p className="text-muted-foreground">
        HealthLens is an explainable, ML-powered health risk platform. Diabetes Risk is Module 1:
        an XGBoost model trained on clinical data, with every prediction broken down factor-by-factor
        using SHAP — so a risk score never arrives without the reasoning behind it.
      </p>
      <p className="text-muted-foreground">
        The architecture is deliberately modular — an isolated ML service, an explainable report,
        a PDF you can keep — so the same pattern can support more disease modules over time,
        starting with a planned Heart Disease Risk module.
      </p>
      <div className="flex items-center gap-2 rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
        <HeartPulse className="h-4 w-4 text-primary" />
        This began as an academic project and is not a commercial medical product.
      </div>
      <DisclaimerBanner />
    </div>
  );
}
