import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--sous-accent)]">
          Tonight
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight text-[var(--sous-ink)] sm:text-4xl">
          What are we making today?
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-[var(--sous-muted)]">
          Tell Sous what you&apos;re craving, how much time you have, or what needs
          to be used up—we&apos;ll line up ideas and walk through the one you choose,
          tuned to your taste.
        </p>
      </section>

      <form action="/recipes" method="get" className="space-y-4">
        <label className="block text-sm font-medium text-[var(--sous-ink)]">
          Start here
          <textarea
            name="q"
            rows={3}
            placeholder='e.g. "Something cozy with beans" or "20 minutes, spicy"'
            className="mt-2 w-full resize-y rounded-2xl border border-[var(--sous-border)] bg-white px-4 py-3 text-base text-[var(--sous-ink)] shadow-sm outline-none ring-[var(--sous-accent)]/30 placeholder:text-[var(--sous-muted)] focus:border-[var(--sous-accent)] focus:ring-2"
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-full bg-[var(--sous-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Find ideas
          </button>
          <Link
            href="/onboarding"
            className="rounded-full border border-[var(--sous-border)] bg-white px-6 py-2.5 text-sm font-medium text-[var(--sous-ink)] transition hover:border-[var(--sous-accent)]/40"
          >
            Set up taste & pantry
          </Link>
        </div>
      </form>
    </div>
  );
}
