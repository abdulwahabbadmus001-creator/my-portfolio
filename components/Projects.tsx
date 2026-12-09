'use client';

import { useState } from "react";
import type { Project, Status } from "@/data/content";

type Filter = "All" | Status;

type ProjectGridProps = {
  items: Project[];
  filters?: boolean;
};

const statuses: Filter[] = [
  "All",
  "Live",
  "Prototype",
  "In Development",
  "Paused",
  "Experiment",
];

export function ProjectGrid({ items, filters = false }: ProjectGridProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const visibleItems =
    !filters || filter === "All"
      ? items
      : items.filter((project) => project.status === filter);

  return (
    <>
      {filters && (
        <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter projects">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              aria-pressed={filter === status}
              className={`border px-3 py-2 font-mono text-xs ${
                filter === status
                  ? "border-accent text-accent"
                  : "border-[#334347] muted hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {visibleItems.map((project) => (
          <article
            key={project.slug}
            className="panel workcard flex flex-col p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="eyebrow">
                {project.kind} / {project.year}
              </p>
              <span className="pill shrink-0">{project.status}</span>
            </div>

            <h3 className="mb-3 mt-6 text-2xl tracking-tight">
              {project.name}
            </h3>
            <p className="muted leading-7">{project.summary}</p>
            <p className="mt-5 text-sm leading-6">{project.built}</p>
            <p className="muted mt-5 font-mono text-xs leading-6">
              {project.stack.join(" · ")}
            </p>

            <div className="mt-auto flex gap-5 pt-7 text-sm">
              {project.live && (
                <a
                  className="text-link"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit site ↗
                </a>
              )}
              {project.repo && (
                <a
                  className="text-link"
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Repository ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
