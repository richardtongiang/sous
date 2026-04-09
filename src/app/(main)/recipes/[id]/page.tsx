import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipeDetail } from "@/lib/recipes/detail";

type Props = { params: Promise<{ id: string }> };

export default async function RecipeDetailPage(props: Props) {
  const { id } = await props.params;
  const recipe = await getRecipeDetail(decodeURIComponent(id));
  if (!recipe) notFound();

  return (
    <article className="space-y-8">
      <div>
        <Link
          href="/recipes"
          className="text-sm text-[var(--sous-accent)] hover:underline"
        >
          ← Back to ideas
        </Link>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-[var(--sous-ink)]">
          {recipe.title}
        </h1>
        <p className="mt-2 text-[var(--sous-muted)]">
          Read through once, then let Sous guide you step by step.
        </p>
      </div>

      <section>
        <h2 className="font-medium text-[var(--sous-ink)]">Ingredients</h2>
        <ul className="mt-2 list-inside list-disc space-y-1 text-[var(--sous-muted)]">
          {recipe.ingredients.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-medium text-[var(--sous-ink)]">Steps</h2>
        <ol className="mt-2 list-inside list-decimal space-y-3 text-[var(--sous-muted)]">
          {recipe.steps.map((step, i) => (
            <li key={i} className="pl-1">
              {step}
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/recipes/${encodeURIComponent(recipe.id)}/cook`}
          className="rounded-full bg-[var(--sous-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          Cook with Sous
        </Link>
      </div>
    </article>
  );
}
