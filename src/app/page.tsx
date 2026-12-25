import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Projects } from "@/components/projects";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { ResourcesTeaser } from "@/components/resources-teaser";
import { Newsletter } from "@/components/newsletter";
import { ArticlesContent } from "@/components/articles-content";
import fetchAllBlogs from "@/actions/articles/articles";
import { Suspense } from "react";

export const revalidate = 3600;

export default async function Home() {
  const { articles, totalPages } = await fetchAllBlogs({ page: 1 });

  // No page-level width wrapper: each section is a full-bleed <SectionBand>
  // that owns its own inner column, so the colour bands run edge to edge and
  // the band change is the only transition between sections.
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Suspense
          fallback={
            <div className="py-20 text-center font-mono text-meta uppercase text-band-ink-muted">
              Loading engineering notes...
            </div>
          }
        >
          <ArticlesContent initialArticles={articles} totalPages={totalPages} />
        </Suspense>
        <ResourcesTeaser />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
