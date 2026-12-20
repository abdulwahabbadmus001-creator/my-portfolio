"use client";

import { useState } from "react";
import { journalismCategories } from "@/data/journalism";
import type { JournalismCategory, JournalismEntry } from "@/lib/content-types";
import { JournalismCard } from "@/components/PublicationCards";

type Filter = "All" | JournalismCategory;

export function JournalismList({
  articles,
}: {
  articles: JournalismEntry[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<Filter>("All");

  const activeCategories = journalismCategories.filter((cat) =>
    articles.some((item) => item.category === cat),
  );

  const visibleArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((item) => item.category === selectedCategory);

  if (articles.length === 0) {
    return (
      <div className="panel p-7 sm:p-10">
        <p className="eyebrow mb-4">2027 Reporting Archive</p>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          No published articles yet
        </h3>
        <p className="muted mt-4 max-w-2xl leading-7">
          Verified Hello ICON Magazine articles will appear here automatically
          once published Markdown files are added to{" "}
          <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-xs text-ink">
            content/journalism/
          </code>{" "}
          with their headline, summary, date, category, and live article URL.
          Drafts remain hidden until published.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {activeCategories.length > 1 && (
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          {(["All", ...activeCategories] as Filter[]).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={
                selectedCategory === category
                  ? "glass-filter glass-filter-active"
                  : "glass-filter"
              }
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {visibleArticles.length > 0 ? (
        <div className="space-y-4">
          {visibleArticles.map((article) => (
            <JournalismCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="panel p-7">
          <p className="muted">
            No published articles in {selectedCategory} yet.
          </p>
        </div>
      )}
    </div>
  );
}
