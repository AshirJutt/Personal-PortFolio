import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ButtonLink({ href, children, variant = "primary", className }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" | "ghost"; className?: string; }) {
  const variants = {
    primary: "bg-highlight text-slate-950 shadow-glow hover:bg-[#7cc7ff] hover:shadow-[0_10px_24px_rgba(77,163,255,0.22)]",
    secondary: "border border-white/15 bg-white/5 text-white hover:border-highlight/50 hover:bg-white/10",
    ghost: "text-white/80 hover:text-white",
  };
  return <Link href={href} className={cn("inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300", variants[variant], className)}>{children}<ArrowRight className="h-4 w-4" /></Link>;
}
