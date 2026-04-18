import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { aboutPoints, founderCard, pageIntro, siteConfig, techStack, testimonials, trustPoints } from "@/lib/data";

export const metadata: Metadata = {
  title: "About | " + siteConfig.name,
  description:
    "Learn about Muhammad Ashir, his focus on AI systems, full-stack development, and automation, and the philosophy behind Ashir Techs.",
  keywords: ["about Muhammad Ashir", "AI engineer", "automation specialist", "full stack developer"],
};

export default function AboutPage() {
  const FounderIcon = founderCard.icon;

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A personal technical partner for businesses that need stronger systems"
        description={pageIntro.about}
      />
      <section className="py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <div className="rounded-[32px] border border-white/10 bg-slate-950/65 p-8 shadow-card">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-highlight/20 bg-highlight/10 text-highlight">
              <FounderIcon className="h-7 w-7" />
            </div>
            <div className="mt-6 space-y-3">
              <div className="font-heading text-3xl font-semibold text-white">{siteConfig.name}</div>
              <div className="text-sm uppercase tracking-[0.2em] text-slate-400">{siteConfig.tagline}</div>
              <p className="text-base leading-8 text-slate-300">
                I help startups and growing businesses build smarter digital systems through AI, premium web development,
                automation strategy, and product-minded technical execution.
              </p>
              <p className="text-base leading-8 text-slate-300">
                My focus is on solving business pain points that actually matter: slow workflows, weak digital credibility,
                disconnected tools, and unclear conversion experiences.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Location</div>
                <div className="mt-2 text-sm leading-6 text-slate-200">{siteConfig.location} with a remote-first workflow for global clients.</div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Response time</div>
                <div className="mt-2 text-sm leading-6 text-slate-200">{siteConfig.responseTime} with clear updates and direct communication.</div>
              </div>
            </div>
            <div className="mt-3 rounded-[24px] border border-highlight/15 bg-highlight/10 p-5">
              <div className="text-[11px] uppercase tracking-[0.22em] text-highlight">Working style</div>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                I keep projects lean, communicate clearly, and build with long-term business value in mind so the result feels premium and dependable from day one.
              </p>
            </div>
          </div>
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Personal Story"
              title="I build like a strategist, communicate like a partner, and deliver like someone who owns the outcome"
              description={siteConfig.brand + " is the portfolio and delivery identity behind my work, but the experience is personal: clear communication, direct ownership, and technical decisions tied to real business value."}
            />
            <div className="grid gap-5">
              {aboutPoints.map((item) => (
                <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-card">
                  <h3 className="font-heading text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[28px] border border-highlight/15 bg-highlight/10 p-6">
              <h3 className="font-heading text-2xl font-semibold text-white">What makes me different</h3>
              <ul className="mt-4 space-y-3">
                {trustPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-slate-200">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-highlight" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ButtonLink href="/contact">{siteConfig.primaryCta}</ButtonLink>
          </div>
        </Container>
      </section>
      <section className="py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-stretch">
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Tools & technologies</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {techStack.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-300">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
              <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500">How I use them</div>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                I choose tools based on performance, maintainability, and business fit so the final build is easier to manage, faster to ship, and safer to scale.
              </p>
            </div>
          </div>
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-card">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Representative feedback format</div>
            <div className="mt-4 space-y-4">
              {testimonials.slice(0, 2).map((item) => (
                <div key={item.quote} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm leading-7 text-slate-200">“{item.quote}”</p>
                  <div className="mt-3 text-sm text-slate-400">{item.name} · {item.role}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
