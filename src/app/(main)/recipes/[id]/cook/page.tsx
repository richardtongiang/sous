import { notFound } from "next/navigation";
import { getRecipeDetail } from "@/lib/recipes/detail";
import { CookWithSousClient } from "./cook-client";

type Props = { params: Promise<{ id: string }> };

export default async function CookPage(props: Props) {
  const { id } = await props.params;
  const recipe = await getRecipeDetail(decodeURIComponent(id));
  if (!recipe) notFound();

  return <CookWithSousClient recipe={recipe} />;
}
