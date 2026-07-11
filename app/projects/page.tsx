import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader
        message="Selected projects will be added soon."
        title="Projects"
      />
    </PageShell>
  );
}
