import Image from "next/image";
import type {
  AgpEntry,
  JournalismEntry,
  PersonalBriefEntry,
} from "@/lib/content";
import { formatDisplayDate, isValidHttpUrl } from "@/lib/links";
import { ExternalLink, StatusBadge } from "@/components/Site";

function CardCover({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null;
  return (
    <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-[12px] border border-white/10 bg-[#0d1417]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 760px"
        className="object-cover"
      />
    </div>
  );
}

export function ResearchCard({ publication }: { publication: AgpEntry }) {
  const formattedDate = formatDisplayDate(publication.publishedAt);

  return (
    <article className="panel workcard p-6 sm:p-8">
      <CardCover src={publication.coverImage} alt={publication.title} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="eyebrow">
          {publication.id} / {publication.category}
        </p>
        {formattedDate && (
          <p className="font-mono text-xs muted">{formattedDate}</p>
        )}
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
        {publication.title}
      </h3>
      <p className="muted mt-3 max-w-3xl leading-7">{publication.abstract}</p>

      {publication.keywords.length > 0 && (
        <ul
          aria-label="Keywords"
          className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] muted"
        >
          {publication.keywords.map((keyword) => (
            <li key={keyword} className="glass-chip">
              {keyword}
            </li>
          ))}
        </ul>
      )}

      {isValidHttpUrl(publication.fullTextUrl) && (
        <div className="mt-6 text-sm">
          <ExternalLink href={publication.fullTextUrl}>
            Read full text on GitHub
          </ExternalLink>
        </div>
      )}
    </article>
  );
}

export function BriefCard({ brief }: { brief: PersonalBriefEntry }) {
  const formattedDate = formatDisplayDate(brief.publishedAt);
  const canReadExternally =
    brief.status === "published" && isValidHttpUrl(brief.originalUrl);

  return (
    <article className="panel workcard flex flex-col p-6 sm:p-8">
      <CardCover src={brief.coverImage} alt={brief.title} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="eyebrow">
          {brief.id}
          {formattedDate ? ` / ${formattedDate}` : ""}
        </p>
        <StatusBadge label="Published" />
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
        {brief.title}
      </h3>
      <p className="muted mt-3 max-w-3xl leading-7">{brief.summary}</p>

      {brief.topics.length > 0 && (
        <ul
          aria-label="Brief topics"
          className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] muted"
        >
          {brief.topics.map((topic) => (
            <li key={topic} className="glass-chip">
              {topic}
            </li>
          ))}
        </ul>
      )}

      {canReadExternally && brief.originalUrl && (
        <div className="mt-6 text-sm">
          <ExternalLink href={brief.originalUrl}>
            {brief.sourceLabel ?? `Read ${brief.id}`}
          </ExternalLink>
        </div>
      )}
    </article>
  );
}

export function JournalismCard({ article }: { article: JournalismEntry }) {
  const formattedDate = formatDisplayDate(article.publishedAt);
  const hasVerifiedUrl =
    article.status === "published" && isValidHttpUrl(article.originalUrl);

  if (!hasVerifiedUrl || !article.originalUrl) return null;

  return (
    <article className="panel workcard flex flex-col p-6 sm:p-8">
      <CardCover src={article.coverImage} alt={article.title} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="eyebrow">
          {article.publisher} / {article.category} · {article.region}
        </p>
        <StatusBadge label="Published" />
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
        {article.title}
      </h3>
      {formattedDate && (
        <p className="mt-2 font-mono text-xs muted">{formattedDate}</p>
      )}
      <p className="muted mt-3 max-w-3xl leading-7">{article.summary}</p>

      {article.tags.length > 0 && (
        <ul
          aria-label="Article tags"
          className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] muted"
        >
          {article.tags.map((tag) => (
            <li key={tag} className="glass-chip">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 text-sm">
        <ExternalLink href={article.originalUrl}>
          Read on {article.publisher}
        </ExternalLink>
      </div>
    </article>
  );
}
