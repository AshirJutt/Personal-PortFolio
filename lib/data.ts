import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Brush,
  ChartSpline,
  Code2,
  Globe,
  Layers3,
  MessageSquareText,
  Rocket,
  Settings2,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";

export type NavItem = { label: string; href: string };
export type ServiceCategory = { title: string; description: string; icon: LucideIcon; items: string[] };
export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  highlight: string;
  href: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  deliverables: string[];
  palette: { from: string; to: string };
  preview: {
    eyebrow: string;
    title: string;
    lines: string[];
    metrics: Array<{ label: string; value: string }>;
    panels: string[];
  };
};

export const siteConfig = {
  name: "Ashir Techs",
  tagline: "Modern AI & Web Solutions",
  founder: "Muhammad Asher",
  email: "muhammadashirjut@gmail.com",
  whatsapp: "+92 348 8392618",
  location: "Pakistan",
  primaryCta: "Start Your Project",
  secondaryCta: "View Services",
  description: "Ashir Techs builds modern AI systems, websites, automations, and design experiences for ambitious businesses.",
  url: "https://ashirtechs.com",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "AI + Web", label: "Integrated solutions for modern businesses" },
  { value: "Global-ready", label: "Positioned to serve startups and teams worldwide" },
  { value: "Built to scale", label: "Clean systems designed for long-term growth" },
];

export const serviceCategories: ServiceCategory[] = [
  {
    title: "AI Solutions",
    description: "Smart AI workflows and creative systems that reduce manual effort and improve output quality.",
    icon: Bot,
    items: ["AI assistant creation", "Prompt engineering", "AI content generation", "AI image generation", "AI video generation", "AI integration"],
  },
  {
    title: "Web Development",
    description: "Modern websites and product experiences built for speed, trust, and conversion.",
    icon: Globe,
    items: ["Full website creation", "E-commerce websites", "Landing pages", "Website redesign", "Frontend development", "Backend development", "Hosting & deployment"],
  },
  {
    title: "Design & Creative",
    description: "Visual systems and branded assets that make digital products feel sharper and more credible.",
    icon: Brush,
    items: ["UI/UX design", "Social media posts", "Thumbnail design", "Video editing"],
  },
  {
    title: "Automation & Technical",
    description: "Operational tooling and integrations that make repetitive work faster and more reliable.",
    icon: Workflow,
    items: ["API integration", "Python scripting", "App development", "Debugging", "Data entry", "Data cleaning", "Form automation"],
  },
];

export const differentiators = [
  { title: "AI + Web + Design combined", description: "Instead of stitching together multiple freelancers, clients work with one partner that understands the full digital stack.", icon: Layers3 },
  { title: "Modern scalable solutions", description: "Every project is planned with structure, maintainability, and future growth in mind from the start.", icon: ChartSpline },
  { title: "Clean professional execution", description: "Thoughtful UX, crisp development standards, and polished delivery create work that feels ready for serious business.", icon: ShieldCheck },
  { title: "Custom-built solutions", description: "No recycled templates. Each system is shaped around the client’s goals, operations, and audience.", icon: Wrench },
  { title: "Technical and creative balance", description: "Projects perform well technically while also feeling intentional, elegant, and brand-aligned.", icon: Sparkles },
];

export const processSteps = [
  { title: "Discovery", description: "Clarify the business goals, target audience, required features, and the right scope for the project." },
  { title: "Planning", description: "Map the structure, user experience, technical approach, and priorities before execution begins." },
  { title: "Development", description: "Build the website, automation, or AI workflow with a focus on quality, speed, and reliability." },
  { title: "Delivery", description: "Launch with confidence, share the final assets, and ensure the solution is clear and ready to use." },
];

