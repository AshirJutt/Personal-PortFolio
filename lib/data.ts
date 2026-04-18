import type { LucideIcon } from "lucide-react";
import {
  Bot,
  BriefcaseBusiness,
  ChartSpline,
  Code2,
  DatabaseZap,
  Globe,
  LayoutTemplate,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow,
  Wrench,
} from "lucide-react";

export type NavItem = { label: string; href: string };

export type ServiceCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  problem: string;
  solution: string;
  outcome: string;
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  projectType: "Concept Project" | "Client Project";
  description: string;
  category: string;
  technologies: string[];
  highlight: string;
  href: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  outcome: string;
  results: string[];
  deliverables: string[];
  liveLabel?: string;
  liveHref?: string;
  palette: { from: string; to: string };
  preview: {
    eyebrow: string;
    title: string;
    lines: string[];
    metrics: Array<{ label: string; value: string }>;
    panels: string[];
  };
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  note?: string;
};

export const siteConfig = {
  name: "Muhammad Ashir",
  brand: "Ashir Techs",
  tagline: "AI Engineer | Full-Stack Developer | Automation Specialist",
  shortTagline: "Modern AI & Web Solutions",
  email: "muhammadashirjut@gmail.com",
  whatsapp: "+92 348 8392618",
  location: "Pakistan",
  primaryCta: "Start Your Project",
  secondaryCta: "View Case Studies",
  description:
    "Muhammad Ashir builds AI systems, full-stack web products, CRM automations, and premium digital experiences for startups and growing businesses through Ashir Techs.",
  url: "https://ashirtechs.com",
  calendlyLabel: "Book a discovery call",
  calendlyHref: "https://wa.me/923488392618",
  responseTime: "Replies within 24 hours",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "AI + Automation", label: "Systems that remove repetitive work and speed up operations" },
  { value: "Full-Stack Delivery", label: "Premium websites and SaaS products built end-to-end" },
  { value: "Business-Focused", label: "Clear solutions shaped around growth, efficiency, and trust" },
];

export const heroHighlights = ["AI systems", "SaaS development", "CRM automation", "API integrations"];

export const heroCards = [
  {
    title: "Who I help",
    text: "Startups, service businesses, agencies, and growing teams that need better systems and stronger digital execution.",
  },
  {
    title: "What I build",
    text: "AI workflows, modern web applications, automation layers, and conversion-focused business websites.",
  },
  {
    title: "Why it matters",
    text: "The goal is always the same: save time, remove bottlenecks, and make your business easier to scale.",
  },
];

