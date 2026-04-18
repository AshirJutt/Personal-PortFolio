import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { pageIntro, projects, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio | " + siteConfig.name,
  description: "Case-study style portfolio projects showing AI systems, web applications, automation workflows, and premium redesign work.",
  keywords: ["developer case studies", "AI portfolio", "automation portfolio", "SaaS portfolio"],
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Case studies built to show business thinking, not just visuals"
        description={pageIntro.portfolio}
      />
      <section className="py-24">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Selected Work"
            title="Concept projects presented like serious client case studies"
            description="Each project is clearly marked as a concept project, but the structure is designed to show the problem, the strategy, my role, and the kind of outcome the work is meant to create."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
