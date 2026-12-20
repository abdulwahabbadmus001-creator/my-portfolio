import type { Metadata } from "next";
import Link from "next/link";
import { personalBriefMeta } from "@/data/personal-brief";
import { getPublishedPersonalBriefs } from "@/lib/content";
import { BriefCard } from "@/components/PublicationCards";
import { ExternalLink, SectionTitle } from "@/components/Site";

const pageTitle = "Personal Brief";
const pageDescription =
  "Concise, first-person AI and technology perspectives by Wahab Badmus, including PB-001: AI Governance: A Perspective from the Builder's Desk.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/personal-brief" },
  openGraph: {
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
    url: "/personal-brief",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
  },
};

export default function PersonalBriefPage() {
  const published = getPublishedPersonalBriefs();

  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Perspectives"
        title={personalBriefMeta.title}
        description={personalBriefMeta.description}
        as="h1"
      />

      <div className="mb-16 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div className="panel p-7 sm:p-8">
          <p className="eyebrow mb-4">Source archive</p>
          <p className="muted leading-7">{personalBriefMeta.sourceNote}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <ExternalLink href={personalBriefMeta.repositoryUrl}>
              Personal-Briefs folder on GitHub
            </ExternalLink>
            <ExternalLink href={personalBriefMeta.repositoryIndexUrl}>
              Series index
            </ExternalLink>
          </div>
        </div>

        <aside className="panel p-7 sm:p-8">
          <p className="eyebrow mb-4">
            How this differs from AGP &amp; Journalism
          </p>
          <p className="muted text-sm leading-7">
            Personal Brief captures individual reflections from the intersection
            of software building and policy thinking. Formal policy studies and
            monographs live under{" "}
            <Link href="/research" className="text-link">
              Research (AGP)
            </Link>
            , and reported coverage lives under{" "}
            <Link href="/journalism" className="text-link">
              Journalism
            </Link>
            .
          </p>
        </aside>
      </div>

      <section className="section">
        <SectionTitle
          index="Published"
          title={`Briefs archive (${published.length})`}
          description="Published entries link directly to their public Markdown text."
        />

        {published.length > 0 ? (
          <div className="space-y-4">
            {published.map((brief) => (
              <BriefCard key={brief.id} brief={brief} />
            ))}
          </div>
        ) : (
          <div className="panel p-8">
            <p className="muted">
              No published briefs are currently available.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
