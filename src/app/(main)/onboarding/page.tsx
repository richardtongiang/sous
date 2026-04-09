import Link from "next/link";

export default function OnboardingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
          Welcome to Sous
        </h1>
        <p className="mt-2 text-[var(--sous-muted)]">
          This flow will capture allergies, taste, and pantry—wired to Supabase once
          you&apos;re signed in. For now, use the links below to explore the app.
        </p>
      </div>
      <ol className="list-inside list-decimal space-y-2 text-[var(--sous-ink)]">
        <li>Set allergies & taste (coming soon)</li>
        <li>Optional pantry staples (coming soon)</li>
        <li>Sign in to save progress</li>
      </ol>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/login"
          className="rounded-full bg-[var(--sous-accent)] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Sign in
        </Link>
        <Link
          href="/"
          className="rounded-full border border-[var(--sous-border)] px-6 py-2.5 text-sm font-medium"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
