import { isRecipeApiConfigured } from "@/lib/env";

export type RecipeDetail = {
  id: string;
  title: string;
  image?: string;
  ingredients: string[];
  steps: string[];
  source: "mock" | "spoonacular";
};

const mockDetail: Record<string, RecipeDetail> = {
  "mock-1": {
    id: "mock-1",
    title: "Cozy chickpea stew",
    source: "mock",
    ingredients: [
      "2 tbsp olive oil",
      "1 onion, diced",
      "2 cloves garlic",
      "2 cans chickpeas",
      "1 can crushed tomatoes",
      "2 cups vegetable broth",
      "Salt and pepper",
    ],
    steps: [
      "Warm oil in a heavy pot over medium heat. Cook onion until soft, 6–8 minutes.",
      "Add garlic, stir 30 seconds, then chickpeas and tomatoes.",
      "Pour in broth, simmer 20 minutes until thickened slightly. Taste for salt.",
    ],
  },
  "mock-2": {
    id: "mock-2",
    title: "Quick lemon-garlic pasta",
    source: "mock",
    ingredients: [
      "12 oz pasta",
      "4 tbsp olive oil",
      "4 cloves garlic, sliced",
      "Zest and juice of 1 lemon",
      "Parmesan, black pepper, parsley",
    ],
    steps: [
      "Boil pasta in salted water until al dente; reserve 1 cup pasta water.",
      "Sauté garlic gently in oil until fragrant, not brown.",
      "Toss pasta with garlic oil, lemon, and splashes of pasta water. Finish with cheese and herbs.",
    ],
  },
  "mock-3": {
    id: "mock-3",
    title: "Sheet-pan chicken with vegetables",
    source: "mock",
    ingredients: [
      "4 chicken thighs",
      "Mixed vegetables (potato, carrot, onion)",
      "Olive oil, paprika, salt",
    ],
    steps: [
      "Heat oven to 425°F. Toss vegetables with oil and spices on a sheet pan.",
      "Nestle chicken among vegetables, skin up.",
      "Roast 35–45 minutes until chicken reads 165°F and vegetables are tender.",
    ],
  },
};

export async function getRecipeDetail(id: string): Promise<RecipeDetail | null> {
  if (mockDetail[id]) {
    return mockDetail[id];
  }

  if (!isRecipeApiConfigured() || id.startsWith("mock")) {
    return mockDetail["mock-1"];
  }

  const key = process.env.SPOONACULAR_API_KEY!;
  const res = await fetch(
    `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=false&addWinePairing=false&addTasteData=false`,
    {
      headers: { "x-api-key": key },
      next: { revalidate: 300 },
    },
  );

  if (!res.ok) return null;

  const data = (await res.json()) as {
    title: string;
    image?: string;
    extendedIngredients: Array<{ original: string }>;
    analyzedInstructions: Array<{ steps: Array<{ step: string }> }>;
  };

  const steps =
    data.analyzedInstructions?.[0]?.steps?.map((s) => s.step) ?? [
      "Open the recipe on Spoonacular for full steps.",
    ];

  return {
    id,
    title: data.title,
    image: data.image,
    ingredients: data.extendedIngredients.map((i) => i.original),
    steps,
    source: "spoonacular",
  };
}
