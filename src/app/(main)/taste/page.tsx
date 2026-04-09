export default function TastePage() {
  return (
    <div className="space-y-4">
      <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
        Taste profile
      </h1>
      <p className="text-[var(--sous-muted)]">
        Sliders for heat, sweetness, acidity, richness, and herbs—plus history after
        each cook—will sync from <code className="rounded bg-[var(--sous-warm)]/50 px-1">taste_profiles</code>{" "}
        and <code className="rounded bg-[var(--sous-warm)]/50 px-1">taste_snapshots</code>.
      </p>
    </div>
  );
}
