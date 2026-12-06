export type ServiceVisualType =
  | "web"
  | "mobile"
  | "graphic"
  | "branding"
  | "social"
  | "product"
  | "management";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  explanation: string;
  problemSolved: string;
  deliverables: string[];
  visualType: ServiceVisualType;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    index: "01",
    title: "Website Development",
    shortTitle: "Web Development",
    tagline: "Fast, conversion-focused web platforms built for credibility and scale.",
    explanation:
      "We design and engineer custom websites, corporate platforms, and web applications tailored to your business goals, audience, and operational workflows.",
    problemSolved:
      "Eliminates slow, generic, or outdated web presence that fails to build trust with prospective clients or convert visitors into real enquiries.",
    deliverables: [
      "Custom responsive web architecture",
      "Technical SEO & semantic structure",
      "Content management & admin dashboards",
      "Performance & Core Web Vitals optimisation",
      "Secure backend integrations & APIs",
    ],
    visualType: "web",
  },
  {
    id: "mobile-app-development",
    index: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    tagline: "Reliable iOS and Android experiences engineered for everyday usability.",
    explanation:
      "From customer-facing products to internal business tools, we build mobile applications with clean interfaces, dependable state management, and scalable backends.",
    problemSolved:
      "Solves fragmented mobile experiences and operational bottlenecks by putting a fast, intuitive product directly in your users' hands.",
    deliverables: [
      "Cross-platform iOS & Android apps",
      "API & cloud backend integration",
      "Authentication & secure data flows",
      "App Store & Play Store deployment prep",
      "Post-launch maintenance & iteration",
    ],
    visualType: "mobile",
  },
  {
    id: "graphic-design",
    index: "03",
    title: "Graphic Design",
    shortTitle: "Graphic Design",
    tagline: "Communication-first visuals that command attention across every channel.",
    explanation:
      "Design is not decoration—it is communication. We craft campaign graphics, pitch decks, print collateral, and digital assets that express your message clearly.",
    problemSolved:
      "Replaces inconsistent, forgettable visuals with cohesive, high-clarity design that makes your business look established and trustworthy.",
    deliverables: [
      "Social media & campaign graphics",
      "Corporate pitch decks & company profiles",
      "Event flyers, banners & print collateral",
      "Digital ad creatives & launch assets",
      "Editable templates for internal teams",
    ],
    visualType: "graphic",
  },
  {
    id: "branding-and-brand-identity",
    index: "04",
    title: "Branding and Brand Identity",
    shortTitle: "Brand Identity",
    tagline: "Distinctive visual systems that make your business unmistakable.",
    explanation:
      "We build complete brand identities—from strategic positioning and logo systems to typography, colour architecture, and practical brand guidelines.",
    problemSolved:
      "Addresses brand confusion and lookalike positioning by giving your company a unified, memorable identity that resonates across markets.",
    deliverables: [
      "Primary logo, wordmark & monogram suite",
      "Colour palette & typography system",
      "Brand voice & visual direction",
      "Comprehensive brand guidelines document",
      "Stationery & digital brand kit",
    ],
    visualType: "branding",
  },
  {
    id: "social-media-management",
    index: "05",
    title: "Social Media Management",
    shortTitle: "Social Media",
    tagline: "Run your business while we run your page with consistency and strategy.",
    explanation:
      "We plan, design, write, and manage your social presence so your brand stays active, relevant, and aligned with your business objectives.",
    problemSolved:
      "Frees business owners from the constant pressure of content creation, inconsistent posting, and off-brand messaging.",
    deliverables: [
      "Monthly content calendar & strategy",
      "Custom-designed posts & carousels",
      "Engaging captions & brand storytelling",
      "Page optimisation & visual revamping",
      "Consistent scheduling & audience alignment",
    ],
    visualType: "social",
  },
  {
    id: "product-design",
    index: "06",
    title: "Product Design",
    shortTitle: "Product Design",
    tagline: "User-centred UX/UI systems that turn complex workflows into clarity.",
    explanation:
      "We research user journeys, map information architecture, and design interactive prototypes and design systems ready for engineering handoff.",
    problemSolved:
      "Prevents costly engineering rework and user drop-off by validating usability, hierarchy, and flows before a single line of production code is written.",
    deliverables: [
      "User flows & information architecture",
      "Wireframes & interactive prototypes",
      "High-fidelity UI & component libraries",
      "Responsive & accessible design specs",
      "Developer-ready handoff documentation",
    ],
    visualType: "product",
  },
  {
    id: "project-management",
    index: "07",
    title: "Project Management",
    shortTitle: "Project Management",
    tagline: "Structured execution that keeps scope, timelines, and teams aligned.",
    explanation:
      "We coordinate cross-functional design and engineering workstreams, establish clear milestones, and maintain transparent communication from kickoff to launch.",
    problemSolved:
      "Eliminates missed deadlines, unclear ownership, and scope drift on multi-disciplinary digital initiatives.",
    deliverables: [
      "Project roadmap & milestone planning",
      "Sprint coordination & task tracking",
      "Stakeholder reporting & risk management",
      "Quality assurance & launch checklists",
      "Post-delivery handover & documentation",
    ],
    visualType: "management",
  },
];
