import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { profile } from "@/content/profile";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--ff-sans",
  display: "swap",
});

const siteUrl = "https://abubakar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Abu Bakar Yasir is a full-stack and AI engineer in Lahore, building RAG pipelines, multi-agent LLM systems and multi-tenant SaaS.",
  keywords: [
    "Abu Bakar Yasir",
    "Full-Stack Engineer",
    "AI Engineer",
    "RAG",
    "LLM",
    "Next.js",
    "FastAPI",
    "Django",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description:
      "Full-stack and AI engineer building RAG pipelines, multi-agent LLM systems and multi-tenant SaaS.",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · ${profile.role}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#14213d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={sans.variable}>
      <head>
        {/* Runs before first paint. Adds .js so anything that collapses only does
            so when there is JavaScript to reopen it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              email: `mailto:${profile.contact.email}`,
              telephone: profile.contact.phone,
              url: siteUrl,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lahore",
                addressCountry: "PK",
              },
              alumniOf: profile.education.school,
              sameAs: [profile.contact.github, profile.contact.linkedin],
              knowsAbout: [
                "Retrieval-Augmented Generation",
                "Multi-Agent LLM Systems",
                "Full-Stack Development",
                "Next.js",
                "FastAPI",
                "Django",
              ],
            }),
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-2 left-2 z-[60] -translate-y-[200%] rounded-full bg-cream px-4 py-2 text-sm font-medium text-navy no-underline transition-transform duration-150 focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