export const homeValuePoints = [
  {
    title: "Move faster",
    description: "Launch with a technical partner who can design, build, and ship without dragging projects through unnecessary handoffs.",
    icon: Rocket,
  },
  {
    title: "Automate the manual work",
    description: "Replace repetitive tasks with practical AI and workflow systems that reduce admin overhead and improve output quality.",
    icon: Workflow,
  },
  {
    title: "Protect budget and focus",
    description: "Build the right system once instead of spending repeatedly on scattered fixes, weak tools, and disconnected freelancers.",
    icon: ShieldCheck,
  },
  {
    title: "Scale with confidence",
    description: "Every product, website, and automation flow is structured for maintainability, performance, and future growth.",
    icon: ChartSpline,
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    title: "AI Systems & Automation",
    description:
      "Custom AI workflows that reduce repetitive work, improve response speed, and give your team more operational leverage.",
    icon: Bot,
    problem:
      "Teams lose time to repetitive admin work, slow handoffs, and inconsistent manual processes.",
    solution:
      "I design AI assistants, internal automations, and structured workflows that fit your operations instead of forcing generic tools on you.",
    outcome:
      "You save time, improve consistency, and free your team to focus on sales, delivery, and growth.",
    items: [
      "AI assistant design and implementation",
      "Internal workflow automation",
      "Prompt systems and AI operations setup",
      "Process mapping for scalable execution",
    ],
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "Modern web products built for usability, performance, and credibility from the first screen to the final deployment.",
    icon: Globe,
    problem:
      "Businesses often outgrow basic websites and need stronger digital products that can support real operations.",
    solution:
      "I build full-stack applications and high-converting business websites with clean UX, strong structure, and dependable implementation.",
    outcome:
      "You get a polished product that looks premium, works smoothly, and supports better customer experience.",
    items: [
      "Business websites and client portals",
      "Custom dashboards and internal tools",
      "Frontend architecture with modern UX",
      "Backend logic and deployment support",
    ],
  },
  {
    title: "SaaS Development",
    description:
      "Product-ready SaaS experiences that help founders validate ideas faster and present them with confidence.",
    icon: LayoutTemplate,
    problem:
      "Early-stage SaaS teams need polished product experiences but cannot afford slow execution or weak first impressions.",
    solution:
      "I help shape landing pages, product interfaces, and technical foundations that make SaaS offerings feel credible and ready to grow.",
    outcome:
      "You launch faster, communicate value more clearly, and create a stronger base for demos, sales, and onboarding.",
    items: [
      "SaaS landing pages and product marketing sites",
      "MVP interface and dashboard development",
      "User flow planning and execution",
      "Scalable front-end foundations",
    ],
  },
  {
    title: "CRM & Workflow Automation",
    description:
      "Operational systems that connect forms, lead capture, task routing, and customer workflows into one reliable process.",
    icon: DatabaseZap,
    problem:
      "Leads, tasks, and internal updates often get lost across disconnected forms, chats, spreadsheets, and dashboards.",
    solution:
      "I create CRM-connected workflows and automation layers that centralize movement from intake to follow-up.",
    outcome:
      "Your business runs with more clarity, fewer manual errors, and better visibility across the pipeline.",
    items: [
      "Lead routing and CRM workflow design",
      "Automated intake and follow-up systems",
      "Operations dashboards and status flows",
      "Internal process cleanup for growing teams",
    ],
  },
  {
    title: "API Integrations",
    description:
      "Technical integrations that make your tools talk to each other and remove friction between systems.",
    icon: Network,
    problem:
      "Valuable business data gets trapped when platforms, forms, and apps are not connected properly.",
    solution:
      "I integrate APIs and supporting logic so data moves where it should, when it should, without manual patchwork.",
    outcome:
      "You create cleaner workflows, more accurate operations, and better decision-making across the business.",
    items: [
      "Third-party platform integrations",
      "Data flow planning between business tools",
      "Webhook and automation support",
      "Custom API-driven workflows",
    ],
  },
];

export const homeServicePreview = serviceCategories.slice(0, 4);

export const differentiators = [
  {
    title: "Personal senior-level ownership",
    description: "You work directly with Muhammad Ashir, not a layered agency process where strategy and execution get diluted.",
    icon: UserRound,
  },
  {
    title: "Business-first technical decisions",
    description: "Every recommendation is filtered through ROI, delivery speed, user trust, and operational impact instead of trend chasing.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Systems that reduce friction",
    description: "The goal is not just to build something attractive. It is to remove blockers, speed up teams, and improve delivery.",
    icon: Wrench,
  },
  {
    title: "Premium execution without fluff",
    description: "Clean UI, strong structure, direct communication, and dependable implementation create a safer buying decision for clients.",
    icon: Sparkles,
  },
];

export const processSteps = [
  {
    title: "Discovery",
    description: "We define the business problem, the user journey, and what success should look like before any build starts.",
  },
  {
    title: "Planning",
    description: "I map the system, scope, stack, and priorities so the project moves with clarity instead of guesswork.",
  },
  {
    title: "Development",
    description: "Design, development, automation logic, and integration work are executed with speed and clean technical structure.",
  },
  {
    title: "Delivery",
    description: "You receive a polished outcome, a clear handoff, and a solution ready to support real business use.",
  },
];

