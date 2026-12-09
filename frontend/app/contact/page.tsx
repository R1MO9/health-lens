import { Mail } from "lucide-react";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16 sm:px-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Mail className="h-6 w-6" />
      </div>
      <h1 className="font-display text-3xl font-semibold">Contact</h1>
      <p className="text-muted-foreground">
        HealthLens started as an academic project rather than a live commercial service, so there
        isn't a staffed support line yet. If you're reviewing this project and have questions,
        reach out through whichever channel you received it from.
      </p>
    </div>
  );
}
