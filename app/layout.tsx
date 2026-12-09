import type { Metadata } from "next";
// @ts-ignore - Next.js processes global CSS imports without a runtime module declaration
import "./globals.css";

import { Header, Footer } from "@/components/Site";
import { identity } from "@/data/content";

export const metadata: Metadata = {
  metadataBase: new URL(identity.url),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: identity.title,
    template: "%s | Wahab Badmus",
  },
  description: identity.description,
  alternates: { canonical: "/" },
  verification: {
    google: "E1b9r9nWgzaLf1Y_aUwKXtxtudsef51JXjDLFI0754M",
  },
  authors: [{ name: identity.name, url: identity.url }],
  keywords: [
    "Wahab Badmus",
    "AI journalist Africa",
    "AI governance researcher",
    "AI policy Africa",
    "Hello ICON Magazine",
  ],
  openGraph: {
    type: "website",
    url: identity.url,
    siteName: identity.name,
    title: identity.title,
    description: identity.description,
    images: [{ url: identity.image, width: 1200, height: 630, alt: identity.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: identity.title,
    description: identity.description,
    images: [identity.image],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  alternateName: "Wahab Opeyemi Badmus",
  url: identity.url,
  image: `${identity.url}${identity.image}`,
  jobTitle: identity.headline,
  description: identity.bio,
  knowsAbout: ["Artificial intelligence", "AI governance", "AI policy", "Software development", "Technology journalism"],
  worksFor: [
    { "@type": "Organization", name: "Hello ICON Magazine" },
    { "@type": "Organization", name: "Sourcely Integrated Limited" },
    { "@type": "Organization", name: "The Visionnaires Nigeria" },
  ],
  sameAs: [identity.linkedin, identity.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-base focus:p-4"
        >
          Skip to content
        </a>

        <Header />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
