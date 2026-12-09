import { LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { Card, CardContent } from "@/components/ui/card";

export function ProcessStep({
  icon: Icon,
  step,
  title,
  description,
  delay,
}: {
  icon: LucideIcon;
  step: number;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <FadeIn delay={delay}>
      <Card className="h-full rounded-2xl border-none shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <CardContent className="flex flex-col gap-4 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <span className="font-mono text-xs font-semibold text-muted-foreground">
              Step {String(step).padStart(2, "0")}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
