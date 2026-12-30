import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { FlowDiagram } from "@/components/ui/flow-diagram";
import { SectionBand } from "@/components/ui/section-band";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <SectionBand tone="panel" inner="min-h-[70svh] py-16 lg:py-24">
          <h1 className="text-display-lg">This page doesn&apos;t exist.</h1>
          <p className="text-lead mt-5 max-w-[52ch]">
            The address may have a typo, or the page has moved. The articles, guides and projects are
            all one step from the home page.
          </p>
          <FlowDiagram
            className="mt-12 max-w-3xl"
            stages={[
              [{ label: "Your request" }],
              [{ label: "nimat.dev", built: true }],
              [{ label: "404" }],
            ]}
          />
          <div className="mt-12 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/">Go to the home page</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/resources">Browse resources</Link>
            </Button>
          </div>
        </SectionBand>
      </main>
      <Footer />
    </>
  );
}
