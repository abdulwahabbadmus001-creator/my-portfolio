import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const JOURNALISM_CATEGORIES = [
  "Nigeria AI",
  "Africa AI",
  "Global AI & Tech",
  "Society & Economy",
  "Education & Labour",
  "Governance & Policy",
  "Accountability & Ethics",
];

export const JOURNALISM_REGIONS = ["Nigeria", "Africa", "Global"];
export const PUBLISH_STATUSES = ["draft", "published"];
export const SOFTWARE_STATUSES = [
  "in-development",
  "live",
  "learning",
  "archived",
];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_IMAGE_EXT_RE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

const SOFTWARE_STATUS_ORDER = {
  live: 0,
  "in-development": 1,
  learning: 2,
  archived: 3,
};

function normalizeString(value) {
  if (value === undefined || value === null) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return String(value).trim();
}

function optionalString(value) {
  const s = normalizeString(value);
  return s.length > 0 ? s : undefined;
}

function validateIsoDate(raw, field, relPath, errors, required) {
  const value = normalizeString(raw);
  if (!value) {
    if (required) {
      errors.push(`${relPath}: missing required field "${field}" (YYYY-MM-DD or YYYY-MM).`);
    }
    return undefined;
  }

  const fullMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (fullMatch) {
    const year = Number(fullMatch[1]);
    const month = Number(fullMatch[2]) - 1;
    const day = Number(fullMatch[3]);
    const dt = new Date(Date.UTC(year, month, day));
    if (
      dt.getUTCFullYear() !== year ||
      dt.getUTCMonth() !== month ||
      dt.getUTCDate() !== day
    ) {
      errors.push(`${relPath}: invalid calendar date "${value}" in "${field}".`);
      return undefined;
    }
    return value;
  }

  const monthMatch = /^(\d{4})-(\d{2})$/.exec(value);
  if (monthMatch) {
    const month = Number(monthMatch[2]);
    if (month < 1 || month > 12) {
      errors.push(`${relPath}: invalid month in "${field}": "${value}".`);
      return undefined;
    }
    return value;
  }

  errors.push(
    `${relPath}: invalid date format "${value}" in "${field}". Use YYYY-MM-DD or YYYY-MM.`,
  );
  return undefined;
}

function validateHttpUrl(raw, field, relPath, errors, required) {
  const value = normalizeString(raw);
  if (!value) {
    if (required) {
      errors.push(
        `${relPath}: missing required URL "${field}" for published entry.`,
      );
    }
    return undefined;
  }

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      errors.push(
        `${relPath}: "${field}" must use https:// or http:// (got "${value}").`,
      );
      return undefined;
    }
    return value;
  } catch {
    errors.push(`${relPath}: invalid URL "${value}" in "${field}".`);
    return undefined;
  }
}

function validateLocalImage(raw, field, relPath, rootDir, errors) {
  const value = normalizeString(raw);
  if (!value) return undefined;

  if (
    !value.startsWith("/images/") ||
    value.includes("..") ||
    value.includes("\\") ||
    value.includes("?") ||
    value.includes("#") ||
    value.includes("\0") ||
    value.includes(":") ||
    !SAFE_IMAGE_EXT_RE.test(value)
  ) {
    errors.push(
      `${relPath}: invalid "${field}" path "${value}". Local images must be inside /images/ (e.g. /images/software/app.webp) with no "..", query strings, or backslashes.`,
    );
    return undefined;
  }

  const publicImagesRoot = path.resolve(rootDir, "public", "images");
  const resolved = path.resolve(rootDir, "public", value.slice(1));
  if (
    !resolved.startsWith(publicImagesRoot + path.sep) &&
    resolved !== publicImagesRoot
  ) {
    errors.push(
      `${relPath}: "${field}" resolves outside public/images/ ("${value}").`,
    );
    return undefined;
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    errors.push(
      `${relPath}: image file not found for "${field}" at "public${value}".`,
    );
    return undefined;
  }

  return value;
}

function validateStringArray(raw, field, relPath, errors, required) {
  if (raw === undefined || raw === null || raw === "") {
    if (required) {
      errors.push(`${relPath}: missing required list field "${field}".`);
    }
    return [];
  }

  if (!Array.isArray(raw)) {
    errors.push(`${relPath}: "${field}" must be a YAML list (array).`);
    return [];
  }

  const items = raw.map((item) => normalizeString(item)).filter(Boolean);
  if (required && items.length === 0) {
    errors.push(`${relPath}: "${field}" must contain at least one item.`);
  }
  return items;
}

function validateBoolean(raw, field, relPath, errors) {
  if (raw === undefined || raw === null || raw === "") return false;
  if (typeof raw === "boolean") return raw;
  errors.push(`${relPath}: "${field}" must be true or false.`);
  return false;
}

