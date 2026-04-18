import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { pageIntro, serviceCategories, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | " + siteConfig.name,
  description:
    "Premium AI systems, SaaS development, full-stack web applications, CRM automation, and API integrations by Muhammad Ashir.",
  keywords: [
    "AI systems services",
    "full stack development services",
    "SaaS development",
    "CRM automation",
    "API integrations",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="High-ticket technical services built around business outcomes"
        description={pageIntro.services}
      />
      <section className="py-24">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Core Offers"
            title="Premium services for businesses that need more than a basic freelancer setup"
            description="Each service is framed around the business problem, the technical solution, and the outcome it should create for the company using it."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {serviceCategories.map((category) => (
              <ServiceCard
                key={category.title}
                title={category.title}
                description={category.description}
                icon={category.icon}
                problem={category.problem}
                solution={category.solution}
                outcome={category.outcome}
                items={category.items}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
