import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, National_Park } from "next/font/google";
import "./globals.css";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { CAPABILITIES, ROLE, YEARS_EXPERIENCE } from "@/config";

// Headings and controls. Drawn after routed park signs, whose strokes have the round ends of
// engraved control-panel lettering.
const nationalPark = National_Park({
  variable: "--font-national-park",
  subsets: ["latin"],
});

// Running text.
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
});

// Code in guides only, so it isn't preloaded.
const atkinsonMono = Atkinson_Hyperlegible_Mono({
  variable: "--font-atkinson-mono",
  subsets: ["latin"],
  preload: false,
});

const SITE_URL = "https://nimat.dev";
const SITE_TITLE = `Nimat Razmjo | ${ROLE}`;
const SITE_DESCRIPTION =
  `${ROLE} with ${YEARS_EXPERIENCE} years building and operating production web services end to end — ` +
  "React and Next.js front ends, Python/FastAPI and Node.js backends, and the cloud infrastructure under them. " +
  "Available for consulting engagements.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Nimat Razmjo",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Nimat Razmjo",
    "Software Engineer",
    ROLE,
    "Software Consulting",
    ...CAPABILITIES,
  ],
  authors: [{ name: "Nimat Razmjo", url: SITE_URL }],
  creator: "Nimat Razmjo",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Nimat Razmjo",
    images: [
      {
        url: "/images/white-logo.svg",
        width: 512,
        height: 512,
        alt: "Nimat Razmjo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@nimatrazmjo",
    images: ["/images/white-logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nimat Razmjo",
  url: SITE_URL,
  jobTitle: ROLE,
  sameAs: [
    "https://github.com/nimatrazmjo",
    "https://linkedin.com/in/nimatrazmjo",
    "https://twitter.com/nimatrazmjo",
    "https://nimatrazmjo.substack.com",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "AWS Certified AI Practitioner (AIF-C01)",
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Pune",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nationalPark.variable} ${atkinson.variable} ${atkinsonMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
