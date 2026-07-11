import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  href?: string;
  variant?: ButtonVariant;
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/80",
  secondary:
    "border border-border bg-surface text-foreground hover:border-accent/40 hover:bg-accent-soft",
  ghost: "text-muted hover:bg-surface-muted hover:text-foreground",
};

export function Button({
  children,
  className = "",
  disabled = false,
  href,
  variant = "primary",
}: ButtonProps) {
  const classes = [
    baseClasses,
    variantClasses[variant],
    disabled ? "cursor-not-allowed opacity-55 hover:border-border hover:bg-surface" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href && !disabled) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button
      aria-disabled={disabled}
      className={classes}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  );
}
