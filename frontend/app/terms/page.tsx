export const metadata = { title: "Terms of Service" };

const SECTIONS = [
  {
    title: "What this is",
    body: "HealthLens is a screening tool that estimates diabetes risk from the information you provide. It is not a diagnostic device and does not replace a consultation, blood test, or diagnosis from a healthcare professional.",
  },
  {
    title: "Your account",
    body: "You're responsible for the accuracy of the information you submit and for keeping your login credentials to yourself.",
  },
  {
    title: "No warranty",
    body: "The risk estimate is provided as-is, based on a model trained on historical clinical data. It can be wrong, and it should never be the sole basis for a medical decision.",
  },
  {
    title: "Acceptable use",
    body: "Use HealthLens for your own health screening, not to generate results on behalf of people who haven't consented to sharing their information with you.",
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-16 sm:px-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted-foreground">The short version of what you're agreeing to.</p>
      </div>
      <div className="flex flex-col gap-6">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-lg font-semibold">{section.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
