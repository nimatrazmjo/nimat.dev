import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultingPrompt } from "@/components/consulting-prompt";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GuideContents, GuideMarkdown } from "@/components/guide-markdown";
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
        <SectionBand tone="panel" inner="flex flex-wrap items-center gap-x-8 py-3">
          <Link href="/resources" className="link inline-flex min-h-11 items-center">
            All resources
          </Link>
          <a
            href={guide.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            Project repo<span className="sr-only"> (opens in new tab)</span>
          </a>
          <a
            href={guideSourceUrl(guide.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            Read on GitHub<span className="sr-only"> (opens in new tab)</span>
          </a>
          <span className="text-text-muted lg:ml-auto">
            Updated <time dateTime={guide.updated}>{guide.updated}</time>
          </span>
        </SectionBand>
        <SectionBand inner="grid gap-x-12 gap-y-10 py-12 lg:grid-cols-12 lg:py-20">
          <GuideContents markdown={guide.markdown} />
          <article className="min-w-0 max-w-[44rem] break-words lg:col-span-8 lg:col-start-5">
            <GuideMarkdown markdown={guide.markdown} slug={guide.slug} />
          </article>
        </SectionBand>
        <ConsultingPrompt question="Working on something like this?" />
      </main>
      <Footer />
    </>
  );
}
