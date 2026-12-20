"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { SoftwareEntry, SoftwareStatus } from "@/lib/content-types";
import { isValidHttpUrl } from "@/lib/links";
import { ExternalLink, StatusBadge } from "@/components/Site";

type Filter = "all" | SoftwareStatus;

const statusOrder: SoftwareStatus[] = [
  "live",
  "in-development",
  "learning",
  "archived",
];

const statusLabel: Record<Filter, string> = {
  all: "All",
  live: "Live",
  "in-development": "In Development",
  learning: "Learning",
  archived: "Archived",
};

type ProjectGridProps = {
  items: SoftwareEntry[];
  filters?: boolean;
};

export function ProjectGrid({ items, filters = false }: ProjectGridProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const availableStatuses: Filter[] = [
    "all",
    ...statusOrder.filter((status) =>
      items.some((project) => project.status === status),
    ),
  ];

  const visibleItems =
    !filters || filter === "all"
      ? items
      : items.filter((project) => project.status === filter);

  return (
    <>
      {filters && (
        <div
          className="mb-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by status"
        >
          {availableStatuses.map((status) => {
            const count =
              status === "all"
                ? items.length
                : items.filter((project) => project.status === status).length;

            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                aria-pressed={filter === status}
                className={
                  filter === status
                    ? "glass-filter glass-filter-active"
                    : "glass-filter"
                }
              >
                {statusLabel[status]} ({count})
              </button>
            );
          })}
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="panel p-8">
          <p className="muted">No projects match the selected status.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleItems.map((project) => (
            <article
              key={project.id}
              className="panel workcard flex flex-col overflow-hidden p-6 sm:p-8"
            >
              {project.coverImage && (
                <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-[12px] border border-white/10 bg-[#0d1417]">
                  <Image
                    src={project.coverImage}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex items-start justify-between gap-3">
                <p className="eyebrow">
                  {project.category}
                  {project.year ? ` / ${project.year}` : ""}
                </p>
                <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                  <StatusBadge label={statusLabel[project.status]} />
                  {project.stage && project.stage !== statusLabel[project.status] && (
                    <StatusBadge label={project.stage} />
                  )}
                </div>
              </div>

              <h3 className="mb-1 mt-6 text-2xl font-semibold tracking-tight">
                <Link
                  href={`/work/${project.slug}`}
                  className="hover:text-accent"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] muted">
                {project.role}
              </p>

              <p className="muted mt-4 leading-7">
                {project.shortDescription}
              </p>
              {project.built && (
                <p className="mt-4 text-sm leading-6">{project.built}</p>
              )}
              <p className="muted mt-5 font-mono text-xs leading-6">
                {project.technologies.join(" · ")}
              </p>

              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7 text-sm">
                <Link href={`/work/${project.slug}`} className="text-link">
                  Details →
                </Link>
                {isValidHttpUrl(project.liveUrl) && (
                  <ExternalLink href={project.liveUrl}>
                    Live Application
                  </ExternalLink>
                )}
                {isValidHttpUrl(project.repoUrl) && (
                  <ExternalLink href={project.repoUrl}>
                    Source Code
                  </ExternalLink>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
