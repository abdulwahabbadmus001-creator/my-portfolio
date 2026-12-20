export type PublishStatus = "draft" | "published";

export type JournalismCategory =
  | "Nigeria AI"
  | "Africa AI"
  | "Global AI & Tech"
  | "Society & Economy"
  | "Education & Labour"
  | "Governance & Policy"
  | "Accountability & Ethics";

export type JournalismRegion = "Nigeria" | "Africa" | "Global";

export type SoftwareStatus =
  | "in-development"
  | "live"
  | "learning"
  | "archived";

export type JournalismEntry = {
  id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  summary: string;
  category: JournalismCategory;
  region: JournalismRegion;
  publisher: string;
  originalUrl?: string;
  coverImage?: string;
  tags: string[];
  status: PublishStatus;
  featured: boolean;
  body: string;
  filePath: string;
};

export type PersonalBriefEntry = {
  id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  summary: string;
  topics: string[];
  originalUrl?: string;
  sourceLabel?: string;
  coverImage?: string;
  status: PublishStatus;
  featured: boolean;
  body: string;
  filePath: string;
};

export type AgpEntry = {
  id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  abstract: string;
  category: string;
  keywords: string[];
  fullTextUrl?: string;
  coverImage?: string;
  status: PublishStatus;
  featured: boolean;
  body: string;
  filePath: string;
};

export type SoftwareEntry = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  built?: string;
  category: string;
  role: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  status: SoftwareStatus;
  stage?: string;
  publishStatus: PublishStatus;
  featured: boolean;
  updatedAt?: string;
  year?: string;
  coverImage?: string;
  screenshots: string[];
  body: string;
  filePath: string;
};

export type LoadedContent = {
  journalism: JournalismEntry[];
  personalBrief: PersonalBriefEntry[];
  agp: AgpEntry[];
  software: SoftwareEntry[];
  errors: string[];
};

export type LoadOptions = {
  rootDir?: string;
  contentDir?: string;
  includeDrafts?: boolean;
  throwOnError?: boolean;
};
