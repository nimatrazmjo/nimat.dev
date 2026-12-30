import type { Resource } from "@/types/resource.type"

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul>
      {resources.map((resource) => (
        <li
          key={resource.id}
          className="relative grid wrap-anywhere gap-x-10 gap-y-2 border-t-2 border-rule py-6 hover:border-text sm:grid-cols-[minmax(0,1fr)_8.5rem]"
        >
          <div>
            <h3 className="text-display-sm">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="decoration-2 underline-offset-4 after:absolute after:inset-0 hover:underline"
              >
                {resource.title}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </h3>
            <p className="text-meta mt-1 text-text-muted">By {resource.author}</p>
            <p className="mt-3 max-w-[68ch]">
              <strong className="font-semibold">Why it helped:</strong> {resource.why}
            </p>
          </div>
          <p className="text-meta flex flex-wrap gap-x-4 text-text-muted sm:block sm:pt-1">
            {[resource.type, resource.level, resource.cost].map((label) => (
              <span key={label} className="first-letter:uppercase sm:block">
                {label}
              </span>
            ))}
          </p>
        </li>
      ))}
    </ul>
  )
}
