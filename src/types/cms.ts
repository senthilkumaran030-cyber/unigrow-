export interface OfficeLocation {
  id: string;
  city: string;
  label: string;
  address: string;
  state: string;
  country: string;
  mapQuery: string;
}

export interface SocialChannel {
  name: string;
  url: string | null;
  status: "verified" | "pending";
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  founder: {
    name: string;
    role: string;
    bio: string;
  };
  corporateGroup: {
    parentEntity: string;
    evolutionYear: number;
    exportArmName: string;
    exportArmUrl: string;
    relationshipSummary: string;
  };
  contact: {
    email: string;
    phones: string[];
    whatsappNumber: string;
    locations: OfficeLocation[];
  };
  announcementBar: {
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
  socialChannels: SocialChannel[];
  footerDescription: string;
  serviceAreas: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  iconName: string;
  heroImage: string;
  cardImage: string;
  shortDescription: string;
  introduction: string;
  detailedDescription: string[];
  coverageAreas: string[];
  benefits: string[];
  applications: string[];
  workProcess: ProcessStep[];
  faqs: FAQItem[];
  relatedServiceSlugs: string[];
  relatedProjectSlugs: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface ProductVariant {
  name: string;
  summary: string;
}

export interface ProductCategory {
  slug: string;
  title: string;
  iconName: string;
  image: string;
  shortDescription: string;
  introduction: string;
  benefits: string[];
  confirmedVariants: ProductVariant[];
  variantsNote?: string;
  applications: string[];
  usageGuidance: string[];
  relatedProductSlugs: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Gardening"
  | "Irrigation"
  | "Fountains"
  | "Maintenance";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  isTemplatePlaceholder: boolean;
  templateNotice: string;
  heroImage: string;
  galleryImages: { src: string; caption: string }[];
  summary: string;
  description: string[];
  scopeOfWork: string[];
  relatedServiceSlugs: string[];
  beforeAfterNotes: {
    hasGenuinePhotos: boolean;
    beforeLabel: string;
    afterLabel: string;
    beforeSummary: string;
    afterSummary: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export type BlogCategory =
  | "Landscaping"
  | "Gardening"
  | "Plant Care"
  | "Irrigation"
  | "Garden Maintenance"
  | "Organic Fertilizers"
  | "Horticulture"
  | "Sustainable Gardening";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  readTime: string;
  image: string;
  excerpt: string;
  introduction: string;
  sections: BlogSection[];
  relatedPostSlugs: string[];
  relatedServiceSlugs: string[];
  relatedProductSlugs: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface VerifiedTestimonial {
  id: string;
  customerName: string;
  location?: string;
  relatedService: string;
  feedback: string;
  verifiedSource?: string;
  rating?: number;
}

export interface TestimonialsConfig {
  verifiedReviews: VerifiedTestimonial[];
  placeholderNotice: {
    heading: string;
    description: string;
    note: string;
  };
}

export interface ExportCategory {
  title: string;
  description: string;
  items: string[];
}

export interface ExportsConfig {
  entityName: string;
  corporateParent: string;
  officialUrl: string;
  headline: string;
  introduction: string;
  distinctionNotice: string;
  internationalMarketsNote: string;
  categories: ExportCategory[];
}
