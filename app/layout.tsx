import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { defaultMetadata, siteConfig } from "@/lib/data";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });
export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: defaultMetadata.title, description: defaultMetadata.description, keywords: ["AI solutions", "web development", "automation services", "digital agency", "Pakistan web agency", "Asher Techs"], openGraph: { title: defaultMetadata.title, description: defaultMetadata.description, siteName: siteConfig.name, type: "website" }, twitter: { card: "summary_large_image", title: defaultMetadata.title, description: defaultMetadata.description } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={`${manrope.variable} ${spaceGrotesk.variable} bg-background font-body text-foreground antialiased`}><div className="relative min-h-screen overflow-hidden bg-hero-radial"><div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:90px_90px] opacity-[0.08]" /><div className="relative flex min-h-screen flex-col"><SiteHeader /><main className="flex-1">{children}</main><SiteFooter /></div></div></body></html>; }
