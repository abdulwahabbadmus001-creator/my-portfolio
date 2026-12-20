import type { Metadata } from "next";
import { ProjectGrid } from "@/components/Projects";
import { SectionTitle } from "@/components/Site";
import { getPublishedSoftware } from "@/lib/content";

const pageTitle = "Work & Projects";
const pageDescription =
  "Software products, client builds, prototypes, and Python learning projects by Wahab Badmus—including DTM, OjaProof, OjaFlow, Africa & Global Power Platform, LexiNaija, and NaijaHomes.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Wahab Badmus`,
    description: pageDescription,
  },
};

export default function Work() {
  const projects = getPublishedSoftware();

  return (
    <div className="container-page py-20">
      <SectionTitle
        index="Archive"
        title="Work & Projects"
        description="Products, client builds, learning projects, and archived experiments loaded automatically from content/software/. Open any project for its full details and notes."
        as="h1"
      />

      <ProjectGrid items={projects} filters />
    </div>
  );
}
