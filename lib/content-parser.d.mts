import type {
  JournalismCategory,
  JournalismRegion,
  LoadOptions,
  LoadedContent,
  PublishStatus,
  SoftwareStatus,
} from "./content-types";

export const JOURNALISM_CATEGORIES: readonly JournalismCategory[];
export const JOURNALISM_REGIONS: readonly JournalismRegion[];
export const PUBLISH_STATUSES: readonly PublishStatus[];
export const SOFTWARE_STATUSES: readonly SoftwareStatus[];

export function loadAllContent(options?: LoadOptions): LoadedContent;
