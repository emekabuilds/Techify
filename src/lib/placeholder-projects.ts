export type PlaceholderCategory =
  | "Websites"
  | "Mobile Applications"
  | "Graphic Design"
  | "Branding"
  | "Other Creative Projects";

export interface PlaceholderProject {
  slug: string;
  title: string;
  category: PlaceholderCategory;
  shortDescription: string;
  deliverables: string[];
  accentTone: "emerald" | "mint" | "ink";
  isPlaceholder: true;
}

export const PLACEHOLDER_PROJECTS: PlaceholderProject[] = [];
