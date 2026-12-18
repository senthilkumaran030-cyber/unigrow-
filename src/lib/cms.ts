import siteConfigData from "@/data/site-config.json";
import servicesData from "@/data/services.json";
import productsData from "@/data/products.json";
import projectsData from "@/data/projects.json";
import blogData from "@/data/blog.json";
import testimonialsData from "@/data/testimonials.json";
import exportsData from "@/data/exports.json";
import type {
  SiteConfig,
  ServiceItem,
  ProductCategory,
  ProjectCaseStudy,
  BlogPost,
  TestimonialsConfig,
  ExportsConfig,
} from "@/types/cms";

export const siteConfig = siteConfigData as SiteConfig;
export const services = servicesData as ServiceItem[];
export const products = productsData as ProductCategory[];
export const projects = projectsData as ProjectCaseStudy[];
export const blogPosts = blogData as BlogPost[];
export const testimonialsConfig = testimonialsData as TestimonialsConfig;
export const exportsConfig = exportsData as ExportsConfig;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}

export function getProductBySlug(slug: string): ProductCategory | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug);
}

export interface SearchResultItem {
  type: "Service" | "Product" | "Project" | "Blog";
  title: string;
  description: string;
  href: string;
  image: string;
  badge: string;
}

export function searchSiteContent(query: string): SearchResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResultItem[] = [];

  for (const s of services) {
    const haystack = `${s.title} ${s.shortDescription} ${s.introduction} ${s.coverageAreas.join(" ")}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "Service",
        title: s.title,
        description: s.shortDescription,
        href: `/services/${s.slug}`,
        image: s.cardImage,
        badge: "Service",
      });
    }
  }

  for (const p of products) {
    const variantsText = p.confirmedVariants.map((v) => `${v.name} ${v.summary}`).join(" ");
    const haystack = `${p.title} ${p.shortDescription} ${p.introduction} ${variantsText}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "Product",
        title: p.title,
        description: p.shortDescription,
        href: `/products/${p.slug}`,
        image: p.image,
        badge: "Product",
      });
    }
  }

  for (const pr of projects) {
    const haystack = `${pr.title} ${pr.category} ${pr.location} ${pr.summary} ${pr.scopeOfWork.join(" ")}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "Project",
        title: pr.title,
        description: pr.summary,
        href: `/projects/${pr.slug}`,
        image: pr.heroImage,
        badge: pr.category,
      });
    }
  }

  for (const b of blogPosts) {
    const haystack = `${b.title} ${b.category} ${b.excerpt} ${b.introduction}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: "Blog",
        title: b.title,
        description: b.excerpt,
        href: `/blog/${b.slug}`,
        image: b.image,
        badge: b.category,
      });
    }
  }

  return results;
}
