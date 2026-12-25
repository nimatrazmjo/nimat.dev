import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionBand } from "@/components/ui/section-band"
import { SectionIntro } from "@/components/ui/section-intro"
import { ResourceCard } from "@/components/resource-card"
import { getResources, RESOURCES_REPO_URL } from "@/lib/resources"

export async function ResourcesTeaser() {
  const collection = await getResources().catch((error) => {
    console.error("Error fetching learning resources:", error)
    return null
  })
  const featured = collection?.resources.filter((resource) => resource.featured).slice(0, 3) ?? []

  // Optional section: the home page must still render without it.
  if (featured.length === 0) return null

  return (
    <SectionBand id="resources" tone="light" inner="py-[112px] text-center">
      <SectionIntro
        index="03"
        eyebrow="Curated Resources"
        title="What I Learn From"
        lead="Courses, books, docs and repos that helped me, with a note on why."
        className="mb-14"
      />
      <div className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {featured.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
      <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
        <Button asChild>
          <Link href="/resources">Browse all resources</Link>
        </Button>
        <a
          href={RESOURCES_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-meta uppercase"
        >
          View on GitHub<span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    </SectionBand>
  )
}
