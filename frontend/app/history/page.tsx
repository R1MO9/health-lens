"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ClipboardX } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { RequireAuth } from "@/components/RequireAuth";
import { ErrorCard } from "@/components/ErrorCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PredictionReport } from "@/components/PredictionReport";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/apiError";
import { Prediction, PredictionReportData } from "@/lib/types";

const BADGE_VARIANT = { Low: "low", Medium: "medium", High: "high" } as const;

type SortKey = "date" | "risk";
const RISK_ORDER = { Low: 0, Medium: 1, High: 2 };

export default function HistoryPage() {
  return (
    <RequireAuth>
      <HistoryContent />
    </RequireAuth>
  );
}

function HistoryContent() {
  const [rows, setRows] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [reports, setReports] = useState<Record<string, PredictionReportData>>({});
  const [reportLoading, setReportLoading] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [filterLevel, setFilterLevel] = useState<"All" | "Low" | "Medium" | "High">("All");

  useEffect(() => {
    api
      .get("/api/history", { params: { page: 1, pageSize: 50 } })
      .then((res) => setRows(res.data.data))
      .catch((err) => setError(getApiErrorMessage(err, "Could not load your checkup history.")))
      .finally(() => setLoading(false));
  }, []);

  async function toggleExpand(id: string) {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    if (!reports[id]) {
      setReportLoading(id);
      try {
        const { data } = await api.get(`/api/history/${id}`);
        setReports((prev) => ({ ...prev, [id]: data.data.report }));
      } catch {
        // Row stays expanded with a loading spinner replaced by nothing —
        // rare failure path (row already fetched successfully in the list).
      } finally {
        setReportLoading(null);
      }
    }
  }

  const visible = useMemo(() => {
    let list = [...rows];
    if (filterLevel !== "All") {
      list = list.filter((r) => r.riskLevel === filterLevel);
    }
    list.sort((a, b) =>
      sortKey === "date"
        ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        : RISK_ORDER[b.riskLevel] - RISK_ORDER[a.riskLevel]
    );
    return list;
  }, [rows, sortKey, filterLevel]);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Checkup History</h1>
        <p className="mt-2 text-muted-foreground">Your past risk checkups, most recent first.</p>
      </div>

      {!loading && !error && rows.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-2">
            {(["date", "risk"] as SortKey[]).map((key) => (
              <Button
                key={key}
                size="sm"
                variant={sortKey === key ? "default" : "outline"}
                onClick={() => setSortKey(key)}
              >
                Sort by {key === "date" ? "Date" : "Risk"}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            {(["All", "Low", "Medium", "High"] as const).map((level) => (
              <Button
                key={level}
                size="sm"
                variant={filterLevel === level ? "default" : "outline"}
                onClick={() => setFilterLevel(level)}
              >
                {level}
              </Button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-16 rounded-2xl" />
          ))}
        </div>
      )}

      {!loading && error && <ErrorCard message={error} />}

      {!loading && !error && rows.length === 0 && (
        <Card className="rounded-2xl border-none shadow-md">
          <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
            <ClipboardX className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-display text-lg font-semibold">No checkups yet</p>
              <p className="text-sm text-muted-foreground">
                Run your first risk check to see it show up here.
              </p>
            </div>
            <Button asChild>
              <Link href="/predict">Check My Risk</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {!loading && !error && visible.length > 0 && (
        <div className="flex flex-col gap-3">
          {visible.map((row) => {
            const expanded = expandedId === row.id;
            return (
              <Card key={row.id} className="overflow-hidden rounded-2xl border-none shadow-md">
                <button
                  className="flex w-full items-center justify-between gap-4 p-4 text-left"
                  onClick={() => toggleExpand(row.id)}
                >
                  <span className="text-sm text-muted-foreground">
                    {format(new Date(row.createdAt), "PPp")}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{Math.round(row.riskScore * 100)}%</span>
                    <Badge variant={BADGE_VARIANT[row.riskLevel]}>{row.riskLevel}</Badge>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <CardContent className="border-t border-border pt-4">
                        {reportLoading === row.id && (
                          <div className="flex flex-col gap-3">
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-32 w-full" />
                          </div>
                        )}
                        {reports[row.id] && <PredictionReport prediction={row} report={reports[row.id]} />}
                      </CardContent>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
