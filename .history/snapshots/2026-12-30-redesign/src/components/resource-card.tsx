import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import type { Resource } from "@/types/resource.type"

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Card className="card-hover block h-full rounded-[20px] rounded-l-[4px] border-border p-8 text-left brand-rule-left">
      <h3 className="text-display-sm mb-1.5">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="!text-band-ink transition-colors hover:!text-brand-ink"
        >
          {resource.title}
          <ArrowUpRight aria-hidden="true" className="ml-1 inline h-4 w-4" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </h3>
      <div className="mb-4 font-mono text-meta uppercase text-band-ink-muted">
        By {resource.author}
      </div>
      <p className="mb-5 text-sm leading-relaxed text-band-ink-muted">
        <strong className="font-semibold text-band-ink">Why it helped:</strong> {resource.why}
      </p>
      <div className="flex flex-wrap gap-2">
        {[resource.type, resource.level, resource.cost].map((label) => (
          <Badge
            key={label}
            variant="outline"
            className="rounded-[6px] border-border px-2.5 py-1 font-mono text-meta uppercase text-band-ink-muted"
          >
            {label}
          </Badge>
        ))}
      </div>
    </Card>
  )
}
