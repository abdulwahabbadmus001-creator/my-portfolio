# Portfolio Content Guide (VS Code on Windows)

This portfolio uses a **file-based publishing system**. You add or edit Markdown (`.md`) files inside `content/` — you do **not** need to edit React components, page files, or `app/page.tsx`.

## How the folders work

```text
content/
├── journalism/       ← Hello ICON Magazine articles
├── personal-brief/   ← Personal Brief essays (PB-001, PB-002, ...)
├── agp/              ← Africa & Global Power research publications
├── software/         ← Software products, client builds, prototypes, learning projects
└── templates/        ← Example templates (never shown on the website)
```

- Every `.md` file has two parts:
  1. **Frontmatter** between `---` lines (structured fields in YAML).
  2. **Body** below the second `---` (optional Markdown notes or full project details).
- Only files marked `status: "published"` (or `publishStatus: "published"` for software) appear on the website, homepage, `/work/[slug]`, and `sitemap.xml`.
- Drafts stay hidden from the public site while still being checked by `npm run validate:content`.
- Do **not** put real articles inside `content/templates/`.

---

## 1. Add a Hello ICON Magazine article

1. In VS Code, open `content/templates/journalism-template.md`.
2. Copy its contents into a new file inside `content/journalism/`, for example:
   `content/journalism/hi-2027-001-nigerian-ai-policy.md`
3. Replace every value. Keep `status: "draft"` until you have the **real** live Hello ICON Magazine URL and publication date.

```markdown
---
id: "HI-2027-001"
title: "Your Exact Hello ICON Headline"
slug: "your-exact-hello-icon-headline"
publishedAt: "2027-02-14"
summary: "One or two sentences summarising the reporting."
category: "Nigeria AI"
region: "Nigeria"
publisher: "Hello ICON Magazine"
originalUrl: "https://helloiconmagazine.com/your-actual-article-url"
coverImage: ""
tags:
  - "Nigeria"
  - "AI Policy"
status: "published"
featured: false
---

Optional editorial notes. Visitors click through directly to Hello ICON Magazine.
```

Allowed `category` values:
`"Nigeria AI"` · `"Africa AI"` · `"Global AI & Tech"` · `"Society & Economy"` · `"Education & Labour"` · `"Governance & Policy"` · `"Accountability & Ethics"`

Allowed `region` values: `"Nigeria"` · `"Africa"` · `"Global"`

---

## 2. Add a Personal Brief entry (`PB-002`, etc.)

1. Check the highest existing PB number in `content/personal-brief/` (currently `PB-001`). Assign the next sequential ID (e.g., `PB-002`).
2. Copy `content/templates/personal-brief-template.md` into `content/personal-brief/pb-002-short-slug.md`.
3. Update the fields and change `status` to `"published"` only once `originalUrl` and `publishedAt` are verified.

```markdown
---
id: "PB-002"
title: "Your Personal Brief Title"
slug: "your-personal-brief-slug"
publishedAt: "2027-01-25"
summary: "A concise summary of your argument and takeaway."
topics:
  - "AI Governance"
  - "Technology"
originalUrl: "https://github.com/abdulwahabbadmus001-creator/Africa-Global-Power/blob/main/Personal-Briefs/PB-002-short-slug.md"
sourceLabel: "Read PB-002 on GitHub"
coverImage: ""
status: "published"
featured: false
---
```

---

## 3. Add an Africa & Global Power (AGP) research publication

Keep the **full paper** in the `Africa-Global-Power` GitHub repository. Only store the metadata, abstract, and direct link here.

1. Copy `content/templates/agp-template.md` into `content/agp/agp-2027-001-short-slug.md`.
2. Fill in the verified publication details from the paper's header.

```markdown
---
id: "AGP-2027-001"
title: "Full Publication Title"
slug: "full-publication-slug"
publishedAt: "2027-03-10"
abstract: "Concise abstract verified from the full paper."
category: "Research Analysis"
keywords:
  - "AI Governance"
  - "Digital Sovereignty"
fullTextUrl: "https://github.com/abdulwahabbadmus001-creator/Africa-Global-Power/blob/main/publications/2027/your-folder/article.md"
coverImage: ""
status: "published"
featured: false
---
```

Set `featured: true` only on the ~3 papers you want highlighted on the homepage.

---

## 4. Add a new software project

