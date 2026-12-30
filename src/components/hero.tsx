import { Fragment } from "react"
import { Button } from "@/components/ui/button"
import { SectionBand } from "@/components/ui/section-band"
import { CalendarButton } from "@/components/calendar-button"
import { AVAILABILITY, ROLE, YEARS_EXPERIENCE } from "@/config"
import { cn } from "@/lib/utils"

const layers = [
  { name: "Front end", tools: "React, Next.js" },
  { name: "Backend", tools: "Python/FastAPI, Node.js" },
  { name: "Cloud infrastructure", tools: "AWS, Kubernetes, Terraform" },
]

/** A straight run of line: down on small screens, across from `lg`. */
function Run({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto h-9 w-(--flow-width) bg-current lg:mx-0 lg:h-(--flow-width) lg:w-auto lg:min-w-10 lg:flex-1",
        className
      )}
    />
  )
}

export function Hero() {
  return (
    <SectionBand
      id="home"
      tone="panel"
      className="overflow-x-clip"
      inner="pt-10 sm:pt-16 lg:flex lg:min-h-[min(calc(100svh-76px),820px)] lg:flex-col lg:justify-between lg:gap-14 lg:pt-20 lg:pb-20"
    >
      <div>
        <h1 className="text-display-xl max-w-[15ch] sm:max-w-[19ch]">
          I build and operate production web services, end to end.
        </h1>
        <div className="mt-7 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <p className="text-lead max-w-[58ch] lg:col-span-7">
            I&apos;m Nimat Razmjo, a {ROLE} with {YEARS_EXPERIENCE} years of experience. I work
            across React and Next.js front ends, Python/FastAPI and Node.js backends, and the cloud
            infrastructure under them.
          </p>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="mb-4 flex items-center gap-3 font-display font-semibold">
              <span
                aria-hidden="true"
                className="size-4 rounded-full border-2 border-ink bg-lamp shadow-[0_0_0_4px_color-mix(in_srgb,var(--lamp)_45%,transparent)]"
              />
              {AVAILABILITY}
            </p>
            <div className="flex flex-wrap gap-3">
              <CalendarButton />
              <Button asChild variant="secondary">
                <a href="#contact">Send a message</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* The sentence above, drawn. */}
      <div
        aria-hidden="true"
        className="flow-run mt-12 flex flex-col [--flow-width:12px] lg:mt-0 lg:flex-row lg:items-center"
      >
        <Run className="flow-bleed-start h-6 text-flow-in lg:min-w-0 lg:flex-none" />
        {layers.map(({ name, tools }, i) => (
          <Fragment key={name}>
            {i > 0 && <Run className="text-ink" />}
            <div className="rounded-block bg-ink px-6 py-5 text-enamel lg:flex-[3] lg:px-8 lg:py-9">
              <div className="text-display-sm font-display font-bold">{name}</div>
              <div className="text-meta mt-1 text-panel">{tools}</div>
            </div>
          </Fragment>
        ))}
        <Run className="flow-bleed-end h-14 text-flow-out lg:min-w-0 lg:flex-none" />
      </div>
    </SectionBand>
  )
}
