export type RecipeSummary = {
  id: string;
  title: string;
  image?: string;
  source: "mock" | "spoonacular";
  usedIngredientCount?: number;
  missedIngredientCount?: number;
};

export function getMockRecipes(query: string): RecipeSummary[] {
  const q = query.trim().toLowerCase();
  const all: RecipeSummary[] = [
    {
      id: "mock-1",
      title: "Cozy chickpea stew",
      source: "mock",
      usedIngredientCount: 4,
      missedIngredientCount: 1,
    },
    {
      id: "mock-2",
      title: "Quick lemon-garlic pasta",
      source: "mock",
      usedIngredientCount: 5,
      missedIngredientCount: 0,
    },
    {
      id: "mock-3",
      title: "Sheet-pan chicken with vegetables",
      source: "mock",
      usedIngredientCount: 3,
      missedIngredientCount: 2,
    },
  ];
  if (!q) return all;
  return all.filter((r) => r.title.toLowerCase().includes(q));
}