export const projects: Project[] = [
  {
    slug: "ai-customer-support-assistant",
    title: "AI Customer Support Assistant",
    projectType: "Concept Project",
    description:
      "A multilingual support workflow concept for SaaS teams that need faster first-response handling and cleaner escalation logic.",
    category: "AI Systems",
    technologies: ["Next.js", "OpenAI API", "Node.js", "Helpdesk Integration"],
    highlight: "Designed to reduce repetitive ticket load while improving response speed and support consistency.",
    href: "/portfolio/ai-customer-support-assistant",
    summary:
      "A concept case study for a SaaS support team that needed a faster way to handle repetitive customer questions without sacrificing handoff quality.",
    problem:
      "The support team was spending too much time answering the same questions repeatedly, which slowed response times and made escalation inconsistent.",
    solution:
      "I designed an AI-assisted support system that handles common inquiries, identifies intent, and routes higher-value conversations to human agents with better context.",
    role:
      "Product strategy, AI workflow planning, interface direction, and implementation architecture.",
    outcome:
      "A support operation that feels faster, more consistent, and easier to scale as request volume grows.",
    results: [
      "Stronger first-response handling for common requests",
      "Cleaner escalation into human support when needed",
      "Lower repetitive load on the internal support team",
    ],
    deliverables: [
      "Conversation flow architecture",
      "Support assistant interface concept",
      "Escalation logic mapping",
      "Integration planning for helpdesk workflows",
    ],
    palette: { from: "from-cyan-500/20", to: "to-blue-500/10" },
    preview: {
      eyebrow: "AI support workflow",
      title: "A faster support layer for repetitive questions and clean handoffs",
      lines: [
        "Built around intent recognition and structured escalation",
        "Designed for teams that need speed without losing trust",
        "Supports multilingual customer conversations",
      ],
      metrics: [
        { label: "Primary goal", value: "Faster replies" },
        { label: "Support model", value: "AI + human" },
      ],
      panels: ["Intent detection", "Billing help", "Agent handoff"],
    },
  },
  {
    slug: "startup-landing-page",
    title: "Startup Landing Page",
    projectType: "Concept Project",
    description:
      "A conversion-focused SaaS landing page concept built to help an early-stage startup communicate value faster and book more demos.",
    category: "SaaS Development",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO Foundations"],
    highlight: "Structured to improve clarity, positioning, and demo intent for a startup offer.",
    href: "/portfolio/startup-landing-page",
    summary:
      "A concept landing page created for a startup that needed sharper messaging, a stronger first impression, and more persuasive call-to-action flow.",
    problem:
      "The startup had a promising product idea, but its existing site did not explain the value clearly enough for prospects to act quickly.",
    solution:
      "I designed a premium landing experience with clearer positioning, better section hierarchy, and stronger conversion pathways for demo booking.",
    role:
      "Conversion strategy, messaging structure, UI direction, and front-end implementation planning.",
    outcome:
      "A more credible product presentation that helps prospects understand the offer sooner and move toward a sales conversation.",
    results: [
      "Sharper value communication above the fold",
      "Better hierarchy for trust and feature storytelling",
      "More confident conversion flow toward booking a demo",
    ],
    deliverables: [
      "Landing page strategy",
      "Hero and conversion section design",
      "Feature storytelling layout",
      "Responsive front-end concept",
    ],
    palette: { from: "from-indigo-500/20", to: "to-sky-500/10" },
    preview: {
      eyebrow: "SaaS landing experience",
      title: "A premium startup page built to explain value and drive demos",
      lines: [
        "Clearer positioning for time-sensitive prospects",
        "Stronger CTA flow and section hierarchy",
        "Premium visual treatment for better first impressions",
      ],
      metrics: [
        { label: "Focus", value: "Conversions" },
        { label: "Audience", value: "Early-stage SaaS" },
      ],
      panels: ["Hero messaging", "Feature proof", "Demo CTA"],
    },
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    projectType: "Concept Project",
    description:
      "A premium storefront concept built to increase product trust, streamline purchase flow, and support growth for a modern online brand.",
    category: "Full-Stack Web Applications",
    technologies: ["Next.js", "Stripe", "CMS", "Responsive UI"],
    highlight: "Designed to improve product presentation and create a smoother buying experience.",
    href: "/portfolio/ecommerce-store",
    summary:
      "A concept e-commerce experience for a product brand that needed a cleaner storefront, more premium presentation, and better checkout flow.",
    problem:
      "The brand needed a stronger digital storefront because weak product presentation and cluttered navigation were reducing purchase confidence.",
    solution:
      "I structured a cleaner storefront with stronger product storytelling, improved collection browsing, and a more intuitive purchase journey.",
    role:
      "UX planning, storefront strategy, front-end concept design, and conversion flow direction.",
    outcome:
      "A store that feels more trustworthy, easier to browse, and better aligned with modern e-commerce expectations.",
    results: [
      "Improved product credibility through stronger visuals and hierarchy",
      "Cleaner browsing and collection flow",
      "A simpler path from discovery to checkout",
    ],
    deliverables: [
      "Storefront concept",
      "Product detail page direction",
      "Collection page structure",
      "Checkout flow planning",
    ],
    palette: { from: "from-amber-400/20", to: "to-orange-500/10" },
    preview: {
      eyebrow: "Storefront concept",
      title: "A cleaner product experience designed to increase buying confidence",
      lines: [
        "Premium product presentation for modern brands",
        "Better organization across categories and collections",
        "Smoother path into cart and checkout",
      ],
      metrics: [
        { label: "Goal", value: "Higher trust" },
        { label: "Flow", value: "Simplified" },
      ],
      panels: ["Product page", "Collections", "Checkout flow"],
    },
  },
  {
    slug: "social-media-design-pack",
    title: "Social Media Design Pack",
    projectType: "Concept Project",
    description:
      "A branded content system concept for businesses that need a more professional visual presence across campaigns and day-to-day marketing.",
    category: "Design Systems",
    technologies: ["Figma", "Adobe Photoshop", "Brand System"],
    highlight: "Created to make social content feel more consistent, premium, and easier to produce at speed.",
    href: "/portfolio/social-media-design-pack",
    summary:
      "A concept creative system for a service brand that needed faster content production without sacrificing visual quality or consistency.",
    problem:
      "The business was posting inconsistently because its design direction was fragmented and too slow to reproduce across campaigns.",
    solution:
      "I created a reusable visual system with post templates, promotional layouts, and a more consistent brand language for ongoing content.",
    role:
      "Visual direction, content system planning, template design, and brand consistency strategy.",
    outcome:
      "A faster content workflow with stronger visual consistency across key social and marketing assets.",
    results: [
      "Better brand consistency across platforms",
      "Quicker asset production for regular campaigns",
      "A more polished public-facing content presence",
    ],
    deliverables: [
      "Template system",
      "Promotional content layouts",
      "Visual style direction",
      "Thumbnail and social asset concepts",
    ],
    palette: { from: "from-fuchsia-500/20", to: "to-sky-500/10" },
    preview: {
      eyebrow: "Creative content system",
      title: "Reusable design assets for faster, more premium social output",
      lines: [
        "Built for speed without losing brand quality",
        "Sharper consistency across campaign posts",
        "Flexible enough for ongoing marketing needs",
      ],
      metrics: [
        { label: "Output style", value: "Reusable" },
        { label: "Brand feel", value: "Consistent" },
      ],
      panels: ["Promo posts", "Story layouts", "Thumbnail kit"],
    },
  },
  {
    slug: "automation-dashboard",
    title: "Automation Dashboard",
    projectType: "Concept Project",
    description:
      "An internal operations dashboard concept built to centralize intake, status visibility, and repetitive workflow execution.",
    category: "CRM & Workflow Automation",
    technologies: ["React", "Python", "API Integration", "Database Workflows"],
    highlight: "Structured to replace fragmented admin work with one more reliable operational system.",
    href: "/portfolio/automation-dashboard",
    summary:
      "A concept internal tool for a service business that needed cleaner workflow visibility and less time spent on repetitive admin tasks.",
    problem:
      "The team was juggling forms, manual updates, and data cleanup across disconnected tools, which caused delays and operational friction.",
    solution:
      "I mapped a centralized dashboard concept with intake automation, workflow stages, cleanup rules, and clearer reporting visibility.",
    role:
      "Systems planning, dashboard UX direction, workflow architecture, and automation logic strategy.",
    outcome:
      "A more reliable internal process with less manual admin work and stronger clarity across request handling.",
    results: [
      "Centralized visibility into request progress",
      "Cleaner intake and workflow management",
      "Reduced manual admin burden across the team",
    ],
    deliverables: [
      "Operations dashboard concept",
      "Workflow stage mapping",
      "Automation planning",
      "Integration and data cleanup direction",
    ],
    palette: { from: "from-teal-400/20", to: "to-blue-500/10" },
    preview: {
      eyebrow: "Operations system",
      title: "An internal workflow dashboard built to save time and reduce chaos",
      lines: [
        "Intake and request status in one place",
        "More visibility for service operations teams",
        "Automation-friendly structure for repetitive steps",
      ],
      metrics: [
        { label: "Workflow", value: "Automated" },
        { label: "Visibility", value: "Centralized" },
      ],
      panels: ["Form intake", "Status board", "Cleanup rules"],
    },
  },
  {
    slug: "business-website-redesign",
    title: "Business Website Redesign",
    projectType: "Concept Project",
    description:
      "A redesign concept for an established company that needed a stronger digital presence and a more credible first impression.",
    category: "Full-Stack Web Applications",
    technologies: ["Next.js", "Tailwind CSS", "Content Strategy", "SEO Foundations"],
    highlight: "Built to make the business feel more premium, clear, and trustworthy to decision-makers.",
    href: "/portfolio/business-website-redesign",
    summary:
      "A concept redesign for a business whose existing website looked dated and was no longer supporting the level of trust it wanted to project.",
    problem:
      "The company had a weak online first impression because the old site felt outdated, cluttered, and visually inconsistent.",
    solution:
      "I restructured the site around better hierarchy, calmer premium design, stronger section flow, and clearer service communication.",
    role:
      "Redesign strategy, content hierarchy planning, premium UI direction, and implementation planning.",
    outcome:
      "A more modern business presence that feels easier to trust and better positioned to convert serious prospects.",
    results: [
      "Stronger brand credibility at first glance",
      "Cleaner service communication for prospects",
      "A more premium and modern digital experience",
    ],
    deliverables: [
      "Homepage redesign concept",
      "Service page structure",
      "Premium UI direction",
      "SEO-aware content hierarchy",
    ],
    palette: { from: "from-blue-500/20", to: "to-slate-300/10" },
    preview: {
      eyebrow: "Redesign strategy",
      title: "A cleaner, more premium website direction for a serious business",
      lines: [
        "Sharper hierarchy for services and credibility",
        "Premium interface without unnecessary complexity",
        "Better first impression for decision-makers",
      ],
      metrics: [
        { label: "Visual shift", value: "Premium" },
        { label: "Clarity", value: "Improved" },
      ],
      panels: ["Hero layout", "Service blocks", "Trust section"],
    },
  },
];

