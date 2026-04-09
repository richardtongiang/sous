import Link from "next/link";
import { searchRecipes } from "@/lib/recipes/search";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function RecipesPage(props: Props) {
  const searchParams = await props.searchParams;
  const q = searchParams.q ?? "";
  const recipes = await searchRecipes(q);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
          Ideas for you
        </h1>
        {q ? (
          <p className="mt-1 text-[var(--sous-muted)]">
            Showing matches for &ldquo;{q}&rdquo;
          </p>
        ) : (
          <p className="mt-1 text-[var(--sous-muted)]">
            Pick something that sounds right—we&apos;ll coach you through it.
          </p>
        )}
      </div>

      <ul className="space-y-3">
        {recipes.map((r) => (
          <li key={r.id}>
            <Link
              href={`/recipes/${encodeURIComponent(r.id)}`}
              className="block rounded-2xl border border-[var(--sous-border)] bg-white p-4 transition hover:border-[var(--sous-accent)]/35 hover:shadow-sm"
            >
              <span className="font-medium text-[var(--sous-ink)]">{r.title}</span>
              {r.usedIngredientCount != null && (
                <span className="mt-1 block text-sm text-[var(--sous-muted)]">
                  Uses ~{r.usedIngredientCount} from your pantry
                  {r.missedIngredientCount != null && r.missedIngredientCount > 0
                    ? ` · ${r.missedIngredientCount} to buy`
                    : ""}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {!process.env.SPOONACULAR_API_KEY && (
        <p className="rounded-xl bg-[var(--sous-warm)]/40 px-4 py-3 text-sm text-[var(--sous-muted)]">
          Demo recipes only—add{" "}
          <code className="rounded bg-white/80 px-1">SPOONACULAR_API_KEY</code> for live
          search.
        </p>
      )}
    </div>
  );
}
