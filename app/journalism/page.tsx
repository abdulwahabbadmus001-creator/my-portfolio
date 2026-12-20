import type { Metadata } from "next";
import Link from "next/link";
import { journalismMeta } from "@/data/journalism";
import { getPublishedJournalism } from "@/lib/content";
import { JournalismList } from "@/components/JournalismList";
import { SectionTitle } from "@/components/Site";

const pageTitle = "Journalism";
const pageDescription =
  "AI and technology journalism by Wahab Badmus, Investigative Tech Journalist and Head of AI Desk at Hello ICON Magazine—covering Nigeria, Africa, and global technology developments.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/journalism" },
  openGraph: {
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
    url: "/journalism",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
  },
};

export default function JournalismPage() {
  const articles = getPublishedJournalism();

  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Journalism"
        title={journalismMeta.publisher}
        description={journalismMeta.introduction}
        as="h1"
      />

      <div className="mb-16 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div className="panel p-7 sm:p-8">
          <p className="eyebrow mb-4">Editorial Role</p>
          <h2 className="text-2xl font-semibold tracking-tight">
            {journalismMeta.role}
          </h2>
          <p className="muted mt-4 leading-7">{journalismMeta.editorialNote}</p>
        </div>

        <aside className="panel p-7 sm:p-8">
          <p className="eyebrow mb-4">Distinct from other writing</p>
          <p className="muted text-sm leading-7">
            This page tracks reported journalism published through{" "}
            <span className="text-ink">{journalismMeta.publisher}</span>. For
            independent policy research, visit{" "}
            <Link href="/research" className="text-link">
              Africa &amp; Global Power
            </Link>
            . For personal essays on AI and technology, visit{" "}
            <Link href="/personal-brief" className="text-link">
              Personal Brief
            </Link>
            .
          </p>
        </aside>
      </div>

      <section className="section">
        <SectionTitle
          index="Articles"
          title={
            articles.length > 0
              ? `Published reporting (${articles.length})`
              : "Published reporting"
          }
          description="Published entries link directly to their original page on Hello ICON Magazine."
        />
        <JournalismList articles={articles} />
      </section>

      <section className="section">
        <SectionTitle
          index="Coverage"
          title="Reporting focus"
          description="Core themes across Nigeria, Africa, and global AI and technology reporting."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {journalismMeta.coverageAreas.map((area) => (
            <article key={area.title} className="panel p-6">
              <h3 className="text-lg font-semibold tracking-tight">
                {area.title}
              </h3>
              <p className="muted mt-3 text-sm leading-7">{area.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
