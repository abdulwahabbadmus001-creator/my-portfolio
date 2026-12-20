import type { Metadata } from "next";
import Link from "next/link";
import { agpMeta } from "@/data/research";
import { getPublishedAgpPublications } from "@/lib/content";
import { ResearchCard } from "@/components/PublicationCards";
import { ExternalLink, SectionTitle } from "@/components/Site";

const pageTitle = "Research";
const pageDescription =
  "Independent African AI governance, geopolitics, and technology policy research through Africa & Global Power—with direct links to full texts archived on GitHub.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/research" },
  openGraph: {
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
    url: "/research",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
  },
};

export default function Research() {
  const publications = getPublishedAgpPublications();

  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Research"
        title="Policy, technology & power"
        description="Africa & Global Power is my independent research initiative—distinct from my employment, journalism at Hello ICON Magazine, and Personal Brief essays."
        as="h1"
      />

      <div className="mb-16 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="eyebrow mb-4">Independent Initiative</p>
          <h2 className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">
            {agpMeta.name}
          </h2>
          <p className="muted leading-8">{agpMeta.summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <ExternalLink href={agpMeta.repositoryUrl}>
              AGP research repository
            </ExternalLink>
            <ExternalLink href={agpMeta.platformLiveUrl}>
              AGP web platform
            </ExternalLink>
          </div>
        </div>

        <aside className="panel p-7 sm:p-8">
          <p className="eyebrow mb-5">Current research question</p>
          <p className="leading-8">{agpMeta.researchQuestion}</p>
        </aside>
      </div>

      <section className="section">
        <SectionTitle
          index="Themes"
          title="Research directions"
          description="Core questions shaping ongoing policy analysis and monographs."
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agpMeta.themes.map((theme) => (
            <li key={theme} className="panel p-6 leading-7">
              {theme}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionTitle
          index="Publications"
          title={`Archived publications (${publications.length})`}
          description="Full texts are version-controlled and publicly accessible in the Africa & Global Power GitHub repository."
        />

        {publications.length > 0 ? (
          <div className="space-y-4">
            {publications.map((publication) => (
              <ResearchCard key={publication.id} publication={publication} />
            ))}
          </div>
        ) : (
          <div className="panel p-8">
            <p className="muted">No published AGP publications yet.</p>
          </div>
        )}
      </section>

      <section className="section">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <SectionTitle index="Methods" title="Research background" />
            <p className="muted max-w-3xl leading-8">{agpMeta.methods}</p>
          </div>

          <aside className="panel self-start p-7">
            <p className="eyebrow mb-4">Related writing</p>
            <p className="muted text-sm leading-7">
              For concise, first-person commentary on AI and technology outside
              formal AGP research papers, explore{" "}
              <Link href="/personal-brief" className="text-link">
                Personal Brief
              </Link>
              . For news and investigative reporting, visit{" "}
              <Link href="/journalism" className="text-link">
                Journalism
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
