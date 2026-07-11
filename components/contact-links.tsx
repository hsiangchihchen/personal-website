const contactLinks = [
  {
    ariaLabel: "Email Hsiang-Chih Chen",
    detail: "kevinchen0203@ucla.edu",
    href: "mailto:kevinchen0203@ucla.edu",
    label: "Email",
  },
  {
    ariaLabel: "Visit Hsiang-Chih Chen on GitHub, opens in a new tab",
    detail: "github.com/hsiangchihchen",
    external: true,
    href: "https://github.com/hsiangchihchen",
    label: "GitHub",
  },
  {
    ariaLabel: "Visit Hsiang-Chih Chen on LinkedIn, opens in a new tab",
    detail: "linkedin.com/in/hsiang-chih-chen-a2361527b",
    external: true,
    href: "https://www.linkedin.com/in/hsiang-chih-chen-a2361527b",
    label: "LinkedIn",
  },
];

type ContactLinksProps = {
  className?: string;
  variant?: "compact" | "detailed";
};

export function ContactLinks({
  className = "",
  variant = "compact",
}: ContactLinksProps) {
  return (
    <ul
      className={[
        "flex gap-x-5 gap-y-3",
        variant === "detailed"
          ? "flex-col items-start"
          : "flex-wrap items-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {contactLinks.map((link) => (
        <li key={link.href}>
          <a
            aria-label={link.ariaLabel}
            className="rounded-md text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            href={link.href}
            rel={link.external ? "noopener noreferrer" : undefined}
            target={link.external ? "_blank" : undefined}
          >
            {variant === "detailed" ? (
              <>
                <span className="font-semibold">{link.label}: </span>
                <span>{link.detail}</span>
              </>
            ) : (
              link.label
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
