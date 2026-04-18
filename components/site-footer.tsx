import Link from "next/link";
import { Container } from "@/components/container";
import { footerLinks, navigation, siteConfig } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/80">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div className="space-y-4">
            <div>
              <div className="font-heading text-2xl font-semibold text-white">{siteConfig.name}</div>
              <div className="mt-1 text-sm text-slate-400">{siteConfig.brand}</div>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">{siteConfig.description}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Pages</h3>
            <div className="mt-4 flex flex-col gap-3">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Contact</h3>
            <div className="mt-4 flex flex-col gap-3">
              {footerLinks.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/8 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. Built through {siteConfig.brand} for modern digital growth.
        </div>
      </Container>
    </footer>
  );
}
