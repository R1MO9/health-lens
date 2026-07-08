import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ErrorCard({ message }: { message?: string }) {
  return (
    <Card className="rounded-2xl border-none shadow-md">
      <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
        <AlertCircle className="h-8 w-8 text-destructive" />
        <p className="font-medium text-foreground">Something went wrong</p>
        <p className="text-sm text-muted-foreground">{message || "Please try again in a moment."}</p>
      </CardContent>
    </Card>
  );
}
