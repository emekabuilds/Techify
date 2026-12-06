import type { ProjectCategory } from "@prisma/client";
import {
  PLACEHOLDER_PORTFOLIO,
  type CategoryLabel,
  type PortfolioProject,
} from "@/lib/projects-types";

export * from "@/lib/projects-types";

export const CATEGORY_ENUM_TO_LABEL: Record<ProjectCategory, CategoryLabel> = {
  WEBSITES: "Websites",
  MOBILE_APPLICATIONS: "Mobile Applications",
  GRAPHIC_DESIGN: "Graphic Design",
  BRANDING: "Branding",
  OTHER_CREATIVE_PROJECTS: "Other Creative Projects",
};

export const CATEGORY_LABEL_TO_ENUM: Record<CategoryLabel, ProjectCategory> = {
  Websites: "WEBSITES",
  "Mobile Applications": "MOBILE_APPLICATIONS",
  "Graphic Design": "GRAPHIC_DESIGN",
  Branding: "BRANDING",
  "Other Creative Projects": "OTHER_CREATIVE_PROJECTS",
};

export async function getPublishedProjects(): Promise<PortfolioProject[]> {
  if (!process.env.DATABASE_URL) {
    return PLACEHOLDER_PORTFOLIO;
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const rows = await prisma.project.findMany({
      where: { published: true, isPlaceholder: false },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });

    if (rows.length === 0) {
      return PLACEHOLDER_PORTFOLIO;
    }

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: CATEGORY_ENUM_TO_LABEL[row.category],
      subCategory: row.subCategory,
      aspectRatio: row.aspectRatio,
      shortDescription: row.shortDescription,
      caseStudy: row.caseStudy,
      clientName: row.clientName,
      deliverables: row.deliverables,
      thumbnailUrl: row.thumbnailUrl,
      galleryUrls: row.galleryUrls,
      externalUrl: row.externalUrl,
      featured: row.featured,
      isPlaceholder: row.isPlaceholder,
    }));
  } catch {
    return PLACEHOLDER_PORTFOLIO;
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const row = await prisma.project.findFirst({
        where: { slug, published: true, isPlaceholder: false },
      });
      if (row) {
        return {
          id: row.id,
          slug: row.slug,
          title: row.title,
          category: CATEGORY_ENUM_TO_LABEL[row.category],
          subCategory: row.subCategory,
          aspectRatio: row.aspectRatio,
          shortDescription: row.shortDescription,
          caseStudy: row.caseStudy,
          clientName: row.clientName,
          deliverables: row.deliverables,
          thumbnailUrl: row.thumbnailUrl,
          galleryUrls: row.galleryUrls,
          externalUrl: row.externalUrl,
          featured: row.featured,
          isPlaceholder: row.isPlaceholder,
        };
      }
    } catch {
      // Fall through to placeholder lookup
    }
  }

  return PLACEHOLDER_PORTFOLIO.find((p) => p.slug === slug) ?? null;
}
