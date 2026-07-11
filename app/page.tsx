import { AcademicSection } from "@/components/academic-section";
import { ContactLinks } from "@/components/contact-links";
import { PageShell } from "@/components/page-shell";
import { ProfileImage } from "@/components/profile-image";

const researchInterests = [
  "Computer Vision",
  "Vision-Language Models",
  "Multimodal AI",
  "Human-Centered AI",
];

export default function Home() {
  return (
    <PageShell>
      <section className="grid gap-8 py-10 sm:py-14 md:grid-cols-[260px_minmax(0,1fr)] md:items-center">
        <div className="flex justify-center md:justify-start">
          <ProfileImage size={250} />
        </div>

        <div>
          <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Hsiang-Chih Chen
          </h1>
          <p className="mt-4 text-lg leading-7 text-foreground">
            UCLA Electrical and Computer Engineering
          </p>
          <p className="mt-2 text-base leading-7 text-muted">
            UCLA ECE Student Interested in Computer Vision and AI
          </p>
          <ContactLinks className="mt-5" />
        </div>
      </section>

      <AcademicSection title="About Me">
        <p>
          I am an Electrical and Computer Engineering student at UCLA with
          interests in computer vision and artificial intelligence. This website
          will be updated as my academic and research work develops.
        </p>
      </AcademicSection>

      <AcademicSection title="Research Interests">
        <ul className="list-disc space-y-1 pl-6">
          {researchInterests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </AcademicSection>

      <AcademicSection title="Projects">
        <p>Selected projects will be added soon.</p>
      </AcademicSection>
    </PageShell>
  );
}
