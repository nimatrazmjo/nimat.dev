import * as React from "react"
import { cn } from "@/lib/utils"

export type FlowBlock = {
  label: string
  /** Filled block: Nimat built or changed this part. */
  built?: boolean
}

/** One step of the flow. Several blocks in a stage sit in parallel. */
export type FlowStage = FlowBlock[]

/** Centre of block `i` of `count`, as a percentage of the stage. */
const centre = (i: number, count: number) => ((i + 0.5) / count) * 100

/** Blue goes into the built part, red leaves it, ink runs inside it. */
const lineColour = (from: FlowStage, to: FlowStage) => {
  if (!from[0].built) return "text-flow-in"
  return to[0].built ? "text-ink" : "text-flow-out"
}

function Line({ from, to }: { from: FlowStage; to: FlowStage }) {
  const starts = from.map((_, i) => centre(i, from.length))
  const ends = to.map((_, i) => centre(i, to.length))
  const across = starts.flatMap((a) => ends.map((b) => `M0 ${a}H50V${b}H100`)).join("")
  const down = starts.flatMap((a) => ends.map((b) => `M${a} 0V50H${b}V100`)).join("")

  return (
    <div className={cn("relative h-11 @xl:h-auto @xl:min-w-12 @xl:flex-1", lineColour(from, to))}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        // Ends inside the arrowhead, so the square line end doesn't show beside the tip.
        className="absolute top-0 left-0 h-[calc(100%-8px)] w-full overflow-visible fill-none stroke-current [stroke-width:var(--flow-width)] @xl:h-full @xl:w-[calc(100%-8px)]"
      >
        <path d={down} vectorEffect="non-scaling-stroke" className="@xl:hidden" />
        <path d={across} vectorEffect="non-scaling-stroke" className="hidden @xl:inline" />
      </svg>
      {ends.map((end) => (
        <React.Fragment key={end}>
          <span
            className="absolute bottom-0 h-3 w-5 -translate-x-1/2 bg-current [clip-path:polygon(0_0,100%_0,50%_100%)] @xl:hidden"
            style={{ left: `${end}%` }}
          />
          <span
            className="absolute right-0 hidden h-5 w-3 -translate-y-1/2 bg-current [clip-path:polygon(0_0,100%_50%,0_100%)] @xl:block"
            style={{ top: `${end}%` }}
          />
        </React.Fragment>
      ))}
    </div>
  )
}

/**
 * A system as a mimic diagram: top to bottom in a narrow container, left to right in a wide one.
 * Hidden from assistive technology, so the text next to it has to say the same.
 */
export function FlowDiagram({ stages, className }: { stages: FlowStage[]; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("@container [--flow-width:7px]", className)}>
      <div className="flex flex-col @xl:flex-row">
        {stages.map((stage, i) => (
          <React.Fragment key={i}>
            {i > 0 && <Line from={stages[i - 1]} to={stage} />}
            <div className="-mx-1 grid auto-cols-fr grid-flow-col @xl:mx-0 @xl:auto-rows-fr @xl:grid-flow-row @xl:auto-cols-auto">
              {stage.map((block, j) => (
                <div key={j} className="flex items-center justify-center px-1 @xl:px-0 @xl:py-1.5">
                  <div
                    className={cn(
                      "w-full rounded-block border-2 border-ink px-3 py-2.5 text-center font-display leading-tight font-semibold @xl:w-32",
                      block.built ? "bg-ink text-enamel" : "bg-enamel text-ink"
                    )}
                  >
                    {block.label}
                  </div>
                </div>
              ))}
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
