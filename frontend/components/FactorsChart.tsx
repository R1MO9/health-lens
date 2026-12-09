"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface Factor {
  feature: string;
  impact: number;
}

// SHAP impact > 0 pushes the prediction toward higher diabetes risk;
// impact < 0 pushes it toward lower risk.
export function FactorsChart({ factors }: { factors: Factor[] }) {
  const data = [...factors]
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .map((f) => ({ ...f, absImpact: Math.abs(f.impact) }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="feature" width={140} tick={{ fontSize: 12 }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const point = payload[0].payload as { feature: string; impact: number };
              return (
                <div className="rounded-md border bg-white px-3 py-2 text-xs shadow-sm">
                  <div className="font-medium">{point.feature}</div>
                  <div>SHAP impact: {point.impact.toFixed(3)}</div>
                </div>
              );
            }}
          />
          <Bar dataKey="absImpact" radius={[0, 4, 4, 0]}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.impact >= 0 ? "#C97F1E" : "#3FA796"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
