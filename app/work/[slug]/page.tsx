import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedSoftware,
  getSoftwareBySlug,
  SOFTWARE_STATUS_LABEL,
} from "@/lib/content";
import { formatDisplayDate, isValidHttpUrl } from "@/lib/links";
import { MarkdownBody } from "@/components/MarkdownBody";
import { ExternalLink, StatusBadge } from "@/components/Site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedSoftware().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getSoftwareBySlug(slug);
  if (!project) return {};

  const title = project.name;
  const description = project.shortDescription;
  const images = project.coverImage ? [{ url: project.coverImage, alt: project.name }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} | Wahab Badmus`,
      description,
      url: `/work/${project.slug}`,
      type: "article",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Wahab Badmus`,
      description,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

export default async function SoftwareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getSoftwareBySlug(slug);
  if (!project) notFound();

  const updatedLabel = formatDisplayDate(project.updatedAt) ?? project.year;
  const statusText = SOFTWARE_STATUS_LABEL[project.status];

  return (
    <div className="container-page py-20">
      <Link href="/work" className="glass-btn mb-10 inline-flex text-sm">
        ← Back to Work &amp; Projects
      </Link>

      <article className="panel p-7 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <p className="eyebrow">
            {project.id} / {project.category}
            {updatedLabel ? ` / ${updatedLabel}` : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            <StatusBadge label={statusText} />
            {project.stage && project.stage !== statusText && (
              <StatusBadge label={project.stage} />
            )}
          </div>
        </div>

        <h1 className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink">
          {project.name}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] muted">
          {project.role}
        </p>

        <p className="muted mt-6 max-w-3xl text-lg leading-8">
          {project.shortDescription}
        </p>

        {(isValidHttpUrl(project.liveUrl) || isValidHttpUrl(project.repoUrl)) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {isValidHttpUrl(project.liveUrl) && (
              <ExternalLink
                href={project.liveUrl}
                className="glass-btn glass-btn-primary"
              >
                Live Application
              </ExternalLink>
            )}
            {isValidHttpUrl(project.repoUrl) && (
              <ExternalLink href={project.repoUrl} className="glass-btn">
                Source Code
              </ExternalLink>
            )}
          </div>
        )}

        {project.coverImage && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[14px] border border-white/10 bg-[#0d1417]">
            <Image
              src={project.coverImage}
              alt={`${project.name} cover image`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        {project.built && (
          <div className="mt-10 border-t border-white/10 pt-8">
            <h2 className="eyebrow mb-3">What was built</h2>
            <p className="max-w-3xl leading-7">{project.built}</p>
          </div>
        )}

        <div className="mt-8 border-t border-white/10 pt-8">
          <h2 className="eyebrow mb-4">Technologies</h2>
          <ul className="flex flex-wrap gap-2 font-mono text-xs muted">
            {project.technologies.map((tech) => (
              <li key={tech} className="glass-chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {project.body && (
          <div className="mt-10 border-t border-white/10 pt-8">
            <MarkdownBody source={project.body} />
          </div>
        )}

        {project.screenshots.length > 0 && (
          <div className="mt-10 border-t border-white/10 pt-8">
            <h2 className="eyebrow mb-5">Screenshots</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <div
                  key={shot}
                  className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-white/10 bg-[#0d1417]"
                >
                  <Image
                    src={shot}
                    alt={`${project.name} screenshot ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