export const featuredProjects = projects.slice(0, 3);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Muhammad thinks like a product partner, not just a developer. The work feels structured, modern, and clearly tied to business outcomes.",
    name: "Founder",
    role: "B2B SaaS",
    company: "Representative feedback format",
    note: "Sample testimonial structure for the portfolio preview.",
  },
  {
    quote:
      "What stood out was the mix of speed, communication, and systems thinking. The solution was not only cleaner, it made the team easier to operate.",
    name: "Operations Lead",
    role: "Service Business",
    company: "Representative feedback format",
    note: "Sample testimonial structure for the portfolio preview.",
  },
  {
    quote:
      "The interface looked premium, but more importantly it solved the right problems. That made the project feel like a smart business investment.",
    name: "Managing Director",
    role: "Growing Company",
    company: "Representative feedback format",
    note: "Sample testimonial structure for the portfolio preview.",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "OpenAI API",
  "Framer Motion",
  "REST APIs",
  "CMS Systems",
  "Automation Workflows",
  "Vercel",
];

export const aboutPoints = [
  {
    title: "Clear niche positioning",
    description:
      "I focus on AI systems, premium web experiences, and business automation for companies that want stronger digital execution without the complexity of a full agency stack.",
  },
  {
    title: "Built for business pain points",
    description:
      "My work is shaped around bottlenecks decision-makers actually care about: slow operations, weak online credibility, disconnected tools, and missed conversion opportunities.",
  },
  {
    title: "Quality, speed, and communication",
    description:
      "Clients need someone who can move fast without becoming messy. I prioritize clean delivery, direct updates, and practical decisions that support growth.",
  },
];

