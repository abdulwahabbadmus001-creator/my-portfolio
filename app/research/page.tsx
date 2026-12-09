import type { Metadata } from "next";

import { SectionTitle } from "@/components/Site";
import { publications } from "@/data/content";

export const metadata: Metadata = { title: "Research" };

export default function Research() {
  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Research"
        title="Policy, technology & power"
        description="Research is a distinct part of my work, alongside software development."
      />

      <div className="mb-20 grid gap-12 lg:grid-cols-[1fr_.75fr]">
        <div>
          <h2 className="mb-6 text-2xl">Africa & Global Power</h2>
          <p className="muted leading-8">
            An independent research and publication initiative examining
            geopolitics, technology, economics and public policy, with
            particular attention to African institutions and their place in
            global decision-making.
          </p>
          <a
            className="text-link mt-6 inline-block"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/abdulwahabbadmus001-creator/Africa-Global-Power"
          >
            Research repository ↗
          </a>
        </div>

        <aside className="panel p-7">
          <p className="eyebrow mb-5">Current research question</p>
          <p className="leading-8">
            How can African states strengthen their influence in global AI
            governance when technological capacity, infrastructure, investment,
            policy expertise and research institutions remain uneven?
          </p>
        </aside>
      </div>

      <section className="section">
        <SectionTitle index="Publications" title="Selected analysis" />
        <div className="space-y-4">
          {publications.map((publication) => (
            <article className="panel p-7" key={publication.title}>
              <p className="eyebrow">
                {publication.type} / {publication.year}
              </p>
              <h3 className="mt-4 text-xl">{publication.title}</h3>
              <p className="muted mt-3 leading-7">
                {publication.subtitle}
              </p>
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-5 inline-block"
              >
                Read / explore ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle index="Methods" title="Research background" />
        <p className="muted max-w-3xl leading-8">
          My training in History and Diplomatic Studies informs my approach to
          contemporary questions. I work with historical inquiry, archival and
          oral-history research, literature reviews, research synthesis and
          comparative policy analysis.
        </p>
      </section>
    </div>
  );
}