function requireText(data, field, relPath, errors) {
  const value = normalizeString(data[field]);
  if (!value) {
    errors.push(`${relPath}: missing required field "${field}".`);
    return "";
  }
  return value;
}

function requireSlug(data, relPath, errors) {
  const slug = requireText(data, "slug", relPath, errors);
  if (slug && !SLUG_RE.test(slug)) {
    errors.push(
      `${relPath}: invalid slug "${slug}". Use lowercase letters, numbers, and hyphens only.`,
    );
  }
  return slug;
}

function checkUnique(seenMap, key, value, label, relPath, errors) {
  if (!value) return;
  const normalized = key === "id" ? value.toLowerCase() : value;
  const existing = seenMap.get(normalized);
  if (existing) {
    errors.push(
      `${relPath}: duplicate ${label} "${value}" (already used in ${existing}).`,
    );
  } else {
    seenMap.set(normalized, relPath);
  }
}

function readMarkdownFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.toLowerCase().endsWith(".md") &&
        entry.name.toLowerCase() !== "readme.md",
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function dateSortKey(dateStr) {
  if (!dateStr) return "";
  return dateStr.length === 7 ? `${dateStr}-00` : dateStr;
}

function sortDatedDesc(a, b) {
  const da = dateSortKey(a.publishedAt);
  const db = dateSortKey(b.publishedAt);
  if (da !== db) return db.localeCompare(da);
  if (a.id !== b.id) return b.id.localeCompare(a.id);
  return a.title.localeCompare(b.title);
}

function sortSoftware(a, b) {
  const da = dateSortKey(a.updatedAt);
  const db = dateSortKey(b.updatedAt);
  if (da !== db) {
    if (!da) return 1;
    if (!db) return -1;
    return db.localeCompare(da);
  }
  const sa = SOFTWARE_STATUS_ORDER[a.status] ?? 99;
  const sb = SOFTWARE_STATUS_ORDER[b.status] ?? 99;
  if (sa !== sb) return sa - sb;
  return a.id.localeCompare(b.id);
}

function safeParseMatter(fullPath, relPath, errors) {
  const raw = fs.readFileSync(fullPath, "utf8");
  try {
    const parsed = matter(raw);
    // Prevent js-yaml from silently rolling invalid unquoted dates like 2027-02-31 to 2027-03-03
    const fmMatch = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
    if (fmMatch && parsed.data) {
      for (const field of ["publishedAt", "updatedAt"]) {
        const lineMatch = new RegExp(`^${field}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})["']?\\s*(?:#.*)?$`, "m").exec(fmMatch[1]);
        if (lineMatch) {
          parsed.data[field] = lineMatch[1];
        }
      }
    }
    return parsed;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    errors.push(`${relPath}: failed to parse YAML frontmatter (${message}).`);
    return null;
  }
}

