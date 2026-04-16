import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { pageIntro, projects, siteConfig } from "@/lib/data";
export const metadata: Metadata = { title: `Portfolio | ${siteConfig.name}`, description: "View premium sample projects from Ashir Techs across AI, web, design, and automation." };
export default function PortfolioPage() { return <><PageHero eyebrow="Portfolio" title="Sample projects shaped around real business needs" description={pageIntro.portfolio} /><section className="py-24"><Container className="space-y-12"><SectionHeading eyebrow="Selected Work" title="Internal project case studies that open inside your portfolio" description="Each project now opens as its own premium internal showcase page, so visitors can explore the concept, process, and presentation without leaving your website." /><div className="grid gap-6 lg:grid-cols-2">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div></Container></section></>; }
