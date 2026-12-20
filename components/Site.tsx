import Link from "next/link";
import { identity, social } from "@/data/content";
import { isValidExternalUrl } from "@/lib/links";
import { NavLinks } from "@/components/NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="glass-nav-shell mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-5">
        <Link
          className="glass-brand font-mono text-base tracking-tight sm:text-lg"
          href="/"
          aria-label={`${identity.name} — Home`}
        >
          W / B<span className="text-accent">.</span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}

const footerRoutes = [
  { href: "/journalism", label: "Journalism" },
  { href: "/research", label: "Research" },
  { href: "/personal-brief", label: "Personal Brief" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="glass-footer py-12">
      <div className="container-page space-y-8 text-sm muted">
        <div className="flex flex-wrap items-baseline justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <p className="text-base font-semibold text-ink">{identity.name}</p>
            <p className="mt-1 text-sm">{identity.headline}</p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {footerRoutes.map((route) => (
              <Link key={route.href} href={route.href} className="navlink">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5">
          <p>
            © {new Date().getFullYear()} {identity.name}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {social
              .filter((item) => isValidExternalUrl(item.url))
              .map((item) => (
                <ExternalLink
                  key={item.name}
                  href={item.url}
                  className="navlink"
                >
                  {item.name}
                </ExternalLink>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SectionTitle({
  index,
  title,
  description,
  as = "h2",
}: {
  index: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div className="mb-10">
      <p className="eyebrow mb-5">
        {index} / {title}
      </p>
      <Heading className="heading">{title}</Heading>
      {description && (
        <p className="muted mt-4 max-w-2xl leading-7">{description}</p>
      )}
    </div>
  );
}

export function ExternalLink({
  href,
  children,
  className = "text-link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!isValidExternalUrl(href)) return null;
  const isMailto = href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      className={className}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
      {!isMailto && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

const badgeTone: Record<string, string> = {
  Live: "border-accent/55 bg-accent/15 text-[#b5eee0]",
  Published: "border-accent/55 bg-accent/15 text-[#b5eee0]",
  "In Development": "border-[#948352]/60 bg-[#948352]/15 text-[#f0e0ad]",
  Learning: "border-[#5d829b]/60 bg-[#5d829b]/15 text-[#cde4f5]",
  "Learning Project": "border-[#5d829b]/60 bg-[#5d829b]/15 text-[#cde4f5]",
  Archived: "border-[#8d6464]/55 bg-[#8d6464]/15 text-[#ebd0d0]",
  Forthcoming: "border-[#5d829b]/60 bg-[#5d829b]/15 text-[#cde4f5]",
  Draft: "border-white/20 bg-white/[0.06] text-[#d0dedd]",
  Planned: "border-white/20 bg-white/[0.06] text-[#d0dedd]",
  Prototype: "border-white/20 bg-white/[0.06] text-[#d0dedd]",
  Paused: "border-[#8d6464]/55 bg-[#8d6464]/15 text-[#ebd0d0]",
  Experiment: "border-white/20 bg-white/[0.06] text-[#d0dedd]",
};

export function StatusBadge({ label }: { label: string }) {
  const tone = badgeTone[label] ?? "border-white/20 bg-white/[0.06] text-[#d0dedd]";
  return <span className={`pill shrink-0 ${tone}`}>{label}</span>;
}
