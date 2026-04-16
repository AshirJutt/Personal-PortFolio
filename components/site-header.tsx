"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { navigation, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/70 backdrop-blur-xl"><Container><div className="flex h-20 items-center justify-between gap-6"><Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}><div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-bold text-highlight shadow-glow">AT</div><div><div className="font-heading text-lg font-semibold text-white">{siteConfig.name}</div><div className="text-xs text-slate-400">{siteConfig.tagline}</div></div></Link><nav className="hidden items-center gap-1 md:flex">{navigation.map((item) => <Link key={item.href} href={item.href} className={cn("rounded-full px-4 py-2 text-sm transition-colors", pathname === item.href ? "bg-white/10 text-white" : "text-slate-300 hover:text-white")}>{item.label}</Link>)}</nav><div className="hidden md:block"><ButtonLink href="/contact">{siteConfig.primaryCta}</ButtonLink></div><button type="button" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button></div>{open ? <div className="border-t border-white/8 py-4 md:hidden"><nav className="flex flex-col gap-2">{navigation.map((item) => <Link key={item.href} href={item.href} className={cn("rounded-2xl px-4 py-3 text-sm transition-colors", pathname === item.href ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white")} onClick={() => setOpen(false)}>{item.label}</Link>)}<ButtonLink href="/contact" className="mt-2 w-full justify-center">{siteConfig.primaryCta}</ButtonLink></nav></div> : null}</Container></header>;
}
