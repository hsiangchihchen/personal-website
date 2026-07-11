import Link from "next/link";

export const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  return (
    <header className="bg-nav text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-3 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Link
          className="w-fit rounded-sm text-base font-semibold transition hover:text-nav-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nav"
          href="/"
        >
          Hsiang-Chih Chen
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex min-h-8 items-center rounded-sm text-sm text-nav-muted transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nav"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
