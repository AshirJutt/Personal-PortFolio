import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { pageIntro, serviceCategories, siteConfig } from "@/lib/data";
export const metadata: Metadata = { title: `Services | ${siteConfig.name}`, description: "Explore AI solutions, web development, design, and automation services from Ashir Techs." };
export default function ServicesPage() { return <><PageHero eyebrow="Services" title="Digital services built for clarity, growth, and modern execution" description={pageIntro.services} /><section className="py-24"><Container className="space-y-12"><SectionHeading eyebrow="Capabilities" title="A complete digital service stack under one brand" description="Each category is designed to solve practical business needs while keeping the final result polished, usable, and aligned with long-term goals." /><div className="grid gap-6 lg:grid-cols-2">{serviceCategories.map((category) => <ServiceCard key={category.title} title={category.title} description={category.description} icon={category.icon} items={category.items} />)}</div></Container></section></>; }
