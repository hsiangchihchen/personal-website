import type { Metadata } from "next";
import { Button } from "@/components/button";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "CV",
};

export default function CvPage() {
  return (
    <PageShell>
      <PageHeader
        message="CV information will be available soon."
        title="CV"
      />
      <div>
        <Button disabled variant="secondary">
          Download CV
        </Button>
      </div>
    </PageShell>
  );
}
