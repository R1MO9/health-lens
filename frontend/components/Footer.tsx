import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
        <p>&copy; {new Date().getFullYear()} HealthLens — Diabetes Risk Module 1. Not a certified medical product.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <Link href="/predict" className="hover:text-foreground">Predict</Link>
          <Link href="/history" className="hover:text-foreground">History</Link>
        </div>
      </div>
    </footer>
  );
}
