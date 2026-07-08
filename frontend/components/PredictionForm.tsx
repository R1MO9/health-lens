"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { predictFormSchema, PredictFormValues } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RangeIndicator } from "@/components/RangeIndicator";
import { cn } from "@/lib/utils";

interface FieldDef {
  name: keyof PredictFormValues;
  label: string;
  step?: string;
}

const STEP_1_FIELDS: FieldDef[] = [
  { name: "age", label: "Age (years)" },
  { name: "pregnancies", label: "Pregnancies" },
];

const STEP_2_FIELDS: FieldDef[] = [
  { name: "glucose", label: "Glucose (mg/dL)" },
  { name: "bloodPressure", label: "Blood Pressure (mm Hg)" },
  { name: "skinThickness", label: "Skin Thickness (mm)" },
  { name: "insulin", label: "Insulin (mu U/mL)" },
  { name: "bmi", label: "BMI", step: "0.1" },
  { name: "diabetesPedigree", label: "Diabetes Pedigree Function", step: "0.001" },
];

export function PredictionForm({
  onSubmit,
  loading,
}: {
  onSubmit: (values: PredictFormValues) => void;
  loading: boolean;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<PredictFormValues>({
    resolver: zodResolver(predictFormSchema),
    defaultValues: {
      age: 30,
      pregnancies: 0,
      glucose: 100,
      bloodPressure: 70,
      skinThickness: 20,
      insulin: 80,
      bmi: 25,
      diabetesPedigree: 0.5,
    },
  });

  const values = watch();

  async function goToStep2() {
    const valid = await trigger(STEP_1_FIELDS.map((f) => f.name));
    if (valid) setStep(2);
  }

  function renderField(field: FieldDef) {
    return (
      <div key={field.name} className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor={field.name}>{field.label}</Label>
          <RangeIndicator field={field.name} value={Number(values[field.name])} />
        </div>
        <Input id={field.name} type="number" step={field.step} {...register(field.name)} />
        {errors[field.name] && (
          <span className="text-xs text-destructive">{errors[field.name]?.message as string}</span>
        )}
      </div>
    );
  }

  return (
    <Card className="rounded-2xl border-none shadow-lg">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                step >= s ? "bg-primary" : "bg-secondary"
              )}
            />
          ))}
        </div>
        <CardTitle>{step === 1 ? "Basic Info" : "Clinical Metrics"}</CardTitle>
        <CardDescription>
          {step === 1
            ? "A few basic details to get started."
            : "Range indicators are illustrative only, not diagnostic."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: step === 1 ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: step === 1 ? 16 : -16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {(step === 1 ? STEP_1_FIELDS : STEP_2_FIELDS).map(renderField)}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3">
            {step === 2 && (
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
            )}
            {step === 1 ? (
              <Button type="button" onClick={goToStep2} className="flex-1">
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  "Predict Risk"
                )}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
