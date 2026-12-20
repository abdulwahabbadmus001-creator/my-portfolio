import React from "react";
import { isValidExternalUrl } from "@/lib/links";

/**
 * Lightweight, safe React Markdown renderer (no dangerouslySetInnerHTML).
 * Supports headings (##–####), paragraphs, bullet & numbered lists,
 * blockquotes, horizontal rules, inline code, **bold**, *italic*, and links.
 */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRe =
    /(\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = match[3];
      if (isValidExternalUrl(href)) {
        const isMailto = href.startsWith("mailto:");
        nodes.push(
          <a
            key={`${keyPrefix}-link-${idx++}`}
            href={href}
            target={isMailto ? undefined : "_blank"}
            rel={isMailto ? undefined : "noopener noreferrer"}
            className="text-link"
          >
            {label}
          </a>,
        );
      } else if (match[3].startsWith("/") && !match[3].startsWith("//")) {
        nodes.push(
          <a
            key={`${keyPrefix}-ilink-${idx++}`}
            href={match[3]}
            className="text-link"
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(label);
      }
    } else if (match[4] !== undefined) {
      nodes.push(
        <code
          key={`${keyPrefix}-code-${idx++}`}
          className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.875em] text-[#d5f0e8]"
        >
          {match[4]}
        </code>,
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-ink">
          {match[5]}
        </strong>,
      );
    } else if (match[6] !== undefined) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic">
          {match[6]}
        </em>,
      );
    }

    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function MarkdownBody({ source }: { source: string }) {
  const trimmed = source.trim();
  if (!trimmed) return null;

  const lines = trimmed.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockIdx = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      blocks.push(
        <hr key={`hr-${blockIdx++}`} className="my-8 border-white/10" />,
      );
      i++;
      continue;
    }

    const headingMatch = /^(#{2,4})\s+(.*)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInline(headingMatch[2], `h-${blockIdx}`);
      if (level === 2) {
        blocks.push(
          <h2
            key={`h2-${blockIdx++}`}
            className="mb-3 mt-8 text-2xl font-semibold tracking-tight text-ink first:mt-0"
          >
            {content}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={`h3-${blockIdx++}`}
            className="mb-2 mt-6 text-xl font-semibold tracking-tight text-ink first:mt-0"
          >
            {content}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={`h4-${blockIdx++}`}
            className="eyebrow mb-2 mt-5 first:mt-0"
          >
            {content}
          </h4>,
        );
      }
      i++;
      continue;
    }

    if (/^>\s+/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s*/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s*/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${blockIdx++}`}
          className="my-5 border-l-2 border-accent/60 pl-5 italic muted leading-7"
        >
          {renderInline(quoteLines.join(" "), `bq-${blockIdx}`)}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${blockIdx++}`}
          className="my-4 list-disc space-y-2 pl-5 muted leading-7"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ul-${blockIdx}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${blockIdx++}`}
          className="my-4 list-decimal space-y-2 pl-5 muted leading-7"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ol-${blockIdx}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4}\s|[-*]\s|\d+\.\s|>\s|---+$)/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={`p-${blockIdx++}`} className="my-4 muted leading-8 first:mt-0">
        {renderInline(paraLines.join(" "), `p-${blockIdx}`)}
      </p>,
    );
  }

  return <div className="max-w-3xl">{blocks}</div>;
}
