import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ResourceCard } from "@/components/resource-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionBand } from "@/components/ui/section-band";
import { getResources, RESOURCES_REPO_URL } from "@/lib/resources";

export const revalidate = 3600;

const TITLE = "Learning Resources";
const DESCRIPTION =
  "Courses, books, docs and repos that helped Nimat Razmjo learn AI engineering, DevOps, cloud and full-stack development.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    url: "/resources",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Nimat Razmjo",
    images: [{ url: "/images/white-logo.svg", width: 512, height: 512, alt: "Nimat Razmjo" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@nimatrazmjo",
    images: ["/images/white-logo.svg"],
  },
};

export default async function ResourcesPage() {
  const { lastReviewed, topics, resources } = await getResources();

  const groups = topics
    .map((topic) => ({
      ...topic,
      items: resources.filter((resource) => resource.topic === topic.id),
    }))
    .filter((topic) => topic.items.length > 0);

  const reviewedLabel = new Date(lastReviewed).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <Navbar />
      <main>
        <SectionBand tone="base" inner="pt-[88px] pb-[64px]">
          <Eyebrow className="mb-5">Curated Resources</Eyebrow>
          <h1 className="text-display-lg text-band-ink">What I Learn From</h1>
          <p className="text-lead mt-4 max-w-[600px] text-band-ink-muted">
            Courses, books, docs and repos that helped me, with a note on why. All credit goes to
            the original authors.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-meta uppercase text-band-ink-muted">
            {groups.length > 0 && (
              <span>
                Last reviewed <time dateTime={lastReviewed}>{reviewedLabel}</time>
              </span>
            )}
            <a href={RESOURCES_REPO_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
          </p>
          {groups.length > 1 && (
            <nav aria-label="Topics" className="mt-8 flex flex-wrap gap-2.5">
              {groups.map((topic) => (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="inline-flex min-h-11 items-center rounded-full px-4 font-mono text-meta uppercase brand-chip"
                >
                  {topic.title} ({topic.items.length})
                </a>
              ))}
            </nav>
          )}
        </SectionBand>

        <SectionBand tone="light" inner="flex flex-col gap-20 py-[88px]">
          {groups.length === 0 && (
            <p className="text-lead max-w-[600px] text-band-ink-muted">
              I&apos;m choosing the first picks now. Know a good one?{" "}
              <a
                href={`${RESOURCES_REPO_URL}/issues/new?template=suggest-resource.yml`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold"
              >
                Suggest a resource<span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
          )}
          {groups.map((topic) => (
            <section key={topic.id} aria-labelledby={topic.id}>
              <h2 id={topic.id} className="text-display-md mb-8 scroll-mt-28 text-band-ink">
                {topic.title}
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {topic.items.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </section>
          ))}
          <p className="text-sm text-band-ink-muted">
            Working on something in these areas?{" "}
            <Link href="/#contact" className="font-semibold">
              Get in touch
            </Link>
          </p>
        </SectionBand>
      </main>
      <Footer />
    </>
  );
}
