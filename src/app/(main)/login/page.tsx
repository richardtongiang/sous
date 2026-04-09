import { LoginForm } from "./login-form";
import { getSupabaseConfig } from "@/lib/env";

export default function LoginPage() {
  const configured = Boolean(getSupabaseConfig());

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
        Sign in
      </h1>
      {!configured ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Supabase isn&apos;t configured yet. Add{" "}
          <code className="rounded bg-white px-1">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="rounded bg-white px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
          to <code className="rounded bg-white px-1">.env.local</code> (see README).
        </p>
      ) : (
        <p className="text-[var(--sous-muted)]">
          We&apos;ll email you a magic link—no password to remember.
        </p>
      )}
      {configured && <LoginForm />}
    </div>
  );
}
