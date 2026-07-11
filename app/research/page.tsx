import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Research",
};

export default function ResearchPage() {
  return (
    <PageShell>
      <PageHeader
        message="Research interests and current work will be added soon."
        title="Research"
      />
    </PageShell>
  );
}
