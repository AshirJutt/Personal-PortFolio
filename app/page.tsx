import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { ProcessGrid } from "@/components/process-grid";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import {
  defaultMetadata,
  differentiators,
  featuredProjects,
  finalCta,
  heroCards,
  heroHighlights,
  homeServicePreview,
  homeValuePoints,
  marqueeItems,
  siteConfig,
  stats,
  testimonials,
} from "@/lib/data";

export const metadata: Metadata = {
  title: defaultMetadata.title,
  description: defaultMetadata.description,
  keywords: defaultMetadata.keywords,
};

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-8 md:py-10 lg:py-6">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1.18fr_0.82fr] xl:gap-10">
            <div className="space-y-5 lg:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                <Sparkles className="h-4 w-4 text-highlight" />
                {siteConfig.brand}
              </div>
              <div className="space-y-4">
                <div className="text-sm uppercase tracking-[0.23em] text-slate-400">{siteConfig.tagline}</div>
                <h1 className="max-w-5xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl xl:text-[3.95rem] xl:leading-[1.02]">
                  I build AI systems and modern web products that help businesses scale faster.
                </h1>
                <p className="max-w-3xl text-base leading-7 text-slate-200 md:text-lg md:leading-8">
                  I work with startups, agencies, and growing businesses that need stronger digital products, better automations,
                  and cleaner technical execution.
                </p>
                <p className="max-w-3xl text-sm leading-6 text-slate-300 md:text-[15px] md:leading-7">
                  Through {siteConfig.brand}, I design and develop AI workflows, SaaS interfaces, full-stack applications, and
                  workflow automation that save time, improve delivery, and build trust with your clients.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="/contact">{siteConfig.primaryCta}</ButtonLink>
                <ButtonLink href="/portfolio" variant="secondary">
                  {siteConfig.secondaryCta}
                </ButtonLink>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {heroHighlights.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:max-w-md xl:max-w-lg">
              <div className="absolute -left-6 top-8 hidden h-20 w-20 rounded-full bg-highlight/12 blur-2xl lg:block" />
              <div className="absolute -right-6 bottom-10 hidden h-24 w-24 rounded-full bg-cyan-300/8 blur-2xl lg:block" />
              <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/72 p-4 shadow-card md:p-5 xl:p-5">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-highlight to-transparent" />
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {heroCards.map((card) => (
                    <div key={card.title} className="rounded-[26px] border border-white/10 bg-white/5 p-4">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500">{card.title}</div>
                      <p className="mt-3 text-sm leading-6 text-slate-200">{card.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-[26px] border border-highlight/15 bg-highlight/10 p-4 md:p-5">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-highlight">Why clients hire me</div>
                  <ul className="mt-3 grid gap-2 lg:grid-cols-1 xl:grid-cols-1">
                    {[
                      "Direct communication with the person doing the work",
                      "Business-focused solutions, not random technical overbuild",
                      "Premium execution shaped around speed and clarity",
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-100">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/8 py-5">
        <Container>
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="font-heading text-lg font-semibold text-white md:text-xl">{stat.value}</div>
                <p className="mt-2 text-xs leading-5 text-slate-400 md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="overflow-hidden border-y border-white/8 py-4">
        <div className="whitespace-nowrap text-sm uppercase tracking-[0.32em] text-slate-500">
          <div className="flex min-w-max gap-8 px-6">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={item + index}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <Container className="space-y-14">
          <SectionHeading
            eyebrow="What I Build"
            title="Premium systems for businesses that want speed, clarity, and scale"
            description="I combine technical execution, product thinking, and conversion-focused design to help businesses solve real bottlenecks instead of stacking more tools on top of the problem."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {homeServicePreview.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                items={service.items}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Why Choose Me"
            title="A personal technical partner focused on business outcomes"
            description="The work is built to help you move faster, automate operations, protect budget, and create a stronger digital presence without the friction of a bloated agency process."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {homeValuePoints.map((item) => (
              <ServiceCard key={item.title} title={item.title} description={item.description} icon={item.icon} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Why Clients Stay"
            title="Premium execution with strategic thinking behind every decision"
            description="Strong development is only useful when it also improves trust, efficiency, and clarity for the business using it."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {differentiators.map((item) => (
              <ServiceCard key={item.title} title={item.title} description={item.description} icon={item.icon} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="space-y-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Case Studies"
              title="Selected work built around conversion, clarity, and operational impact"
              description="These concept projects are presented like real case studies so decision-makers can understand how I think, what I build, and how the work connects to business outcomes."
            />
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-highlight transition hover:text-white">
              Browse all case studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Trust & Credibility"
            title="Structured to feel safe for serious clients to hire"
            description="From communication to system design, the goal is to reduce decision risk and make the project feel like a smart business move."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.quote} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-card">
                <p className="text-sm leading-7 text-slate-200">“{item.quote}”</p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="font-heading text-lg font-semibold text-white">{item.name}</div>
                  <div className="text-sm text-slate-400">{item.role}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">{item.company}</div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28">
        <Container className="space-y-14">
          <SectionHeading
            eyebrow="Process"
            title="A straightforward workflow from idea to delivery"
            description="The process is designed to move quickly, reduce confusion, and keep technical decisions connected to business priorities."
          />
          <ProcessGrid />
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-highlight/14 via-slate-950/84 to-slate-950 p-8 shadow-card md:p-12">
            <div className="absolute -left-10 top-0 hidden h-28 w-28 rounded-full bg-highlight/12 blur-2xl lg:block" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-5">
                <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-highlight">
                  Start Something Strong
                </span>
                <h2 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  {finalCta.title}
                </h2>
                <p className="max-w-2xl text-base leading-8 text-slate-200">{finalCta.text}</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-start">
                <ButtonLink href={finalCta.primary}>{siteConfig.primaryCta}</ButtonLink>
                <ButtonLink href={finalCta.secondary} variant="secondary">
                  {siteConfig.secondaryCta}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
