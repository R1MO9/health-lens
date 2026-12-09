export const metadata = { title: "Privacy Policy" };

const SECTIONS = [
  {
    title: "What we collect",
    body: "Your name and email to create an account, and the health metrics you submit for a risk check (age, glucose, BMI, blood pressure, and similar fields). Nothing is collected without you entering it yourself.",
  },
  {
    title: "How it's stored",
    body: "Your password is hashed with bcrypt before it's ever saved — we don't store the plaintext version. Everything else lives in a PostgreSQL database, and sessions are authenticated with a signed JWT cookie rather than storing your password in the session.",
  },
  {
    title: "How it's used",
    body: "Your metrics are sent to our ML service to generate a risk score and explanation, and the result is saved to your account's history so you can track it over time. It isn't used for anything beyond that.",
  },
  {
    title: "Who it's shared with",
    body: "Nobody. Your data isn't sold or shared with third parties.",
  },
  {
    title: "Your control",
    body: "You can review every past check in your history, and you're free to stop using the service at any time.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-16 sm:px-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Plain-language summary of what we do with your data.</p>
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
