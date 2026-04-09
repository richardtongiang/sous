import { isRecipeApiConfigured } from "@/lib/env";
import { getMockRecipes, type RecipeSummary } from "@/lib/recipes/mock";

/**
 * Spoonacular complexSearch — optional when SPOONACULAR_API_KEY is set.
 */
export async function searchRecipes(query: string): Promise<RecipeSummary[]> {
  if (!isRecipeApiConfigured()) {
    return getMockRecipes(query);
  }

  const key = process.env.SPOONACULAR_API_KEY!;
  const params = new URLSearchParams({
    query: query.trim() || "dinner",
    number: "12",
    addRecipeInformation: "true",
  });

  const res = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?${params.toString()}`,
    {
      headers: { "x-api-key": key },
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) {
    return getMockRecipes(query);
  }

  const data = (await res.json()) as {
    results: Array<{
      id: number;
      title: string;
      image?: string;
      usedIngredientCount?: number;
      missedIngredientCount?: number;
    }>;
  };

  return data.results.map((r) => ({
    id: String(r.id),
    title: r.title,
    image: r.image,
    source: "spoonacular" as const,
    usedIngredientCount: r.usedIngredientCount,
    missedIngredientCount: r.missedIngredientCount,
  }));
}
