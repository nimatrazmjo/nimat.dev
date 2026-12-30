import * as React from "react"

/**
 * The page's reading layout: heading on the left, where it stays in view while the entries on the
 * right scroll by. Stacks below `lg`.
 */
function SplitSection({
  title,
  id,
  lead,
  aside,
  children,
}: {
  title: React.ReactNode
  /** Set on the heading, for anchors and `aria-labelledby`. */
  id?: string
  lead?: React.ReactNode
  /** Controls or links under the lead. */
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <h2 id={id} className="text-display-md">
          {title}
        </h2>
        {lead && <p className="mt-4 max-w-[46ch] text-text-muted">{lead}</p>}
        {aside}
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  )
}

export { SplitSection }
