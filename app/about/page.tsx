import type { Metadata } from "next";
import Link from "next/link";
import {
  education,
  experience,
  learning,
  training,
  skills,
  social,
  identity,
} from "@/data/content";
import { ExternalLink, SectionTitle } from "@/components/Site";

const pageTitle = "About";
const pageDescription =
  "Background, roles, education, fellowships, technical practice, and contact links for Wahab Badmus—AI journalist, researcher, and developer focused on Africa.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
  },
};

export default function About() {
  return (
    <div className="container-page py-20">
      <SectionTitle
        index="About"
        title={identity.name}
        description={identity.bio}
        as="h1"
      />

      <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
        <section>
          <h2 className="eyebrow mb-7">Experience &amp; Roles</h2>
          {experience.map((item) => (
            <div
              key={`${item.place}-${item.role}`}
              className="border-l border-[#46605d] pb-9 pl-5"
            >
              <p className="eyebrow">
                {item.kind} / {item.period}
              </p>
              <h3 className="mt-2 text-lg">{item.role}</h3>
              <p className="mt-1">{item.place}</p>
              <p className="muted mt-3 text-sm leading-7">{item.detail}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="eyebrow mb-7">Education</h2>
          <h3 className="text-xl">{education.degree}</h3>
          <p className="muted mt-3">{education.school}</p>
          <p className="muted mt-2">
            {education.year} · {education.result}
          </p>
          <p className="muted mt-5 leading-7">{education.methods}</p>

          <h2 className="eyebrow mb-7 mt-14">Programmes &amp; fellowships</h2>
          {training.map((item) => (
            <div key={item.name} className="mb-6">
              <h3>{item.name}</h3>
              <p className="muted mt-1 text-sm">{item.date}</p>
            </div>
          ))}
        </section>
      </div>

      <section className="section">
        <SectionTitle index="Study" title="Learning Now" />
        {learning.map((item) => (
          <div
            key={item.name}
            className="flex flex-wrap justify-between gap-3 border-b border-white/10 py-5"
          >
            <div>
              <h3>{item.name}</h3>
              <p className="muted mt-1 text-sm">{item.provider}</p>
            </div>
            <p className="eyebrow">{item.status}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <SectionTitle index="Practice" title="Tools & methods" />
        <div className="grid gap-8 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name}>
              <h3 className="eyebrow mb-4">{skill.name}</h3>
              <p className="muted leading-8">{skill.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle index="Directory" title="Explore my work" />
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link href="/journalism" className="text-link">
            Journalism (Hello ICON) →
          </Link>
          <Link href="/research" className="text-link">
            Research (AGP) →
          </Link>
          <Link href="/personal-brief" className="text-link">
            Personal Brief →
          </Link>
          <Link href="/work" className="text-link">
            Software &amp; Projects →
          </Link>
        </div>
      </section>

      <section className="section" id="profiles">
        <SectionTitle index="Contact" title="Find me elsewhere" />
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
          {social.map((item) => (
            <ExternalLink key={item.name} href={item.url}>
              {item.name}
            </ExternalLink>
          ))}
        </div>
      </section>
    </div>
  );
}