export function loadAllContent({
  rootDir = process.cwd(),
  contentDir = path.join(rootDir, "content"),
  includeDrafts = false,
  throwOnError = true,
} = {}) {
  const errors = [];

  // 1. Journalism
  const journalism = [];
  {
    const folder = path.join(contentDir, "journalism");
    const seenIds = new Map();
    const seenSlugs = new Map();
    for (const fileName of readMarkdownFiles(folder)) {
      const fullPath = path.join(folder, fileName);
      const relPath = path.posix.join("content", "journalism", fileName);
      const parsed = safeParseMatter(fullPath, relPath, errors);
      if (!parsed) continue;
      const d = parsed.data ?? {};

      const id = requireText(d, "id", relPath, errors);
      const title = requireText(d, "title", relPath, errors);
      const slug = requireSlug(d, relPath, errors);
      const summary = requireText(d, "summary", relPath, errors);
      const status = normalizeString(d.status);
      if (!PUBLISH_STATUSES.includes(status)) {
        errors.push(
          `${relPath}: invalid "status" value "${status}". Use "draft" or "published".`,
        );
      }
      const isPublished = status === "published";

      const category = requireText(d, "category", relPath, errors);
      if (category && !JOURNALISM_CATEGORIES.includes(category)) {
        errors.push(
          `${relPath}: invalid "category" "${category}". Allowed: ${JOURNALISM_CATEGORIES.join(", ")}.`,
        );
      }

      const region = requireText(d, "region", relPath, errors);
      if (region && !JOURNALISM_REGIONS.includes(region)) {
        errors.push(
          `${relPath}: invalid "region" "${region}". Allowed: ${JOURNALISM_REGIONS.join(", ")}.`,
        );
      }

      const publisher = optionalString(d.publisher) ?? "Hello ICON Magazine";
      const publishedAt = validateIsoDate(
        d.publishedAt,
        "publishedAt",
        relPath,
        errors,
        isPublished,
      );
      const originalUrl = validateHttpUrl(
        d.originalUrl,
        "originalUrl",
        relPath,
        errors,
        isPublished,
      );
      const coverImage = validateLocalImage(
        d.coverImage,
        "coverImage",
        relPath,
        rootDir,
        errors,
      );
      const tags = validateStringArray(d.tags, "tags", relPath, errors, false);
      const featured = validateBoolean(d.featured, "featured", relPath, errors);

      checkUnique(seenIds, "id", id, "id", relPath, errors);
      checkUnique(seenSlugs, "slug", slug, "slug", relPath, errors);

      journalism.push({
        id,
        title,
        slug,
        publishedAt,
        summary,
        category,
        region,
        publisher,
        originalUrl,
        coverImage,
        tags,
        status: status === "published" ? "published" : "draft",
        featured,
        body: parsed.content.trim(),
        filePath: relPath,
      });
    }
    journalism.sort(sortDatedDesc);
  }

  // 2. Personal Brief
  const personalBrief = [];
  {
    const folder = path.join(contentDir, "personal-brief");
    const seenIds = new Map();
    const seenSlugs = new Map();
    for (const fileName of readMarkdownFiles(folder)) {
      const fullPath = path.join(folder, fileName);
      const relPath = path.posix.join("content", "personal-brief", fileName);
      const parsed = safeParseMatter(fullPath, relPath, errors);
      if (!parsed) continue;
      const d = parsed.data ?? {};

      const id = requireText(d, "id", relPath, errors);
      const title = requireText(d, "title", relPath, errors);
      const slug = requireSlug(d, relPath, errors);
      const summary = requireText(d, "summary", relPath, errors);
      const status = normalizeString(d.status);
      if (!PUBLISH_STATUSES.includes(status)) {
        errors.push(
          `${relPath}: invalid "status" value "${status}". Use "draft" or "published".`,
        );
      }
      const isPublished = status === "published";

      const publishedAt = validateIsoDate(
        d.publishedAt,
        "publishedAt",
        relPath,
        errors,
        isPublished,
      );
      const originalUrl = validateHttpUrl(
        d.originalUrl,
        "originalUrl",
        relPath,
        errors,
        isPublished,
      );
      const sourceLabel = optionalString(d.sourceLabel);
      const coverImage = validateLocalImage(
        d.coverImage,
        "coverImage",
        relPath,
        rootDir,
        errors,
      );
      const topics = validateStringArray(
        d.topics,
        "topics",
        relPath,
        errors,
        true,
      );
      const featured = validateBoolean(d.featured, "featured", relPath, errors);

      checkUnique(seenIds, "id", id, "id", relPath, errors);
      checkUnique(seenSlugs, "slug", slug, "slug", relPath, errors);

      personalBrief.push({
        id,
        title,
        slug,
        publishedAt,
        summary,
        topics,
        originalUrl,
        sourceLabel,
        coverImage,
        status: status === "published" ? "published" : "draft",
        featured,
        body: parsed.content.trim(),
        filePath: relPath,
      });
    }
    personalBrief.sort(sortDatedDesc);
  }

  // 3. Africa & Global Power (AGP)
  const agp = [];
  {
    const folder = path.join(contentDir, "agp");
    const seenIds = new Map();
    const seenSlugs = new Map();
    for (const fileName of readMarkdownFiles(folder)) {
      const fullPath = path.join(folder, fileName);
      const relPath = path.posix.join("content", "agp", fileName);
      const parsed = safeParseMatter(fullPath, relPath, errors);
      if (!parsed) continue;
      const d = parsed.data ?? {};

      const id = requireText(d, "id", relPath, errors);
      const title = requireText(d, "title", relPath, errors);
      const slug = requireSlug(d, relPath, errors);
      const abstract = requireText(d, "abstract", relPath, errors);
      const category = requireText(d, "category", relPath, errors);
      const status = normalizeString(d.status);
      if (!PUBLISH_STATUSES.includes(status)) {
        errors.push(
          `${relPath}: invalid "status" value "${status}". Use "draft" or "published".`,
        );
      }
      const isPublished = status === "published";

      const publishedAt = validateIsoDate(
        d.publishedAt,
        "publishedAt",
        relPath,
        errors,
        isPublished,
      );
      const fullTextUrl = validateHttpUrl(
        d.fullTextUrl,
        "fullTextUrl",
        relPath,
        errors,
        isPublished,
      );
      const coverImage = validateLocalImage(
        d.coverImage,
        "coverImage",
        relPath,
        rootDir,
        errors,
      );
      const keywords = validateStringArray(
        d.keywords,
        "keywords",
        relPath,
        errors,
        true,
      );
      const featured = validateBoolean(d.featured, "featured", relPath, errors);

      checkUnique(seenIds, "id", id, "id", relPath, errors);
      checkUnique(seenSlugs, "slug", slug, "slug", relPath, errors);

      agp.push({
        id,
        title,
        slug,
        publishedAt,
        abstract,
        category,
        keywords,
        fullTextUrl,
        coverImage,
        status: status === "published" ? "published" : "draft",
        featured,
        body: parsed.content.trim(),
        filePath: relPath,
      });
    }
    agp.sort(sortDatedDesc);
  }

  // 4. Software
  const software = [];
  {
    const folder = path.join(contentDir, "software");
    const seenIds = new Map();
    const seenSlugs = new Map();
    for (const fileName of readMarkdownFiles(folder)) {
      const fullPath = path.join(folder, fileName);
      const relPath = path.posix.join("content", "software", fileName);
      const parsed = safeParseMatter(fullPath, relPath, errors);
      if (!parsed) continue;
      const d = parsed.data ?? {};

      const id = requireText(d, "id", relPath, errors);
      const name = requireText(d, "name", relPath, errors);
      const slug = requireSlug(d, relPath, errors);
      const shortDescription = requireText(
        d,
        "shortDescription",
        relPath,
        errors,
      );
      const built = optionalString(d.built);
      const category = requireText(d, "category", relPath, errors);
      const role = requireText(d, "role", relPath, errors);
      const technologies = validateStringArray(
        d.technologies,
        "technologies",
        relPath,
        errors,
        true,
      );
      const repoUrl = validateHttpUrl(
        d.repoUrl,
        "repoUrl",
        relPath,
        errors,
        false,
      );
      const liveUrl = validateHttpUrl(
        d.liveUrl,
        "liveUrl",
        relPath,
        errors,
        false,
      );

      const status = normalizeString(d.status);
      if (!SOFTWARE_STATUSES.includes(status)) {
        errors.push(
          `${relPath}: invalid "status" value "${status}". Allowed: ${SOFTWARE_STATUSES.join(", ")}.`,
        );
      }

      const publishStatus = normalizeString(d.publishStatus);
      if (!PUBLISH_STATUSES.includes(publishStatus)) {
        errors.push(
          `${relPath}: invalid "publishStatus" value "${publishStatus}". Use "draft" or "published".`,
        );
      }

      const stage = optionalString(d.stage);
      const updatedAt = validateIsoDate(
        d.updatedAt,
        "updatedAt",
        relPath,
        errors,
        false,
      );
      const year =
        optionalString(d.year) ??
        (updatedAt ? updatedAt.slice(0, 4) : undefined);
      const coverImage = validateLocalImage(
        d.coverImage,
        "coverImage",
        relPath,
        rootDir,
        errors,
      );
      const rawScreenshots = validateStringArray(
        d.screenshots,
        "screenshots",
        relPath,
        errors,
        false,
      );
      const screenshots = rawScreenshots
        .map((shot, idx) =>
          validateLocalImage(
            shot,
            `screenshots[${idx}]`,
            relPath,
            rootDir,
            errors,
          ),
        )
        .filter(Boolean);
      const featured = validateBoolean(d.featured, "featured", relPath, errors);

      checkUnique(seenIds, "id", id, "id", relPath, errors);
      checkUnique(seenSlugs, "slug", slug, "slug", relPath, errors);

      software.push({
        id,
        name,
        slug,
        shortDescription,
        built,
        category,
        role,
        technologies,
        repoUrl,
        liveUrl,
        status: SOFTWARE_STATUSES.includes(status) ? status : "in-development",
        stage,
        publishStatus: publishStatus === "published" ? "published" : "draft",
        featured,
        updatedAt,
        year,
        coverImage,
        screenshots,
        body: parsed.content.trim(),
        filePath: relPath,
      });
    }
    software.sort(sortSoftware);
  }

  if (errors.length > 0 && throwOnError) {
    throw new Error(
      `Content validation failed (${errors.length} issue${errors.length === 1 ? "" : "s"}):\n- ${errors.join("\n- ")}`,
    );
  }

  return {
    journalism: includeDrafts
      ? journalism
      : journalism.filter((item) => item.status === "published"),
    personalBrief: includeDrafts
      ? personalBrief
      : personalBrief.filter((item) => item.status === "published"),
    agp: includeDrafts
      ? agp
      : agp.filter((item) => item.status === "published"),
    software: includeDrafts
      ? software
      : software.filter((item) => item.publishStatus === "published"),
    errors,
  };
}
