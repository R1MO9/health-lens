import Link from "next/link";
import { ClipboardList, Cpu, Gauge, HeartPulse, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";
import { HeroVisual } from "@/components/HeroVisual";
import { StepCard } from "@/components/StepCard";
import { StatCard } from "@/components/StatCard";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
        <FadeIn>
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
              Diabetes Risk — Module 1 of HealthLens
            </span>
            <h1 className="text-balance font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Know Your Diabetes Risk in Under a Minute
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Enter a handful of common health metrics and get an instant, explainable risk
              assessment — powered by a model trained on clinical data.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="transition-transform hover:scale-[1.03] hover:shadow-lg">
                <Link href="/predict">Check My Risk</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="transition-transform hover:scale-[1.03]">
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <HeroVisual />
        </FadeIn>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <h2 className="mb-12 text-center font-display text-3xl font-bold">How It Works</h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <StepCard
              icon={ClipboardList}
              step={1}
              title="Enter your data"
              description="Provide 8 common health measurements — glucose, BMI, blood pressure, and more."
              delay={0}
            />
            <StepCard
              icon={Cpu}
              step={2}
              title="AI analyzes"
              description="A trained XGBoost model estimates your risk score in real time."
              delay={0.1}
            />
            <StepCard
              icon={Gauge}
              step={3}
              title="Get your results"
              description="See your risk level plus the top factors that drove the prediction."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Trust / stats */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <h2 className="mb-12 text-center font-display text-3xl font-bold">
              Built on Real Model Evaluation
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <StatCard value={768} label="Clinical records used to train the model" delay={0} />
            <StatCard value={8} label="Key health indicators analyzed per prediction" delay={0.1} />
            <StatCard value={82} suffix="%" label="Model ROC-AUC on held-out test data" delay={0.2} />
          </div>
        </div>
      </section>

      {/* Roadmap teaser */}
      <section className="bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-primary/30 bg-primary/5 px-6 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl font-bold">A Growing Platform, Not a One-Off Tool</h2>
              <p className="max-w-xl text-muted-foreground">
                Diabetes Risk is Module 1 of HealthLens. The same architecture — an isolated ML
                service, an explainable report, a PDF you can keep — is built to support more
                disease modules over time.
              </p>
              <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-muted-foreground">
                <HeartPulse className="h-4 w-4 text-primary" />
                Coming soon: Heart Disease Risk — and more modules after that
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Disclaimer strip */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <FadeIn>
          <DisclaimerBanner />
        </FadeIn>
      </section>
    </div>
  );
}
