import type { Metadata } from "next";
import { ContactLinks } from "@/components/contact-links";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        message="Contact links are listed below."
        title="Contact"
      />
      <section aria-label="Contact links">
        <ContactLinks className="max-w-2xl" variant="detailed" />
      </section>
    </PageShell>
  );
}
