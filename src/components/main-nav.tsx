import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Ideas" },
  { href: "/pantry", label: "Pantry" },
  { href: "/saved", label: "Saved" },
  { href: "/taste", label: "Taste" },
];

export function MainNav() {
  return (
    <header className="shrink-0 border-b border-[var(--sous-border)] bg-[var(--sous-paper)]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-[var(--sous-ink)]"
        >
          Sous
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-1 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-[var(--sous-muted)] transition hover:bg-[var(--sous-warm)]/35 hover:text-[var(--sous-ink)]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="rounded-full px-3 py-1.5 font-medium text-[var(--sous-accent)] transition hover:bg-[var(--sous-warm)]/50"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
