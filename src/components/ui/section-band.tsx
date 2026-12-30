import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Full-width band that owns the page's one content column.
 *
 *   panel   seafoam, where a page starts and where it asks for something
 *   enamel  reading surface
 *   ink     footer; flips the text tokens through `data-tone`
 */
const tones = {
  panel: "bg-panel",
  enamel: "bg-enamel",
  ink: "bg-ink",
} as const

function SectionBand({
  tone = "enamel",
  as: Tag = "section",
  className,
  inner,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "as"> & {
  tone?: keyof typeof tones
  as?: "section" | "header" | "footer"
  /** Extra classes for the content column. */
  inner?: string
}) {
  return (
    <Tag data-tone={tone} className={cn("text-text", tones[tone], className)} {...props}>
      <div className={cn("mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12", inner)}>{children}</div>
    </Tag>
  )
}

export { SectionBand }
