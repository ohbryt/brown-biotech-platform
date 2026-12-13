import type { Metadata } from "next";
import "./globals.css";

const siteName = "브라운바이오텍 (Brown Biotech Inc.)";
const siteDescription =
  "노화·대사질환 연구팀과 바이오텍을 위한 연구 용역. 타깃·적응증 브리프, RNA-seq 재분석, 논문·과제용 통계 패키지.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://brownbio.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "브라운바이오텍 | 연구 용역·RNA-seq 분석·타깃 브리프",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "연구 용역",
    "RNA-seq 분석",
    "타깃 브리프",
    "적응증 브리프",
    "논문 통계",
    "논문용 figure",
    "노화 연구",
    "대사질환 연구",
    "인크레틴",
    "바이오텍 R&D",
    "biostatistics",
    "target analysis",
    "paid research brief",
    "Korea biotech",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "ko-KR": "/",
      en: "/en",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  applicationName: siteName,
  creator: "Brown Biotech Inc.",
  publisher: "Brown Biotech Inc.",
  category: "biotechnology",
  openGraph: {
    title: "브라운바이오텍 | 연구 용역·RNA-seq 분석·타깃 브리프",
    description: siteDescription,
    url: "/",
    siteName,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "브라운바이오텍 연구 용역 — 타깃·적응증 브리프, RNA-seq 재분석, 통계 패키지",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "브라운바이오텍 | 연구 용역·RNA-seq 분석·타깃 브리프",
    description: siteDescription,
    images: ["/twitter-image"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  other: {
    "theme-color": "#1C1917",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "brownbio.ocm@gmail.com",
        telephone: "+82-62-715-5377",
      },
    },
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="font-heading antialiased">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}