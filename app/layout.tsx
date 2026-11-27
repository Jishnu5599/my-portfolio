import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import BackToTop from "./components/back-to-top";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import ThemeToggle from "./components/theme-toggle";
import { siteConfig } from "../lib/portfolio";
import { metadataBase, siteUrl } from "../lib/site";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${siteConfig.name} | ${siteConfig.shortRole}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Java",
    "Spring Boot",
    "backend engineer",
    "full stack engineer",
    "microservices",
    "distributed systems",
    "AWS",
    "cloud infrastructure",
    "AI applications",
  ],
  alternates: {
    canonical: `${siteUrl}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/`,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} | ${siteConfig.shortRole}`,
    description: siteConfig.description,
    images: [
      {
        url: `${siteUrl}/Me_Vegas.webp`,
        width: 560,
        height: 840,
        alt: `Portrait of ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.shortRole}`,
    description: siteConfig.description,
    images: [`${siteUrl}/Me_Vegas.webp`],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1220" },
  ],
};

const themeInitializationScript = `
  (() => {
    let storedTheme = null;

    try {
      storedTheme = window.localStorage.getItem("theme");
    } catch {}

    const prefersDark =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme =
      storedTheme === "dark" || (storedTheme !== "light" && prefersDark)
        ? "dark"
        : "light";

    document.documentElement.dataset.theme = theme;
  })();
`;

const personStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/Me_Vegas.webp`,
  jobTitle: siteConfig.role,
  sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "REST APIs",
    "Microservices",
    "Distributed systems",
    "AWS",
    "Cloud infrastructure",
    "AI-enabled applications",
  ],
}).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-initialization" strategy="beforeInteractive">
          {themeInitializationScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personStructuredData }}
        />
        <a className="skipLink" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <ThemeToggle />
        <BackToTop />
      </body>
    </html>
  );
}
