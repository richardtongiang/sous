/**
 * Central place for optional service configuration (local dev without cloud).
 */
export function getSupabaseConfig(): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function isOpenAiConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

export function isRecipeApiConfigured(): boolean {
  return Boolean(process.env.SPOONACULAR_API_KEY?.trim());
}

export function shouldUseMockAi(): boolean {
  if (process.env.USE_MOCK_AI === "true") return true;
  return !isOpenAiConfigured();
}