1. Copy `content/templates/software-template.md` into `content/software/<your-slug>.md`.
2. Choose `status` from the four lifecycle values:
   - `"in-development"` (no `liveUrl` required)
   - `"live"`
   - `"learning"`
   - `"archived"`
3. Optional `stage` adds nuance alongside the status pill (e.g., `"Prototype"`, `"Paused"`, `"Experiment"`, `"Learning Project"`).
4. Set `publishStatus: "draft"` while writing or `"published"` when ready. A detail page is created automatically at `/work/<slug>`.

```markdown
---
id: "SW-018"
name: "My New Tool"
slug: "my-new-tool"
shortDescription: "One or two sentences describing what the tool does."
built: "Key capabilities implemented so far."
category: "Small-business software"
role: "Developer"
technologies:
  - "TypeScript"
  - "React"
repoUrl: "https://github.com/abdulwahabbadmus001-creator/my-new-tool"
liveUrl: ""
status: "in-development"
stage: ""
publishStatus: "published"
featured: false
updatedAt: "2027-02-01"
year: "2027"
coverImage: ""
screenshots: []
---

## Problem

Describe the problem this project addresses.

## Approach

Explain your design and technical choices.
```

---

## 5. Update a project from development to live

Open its file in `content/software/` (for example, `content/software/ojaproof.md`) and update:

```yaml
status: "live"
liveUrl: "https://your-verified-live-url.example/"
updatedAt: "2027-04-15"
```

Update the Markdown body below `---` to move finished items from **Still in progress / planned** to **Implemented in repository**. Save the file.

---

## 6. Add or replace a cover image or screenshot

Place image files inside the matching subfolder under `public/images/`:

- `public/images/journalism/`
- `public/images/personal-brief/`
- `public/images/agp/`
- `public/images/software/`

Use lowercase filenames with hyphens (for example `ojaproof-cover.webp`). In the Markdown file's frontmatter, start the path with `/images/`:

```yaml
coverImage: "/images/software/ojaproof-cover.webp"
screenshots:
  - "/images/software/ojaproof-home.webp"
```

- Supported extensions: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`, `.svg`.
- Never use Windows backslashes (`\`), `..`, or full disk paths (`C:\...`).
- To replace an image, overwrite the file using the exact same name or update `coverImage` to match the new filename.

---

## 7. Preview changes locally

Open a terminal inside VS Code (**Terminal → New Terminal**) and run:

```powershell
npm run dev
```

Open `http://localhost:3000` in your browser and check:
- The listing page (`/journalism`, `/personal-brief`, `/research`, or `/work`).
- The software detail page (`/work/<your-slug>`).
- That drafts do **not** appear anywhere on the site.

Press `Ctrl + C` in the terminal to stop the dev server.

---

## 8. Validate, lint, type-check, and build

Before pushing changes, run these commands in PowerShell:

```powershell
npm run validate:content
npm run lint
npm run typecheck
npm run build
```

All four commands check your site from content frontmatter through to the Netlify-compatible production build.

---

## 9. Commit and push so Netlify deploys

Once checks pass:

```powershell
git status
git add content/ public/images/
git commit -m "Add new portfolio content"
git push
```

Netlify automatically rebuilds and publishes the updated site after the push.

---

## 10. Troubleshooting common errors

| Error message | Cause & fix |
| :--- | :--- |
| `failed to parse YAML frontmatter` | A value with a colon (`:`) or apostrophe wasn't quoted. Wrap strings in double quotes `"..."`. |
| `missing required field "..."` | Fill in the named field (never leave `title`, `id`, `slug`, `summary`, or `abstract` blank). |
| `missing required URL "..." for published entry` | A `published` journalism, Personal Brief, or AGP item needs a valid `https://` link. Set `status: "draft"` until the real link exists. |
| `duplicate id` or `duplicate slug` | Two files in the same folder share the same `id` or `slug`. Give each file a unique ID and slug. |
| `invalid slug` | Use only lowercase letters, numbers, and hyphens (`my-article-2027`). No spaces or underscores. |
| `invalid date format` or `invalid calendar date` | Use `YYYY-MM-DD` (e.g. `"2027-02-14"`) or `YYYY-MM` (e.g. `"2027-02"`). Check real day counts. |
| `image file not found` | Confirm the file is saved inside `public/images/...` and spelling/case matches `coverImage`. |
| Item isn't showing up on the site | Check that `status` (or `publishStatus` for software) is `"published"`, the file ends in `.md`, and it is **not** inside `content/templates/`. |
