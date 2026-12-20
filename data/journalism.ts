import type { JournalismCategory } from "@/lib/content-types";

export const journalismMeta = {
  role: "Investigative Tech Journalist & Head of AI Desk",
  publisher: "Hello ICON Magazine",
  introduction:
    "My journalism at Hello ICON Magazine tracks artificial intelligence and technology across Nigeria, Africa, and the wider world—focusing on how emerging systems affect institutions, labour, education, economies, governance, and everyday public life.",
  editorialNote:
    "Every published article listed here links directly to its original page on Hello ICON Magazine. Entries remain drafts in content/journalism/ until a verified live article URL and publication date are added.",
  coverageAreas: [
    {
      title: "AI developments in Nigeria",
      description:
        "Domestic adoption, local builders, regulation, public infrastructure, and institutional readiness.",
    },
    {
      title: "AI across Africa",
      description:
        "Continental policy shifts, regional ecosystems, cross-border investment, and African technology leadership.",
    },
    {
      title: "Global AI & technology news",
      description:
        "Major international releases, market movements, and geopolitical developments interpreted for African readers.",
    },
    {
      title: "Society, economy, education & labour",
      description:
        "Consequences for workers, classrooms, small businesses, public services, and everyday livelihoods.",
    },
    {
      title: "Governance & public policy",
      description:
        "Legislation, regulatory capacity, digital rights, and national or continental AI strategies.",
    },
    {
      title: "Accountability, ethics & inclusion",
      description:
        "Responsible deployment, bias, transparency, data protection, and who bears the cost of failure.",
    },
  ],
} as const;

export const journalismCategories: readonly JournalismCategory[] = [
  "Nigeria AI",
  "Africa AI",
  "Global AI & Tech",
  "Society & Economy",
  "Education & Labour",
  "Governance & Policy",
  "Accountability & Ethics",
];
