import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-[30px] border border-white/10 bg-slate-950/65 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-highlight/40 hover:bg-slate-900/80">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-highlight">
            {project.category}
          </span>
          <span className="rounded-full border border-highlight/15 bg-highlight/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100">
            {project.projectType}
          </span>
        </div>
        <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-highlight" />
      </div>
      <div className="mt-6 space-y-4">
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold text-white">{project.title}</h3>
          <p className="text-sm leading-7 text-slate-300">{project.description}</p>
        </div>
        <div className="grid gap-3 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Problem</div>
            <p className="mt-2 leading-7">{project.problem}</p>
          </div>
          <div className="rounded-2xl border border-highlight/15 bg-highlight/10 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-highlight">Outcome</div>
            <p className="mt-2 leading-7 text-slate-100">{project.outcome}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              {tech}
            </span>
          ))}
        </div>
        <Link href={project.href} className="inline-flex items-center gap-2 text-sm font-semibold text-highlight transition hover:text-white">
          View Case Study
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
