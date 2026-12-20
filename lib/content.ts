import { loadAllContent } from "@/lib/content-parser.mjs";
import type {
  AgpEntry,
  JournalismCategory,
  JournalismEntry,
  PersonalBriefEntry,
  PublishStatus,
  SoftwareEntry,
  SoftwareStatus,
} from "@/lib/content-types";

export type {
  AgpEntry,
  JournalismCategory,
  JournalismEntry,
  PersonalBriefEntry,
  PublishStatus,
  SoftwareEntry,
  SoftwareStatus,
};

export const SOFTWARE_STATUS_LABEL: Record<SoftwareStatus, string> = {
  live: "Live",
  "in-development": "In Development",
  learning: "Learning",
  archived: "Archived",
};

export function getPublishedJournalism(): JournalismEntry[] {
  return loadAllContent().journalism;
}

export function getPublishedPersonalBriefs(): PersonalBriefEntry[] {
  return loadAllContent().personalBrief;
}

export function getPublishedAgpPublications(): AgpEntry[] {
  return loadAllContent().agp;
}

export function getPublishedSoftware(): SoftwareEntry[] {
  return loadAllContent().software;
}

export function getSoftwareBySlug(slug: string): SoftwareEntry | undefined {
  return getPublishedSoftware().find((item) => item.slug === slug);
}
