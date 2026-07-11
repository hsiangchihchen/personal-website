import type { ReactNode } from "react";

type AcademicSectionProps = {
  children: ReactNode;
  title: string;
};

export function AcademicSection({ children, title }: AcademicSectionProps) {
  return (
    <section className="border-t border-border py-8">
      <h2 className="mb-4 text-xl font-semibold text-accent">{title}</h2>
      <div className="text-base leading-7 text-foreground">{children}</div>
    </section>
  );
}
