import Link from "next/link"
import { SectionBand } from "@/components/ui/section-band"
import { cn } from "@/lib/utils"

const tools = [
  {
    name: "agent-skills-kit",
    description:
      "One set of skills, rules and subagents for Claude Code, Copilot, Codex and Antigravity. Optional guardrails can stop risky commands, such as a force push.",
  },
  {
    name: "harness-bootstrap",
    description:
      "Files for your repo that write down the project's state, have a second agent check every feature, and make git refuse a commit when the tests fail.",
  },
]

type Block = { label: string; detail?: string }
const TASK: Block = { label: "Your task" }
const KIT: Block = { label: "agent-skills-kit", detail: "Skills the agent can load" }
const AGENT: Block = { label: "Coding agent" }
const HARNESS: Block = { label: "harness-bootstrap", detail: "Checks before a commit" }
const COMMIT: Block = { label: "Commit" }

function Box({ label, detail, className }: Block & { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-block border-2 border-ink px-3 py-2.5 text-center font-display leading-tight font-semibold sm:px-4",
        detail ? "bg-ink text-enamel lg:px-7 lg:py-6" : "bg-enamel",
        className
      )}
    >
      {label}
      {detail && <div className="text-meta mt-1 font-sans font-normal text-panel">{detail}</div>}
    </div>
  )
}

function Line({ className }: { className: string }) {
  return (
    <div className={cn("relative mx-auto h-11 w-(--flow-width) lg:h-(--flow-width) lg:w-auto lg:min-w-10 lg:flex-1", className)}>
      <span className="absolute top-0 left-0 h-[calc(100%-8px)] w-full bg-current lg:h-full lg:w-[calc(100%-8px)]" />
      <span className="absolute bottom-0 left-1/2 h-3 w-5 -translate-x-1/2 bg-current [clip-path:polygon(0_0,100%_0,50%_100%)] lg:hidden" />
      <span className="absolute top-1/2 right-0 hidden h-5 w-3 -translate-y-1/2 bg-current [clip-path:polygon(0_0,100%_50%,0_100%)] lg:block" />
    </div>
  )
}

/** The task and the kit both feed the agent; the text around it says the same. */
function ToolsDiagram() {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center">
      <div className="grid grid-cols-2 gap-x-3 lg:w-[34%] lg:grid-cols-1 lg:gap-y-5">
        {[TASK, KIT].map((block) => (
          <div key={block.label} className="flex flex-col lg:flex-row lg:items-center">
            <Box {...block} className="grow lg:w-64 lg:grow-0" />
            <Line className={cn("shrink-0 lg:shrink", block === KIT ? "text-ink" : "text-flow-in")} />
          </div>
        ))}
      </div>
      <Box {...AGENT} className="lg:self-stretch lg:px-8" />
      <Line className="text-ink" />
      <Box {...HARNESS} />
      <Line className="text-flow-out" />
      <Box {...COMMIT} />
    </div>
  )
}

export function Tools() {
  return (
    <SectionBand id="tools" className="overflow-x-clip" inner="pt-20 lg:pt-28">
      <h2 className="text-display-md">Tools for coding agents</h2>
      <p className="text-lead mt-5 max-w-[60ch] text-text-muted">
        I build these in the open, and you can add them to your own repo. One gives the agent
        instructions and limits, the other tracks and checks its work.
      </p>
      <div
        aria-hidden="true"
        className="-mx-5 mt-10 bg-panel px-5 py-8 [--flow-width:7px] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-14 lg:px-0 lg:py-14 lg:[border-image:conic-gradient(var(--panel)_0_0)_fill_0/0/0_100vw]"
      >
        <ToolsDiagram />
      </div>
      <p className="text-meta mt-4 max-w-[75ch] text-text-muted">
        Simplified: guardrails also act while the agent works, and the harness also keeps the
        project&apos;s state between sessions.
      </p>
      <div className="grid gap-x-12 gap-y-12 pt-12 lg:grid-cols-2 lg:pt-14">
        {tools.map((tool) => (
          <article key={tool.name} className="min-w-0">
            <h3 className="text-display-sm">{tool.name}</h3>
            <p className="mt-3 max-w-[60ch]">{tool.description}</p>
            <p className="mt-3 flex flex-wrap gap-x-8">
              <Link href={`/resources/guides/${tool.name}`} className="link inline-flex min-h-11 items-center">
                Follow the guide<span className="sr-only"> to {tool.name}</span>
              </Link>
              <a
                href={`https://github.com/nimatrazmjo/${tool.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex min-h-11 items-center"
              >
                View on GitHub<span className="sr-only">: {tool.name} (opens in new tab)</span>
              </a>
            </p>
          </article>
        ))}
      </div>
    </SectionBand>
  )
}
