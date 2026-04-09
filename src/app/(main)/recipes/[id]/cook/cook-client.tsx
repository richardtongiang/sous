"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { RecipeDetail } from "@/lib/recipes/detail";

type CookClientProps = {
  recipe: RecipeDetail;
};

export function CookWithSousClient({ recipe }: CookClientProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [coach, setCoach] = useState<{
    tip: string;
    tasteTweak?: string;
    ifMissing: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const step = recipe.steps[stepIndex];
  const isLast = stepIndex >= recipe.steps.length - 1;

  const loadCoach = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/cook-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stepIndex,
          stepText: step,
          recipeTitle: recipe.title,
        }),
      });
      const data = await res.json();
      setCoach(data);
    } catch {
      setCoach(null);
    } finally {
      setLoading(false);
    }
  }, [stepIndex, step, recipe.title]);

  useEffect(() => {
    void loadCoach();
  }, [loadCoach]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-[var(--sous-accent)]">
          Step {stepIndex + 1} of {recipe.steps.length}
        </p>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-[var(--sous-ink)]">
          {recipe.title}
        </h1>
      </div>

      <div className="rounded-2xl border border-[var(--sous-border)] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-[var(--sous-ink)]">Your next move</h2>
        <p className="mt-3 text-lg leading-relaxed text-[var(--sous-ink)]">{step}</p>
      </div>

      <aside className="rounded-2xl border border-dashed border-[var(--sous-accent)]/40 bg-[var(--sous-warm)]/30 p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--sous-accent)]">
          Sous says
        </h3>
        {loading && (
          <p className="mt-2 text-sm text-[var(--sous-muted)]">Thinking…</p>
        )}
        {!loading && coach && (
          <div className="mt-2 space-y-2 text-sm text-[var(--sous-ink)]">
            <p>{coach.tip}</p>
            {coach.tasteTweak && (
              <p className="text-[var(--sous-muted)]">
                <span className="font-medium text-[var(--sous-ink)]">
                  For your taste:{" "}
                </span>
                {coach.tasteTweak}
              </p>
            )}
            <p className="text-[var(--sous-muted)]">{coach.ifMissing}</p>
          </div>
        )}
      </aside>

      <div className="flex flex-wrap gap-3">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="rounded-full border border-[var(--sous-border)] px-5 py-2 text-sm font-medium"
          >
            Previous
          </button>
        )}
        {!isLast && (
          <button
            type="button"
            onClick={() => setStepIndex((i) => i + 1)}
            className="rounded-full bg-[var(--sous-accent)] px-6 py-2 text-sm font-semibold text-white"
          >
            Next step
          </button>
        )}
        {isLast && (
          <Link
            href={`/recipes/${encodeURIComponent(recipe.id)}/done`}
            className="rounded-full bg-[var(--sous-accent)] px-6 py-2 text-sm font-semibold text-white"
          >
            Finish & feedback
          </Link>
        )}
      </div>

      <Link href={`/recipes/${encodeURIComponent(recipe.id)}`} className="text-sm text-[var(--sous-muted)] hover:text-[var(--sous-accent)]">
        View full recipe
      </Link>
    </div>
  );
}
