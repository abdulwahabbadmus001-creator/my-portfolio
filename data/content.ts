export const identity = {
  name: "Wahab Badmus",
  url: "https://wbadmus.netlify.app",
  headline: "AI Journalist, Researcher and Developer for Africa",
  title: "Wahab Badmus | AI Journalist, Researcher and Developer for Africa",
  description:
    "Wahab Badmus is an AI journalist, researcher and developer focused on Africa. He leads the AI Desk at Hello ICON Magazine. He directs research and innovation at Sourcely and The Visionnaires Nigeria. He works toward inclusive AI policy for the continent.",
  bio: "Wahab Badmus is an AI journalist, researcher and developer focused on Africa. He leads the AI Desk at Hello ICON Magazine. He directs research and innovation at Sourcely and The Visionnaires Nigeria. He works toward inclusive AI policy for the continent.",
  image: "/images/wahab-cover.webp",
  linkedin: "https://www.linkedin.com/in/wahab-badmus-6a50a0231",
  github: "https://github.com/abdulwahabbadmus001-creator",
};

export type ExperienceItem = {
  role: string;
  place: string;
  period: string;
  kind: "Media" | "Research" | "Organisation" | "Venture";
  detail: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Investigative Tech Journalist & Head of AI Desk",
    place: "Hello ICON Magazine",
    period: "Present",
    kind: "Media",
    detail:
      "Investigative technology journalism and leadership of the AI Desk, covering AI and technology across Nigeria, Africa, and the wider world.",
  },
  {
    role: "Director, Research, Innovation & Operations — Founding",
    place: "Sourcely Integrated Limited",
    period: "2026–Present",
    kind: "Venture",
    detail:
      "Research, operational planning and innovation in an agro-allied venture.",
  },
  {
    role: "Director of Research & Development",
    place: "The Visionnaires Nigeria",
    period: "2025–2026",
    kind: "Organisation",
    detail:
      "Research and development responsibilities supporting organisational initiatives.",
  },
  {
    role: "Founder & Lead Analyst",
    place: "Africa & Global Power",
    period: "2024–Present",
    kind: "Research",
    detail:
      "Independent research, open-access publication and policy analysis—separate from employment and media work.",
  },
];

export const education = {
  degree: "B.A. History and Diplomatic Studies",
  school: "Tai Solarin Federal University of Education, Ijagun",
  year: "2025",
  result: "Second Class Upper · CGPA 4.18/5.00",
  methods: "Historical research, archival inquiry and oral-history methods.",
};

export const learning = [
  {
    name: "CS50: Introduction to Computer Science",
    provider: "Harvard / edX",
    status: "Currently studying",
  },
  {
    name: "Python",
    provider: "freeCodeCamp",
    status: "Currently studying",
  },
];

export const training = [
  {
    name: "TechCrush Mobile App Development Programme",
    date: "Completed June 2026",
  },
  {
    name: "Heinrich Böll Foundation Nigeria Green Academy Fellowship",
    date: "Completed 2026",
  },
];

export const skills = [
  {
    name: "Languages & interfaces",
    items:
      "Python · C · JavaScript · TypeScript · React · Next.js · React Native · Expo · HTML/CSS · Tailwind · Scratch",
  },
  {
    name: "Backend & data",
    items: "FastAPI · REST APIs · SQLite · PostgreSQL · Neon · Firebase",
  },
  {
    name: "Workflow & deployment",
    items: "Git · GitHub · VS Code · Netlify · Render · Vercel",
  },
  {
    name: "Research & journalism",
    items:
      "Investigative technology reporting · Policy analysis · Historical research · Literature review · Research synthesis · AI governance · Geopolitical analysis · Long-form writing",
  },
];

export const social = [
  { name: "GitHub", url: "https://github.com/abdulwahabbadmus001-creator" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/wahab-badmus-6a50a0231",
  },
  { name: "Email", url: "mailto:abdulwahabbadmus001@gmail.com" },
  {
    name: "X",
    url: "https://twitter.com/wbadmus001",
  },
  {
    name: "Medium",
    url: "https://wbadmus001.medium.com",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1MHetk3cpF/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/wbadmus_001",
  },
  {
    name: "Telegram",
    url: "https://t.me/badmus00",
  },
  {
    name: "Threads",
    url: "https://www.threads.com/@wbadmus_001",
  },
];
