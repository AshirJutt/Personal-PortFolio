import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PortfolioMockup } from "@/components/portfolio-mockup";
import { getProjectBySlug, projects, siteConfig } from "@/lib/data";

type ProjectDetailPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project | " + siteConfig.name };
  }

  return {
    title: project.title + " | " + siteConfig.name,
    description: project.summary,
    keywords: project.technologies,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <section className="pb-24 pt-20 md:pt-24">
      <Container className="space-y-10">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-7">
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-highlight">
                {project.category}
              </span>
              <span className="inline-flex rounded-full border border-highlight/15 bg-highlight/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-100">
                {project.projectType}
              </span>
            </div>
            <div className="space-y-4">
              <h1 className="max-w-4xl font-heading text-4xl font-semibold tracking-tight text-white md:text-6xl">{project.title}</h1>
              <p className="max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{project.summary}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 shadow-card">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-500">My role</div>
                <p className="mt-3 text-sm leading-7 text-slate-200">{project.role}</p>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 shadow-card">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Outcome</div>
                <p className="mt-3 text-sm leading-7 text-slate-200">{project.outcome}</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Start a Similar Project</ButtonLink>
              {project.liveHref ? (
                <ButtonLink href={project.liveHref} variant="secondary">
                  {project.liveLabel || "View Live Demo"}
                </ButtonLink>
              ) : (
                <ButtonLink href="/contact" variant="secondary">
                  Request a Walkthrough
                </ButtonLink>
              )}
            </div>
          </div>
          <PortfolioMockup project={project} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card lg:col-span-1">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Problem</div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{project.problem}</p>
          </div>
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Solution</div>
            <p className="mt-4 text-sm leading-8 text-slate-300">{project.solution}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[34px] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03] p-8 shadow-card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Results & impact</div>
                <h2 className="mt-3 font-heading text-3xl font-semibold text-white">What this project is designed to improve</h2>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-highlight transition hover:text-white">
                Build something similar
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {project.results.map((result) => (
                <div key={result} className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                  <CheckCircle2 className="h-5 w-5 text-highlight" />
                  <p className="mt-4 text-sm leading-7 text-slate-300">{result}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card">
              <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Technology stack</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card">
              <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Deliverables</div>
              <div className="mt-4 grid gap-3">
                {project.deliverables.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
