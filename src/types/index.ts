export type DivisionKey = "lpg" | "appliances" | "fire-safety";

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface ServiceDivisionCard {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName: "flame" | "gauge" | "utensils" | "shield";
  division: DivisionKey;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface DetailedServiceItem {
  slug: string;
  title: string;
  summary: string;
  division: DivisionKey;
  divisionLabel: string;
  image: string;
  imageAlt: string;
  overview: string[];
  deliverables: string[];
  applications: string[];
  safetyChecks: string[];
  faqs: ServiceFaq[];
}

export interface FeatureCardItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface BentoTile {
  type: "image" | "card";
  variant?: "white" | "accent";
  title?: string;
  highlight?: string;
  caption?: string;
  image?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  divisionTag: string;
  isPlaceholder: boolean;
}

export interface TeamDivisionCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
}

export interface ProjectCase {
  id: string;
  title: string;
  sector: string;
  propertyType: string;
  division: DivisionKey;
  summary: string;
  challenge: string;
  solution: string;
  scope: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
}