export const trustPoints = [
  "Direct communication with the person doing the work",
  "Premium execution shaped around measurable business value",
  "Strong mix of technical thinking, UX clarity, and automation strategy",
  "Structured delivery that feels reliable from first call to final handoff",
];

export const footerLinks = [
  { label: "Email", href: "mailto:" + siteConfig.email },
  { label: "WhatsApp", href: "https://wa.me/923488392618" },
  { label: "Location", href: "/contact" },
];

export const contactOptions = [
  { label: "Email", value: siteConfig.email, href: "mailto:" + siteConfig.email },
  { label: "WhatsApp", value: siteConfig.whatsapp, href: "https://wa.me/923488392618" },
  { label: "Location", value: siteConfig.location, href: "/contact" },
  { label: "Discovery Call", value: "Book via WhatsApp", href: siteConfig.calendlyHref },
];

export const inquiryGuidance = [
  "What you want to build or improve",
  "Your current bottleneck or business problem",
  "Rough timeline and budget range",
  "Any tools, systems, or platforms involved",
];

export const budgetRanges = ["Below $1,000", "$1,000 - $3,000", "$3,000 - $7,000", "$7,000+"];

export const timelineOptions = ["As soon as possible", "Within 2 weeks", "Within 1 month", "Flexible timeline"];

