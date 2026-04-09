import { NextResponse } from "next/server";
import { searchRecipes } from "@/lib/recipes/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  try {
    const recipes = await searchRecipes(q);
    return NextResponse.json({ recipes, mock: !process.env.SPOONACULAR_API_KEY });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Recipe search failed", recipes: [] },
      { status: 500 },
    );
  }
}
