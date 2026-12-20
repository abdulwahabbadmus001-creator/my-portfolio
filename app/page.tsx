import Image from "next/image";
import Link from "next/link";

import { experience, identity, learning } from "@/data/content";
import { journalismMeta } from "@/data/journalism";
import { agpMeta } from "@/data/research";
import {
  getPublishedAgpPublications,
  getPublishedJournalism,
  getPublishedPersonalBriefs,
  getPublishedSoftware,
} from "@/lib/content";

import {
  BriefCard,
  JournalismCard,
  ResearchCard,
} from "@/components/PublicationCards";
import { ProjectGrid } from "@/components/Projects";
import { ExternalLink, SectionTitle } from "@/components/Site";

export default function Home() {
  const allSoftware = getPublishedSoftware();
  const featuredSoftware = allSoftware.filter((project) => project.featured);
  const allAgp = getPublishedAgpPublications();
  const featuredAgp = allAgp.filter((pub) => pub.featured);
  const allBriefs = getPublishedPersonalBriefs();
  const featuredBriefs =
    allBriefs.filter((brief) => brief.featured).length > 0
      ? allBriefs.filter((brief) => brief.featured).slice(0, 2)
      : allBriefs.slice(0, 1);
  const allJournalism = getPublishedJournalism();
  const featuredJournalism =
    allJournalism.filter((article) => article.featured).length > 0
      ? allJournalism.filter((article) => article.featured).slice(0, 2)
      : allJournalism.slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <h1 className="max-w-3xl text-[clamp(3.1rem,7vw,6.25rem)] font-semibold leading-[1.06] tracking-[-.065em]">
              {identity.name}
            </h1>

            <p className="mt-7 max-w-2xl text-2xl leading-snug tracking-tight sm:text-3xl">
              {identity.headline}
            </p>

            <p className="muted mt-7 max-w-xl leading-8">{identity.bio}</p>

            <div className="mt-10 flex flex-wrap gap-3 text-sm">
              <Link href="/journalism" className="glass-btn glass-btn-primary">
                Journalism →
              </Link>
              <Link href="/research" className="glass-btn">
                Research (AGP) →
              </Link>
              <Link href="/personal-brief" className="glass-btn">
                Personal Brief →
              </Link>
              <Link href="/work" className="glass-btn">
                Software &amp; Work →
              </Link>
            </div>
          </div>

          {/* LOCAL PORTRAIT */}
          <figure className="panel relative aspect-[4/5] overflow-hidden rounded-[22px] p-0">
            <Image
              src={identity.image}
              alt="Portrait of Wahab Badmus"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover grayscale-[15%]"
            />

            <figcaption className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#0e1417]/60 p-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur-md">
              Wahab Badmus · Africa
            </figcaption>
          </figure>
        </div>
      </section>

      {/* PROFESSIONAL WORK */}
      <section className="section">
        <div className="container-page">
          <SectionTitle
            index="01"
            title="Professional Work"
            description="Roles spanning AI journalism, research and innovation, and independent policy analysis."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {experience.map((item) => (
              <article
                key={`${item.place}-${item.role}`}
                className="panel p-6 sm:p-8"
              >
                <p className="eyebrow">
                  {item.kind} / {item.period}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm text-ink">{item.place}</p>
                <p className="muted mt-3 text-sm leading-7">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNALISM */}
      <section className="section">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <SectionTitle
                index="02"
                title="Journalism"
                description={journalismMeta.introduction}
              />
              <Link
                href="/journalism"
                className="text-link inline-block text-sm"
              >
                Visit Hello ICON Magazine archive →
              </Link>
            </div>

            <aside className="panel p-7">
              <p className="eyebrow mb-4">{journalismMeta.publisher}</p>
              <p className="text-lg font-semibold tracking-tight">
                {journalismMeta.role}
              </p>
              <p className="muted mt-3 text-sm leading-7">
                2027 coverage spans AI in Nigeria, across Africa, and global
                developments—with every published article linking directly to
                its original Hello ICON page.
              </p>
            </aside>
          </div>

          {featuredJournalism.length > 0 && (
            <div className="mt-10 space-y-4">
              {featuredJournalism.map((article) => (
                <JournalismCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* RESEARCH */}
      <section className="section">
        <div className="container-page">
          <SectionTitle
            index="03"
            title="Research & Policy Analysis"
            description="Africa & Global Power (AGP) is my independent research initiative examining African AI governance, geopolitics, digital sovereignty, and political economy."
          />

          <div className="space-y-4">
            {(featuredAgp.length > 0 ? featuredAgp : allAgp.slice(0, 3)).map(
              (publication) => (
                <ResearchCard key={publication.id} publication={publication} />
              ),
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <Link href="/research" className="text-link">
              View all {allAgp.length} AGP publications →
            </Link>
            <ExternalLink href={agpMeta.repositoryUrl}>
              AGP GitHub repository
            </ExternalLink>
          </div>
        </div>
      </section>

      {/* PERSONAL BRIEF */}
      <section className="section">
        <div className="container-page">
          <SectionTitle
            index="04"
            title="Personal Brief"
            description="First-person perspectives on AI and technology—distinct from formal AGP research papers and Hello ICON journalism."
          />

          {featuredBriefs.length > 0 && (
            <div className="space-y-4">
              {featuredBriefs.map((brief) => (
                <BriefCard key={brief.id} brief={brief} />
              ))}
            </div>
          )}

          <Link
            href="/personal-brief"
            className="text-link mt-8 inline-block text-sm"
          >
            Explore Personal Brief →
          </Link>
        </div>
      </section>

      {/* SOFTWARE & PRODUCTS */}
      <section className="section">
        <div className="container-page">
          <SectionTitle
            index="05"
            title="Software & Products"
            description="Selected client builds, products in development, live applications, and practical Python learning work."
          />

          <ProjectGrid
            items={
              featuredSoftware.length > 0
                ? featuredSoftware
                : allSoftware.slice(0, 6)
            }
          />

          <Link href="/work" className="text-link mt-8 inline-block text-sm">
            View all {allSoftware.length} projects &amp; details →
          </Link>
        </div>
      </section>

      {/* ABOUT & LEARNING */}
      <section className="section">
        <div className="container-page grid gap-14 md:grid-cols-2">
          <div>
            <SectionTitle index="06" title="Capabilities & Grounding" />
            <p className="muted max-w-xl leading-8">
              Trained in History and Diplomatic Studies, I combine investigative
              reporting, comparative policy analysis, and full-stack software
              building to examine how technology shapes institutions and public
              life across Africa.
            </p>
            <Link href="/about" className="text-link mt-6 inline-block text-sm">
              Education, roles &amp; contact →
            </Link>
          </div>

          <div>
            <p className="eyebrow mb-7">Learning Now</p>
            {learning.map((item) => (
              <div
                key={item.name}
                className="mb-6 border-l border-[#46605d] pl-5"
              >
                <p className="eyebrow">{item.status}</p>
                <h3 className="mt-2 text-lg font-semibold">{item.name}</h3>
                <p className="muted mt-1 text-sm">{item.provider}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