export const projects: Project[] = [
  {
    slug: "ai-customer-support-assistant",
    title: "AI Customer Support Assistant",
    description: "A multilingual support assistant designed to answer common questions, route complex requests, and reduce support load for a growing SaaS team.",
    category: "AI Solutions",
    technologies: ["Next.js", "OpenAI API", "Node.js", "Helpdesk Integration"],
    highlight: "Reduced repetitive ticket volume with instant first-response coverage.",
    href: "/portfolio/ai-customer-support-assistant",
    summary: "A premium internal case study showing how Ashir Techs can design a support assistant that feels fast, helpful, and operationally smart for scaling product teams.",
    challenge: "The client needed a way to handle repetitive support requests without making customer service feel robotic or disconnected from the rest of the product experience.",
    solution: "Ashir Techs designed an AI assistant workflow with structured prompts, escalation logic, multilingual response handling, and a dashboard-ready support handoff model.",
    results: ["Faster first-response coverage for high-volume inquiries", "Cleaner support routing for more complex requests", "A more scalable customer service foundation"],
    deliverables: ["AI assistant conversation design", "Prompt system and fallback logic", "Support routing flow", "Modern dashboard concept"],
    palette: { from: "from-cyan-400/25", to: "to-blue-600/10" },
    preview: {
      eyebrow: "AI support flow",
      title: "Instant support triage with smart escalation",
      lines: ["Answers common questions in seconds", "Routes complex cases to human support", "Designed for multilingual customer journeys"],
      metrics: [{ label: "Response speed", value: "< 10 sec" }, { label: "Coverage", value: "24/7" }],
      panels: ["FAQ assistant", "Escalation logic", "Team handoff"],
    },
  },
  {
    slug: "startup-landing-page",
    title: "Startup Landing Page",
    description: "A launch-focused marketing site for an early-stage product with clear messaging, investor-ready presentation, and conversion-driven sections.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlight: "Sharper messaging and polished UI designed to support early traction.",
    href: "/portfolio/startup-landing-page",
    summary: "A refined startup launch page concept built to look credible on day one while staying flexible enough for quick iteration as the business grows.",
    challenge: "The startup needed a landing page that looked stronger than a basic template and could communicate product value clearly to early users, partners, and investors.",
    solution: "Ashir Techs created a bold conversion-first layout with strong typography, focused sections, visual hierarchy, and a more premium presentation across desktop and mobile.",
    results: ["Clearer positioning for an early-stage offer", "Stronger visual trust for first-time visitors", "A flexible page structure ready for growth marketing"],
    deliverables: ["Hero and messaging structure", "Conversion-focused landing page sections", "Responsive UI system", "Animation and polish direction"],
    palette: { from: "from-sky-500/25", to: "to-indigo-500/10" },
    preview: {
      eyebrow: "Launch page",
      title: "A sharper first impression for early-stage growth",
      lines: ["Strong headline and proof-led structure", "Conversion-focused sections for product launches", "Built to feel credible for users and investors"],
      metrics: [{ label: "Load style", value: "Fast" }, { label: "Layout", value: "Mobile-first" }],
      panels: ["Hero + CTA", "Benefits grid", "Social proof"],
    },
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    description: "A premium storefront concept with modern product pages, category navigation, and a mobile-first experience built for trust and speed.",
    category: "Web Development",
    technologies: ["Next.js", "Stripe", "CMS", "Tailwind CSS"],
    highlight: "Balanced product storytelling with a clean purchase path.",
    href: "/portfolio/ecommerce-store",
    summary: "A modern storefront direction that blends premium product presentation with a fast, confidence-building purchase experience.",
    challenge: "The store needed a cleaner online shopping experience that could present products with more clarity while reducing friction in the path to purchase.",
    solution: "Ashir Techs mapped a streamlined storefront concept with stronger collection browsing, more premium product storytelling, and a mobile-first checkout path.",
    results: ["Sharper product presentation across key pages", "Improved visual consistency and purchase flow", "A more scalable design foundation for future catalog growth"],
    deliverables: ["Storefront homepage concept", "Product detail experience", "Collection and navigation system", "Checkout flow direction"],
    palette: { from: "from-blue-500/20", to: "to-emerald-400/10" },
    preview: {
      eyebrow: "Storefront system",
      title: "Premium product discovery with a cleaner buying path",
      lines: ["Collection browsing built for clarity", "Product pages with stronger visual storytelling", "Checkout path shaped for confidence and speed"],
      metrics: [{ label: "Catalog feel", value: "Premium" }, { label: "Checkout", value: "Streamlined" }],
      panels: ["Featured products", "Category browse", "Checkout flow"],
    },
  },
  {
    slug: "social-media-design-pack",
    title: "Social Media Design Pack",
    description: "A reusable set of branded post templates, promotional graphics, and content visuals for a fast-growing service business.",
    category: "Design & Creative",
    technologies: ["Figma", "Adobe Photoshop", "Brand System"],
    highlight: "Improved visual consistency across campaigns and channels.",
    href: "/portfolio/social-media-design-pack",
    summary: "A creative asset system that gives a brand a cleaner, more recognizable visual presence across campaigns and everyday content.",
    challenge: "The brand had inconsistent post designs and needed a more cohesive visual direction that could be reused quickly without losing quality.",
    solution: "Ashir Techs developed a reusable social content kit with branded layouts, promotional assets, and a more consistent visual language for content output.",
    results: ["Stronger brand consistency across platforms", "Faster content production with reusable templates", "A more polished public-facing appearance"],
    deliverables: ["Social post templates", "Promotional graphics set", "Thumbnail concepts", "Visual brand direction"],
    palette: { from: "from-fuchsia-500/20", to: "to-sky-500/10" },
    preview: {
      eyebrow: "Creative asset system",
      title: "A reusable design pack for faster branded content",
      lines: ["Consistent layouts for social media campaigns", "Visual direction aligned with the brand tone", "Flexible templates for day-to-day content output"],
      metrics: [{ label: "Templates", value: "Reusable" }, { label: "Brand feel", value: "Consistent" }],
      panels: ["Promo posts", "Story layouts", "Thumbnail kit"],
    },
  },
  {
    slug: "automation-dashboard",
    title: "Automation Dashboard",
    description: "An internal operations dashboard that automated form intake, data cleanup, and status visibility for a service team handling high request volume.",
    category: "Automation & Technical",
    technologies: ["React", "Python", "API Integration", "Database Workflows"],
    highlight: "Turned fragmented manual steps into one streamlined process.",
    href: "/portfolio/automation-dashboard",
    summary: "An operations-focused case study showing how Ashir Techs can turn repetitive internal admin work into a cleaner automated system.",
    challenge: "The team was spending too much time managing forms, cleaning data manually, and tracking progress across disconnected tools.",
    solution: "Ashir Techs designed an automation dashboard concept with centralized intake, status views, cleanup rules, and a more reliable process architecture.",
    results: ["Less time spent on repetitive internal tasks", "Better visibility into workflow status", "A more dependable operational process"],
    deliverables: ["Dashboard UI concept", "Automation workflow planning", "Data cleanup logic mapping", "API integration direction"],
    palette: { from: "from-teal-400/20", to: "to-blue-500/10" },
    preview: {
      eyebrow: "Operations dashboard",
      title: "Less manual admin, more visibility across workflow steps",
      lines: ["Centralized intake and request tracking", "Data cleanup logic built into the process", "Status visibility for internal operations teams"],
      metrics: [{ label: "Workflow", value: "Automated" }, { label: "Visibility", value: "Centralized" }],
      panels: ["Form intake", "Status board", "Data cleanup"],
    },
  },
  {
    slug: "business-website-redesign",
    title: "Business Website Redesign",
    description: "A redesign for an established company that needed a stronger online presence, cleaner information architecture, and more confidence in its presentation.",
    category: "Web Development",
    technologies: ["Next.js", "SEO Foundations", "Content Strategy", "Tailwind CSS"],
    highlight: "Elevated brand credibility with a calmer, more premium digital experience.",
    href: "/portfolio/business-website-redesign",
    summary: "A redesign concept built to make an established business feel more current, premium, and trustworthy without losing clarity.",
    challenge: "The existing site felt dated, visually inconsistent, and too weak to support the level of credibility the business wanted to communicate.",
    solution: "Ashir Techs restructured the experience around cleaner content hierarchy, stronger visual rhythm, and a calmer premium interface that supports decision-making.",
    results: ["A more professional digital presence", "Improved structure for key service information", "A stronger first impression for prospective clients"],
    deliverables: ["Website redesign direction", "Page hierarchy improvements", "Premium UI refresh", "SEO-aware content structure"],
    palette: { from: "from-blue-500/20", to: "to-slate-300/10" },
    preview: {
      eyebrow: "Website redesign",
      title: "A calmer, more premium presence for an established business",
      lines: ["Improved content hierarchy across key pages", "More polished presentation for trust and clarity", "A modern interface without losing business credibility"],
      metrics: [{ label: "Brand feel", value: "Elevated" }, { label: "Structure", value: "Clearer" }],
      panels: ["New homepage", "Service layout", "Trust sections"],
    },
  },
];

