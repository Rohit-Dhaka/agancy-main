import { apiData, apiGet, apiPost } from "./api";

/* ---------- types (match the backend public API) ---------- */

export interface ImageInfo {
  url: string;
  publicId?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
}

export type ProjectState = "completed" | "in_progress" | "maintenance";

export interface ProjectCard {
  id: string;
  title: string;
  slug: string;
  eyebrow?: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  tags: string[];
  year?: number;
  projectStatus: ProjectState;
  // Missing for confidential clients
  clientName?: string;
  thumbnail?: ImageInfo;
  isFeatured: boolean;
  publishedAt?: string;
  views: number;
}

export interface ProjectDetail extends ProjectCard {
  industry?: string;
  services: string[];
  startDate?: string;
  endDate?: string;
  liveUrl?: string;
  githubUrl?: string;
  myRole?: string;

  coverImage?: ImageInfo;
  gallery: ImageInfo[];
  screenshots?: { desktop?: ImageInfo; tablet?: ImageInfo; mobile?: ImageInfo };
  demoVideo?: { url: string; publicId?: string };
  beforeAfter?: { before?: ImageInfo; after?: ImageInfo };
  architectureDiagram?: ImageInfo;

  overview?: string;
  clientOverview?: string;
  objectives: string[];
  problem?: string;
  challenges: string[];
  solution?: string;
  approach?: string;
  developmentProcess?: string;
  designProcess?: string;
  keyFeatures: { title: string; description?: string }[];
  outcome?: string;
  results: { label: string; value: string }[];
  timeline: { title: string; date?: string; description?: string }[];
  team: { name: string; role?: string }[];

  scores?: {
    performance?: number;
    seo?: number;
    accessibility?: number;
    bestPractices?: number;
    coreWebVitals?: { lcp?: string; cls?: string; inp?: string };
  };
  seo?: { metaTitle?: string; metaDescription?: string; ogImage?: ImageInfo };

  createdAt: string;
  updatedAt: string;
}

export interface FilterOption {
  name: string;
  count: number;
}

export interface PortfolioFilters {
  total: number;
  categories: FilterOption[];
  technologies: FilterOption[];
  industries: FilterOption[];
}

export type ProjectSort = "newest" | "oldest" | "title" | "featured" | "popular";

export interface ProjectsQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: string[];
  technology?: string[];
  tag?: string[];
  industry?: string;
  service?: string;
  featured?: boolean;
  sort?: ProjectSort;
}

export type ProjectResult =
  | { redirectTo: string }
  | { project: ProjectDetail; related: ProjectCard[]; next: ProjectCard | null; previous: ProjectCard | null };

/* ---------- api ---------- */

// Pages stay fresh for an hour. The backend refreshes them sooner when a project changes.
const REVALIDATE = 3600;

type ListEnvelope = {
  success: boolean;
  data: ProjectCard[];
  meta?: { page: number; limit: number; total: number };
};

export async function getProjects(query: ProjectsQuery = {}): Promise<{ items: ProjectCard[]; total: number }> {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") continue;
    if (Array.isArray(value)) {
      if (value.length > 0) params.set(key, value.join(","));
    } else {
      params.set(key, String(value));
    }
  }

  const json = await apiGet<ListEnvelope>(`/public/portfolio?${params.toString()}`, REVALIDATE);
  const items = json?.data ?? [];
  return { items, total: json?.meta?.total ?? items.length };
}

export const getFilters = () => apiData<PortfolioFilters>("/public/portfolio/filters", REVALIDATE);

// null = not found (or the API did not answer)
export const getProject = (slug: string) => apiData<ProjectResult>(`/public/portfolio/${encodeURIComponent(slug)}`, REVALIDATE);

export const getProjectSlugs = () =>
  apiData<{ projects: { slug: string; updatedAt: string; publishedAt?: string }[] }>("/public/portfolio/slugs", REVALIDATE);

// Called from the browser when a project page is opened
export function trackProjectView(slug: string) {
  return apiPost(`/public/portfolio/${encodeURIComponent(slug)}/view`, {});
}

/* ---------- helpers ---------- */

// Adds a Cloudinary transformation to an image URL, for example "c_fill,w_800,h_600,f_auto,q_auto"
export function imageUrl(url: string, transform: string): string {
  return url.replace("/upload/", `/upload/${transform}/`);
}

export const STATE_LABELS: Record<ProjectState, string> = {
  completed: "Completed",
  in_progress: "In progress",
  maintenance: "Maintenance",
};