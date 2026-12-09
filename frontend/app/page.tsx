import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Cpu,
  Gauge,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";
import { HeroVisual } from "@/components/HeroVisual";
import { PredictionPipeline } from "@/components/PredictionPipeline";
import { TrustStrip } from "@/components/TrustStrip";
import { ProcessStep } from "@/components/ProcessStep";
import { SampleReport } from "@/components/SampleReport";
import { StatCard } from "@/components/StatCard";
import { Faq } from "@/components/Faq";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-gradient-to-b from-primary/[0.07] to-transparent" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <FadeIn>
            <div className="flex flex-col gap-6">
              <span className="w-fit rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Free 2-minute screening
              </span>
              <h1 className="text-balance font-display text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-[3.25rem]">
                Know Your Diabetes Risk in Under 2 Minutes
              </h1>
              <p className="max-w-md text-lg text-muted-foreground">
                Answer 8 quick questions — glucose, BMI, blood pressure, and a few other routine
                checkup numbers. Get an instant, personalized risk report powered by an XGBoost
                model and explained factor-by-factor with SHAP.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="group transition-transform hover:scale-[1.03] hover:shadow-lg">
                  <Link href="/predict">
                    Check My Risk Now
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="transition-transform hover:scale-[1.03]">
                  <a href="#sample-report">See a sample report</a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Not a diagnosis — a screening tool to help you take the next step.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <HeroVisual />
          </FadeIn>
        </div>
      </section>

      <TrustStrip />

      {/* How it works — quick overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                How it works
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold">Three steps. No paperwork.</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <ProcessStep
              icon={ClipboardList}
              step={1}
              title="Answer 8 quick questions"
              description="Glucose, BMI, blood pressure, and a few other routine checkup numbers — nothing you don't already have on hand."
              delay={0}
            />
            <ProcessStep
              icon={Cpu}
              step={2}
              title="Our model analyzes your inputs"
              description="Your answers run through an XGBoost model trained on real clinical data and explained with SHAP."
              delay={0.1}
            />
            <ProcessStep
              icon={Gauge}
              step={3}
              title="Get your personalized risk report"
              description="A clear risk score, category, and practical next steps — delivered instantly."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Signature: animated architecture flow */}
      <div id="how-it-works">
        <PredictionPipeline />
      </div>

      {/* Credibility */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold">Why You Can Trust This Result</h2>
            <p className="mt-4 text-muted-foreground">
              HealthLens estimates risk using the kind of clinically relevant factors found in
              established screening frameworks such as the ADA Diabetes Risk Test and FINDRISC —
              glucose, BMI, blood pressure, age, and family history. It's designed as an
              early-awareness tool, not a replacement for a blood test or a doctor's diagnosis.
            </p>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              This tool provides a risk estimate only. Always consult a healthcare professional
              for diagnosis and treatment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Sample report */}
      <section id="sample-report" className="bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <FadeIn>
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                See what you'll get
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold">Your Risk Report</h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SampleReport />
          </FadeIn>
        </div>
      </section>

      {/* Model performance */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                Model performance
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold">Built on Real Model Evaluation</h2>
            </div>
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
              <h2 className="font-display text-2xl font-semibold">A Growing Platform, Not a One-Off Tool</h2>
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

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeIn>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">FAQ</span>
              <h2 className="mt-3 font-display text-3xl font-semibold">Common Questions</h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Faq />
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold text-ink-foreground sm:text-4xl">
              Takes less than 2 minutes.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ink-foreground/60">
              Answer 8 questions and get a clear, explainable answer — no paperwork.
            </p>
            <Button asChild size="lg" className="group mt-8 bg-glow text-ink hover:bg-glow/90">
              <Link href="/predict">
                Check My Risk Now
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Disclaimer strip */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <FadeIn>
          <DisclaimerBanner />
        </FadeIn>
      </section>
    </div>
  );
}
