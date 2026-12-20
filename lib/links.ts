/**
 * URL validation and safe date formatting helpers shared across content modules
 * and UI components.
 */

export function isValidHttpUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidExternalUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("mailto:")) {
    return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed);
  }

  return isValidHttpUrl(trimmed);
}

/**
 * Formats an ISO date string (YYYY-MM-DD or YYYY-MM) for display without
 * relying on local timezone shifts.
 */
export function formatDisplayDate(dateStr: string | undefined | null): string | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  const fullMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (fullMatch) {
    const year = Number(fullMatch[1]);
    const month = Number(fullMatch[2]) - 1;
    const day = Number(fullMatch[3]);
    const utcDate = new Date(Date.UTC(year, month, day));
    if (
      utcDate.getUTCFullYear() === year &&
      utcDate.getUTCMonth() === month &&
      utcDate.getUTCDate() === day
    ) {
      return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(utcDate);
    }
  }

  const monthMatch = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (monthMatch) {
    const year = Number(monthMatch[1]);
    const month = Number(monthMatch[2]) - 1;
    const utcDate = new Date(Date.UTC(year, month, 1));
    if (utcDate.getUTCFullYear() === year && utcDate.getUTCMonth() === month) {
      return new Intl.DateTimeFormat("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(utcDate);
    }
  }

  return trimmed;
}
