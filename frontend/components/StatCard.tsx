import { FadeIn } from "@/components/FadeIn";
import { CountUp } from "@/components/CountUp";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  value,
  suffix = "",
  label,
  delay,
}: {
  value: number;
  suffix?: string;
  label: string;
  delay: number;
}) {
  return (
    <FadeIn delay={delay}>
      <Card className="rounded-2xl border-none bg-primary text-primary-foreground shadow-md">
        <CardContent className="flex flex-col gap-1 p-6 text-center">
          <span className="font-display text-4xl font-bold">
            <CountUp to={value} suffix={suffix} />
          </span>
          <span className="text-sm text-primary-foreground/80">{label}</span>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
