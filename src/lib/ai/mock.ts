import type { TastePreferences } from "@/lib/types/taste";

export function mockRecipeAdapt(taste: TastePreferences) {
  return {
    substitutions: [
      {
        original: "Butter",
        suggestion: taste.richness >= 4 ? "Olive oil" : "Butter",
        why: "If you want a lighter finish, olive oil keeps the dish closer to your comfort zone.",
      },
    ],
    additions: [
      {
        item: "Splash of acid (lemon or vinegar)",
        why: "Brightens the dish—fits an acidity-forward palate.",
      },
    ],
    flavorNotes: [
      "Taste for salt after cooking—your profile leans balanced, not heavy-handed.",
    ],
  };
}

export function mockCookStep(stepIndex: number) {
  return {
    tip: "Look for visual cues more than the clock—edges should be set, center slightly soft.",
    tasteTweak:
      stepIndex === 0
        ? "If you like more heat, add a pinch of chili now so it toasts with the aromatics."
        : undefined,
    ifMissing: "No substitute needed for this step.",
  };
}

export function mockTasteUpdateFromFeedback(prior: TastePreferences) {
  return {
    preferences: {
      ...prior,
      heat: Math.min(5, prior.heat + 1),
    },
    insight:
      "You’re nudging toward bolder flavor—Sous will keep that in mind for callouts.",
  };
}

