import type { Metadata } from "next";

import { ProjectGrid } from "@/components/Projects";
import { SectionTitle } from "@/components/Site";
import { projects } from "@/data/content";

export const metadata: Metadata = { title: "Work" };

const technicalNotes = projects.filter((project) => project.problem);

export default function Work() {
  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Archive"
        title="Work & Projects"
        description="Applications, prototypes and experiments. Status describes the current stage, not the size of the ambition."
      />

      <ProjectGrid items={projects} filters />

      <section className="section mt-20">
        <SectionTitle index="Deep dive" title="Technical notes" />
        <div className="space-y-8">
          {technicalNotes.map((project) => (
            <article
              className="panel p-7 md:p-10"
              key={project.slug}
            >
              <p className="eyebrow">
                {project.status} / {project.role}
              </p>
              <h3 className="mb-6 mt-4 text-2xl">{project.name}</h3>

              <div className="grid gap-7 text-sm leading-7 md:grid-cols-2">
                {[
                  ["Problem", project.problem],
                  ["Approach", project.approach],
                  ["Technical decisions", project.decisions],
                  ["What remains", project.remaining],
                ].map(([heading, value]) => (
                  <div key={heading}>
                    <h4 className="eyebrow mb-2">{heading}</h4>
                    <p className="muted">{value}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
