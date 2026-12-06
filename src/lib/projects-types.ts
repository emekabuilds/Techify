export type CategoryLabel =
  | "Websites"
  | "Mobile Applications"
  | "Graphic Design"
  | "Branding"
  | "Other Creative Projects";

export const PORTFOLIO_CATEGORIES: CategoryLabel[] = [
  "Websites",
  "Mobile Applications",
  "Graphic Design",
  "Branding",
  "Other Creative Projects",
];

export const GRAPHIC_SUBCATEGORIES = [
  "Social Media",
  "Flyers & Posters",
  "Pitch Decks",
  "Ad Creatives",
] as const;

export type GraphicSubcategory = (typeof GRAPHIC_SUBCATEGORIES)[number];

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: CategoryLabel;
  subCategory?: string | null;
  aspectRatio?: string | null;
  shortDescription: string;
  caseStudy: string;
  clientName: string | null;
  deliverables: string[];
  thumbnailUrl: string | null;
  mobileScreenshotUrl?: string | null;
  highlights?: ProjectHighlight[];
  galleryUrls: string[];
  externalUrl: string | null;
  featured: boolean;
  isPlaceholder: boolean;
}

export const PLACEHOLDER_PORTFOLIO: PortfolioProject[] = [
  // Flagship Real Website Project
  {
    id: "web-5-senses-cuisine",
    slug: "5-senses-cuisine",
    title: "5 Senses Cuisine",
    category: "Websites",
    subCategory: "Hospitality, Catering & Private Dining",
    aspectRatio: "16/9",
    shortDescription:
      "Elevated Nigerian-fusion restaurant, online takeout ordering, event catering, and ORIYA luxury private dining platform built for 5 Senses Cuisine in Dallas, Texas.",
    caseStudy:
      "5 Senses Cuisine needed an editorial, conversion-focused web platform for their authentic Nigerian breakfast, Afro-fusion takeout, full-service catering, and ORIYA luxury private dining division in Dallas–Fort Worth.\n\nWe designed and engineered a high-impact digital experience featuring live takeout menu browsing, dedicated flows for Signature Catering, À La Carte Party Pans & Trays, Signature Brunch, and private chef-led ORIYA dining experiences—paired with refined typography, rich culinary storytelling, and seamless online ordering.",
    clientName: "5 Senses Cuisine (Dallas, TX)",
    deliverables: [
      "Custom Web Design & Development",
      "Online Takeout & Menu Experience",
      "Catering, Brunch & ORIYA Private Dining Flows",
      "Responsive UI & Performance Optimization",
    ],
    thumbnailUrl: "/videos/5senses-macbook-scroll-transparent.webm",
    mobileScreenshotUrl: "/screenshots/5senses-mobile.png",
    highlights: [
      { label: "Core Flows", value: "Takeout, Catering & ORIYA" },
      { label: "Architecture", value: "Custom Next.js Platform" },
    ],
    galleryUrls: [],
    externalUrl: "https://5sensescuisine.com",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "web-finesse-touch",
    slug: "finesse-touch-catering",
    title: "Finesse Touch Catering",
    category: "Websites",
    subCategory: "E-Commerce & Hospitality",
    aspectRatio: "16/9",
    shortDescription:
      "Full-stack restaurant, online ordering, and event catering platform built for Finesse Touch Catering in Dallas, Texas.",
    caseStudy:
      "Finesse Touch Catering needed a high-credibility digital storefront for their authentic Nigerian cuisine and event catering business in Dallas, Texas.\n\nWe engineered a custom Next.js and TypeScript web platform featuring a browsable daily menu with category filtering, online cart and checkout powered by Square integration, dedicated event catering enquiry flows, verified Google reviews, storefront pickup details with an embedded map, and an internal admin dashboard for managing menu items and overrides.",
    clientName: "Finesse Touch Catering (Dallas, TX)",
    deliverables: [
      "Next.js & TypeScript Web Platform",
      "Square Catalog & Encrypted Checkout",
      "Online Menu, Cart & Catering Flows",
      "Admin Portal & Technical SEO",
    ],
    thumbnailUrl: "/videos/finesse-touch-macbook-scroll-transparent.webm",
    mobileScreenshotUrl: "/screenshots/finesse-touch-mobile.png",
    highlights: [
      { label: "Checkout", value: "Encrypted Square Payments" },
      { label: "Operations", value: "Live Menu & Admin Portal" },
    ],
    galleryUrls: [],
    externalUrl: "https://finesse-touch.vercel.app",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "web-vericalis",
    slug: "vericalis",
    title: "Vericalis",
    category: "Websites",
    subCategory: "Healthcare & Clinical Research",
    aspectRatio: "16/9",
    shortDescription:
      "Credibility-first corporate website for Vericalis, a UK clinical research site connecting sponsors, CROs, clinicians, and research participants.",
    caseStudy:
      "Vericalis, a UK clinical research site and affiliate of Bioluminux, needed a professional web presence that speaks clearly to three very different audiences: sponsors and CROs, healthcare professionals, and members of the public considering taking part in research.\n\nWe designed and built a clean, trustworthy website with dedicated pathways for each audience, a showcase of their purpose-designed research facility, clear communication of their ICH-GCP and UK regulatory commitments, and straightforward enquiry routes for discussing a study or getting involved.",
    clientName: "Vericalis Ltd (United Kingdom)",
    deliverables: [
      "Corporate Web Design & Development",
      "Audience Pathways (Sponsors, Clinicians, Participants)",
      "Research Facility Showcase",
      "Enquiry Flows & Governance Pages",
    ],
    thumbnailUrl: "/videos/vericalis-macbook-scroll-transparent.webm",
    mobileScreenshotUrl: "/screenshots/vericalis-mobile.png",
    highlights: [
      { label: "Audiences", value: "Sponsors, Clinicians & Public" },
      { label: "Standards", value: "ICH-GCP Aligned" },
    ],
    galleryUrls: [],
    externalUrl: "https://vericalis.vercel.app",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "web-rm-events",
    slug: "rm-events-experience",
    title: "RM Events Experience",
    category: "Websites",
    subCategory: "Luxury Events & Destination Planning",
    aspectRatio: "16/9",
    shortDescription:
      "Editorial luxury website for RM Events Experience, a Dallas-based destination and milestone event planning studio.",
    caseStudy:
      "RM Events Experience plans destination celebrations, milestone birthdays, weddings, reunions, and corporate experiences around the world from their base in Dallas, Texas. They needed a website that felt as considered as the events they produce.\n\nWe crafted an editorial, dark-and-cream luxury experience featuring their service pillars, the signature RM Video Book, a portfolio of celebrations, a 'Proven Across Scale' events record, the founder's story, client testimonials, 'The RM Way' journal, and a refined consultation enquiry form.",
    clientName: "RM Events Experience (Dallas, TX)",
    deliverables: [
      "Editorial Web Design & Development",
      "Portfolio & Event Case Records",
      "Testimonials & Journal Sections",
      "Consultation Enquiry Flow",
    ],
    thumbnailUrl: "/videos/rm-events-macbook-scroll-transparent.webm",
    mobileScreenshotUrl: "/screenshots/rmevents-mobile.png",
    highlights: [
      { label: "Focus", value: "Destination & Milestone Events" },
      { label: "Signature", value: "Video Book & Journal" },
    ],
    galleryUrls: [],
    externalUrl: "https://www.rmeventsexperience.com",
    featured: false,
    isPlaceholder: false,
  },

  // Featured Real Behance Projects (Branding & Graphic Design)
  {
    id: "bh-231082709",
    slug: "techify-business-card",
    title: "techify — Business Card",
    category: "Branding",
    subCategory: "Brand Collateral",
    aspectRatio: "4/5",
    shortDescription:
      "Official business card and print identity system designed for Techify Network.",
    caseStudy:
      "Print-ready business card and brand collateral created for Techify Network, featuring the signature emerald and mint identity.\n\nView the full presentation on Behance.",
    clientName: "Techify Network",
    deliverables: ["Business Card Design", "Print Specifications", "Brand Collateral"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/e5e2e7231082709.68842cd1d20cc.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/231082709/techify-Business-Card",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "bh-230274907",
    slug: "techify-graphics-design",
    title: "techify — Graphics Design",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "4/5",
    shortDescription:
      "Brand communication and social media graphics crafted for Techify Network.",
    caseStudy:
      "A collection of social media and brand communication graphics designed for Techify Network.\n\nView the full presentation on Behance.",
    clientName: "Techify Network",
    deliverables: ["Social Media Graphics", "Visual Hierarchy", "Brand Assets"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/c50dab230274907.68842df328101.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/230274907/techify-graphics-design",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "bh-205476383",
    slug: "logo-design-tech",
    title: "Logo Design | Tech",
    category: "Branding",
    subCategory: "Logo & Identity",
    aspectRatio: "1/1",
    shortDescription:
      "Modern technology brand mark and visual identity concept.",
    caseStudy:
      "Logo exploration and identity presentation for a technology brand.\n\nView the full presentation on Behance.",
    clientName: "Tech Brand",
    deliverables: ["Logo Design", "Mark Exploration", "Brand Presentation"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/7fb827205476383.684b7c5a48c1b.jpg",
    galleryUrls: [],
    externalUrl: "https://www.behance.net/gallery/205476383/Logo-Design-Tech",
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "bh-231815223",
    slug: "t20-luxury-toplagy",
    title: "t20 Luxury - Toplagy",
    category: "Graphic Design",
    subCategory: "Flyers & Posters",
    aspectRatio: "4/5",
    shortDescription:
      "Editorial luxury visual and promotional artwork for t20 Luxury - Toplagy.",
    caseStudy:
      "Promotional visual design created for t20 Luxury - Toplagy.\n\nView the full presentation on Behance.",
    clientName: "t20 Luxury",
    deliverables: ["Promotional Visual", "Typography & Layout"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/e97d69231815223.6890a012cbf93.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/231815223/t20-Luxury-Toplagy",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-230944441",
    slug: "mbs-cosmo-cocktail",
    title: "Mbs Cosmo | Cocktail",
    category: "Graphic Design",
    subCategory: "Flyers & Posters",
    aspectRatio: "4/5",
    shortDescription:
      "Beverage campaign poster and promotional visual for Mbs Cosmo.",
    caseStudy:
      "Campaign flyer and product visual designed for Mbs Cosmo Cocktail.\n\nView the full presentation on Behance.",
    clientName: "Mbs Cosmo",
    deliverables: ["Campaign Flyer", "Product Visual"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/89d02e230944441.68842d2075877.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/230944441/Mbs-Cosmo-Cocktail",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-228127257",
    slug: "banks-exchange-crypto",
    title: "Banks Exchange | Crypto",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "1/1",
    shortDescription:
      "Social media campaign design for Banks Exchange digital currency services.",
    caseStudy:
      "Social media visual design created for Banks Exchange.\n\nView the full presentation on Behance.",
    clientName: "Banks Exchange",
    deliverables: ["Social Media Design", "Campaign Graphics"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/404826228127257.68842d7ad2b7f.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/228127257/Banks-Exchange-Crypto",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-228835743",
    slug: "oms-stitches-graphics-design",
    title: "Oms stitches | graphics design",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "4/5",
    shortDescription:
      "Fashion brand social media and promotional graphics for Oms stitches.",
    caseStudy:
      "Promotional and social media graphics designed for Oms stitches.\n\nView the full presentation on Behance.",
    clientName: "Oms stitches",
    deliverables: ["Social Media Graphics", "Promotional Layout"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/470153228835743.68842e6d515d6.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/228835743/Oms-stitches-graphics-design",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-226091149",
    slug: "pastry-queens-bakery-graphics-design",
    title: "Pastry Queens Bakery | graphics design",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "4/5",
    shortDescription:
      "Visual campaign and social media graphics for Pastry Queens Bakery.",
    caseStudy:
      "Social media and promotional graphics crafted for Pastry Queens Bakery.\n\nView the full presentation on Behance.",
    clientName: "Pastry Queens Bakery",
    deliverables: ["Social Media Graphics", "Brand Visuals"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/39c23d226091149.68842e355bca4.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/226091149/Pastry-Queens-Bakery-graphics-design",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-225116023",
    slug: "social-media-design-building-materials",
    title: "Social Media Design | Building Materials",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "1/1",
    shortDescription:
      "Social media design created for a building materials business.",
    caseStudy:
      "Social media campaign graphics tailored for a building materials brand.\n\nView the full presentation on Behance.",
    clientName: "Building Materials Brand",
    deliverables: ["Social Media Design", "Ad Creative"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/b8cce5225116023.6883fa0041b70.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/225116023/Social-Media-Design-Building-Materials",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-216550373",
    slug: "social-media-design-tech-academy-2025",
    title: "Social Media Design | Tech Academy",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "4/5",
    shortDescription:
      "Educational campaign and social media visuals for a Tech Academy.",
    caseStudy:
      "Social media graphics designed to communicate tech academy programmes clearly.\n\nView the full presentation on Behance.",
    clientName: "Tech Academy",
    deliverables: ["Social Media Design", "Campaign Visuals"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/c34b23216550373.684f769b0e885.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/216550373/Social-Media-Design-Tech-Academy",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-209950513",
    slug: "social-media-designs-pastry-queens",
    title: "Social Media Designs | Pastry Queens",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "1/1",
    shortDescription:
      "Multi-post social media design series for Pastry Queens.",
    caseStudy:
      "Consistent social media post series created for Pastry Queens.\n\nView the full presentation on Behance.",
    clientName: "Pastry Queens",
    deliverables: ["Social Media Series", "Visual Templates"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/a166a6209950513.684f71942acf3.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/209950513/Social-Media-Designs-Pastry-Queens",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-209950441",
    slug: "social-media-design-restaurant",
    title: "Social Media Design | Restaurant",
    category: "Graphic Design",
    subCategory: "Ad Creatives",
    aspectRatio: "1/1",
    shortDescription:
      "Hospitality and menu promotion graphics for a restaurant brand.",
    caseStudy:
      "Social media promotional creative designed for a restaurant.\n\nView the full presentation on Behance.",
    clientName: "Restaurant Brand",
    deliverables: ["Social Media Creative", "Promotional Design"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/6fd5eb209950441.684f71d073c06.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/209950441/Social-Media-Design-Restaurant",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-209949871",
    slug: "social-media-design-tech-academy-series",
    title: "Social Media Design | Tech Academy Series",
    category: "Graphic Design",
    subCategory: "Social Media",
    aspectRatio: "4/5",
    shortDescription:
      "Social media series highlighting courses and admissions for a Tech Academy.",
    caseStudy:
      "Social media series created for Tech Academy outreach.\n\nView the full presentation on Behance.",
    clientName: "Tech Academy",
    deliverables: ["Social Media Design", "Typography System"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/ca996c209949871.684f76f648017.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/209949871/Social-Media-Design-Tech-Academy",
    featured: false,
    isPlaceholder: false,
  },
  {
    id: "bh-206797687",
    slug: "oms-stitches-business-card",
    title: "Oms stitches - Business card",
    category: "Branding",
    subCategory: "Brand Collateral",
    aspectRatio: "4/5",
    shortDescription:
      "Custom business card design for fashion label Oms stitches.",
    caseStudy:
      "Business card and print collateral designed for Oms stitches.\n\nView the full presentation on Behance.",
    clientName: "Oms stitches",
    deliverables: ["Business Card Design", "Print Collateral"],
    thumbnailUrl:
      "https://mir-s3-cdn-cf.behance.net/projects/808/1bce65206797687.68842ea9a1fca.jpg",
    galleryUrls: [],
    externalUrl:
      "https://www.behance.net/gallery/206797687/Oms-stitches-Business-card",
    featured: false,
    isPlaceholder: false,
  },
];
