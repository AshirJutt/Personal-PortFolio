import { Bot, ChartColumnBig, LayoutDashboard, MessageSquareMore, ShoppingBag, Stars } from "lucide-react";
import type { Project } from "@/lib/data";

export function PortfolioMockup({ project }: { project: Project }) {
  switch (project.slug) {
    case "ai-customer-support-assistant":
      return <AiAssistantMockup project={project} />;
    case "startup-landing-page":
      return <StartupLandingMockup project={project} />;
    case "ecommerce-store":
      return <EcommerceMockup project={project} />;
    case "social-media-design-pack":
      return <SocialMediaMockup project={project} />;
    case "automation-dashboard":
      return <AutomationDashboardMockup project={project} />;
    case "business-website-redesign":
      return <BusinessRedesignMockup project={project} />;
    default:
      return <StartupLandingMockup project={project} />;
  }
}

function MockupShell({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/78 p-6 shadow-card">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.palette.from} ${project.palette.to}`} />
      <div className="relative space-y-5">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/85 p-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-slate-300">{project.preview.eyebrow}</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] uppercase tracking-[0.22em] text-highlight">
              Preview
            </span>
          </div>
          <div className="mt-4">{children}</div>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
          <div className="text-sm font-medium text-slate-200">Deliverables</div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {project.deliverables.slice(0, 3).map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-3 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ metric, dark = false }: { metric: { label: string; value: string }; dark?: boolean }) {
  return (
    <div className={`rounded-[24px] border border-white/10 p-4 ${dark ? "bg-slate-950/80" : "bg-white/5"}`}>
      <div className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{metric.label}</div>
      <div className="mt-2 max-w-[9rem] text-sm leading-5 text-slate-200 md:text-[15px] md:leading-6">{metric.value}</div>
    </div>
  );
}

function AiAssistantMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="grid gap-4 lg:grid-cols-[0.72fr_1fr]">
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-3 text-white">
            <Bot className="h-4 w-4 text-highlight" />
            <span className="text-sm font-medium">Support assistant</span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-highlight/15 p-3 text-sm text-slate-100">
              Hello, how can I help with billing, shipping, or account access today?
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-300">
              Customer asks about upgrading plan
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-300">
              AI explains options and flags sales handoff
            </div>
          </div>
        </div>
        <div className="grid gap-3">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-white">Escalation overview</div>
              <div className="text-xs text-slate-400">Live routing</div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {project.preview.panels.map((panel) => (
                <div key={panel} className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-300">
                  {panel}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.preview.metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} dark />
            ))}
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

function StartupLandingMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-highlight">Early Access</span>
            <Stars className="h-4 w-4 text-highlight" />
          </div>
          <div className="mt-5 max-w-md text-lg font-medium leading-7 text-slate-200 md:text-xl md:leading-8">{project.preview.title}</div>
          <div className="mt-4 max-w-lg space-y-2">
            {project.preview.lines.map((line) => (
              <div key={line} className="text-sm text-slate-300">
                {line}
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <div className="rounded-full bg-highlight px-4 py-2 text-sm font-semibold text-slate-950">Start Trial</div>
            <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">Book Demo</div>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {project.preview.panels.map((panel) => (
            <div key={panel} className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <div className="h-20 rounded-2xl bg-gradient-to-br from-highlight/25 to-transparent" />
              <div className="mt-3 text-sm text-slate-300">{panel}</div>
            </div>
          ))}
        </div>
      </div>
    </MockupShell>
  );
}

function EcommerceMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.78fr]">
        <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-white">
              <ShoppingBag className="h-4 w-4 text-highlight" />
              <span className="text-sm font-medium">Featured collection</span>
            </div>
            <span className="text-xs text-slate-400">Storefront</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/80 p-3">
                <div className="h-24 rounded-2xl bg-gradient-to-br from-white/15 to-transparent" />
                <div className="mt-3 h-3 w-3/4 rounded-full bg-white/70" />
                <div className="mt-2 h-2 w-1/2 rounded-full bg-white/20" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-[24px] border border-white/10 bg-slate-950/80 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Checkout flow</div>
            <div className="mt-4 space-y-3">
              {project.preview.panels.map((panel) => (
                <div key={panel} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-slate-300">
                  {panel}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.preview.metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

function SocialMediaMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="grid gap-3 sm:grid-cols-3">
        {project.preview.panels.map((panel, index) => (
          <div key={panel} className="rounded-[24px] border border-white/10 bg-slate-950/80 p-3">
            <div
              className={`min-h-[11.5rem] rounded-[20px] bg-gradient-to-br ${
                index === 0 ? "from-fuchsia-500/30 to-sky-500/10" : index === 1 ? "from-sky-500/30 to-transparent" : "from-white/15 to-transparent"
              } p-4`}
            >
              <div className="text-[11px] uppercase tracking-[0.2em] text-slate-200">{panel}</div>
              <div className="mt-5 max-w-[8rem] text-sm leading-5 text-slate-200">{project.preview.title}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {project.preview.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </MockupShell>
  );
}

function AutomationDashboardMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="grid gap-4 lg:grid-cols-[0.72fr_1fr]">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/80 p-4">
          <div className="flex items-center gap-3 text-white">
            <LayoutDashboard className="h-4 w-4 text-highlight" />
            <span className="text-sm font-medium">Workflow board</span>
          </div>
          <div className="mt-4 space-y-3">
            {["New intake", "Processing", "Complete"].map((item, index) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{item}</span>
                  <span className="text-highlight">{index + 4}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3 text-white">
              <ChartColumnBig className="h-4 w-4 text-highlight" />
              <span className="text-sm font-medium">Operations snapshot</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {project.preview.panels.map((panel) => (
                <div key={panel} className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-300">
                  {panel}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.preview.metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} dark />
            ))}
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

function BusinessRedesignMockup({ project }: { project: Project }) {
  return (
    <MockupShell project={project}>
      <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/80 p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-white">Redesigned homepage</div>
            <MessageSquareMore className="h-4 w-4 text-highlight" />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="max-w-sm text-lg font-medium leading-7 text-slate-200 md:text-xl md:leading-8">{project.preview.title}</div>
              <div className="mt-4 space-y-2">
                {project.preview.lines.map((line) => (
                  <div key={line} className="text-sm text-slate-300">
                    {line}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              {project.preview.panels.map((panel) => (
                <div key={panel} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
                  {panel}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.preview.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} dark />
          ))}
        </div>
      </div>
    </MockupShell>
  );
}
