import { Container } from "@/components/container";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-white/8 py-20 md:py-24">
      <Container>
        <div className="max-w-4xl space-y-7">
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-highlight">
            {eyebrow}
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="max-w-3xl text-base leading-8 text-slate-300 md:text-lg md:leading-9">{description}</p>
        </div>
      </Container>
      <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-highlight/10 blur-2xl" />
    </section>
  );
}
