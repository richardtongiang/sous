"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function DonePage() {
  const params = useParams();
  const id = params.id as string;
  const [tags, setTags] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggle = (t: string) => {
    setTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  };

  const submit = async () => {
    setSubmitted(true);
    await fetch("/api/ai/taste-update-from-feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prior: {
          heat: 3,
          sweetness: 3,
          acidity: 3,
          richness: 3,
          herbForward: 3,
        },
        tags,
        freeText: note,
      }),
    });
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="font-serif text-2xl font-semibold text-[var(--sous-ink)]">
        How did it land?
      </h1>
      <p className="text-[var(--sous-muted)]">
        Quick feedback helps Sous match you better next time.
      </p>

      <div className="flex flex-wrap gap-2">
        {["Too salty", "Nailed it", "Want more heat", "More acid", "Richer"].map(
          (t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                tags.includes(t)
                  ? "bg-[var(--sous-accent)] text-white"
                  : "border border-[var(--sous-border)] bg-white text-[var(--sous-ink)]"
              }`}
            >
              {t}
            </button>
          ),
        )}
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        placeholder="Anything else?"
        className="w-full rounded-xl border border-[var(--sous-border)] px-3 py-2 text-[var(--sous-ink)]"
      />

      {!submitted ? (
        <button
          type="button"
          onClick={() => void submit()}
          className="rounded-full bg-[var(--sous-accent)] px-6 py-2.5 text-sm font-semibold text-white"
        >
          Submit & see recap
        </button>
      ) : (
        <div className="space-y-4 rounded-2xl border border-[var(--sous-border)] bg-white p-6">
          <p className="font-medium text-[var(--sous-ink)]">
            Your taste profile shifted slightly—details on the Taste tab soon.
          </p>
          <p className="text-sm text-[var(--sous-muted)]">
            (Full recap + progress stats wire to Supabase once you sign in and
            sync profile data.)
          </p>
          <div className="flex gap-3">
            <Link href="/taste" className="text-sm font-medium text-[var(--sous-accent)]">
              Taste profile →
            </Link>
            <Link href="/" className="text-sm text-[var(--sous-muted)]">
              Home
            </Link>
          </div>
        </div>
      )}

      <Link
        href={`/recipes/${encodeURIComponent(id)}`}
        className="block text-sm text-[var(--sous-muted)]"
      >
        ← Back to recipe
      </Link>
    </div>
  );
}
