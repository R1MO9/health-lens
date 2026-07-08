"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PredictionForm } from "@/components/PredictionForm";
import { PredictionReport } from "@/components/PredictionReport";
import { RequireAuth } from "@/components/RequireAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PredictFormValues } from "@/lib/validation";
import { Prediction, PredictionReportData } from "@/lib/types";
import { api } from "@/lib/axios";
import { getApiErrorMessage } from "@/lib/apiError";

export default function PredictPage() {
  return (
    <RequireAuth>
      <PredictPageContent />
    </RequireAuth>
  );
}

function PredictPageContent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [report, setReport] = useState<PredictionReportData | null>(null);

  async function handleSubmit(values: PredictFormValues) {
    setLoading(true);
    setError(null);
    setPrediction(null);
    setReport(null);
    try {
      const { data } = await api.post("/api/predict", values);
      setPrediction(data.data.prediction);
      setReport(data.data.report);
    } catch (err) {
      setError(getApiErrorMessage(err, "Something went wrong while generating your prediction. Please try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Check Your Diabetes Risk</h1>
        <p className="mt-2 text-muted-foreground">
          Fill in your health metrics below for an instant, explainable risk report.
        </p>
      </div>

      <PredictionForm onSubmit={handleSubmit} loading={loading} />

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </motion.div>
        )}

        {prediction && report && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Card className="rounded-2xl border-none shadow-lg">
              <CardHeader>
                <CardTitle>Your Risk Report</CardTitle>
              </CardHeader>
              <CardContent>
                <PredictionReport prediction={prediction} report={report} />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
