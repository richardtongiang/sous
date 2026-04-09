export default function SavedPage() {
  return (
    <div className="space-y-4">
      <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
        Saved recipes
      </h1>
      <p className="text-[var(--sous-muted)]">
        Your personalized versions will live here after you cook and save—backed by
        the <code className="rounded bg-[var(--sous-warm)]/50 px-1">saved_recipe_versions</code>{" "}
        table.
      </p>
    </div>
  );
}