export const featuredProjects = projects.slice(0, 3);
export function getProjectBySlug(slug: string) { return projects.find((project) => project.slug === slug); }
export const homeServicePreview = [
  { title: "AI Systems", text: "Assistants, content pipelines, and integrations that help businesses work faster with less friction.", icon: Bot },
  { title: "Web Experiences", text: "Websites, landing pages, and scalable frontends built to convert and communicate clearly.", icon: Code2 },
  { title: "Creative Design", text: "Interfaces and visuals that make digital products look sharp, trustworthy, and modern.", icon: MessageSquareText },
  { title: "Business Automation", text: "Technical workflows that remove repetitive tasks and tighten up internal operations.", icon: Settings2 },
];
export const aboutPoints = [
  { title: "What Ashir Techs does", description: "Ashir Techs focuses on building smart digital systems using AI, modern web technologies, automation, and creative design to help businesses grow efficiently." },
  { title: "Mission", description: "Create digital solutions that are practical, polished, and growth-oriented so clients can move faster with more confidence." },
  { title: "Work philosophy", description: "Strong communication, thoughtful execution, and a clear respect for both technical quality and business outcomes." },
];
export const trustPoints = ["Professional, modern digital delivery", "Clear communication and dependable execution", "Adaptable for startups, agencies, and growing businesses"];
export const footerLinks = [
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "WhatsApp", href: `https://wa.me/923488392618` },
  { label: "Location", href: "/contact" },
];
export const socialProof = ["Built to speak to international clients", "Focused on clarity, performance, and credibility", "Designed for businesses that need more than a basic site"];
export const heroHighlights = ["AI workflows", "Premium websites", "Automation systems", "Creative execution"];
export const contactOptions = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "WhatsApp", value: siteConfig.whatsapp, href: `https://wa.me/923488392618` },
  { label: "Location", value: siteConfig.location, href: "/contact" },
];
export const marqueeItems = ["AI assistants", "Landing pages", "Automation dashboards", "Website redesigns", "E-commerce systems", "UI/UX design", "API integrations", "Creative assets"];
export const finalCta = { title: "Let’s build your next project", text: "If you need a sharper digital presence, a custom AI workflow, or a more efficient technical system, Ashir Techs is ready to help.", primary: "/contact", secondary: "/services" };
export const pageIntro = {
  services: "Focused digital services that blend strategy, technical execution, and modern design.",
  portfolio: "A curated look at the kind of polished, high-impact projects Ashir Techs can deliver.",
  about: "A modern digital services brand built around quality execution, practical systems, and clear results.",
  contact: "Start a conversation about your website, AI system, automation workflow, or creative project.",
};
export const defaultMetadata = { title: `${siteConfig.name} | ${siteConfig.tagline}`, description: siteConfig.description };
export const founderCard = {
  title: "Muhammad Asher",
  role: "Founder, Ashir Techs",
  summary: "Muhammad Asher leads Ashir Techs with a focus on modern websites, AI-enabled systems, automation, and professional digital execution for ambitious businesses.",
  icon: Rocket,
};
