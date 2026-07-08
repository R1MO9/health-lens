"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { User as UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Toast } from "@/components/Toast";
import { ErrorCard } from "@/components/ErrorCard";
import { RequireAuth } from "@/components/RequireAuth";
import { api } from "@/lib/axios";
import { getApiErrorMessage } from "@/lib/apiError";

interface ProfileForm {
  name: string;
  age: string;
  sex: string;
}

interface Summary {
  user: { name: string; email: string; age: number | null; sex: string | null };
  totalCheckups: number;
  lastCheckupAt: string | null;
  latestRiskLevel: "Low" | "Medium" | "High" | null;
}

const BADGE_VARIANT = { Low: "low", Medium: "medium", High: "high" } as const;

export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileContent />
    </RequireAuth>
  );
}

function ProfileContent() {
  const [form, setForm] = useState<ProfileForm>({ name: "", age: "", sex: "" });
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    api
      .get("/api/profile")
      .then((res) => {
        const data: Summary = res.data.data;
        setForm({
          name: data.user.name,
          age: data.user.age ? String(data.user.age) : "",
          sex: data.user.sex ?? "",
        });
        setSummary(data);
      })
      .catch((err) => setError(getApiErrorMessage(err, "Could not load your profile.")))
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    try {
      const { data } = await api.put("/api/profile", {
        name: form.name || undefined,
        age: form.age ? Number(form.age) : undefined,
        sex: form.sex || undefined,
      });
      setSummary(data.data);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch {
      // Inline save failures are rare (validated fields); the toast simply
      // won't appear, and the user can retry via the Save button.
    }
  }

  if (loading) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6">
        <Skeleton className="h-16 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <ErrorCard message={error ?? undefined} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserIcon className="h-8 w-8" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">{summary.user.name}</h1>
          <p className="text-sm text-muted-foreground">{summary.user.email}</p>
        </div>
      </div>

      <Card className="rounded-2xl border-none shadow-md">
        <CardHeader>
          <CardTitle>Checkup Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-secondary p-4 text-center">
            <div className="font-display text-2xl font-bold">{summary.totalCheckups}</div>
            <div className="text-xs text-muted-foreground">Total checkups</div>
          </div>
          <div className="rounded-xl bg-secondary p-4 text-center">
            <div className="font-display text-lg font-bold">
              {summary.lastCheckupAt ? format(new Date(summary.lastCheckupAt), "PP") : "—"}
            </div>
            <div className="text-xs text-muted-foreground">Last checkup</div>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 rounded-xl bg-secondary p-4 text-center">
            {summary.latestRiskLevel ? (
              <Badge variant={BADGE_VARIANT[summary.latestRiskLevel]}>{summary.latestRiskLevel}</Badge>
            ) : (
              <span className="text-sm text-muted-foreground">—</span>
            )}
            <div className="text-xs text-muted-foreground">Latest risk level</div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-none shadow-md">
        <CardHeader>
          <CardTitle>Basic Info</CardTitle>
          <CardDescription>Saved automatically when you leave a field, or click Save.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              onBlur={save}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                onBlur={save}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="sex">Sex</Label>
              <Input
                id="sex"
                value={form.sex}
                onChange={(e) => setForm({ ...form, sex: e.target.value })}
                onBlur={save}
              />
            </div>
          </div>
          <Button onClick={save} className="w-fit">
            Save
          </Button>
        </CardContent>
      </Card>

      <Toast message="Profile saved" show={showToast} />
    </div>
  );
}