export const marqueeItems = [
  "AI systems",
  "Full-stack apps",
  "CRM automation",
  "SaaS landing pages",
  "Workflow integrations",
  "Premium redesigns",
  "Internal dashboards",
  "Conversion strategy",
];

export const finalCta = {
  title: "Need a developer who can think in systems, not just code?",
  text:
    "If you are building a product, fixing operational bottlenecks, or upgrading your digital presence, I can help you ship something clearer, faster, and more valuable.",
  primary: "/contact",
  secondary: "/portfolio",
};

export const pageIntro = {
  services:
    "Premium development and automation services designed to solve real business bottlenecks, not just deliver surface-level features.",
  portfolio:
    "Case studies that show how strategy, interface design, and technical execution come together to solve practical business problems.",
  about:
    "A more personal look at how Muhammad Ashir approaches AI, web development, and automation work for modern businesses.",
  contact:
    "If you need a sharper website, a smarter workflow, or a better technical system, send the project details and I will reply with the next steps.",
};

export const defaultMetadata = {
  title: siteConfig.name + " | " + siteConfig.tagline,
  description: siteConfig.description,
  keywords: [
    "AI systems developer",
    "full stack developer portfolio",
    "automation specialist",
    "CRM automation developer",
    "Next.js developer",
    "AI workflow automation",
    "SaaS developer",
    "web development Pakistan",
  ],
};

export const founderCard = {
  title: siteConfig.name,
  role: siteConfig.tagline,
  summary:
    "I help businesses build smarter systems through AI, premium web development, automation strategy, and product-minded technical execution.",
  icon: Code2,
};
