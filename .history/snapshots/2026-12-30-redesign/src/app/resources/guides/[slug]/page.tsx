import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GuideMarkdown } from "@/components/guide-markdown";
import { SectionBand } from "@/components/ui/section-band";
import { getGuide, getGuides, guideSourceUrl } from "@/lib/guides";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getGuides()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await getGuide((await params).slug);
  if (!guide) notFound();

  const { title, description, slug, updated } = guide;
  const url = `/resources/guides/${slug}`;
  const images = [{ url: "/images/white-logo.svg", width: 512, height: 512, alt: "Nimat Razmjo" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "Nimat Razmjo",
      modifiedTime: updated,
      images,
    },
    twitter: { card: "summary", title, description, creator: "@nimatrazmjo", images },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = await getGuide((await params).slug);
  if (!guide) notFound();

  return (
    <>
      <Navbar />
      <main>
        <SectionBand tone="light" inner="pt-[56px] pb-[88px]">
          <div className="max-w-[820px]">
            <nav
              aria-label="Guide"
              className="mb-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-meta uppercase"
            >
              <Link href="/resources">All resources</Link>
              <a href={guide.repo} target="_blank" rel="noopener noreferrer">
                Project repo<span className="sr-only"> (opens in new tab)</span>
              </a>
              <a href={guideSourceUrl(guide.slug)} target="_blank" rel="noopener noreferrer">
                Read on GitHub<span className="sr-only"> (opens in new tab)</span>
              </a>
              <span className="text-band-ink-muted">
                Updated <time dateTime={guide.updated}>{guide.updated}</time>
              </span>
            </nav>
            <article className="break-words">
              <GuideMarkdown markdown={guide.markdown} slug={guide.slug} />
            </article>
          </div>
        </SectionBand>
      </main>
      <Footer />
    </>
  );
}
