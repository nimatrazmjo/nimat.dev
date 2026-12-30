import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionBand } from "@/components/ui/section-band"
import { SplitSection } from "@/components/ui/split-section"
import { ResourceList } from "@/components/resource-list"
import { RESOURCES_REPO_URL } from "@/lib/resources"
import type { Resource } from "@/types/resource.type"

export function ResourcesTeaser({ featured }: { featured: Resource[] }) {
  return (
    <SectionBand id="resources" inner="pb-20 lg:pb-28">
      <SplitSection
        title="What I learn from"
        lead="Courses, books, docs and repos that helped me, with a note on why."
        aside={
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild variant="secondary">
              <Link href="/resources">Browse all resources</Link>
            </Button>
            <a
              href={RESOURCES_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center"
            >
              View on GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        }
      >
        <ResourceList resources={featured} />
      </SplitSection>
    </SectionBand>
  )
}
