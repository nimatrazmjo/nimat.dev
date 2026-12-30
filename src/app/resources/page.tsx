import type { Metadata } from "next";
import Link from "next/link";
import { ConsultingPrompt } from "@/components/consulting-prompt";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ResourceList } from "@/components/resource-list";
import { SectionBand } from "@/components/ui/section-band";
import { SplitSection } from "@/components/ui/split-section";
import { getGuides } from "@/lib/guides";
import { getResources, RESOURCES_REPO_URL } from "@/lib/resources";

export const revalidate = 3600;

const TITLE = "Learning Resources";
const DESCRIPTION =
  "Guides, courses, books and docs that help with AI engineering, DevOps and how to learn, collected by Nimat Razmjo.";

/** Easiest first. */
const LEVELS = ["beginner", "intermediate", "advanced"];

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
  const [{ lastReviewed, topics, resources }, guides] = await Promise.all([
    getResources(),
    getGuides(),
  ]);

  const groups = topics
    .map((topic) => ({
      ...topic,
      items: resources
        .filter((resource) => resource.topic === topic.id)
        .sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)),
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
        <SectionBand tone="panel" inner="pt-14 pb-14 lg:pt-24 lg:pb-20">
          <h1 className="text-display-lg">AI, DevOps, and how to learn them</h1>
          <p className="text-lead mt-5 max-w-[58ch]">
            Guides to tools I built, and the courses, books and docs that helped me, with a note on
            why. All credit goes to the original authors.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-8">
            <a
              href={RESOURCES_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center"
            >
              View on GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
            {groups.length > 0 && (
              <span className="text-text-muted">
                Last reviewed <time dateTime={lastReviewed}>{reviewedLabel}</time>. Easiest first
                in each topic.
              </span>
            )}
          </p>
          {groups.length > 1 && (
            <nav aria-label="Topics" className="mt-6 flex flex-wrap gap-x-8 font-display font-semibold">
              {groups.map((topic) => (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="link inline-flex min-h-11 items-center"
                >
                  {topic.title} ({topic.items.length})
                </a>
              ))}
            </nav>
          )}
        </SectionBand>

        <SectionBand inner="grid gap-20 py-16 lg:gap-28 lg:py-24">
          {guides.length > 0 && (
            <section aria-labelledby="guides">
              <SplitSection
                id="guides"
                title="My guides"
                lead="Step-by-step guides to tools I built, with one example you can follow along."
              >
                <ul>
                  {guides.map((guide) => (
                    <li
                      key={guide.slug}
                      className="relative border-t border-rule py-6 hover:border-text"
                    >
                      <h3 className="text-display-sm">
                        <Link
                          href={`/resources/guides/${guide.slug}`}
                          className="decoration-2 underline-offset-4 after:absolute after:inset-0 hover:underline"
                        >
                          {guide.title}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-[62ch] text-text-muted">{guide.description}</p>
                      <a
                        href={guide.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link relative z-10 mt-2 inline-flex min-h-11 items-center"
                      >
                        {guide.repo.split("/").pop()} on GitHub<span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </SplitSection>
            </section>
          )}
          {groups.map((topic) => (
            <section key={topic.id} aria-labelledby={topic.id}>
              <SplitSection id={topic.id} title={topic.title} lead={topic.scope}>
                <ResourceList resources={topic.items} />
              </SplitSection>
            </section>
          ))}
          {groups.length === 0 && (
            <section aria-labelledby="picks">
              <SplitSection id="picks" title="Courses, books and docs">
                <p className="text-lead border-t border-rule pt-7">
                  I&apos;m choosing the first picks now, in AI engineering, DevOps and how to learn. Know a
                  good one?{" "}
                  <a
                    href={`${RESOURCES_REPO_URL}/issues/new?template=suggest-resource.yml`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Suggest a resource<span className="sr-only"> (opens in new tab)</span>
                  </a>
                </p>
              </SplitSection>
            </section>
          )}
        </SectionBand>
        <ConsultingPrompt question="Working on something in these areas?" />
      </main>
      <Footer />
    </>
  );
}
