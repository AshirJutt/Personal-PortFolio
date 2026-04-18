import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { contactOptions, inquiryGuidance, pageIntro, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | " + siteConfig.name,
  description:
    "Contact Muhammad Ashir for AI systems, web development, SaaS, and automation projects. Replies within 24 hours.",
  keywords: ["contact developer", "hire AI developer", "automation consultant", "web developer contact"],
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s build your next project" description={pageIntro.contact} />
      <section className="overflow-x-hidden py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <ContactForm />
          <div className="min-w-0 space-y-8">
            <div className="max-w-2xl min-w-0 space-y-4">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-highlight">
                Contact Details
              </span>
              <div className="space-y-3">
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-white break-words md:text-4xl">
                  Share the project clearly and I will guide the next best step
                </h2>
                <p className="text-base leading-7 text-slate-300 break-words">
                  The stronger the project context, the faster I can recommend scope, technical direction, and what the best next move should be.
                </p>
              </div>
            </div>
            <div className="rounded-[28px] border border-highlight/15 bg-highlight/10 p-5 sm:p-6">
              <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">What to include in your inquiry</h3>
              <ul className="mt-4 space-y-3">
                {inquiryGuidance.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-200">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-highlight" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-slate-200">{siteConfig.responseTime}. If the project is time-sensitive, WhatsApp is the fastest option.</p>
            </div>
            <div className="grid gap-5">
              {contactOptions.map((item) => (
                <Link key={item.label} href={item.href} className="min-w-0 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-card transition hover:border-highlight/40 hover:bg-white/[0.08] sm:p-6">
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</div>
                  <div className="mt-3 font-heading text-xl font-semibold text-white break-words sm:text-2xl">{item.value}</div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
