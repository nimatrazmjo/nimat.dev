import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { ResourcesTeaser } from "@/components/resources-teaser";
import { Newsletter } from "@/components/newsletter";
import { ArticlesContent } from "@/components/articles-content";
import { ArticlesLayout } from "@/components/articles-layout";
import { SectionBand } from "@/components/ui/section-band";
import { getFeaturedResources } from "@/lib/resources";
import fetchAllBlogs from "@/actions/articles/articles";
import { Suspense } from "react";

export const revalidate = 3600;

export default async function Home() {
  const [{ articles, totalPages }, featured] = await Promise.all([
    fetchAllBlogs({ page: 1 }),
    getFeaturedResources(),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <SectionBand id="articles" inner="py-20 lg:py-28">
          {/* The search reads the URL, so it renders in the browser; until then the list is static. */}
          <Suspense fallback={<ArticlesLayout articles={articles} />}>
            <ArticlesContent initialArticles={articles} totalPages={totalPages} />
          </Suspense>
        </SectionBand>
        {featured.length > 0 && <ResourcesTeaser featured={featured} />}
        <Newsletter />
        <Contact />
      </main>
      <Footer newsletter={false} />
    </>
  );
}
