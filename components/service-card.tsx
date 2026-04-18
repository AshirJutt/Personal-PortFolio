import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  items?: string[];
  problem?: string;
  solution?: string;
  outcome?: string;
};

export function ServiceCard({
  title,
  description,
  icon: Icon,
  items,
  problem,
  solution,
  outcome,
}: ServiceCardProps) {
  return (
    <div className="group rounded-[28px] border border-white/10 bg-slate-950/65 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-highlight/40 hover:bg-slate-900/80">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-highlight/20 bg-highlight/10 text-highlight">
        <Icon className="h-6 w-6" />
      </div>
      <div className="mt-5 space-y-5">
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold text-white">{title}</h3>
          <p className="text-sm leading-7 text-slate-300">{description}</p>
        </div>
        {problem || solution || outcome ? (
          <div className="grid gap-3 text-sm text-slate-300">
            {problem ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Problem</div>
                <p className="mt-2 leading-7">{problem}</p>
              </div>
            ) : null}
            {solution ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Solution</div>
                <p className="mt-2 leading-7">{solution}</p>
              </div>
            ) : null}
            {outcome ? (
              <div className="rounded-2xl border border-highlight/15 bg-highlight/10 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-highlight">Outcome</div>
                <p className="mt-2 leading-7 text-slate-100">{outcome}</p>
              </div>
            ) : null}
          </div>
        ) : null}
        {items ? (
          <ul className="space-y-3 text-sm text-slate-300">
            {items.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-highlight" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
