import rawArticles from "./articles.json";

export const categoryDefinitions = [
  {
    slug: "artificial-intelligence",
    label: "Artificial Intelligence",
    shortLabel: "AI",
    index: "01",
    description: "Models, infrastructure, ethics, and the systems reshaping intelligence.",
    accent: "violet",
  },
  {
    slug: "crypto-project-specific",
    label: "Crypto Project Specific",
    shortLabel: "Crypto Projects",
    index: "02",
    description: "Deep dives, product reviews, ecosystem updates, and network analysis.",
    accent: "blue",
  },
  {
    slug: "educational",
    label: "Educational",
    shortLabel: "Education",
    index: "03",
    description: "Clear explanations of the technical foundations beneath emerging systems.",
    accent: "white",
  },
  {
    slug: "news",
    label: "News",
    shortLabel: "News",
    index: "04",
    description: "Fast, contextual reporting on the events moving digital infrastructure.",
    accent: "blue",
  },
  {
    slug: "regulatory-legal",
    label: "Regulatory & Legal",
    shortLabel: "Policy",
    index: "05",
    description: "Policy, enforcement, and the legal frameworks forming around crypto.",
    accent: "white",
  },
  {
    slug: "video-scripts",
    label: "Video Scripts",
    shortLabel: "Video",
    index: "06",
    description: "Narrative scripts that turn dense technical subjects into watchable stories.",
    accent: "violet",
  },
] as const;

export type CategorySlug = (typeof categoryDefinitions)[number]["slug"];

export interface Article {
  id: string;
  category: CategorySlug;
  title: string;
  url: string;
  source: string;
  publishedAt: string | null;
  description: string | null;
  featured: boolean;
}

export const articles = rawArticles as Article[];

export const categories = categoryDefinitions.map((category) => ({
  ...category,
  count: articles.filter((article) => article.category === category.slug).length,
}));

export const sourceCount = new Set(articles.map((article) => article.source)).size;

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getArticlesByCategory(slug: CategorySlug) {
  return articles.filter((article) => article.category === slug);
}

export function formatPublishedDate(date: string | null, compact = false) {
  if (!date) return "Archive";
  return new Intl.DateTimeFormat("en-CA", {
    month: compact ? "short" : "long",
    day: compact ? undefined : "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
