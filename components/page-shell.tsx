import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main
      className={[
        "mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pb-16 sm:px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      id="main-content"
    >
      {children}
    </main>
  );
}
