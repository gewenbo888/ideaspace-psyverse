import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { IdeaProvider } from "@/lib/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ideaspace.psyverse.fun"),
  title: "Idea Space — a generator of human ideas and concepts | 概念空间",
  description:
    "Treat human concepts as a combinational lattice. Pick two ideas from anywhere — physics and poetry, biology and economics — and the room between them is where everything new comes from.",
  keywords: [
    "idea generator",
    "concept combinator",
    "concept graph",
    "creative thinking tool",
    "innovation map",
    "idea synthesis",
    "lateral thinking",
    "combinatorial creativity",
    "概念图谱",
    "创意生成器",
    "观念组合",
    "灵感引擎",
    "Psyverse",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Idea Space · 概念空间" }],
    title: "Idea Space — every idea is two old ideas in a room.",
    description:
      "An interactive lattice of human concepts. Combine, recombine, generate.",
    url: "https://ideaspace.psyverse.fun/",
    siteName: "Idea Space",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Idea Space — every idea is two old ideas in a room.",
    description: "Combine, recombine, generate.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0B0F1F" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Idea Space — 概念空间",
    url: "https://ideaspace.psyverse.fun/",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: ["en", "zh-CN"],
    description:
      "A combinatorial lattice and generator of human concepts across physics, biology, economics, computation, and art.",
    author: {
      "@type": "Person",
      name: "Gewenbo",
      url: "https://psyverse.fun",
      sameAs: ["https://psyverse.fun/payment", "https://psyverse.fun/pay"],
    },
    isPartOf: { "@type": "WebSite", name: "Psyverse", url: "https://psyverse.fun/" },
    relatedLink: [
      "https://bluefruit.psyverse.fun/",
      "https://ai-for-money.psyverse.fun/",
      "https://potential.psyverse.fun/",
      "https://sovereignty.psyverse.fun/",
      "https://meaning.psyverse.fun/",
      "https://platforms.psyverse.fun/",
      "https://psyverse-os.psyverse.fun/",
      "https://genesis.psyverse.fun/",
      "https://aha.psyverse.fun/",
      "https://architect.psyverse.fun/",
      "https://chainmind.psyverse.fun/",
      "https://convergence.psyverse.fun/",
      "https://ledger.psyverse.fun/",
      "https://litho.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/sample",
      "https://psyverse.fun/atlas",
      "https://psyverse.fun/pay?src=ideaspace-psyverse",
      "https://psyverse.fun/pay?src=ideaspace-psyverse&sku=sovereign-ai",
      "https://psyverse.fun/payment?src=ideaspace-psyverse",
      "https://psyverse.fun/payment.json",
    ],
  };

  return (
    <html lang="en" className={`${grotesk.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <IdeaProvider>
          <Nav />
          {children}
          <Footer />
        </IdeaProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
