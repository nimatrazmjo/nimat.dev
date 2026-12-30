import { SectionBand } from "@/components/ui/section-band"
import { FlowDiagram, type FlowStage } from "@/components/ui/flow-diagram"
import { YEARS_EXPERIENCE } from "@/config"

type Project = {
  title: string
  role: string
  description: string
  stack: string[]
  /** Only what the description says; a drawing is a claim too. */
  flow: FlowStage[]
}

// Reverse-chronological. Nimat confirmed the company names, role titles and figures; check with him
// before changing one.
const projects: Project[] = [
  {
    title: "Job-competency data pipeline",
    role: "Senior Full-Stack Engineer, Korn Ferry",
    description:
      "Built a FastAPI pipeline that ingests job-competency data from a third-party vendor, reshapes it to internal spec, and routes it both to the application for display and to a machine-learning model as training data.",
    stack: ["FastAPI", "Python", "AWS"],
    flow: [
      [{ label: "Vendor data" }],
      [{ label: "Ingest", built: true }],
      [{ label: "Reshape to spec", built: true }],
      [{ label: "Application" }, { label: "ML training data" }],
    ],
  },
  {
    title: "Production performance optimization",
    role: "Senior Full-Stack Engineer, Korn Ferry",
    description:
      "Cut job listing page load from 4+ seconds to under 500 ms by moving filtering and pagination from the client to the backend and adding a Redis cache. Separately sped up the main page with partial caching and denormalized stored procedures.",
    stack: ["NestJS", "Redis", "MSSQL", "Angular"],
    flow: [
      [{ label: "Job listing in 4+ s" }],
      [{ label: "Backend filtering, pagination", built: true }],
      [{ label: "Redis cache", built: true }],
      [{ label: "Job listing under 500 ms" }],
    ],
  },
  {
    title: "Real-time live sports platform",
    role: "Lead Software Engineer, Draft Nation",
    description:
      "Built an async FastAPI ingestion layer that concurrently polled multiple third-party score feeds and pushed live updates over WebSockets, eliminating client-side polling on live match pages.",
    stack: ["FastAPI", "WebSockets", "Next.js", "AWS", "Vercel"],
    flow: [
      [{ label: "Score feed" }, { label: "Score feed" }, { label: "Score feed" }],
      [{ label: "Async ingestion", built: true }],
      [{ label: "WebSockets", built: true }],
      [{ label: "Live match pages" }],
    ],
  },
  {
    title: "Automated coding assessment platform",
    role: "Senior Software Developer, EliteBrains",
    description:
      "Built an online coding-assessment platform with Judge0, Node.js, Python, and React that automated candidate code execution and scoring, replacing a slower manual review process.",
    stack: ["Judge0", "Node.js", "Python", "React"],
    flow: [
      [{ label: "Candidate code" }],
      [{ label: "Run in Judge0", built: true }],
      [{ label: "Automatic scoring", built: true }],
      [{ label: "Score" }],
    ],
  },
  {
    title: "Monolith to microservices migration",
    role: "Senior Software Developer, NETLINKS Inc",
    description:
      "Led migration of a high-traffic job portal from a legacy PHP monolith to a MEAN-stack microservices architecture, decoupling tightly coupled modules into independently deployable services.",
    stack: ["Node.js", "Angular", "MongoDB", "AWS", "Terraform", "Docker"],
    flow: [
      [{ label: "PHP monolith" }],
      [{ label: "Decouple modules", built: true }],
      [
        { label: "Service", built: true },
        { label: "Service", built: true },
        { label: "Service", built: true },
      ],
    ],
  },
  {
    title: "Education portal at 1M+ users",
    role: "Software Developer, NETLINKS Inc",
    description:
      "Built a knowledge-management and education portal serving 1M+ users, designing the relational schema, backend APIs, and caching strategy that held performance steady under rising read load.",
    stack: ["Laravel", "MySQL", "Caching"],
    flow: [
      [{ label: "1M+ users" }],
      [{ label: "Backend APIs", built: true }],
      [{ label: "Cache", built: true }],
      [{ label: "Relational schema", built: true }],
    ],
  },
]

export function Projects() {
  return (
    <SectionBand id="projects" className="overflow-x-clip" inner="pt-20 lg:pt-28">
      <div className="grid gap-x-12 gap-y-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
        <div className="lg:col-span-7">
          <h2 className="text-display-lg">Systems I&apos;ve built</h2>
          <p className="text-lead mt-5 max-w-[60ch] text-text-muted">
            {YEARS_EXPERIENCE} years, 20+ completed projects and 40+ technologies, from real-time
            services to platforms with over a million users. I&apos;m also an AWS Certified AI
            Practitioner.
          </p>
        </div>
        <ul aria-label="How to read the diagrams" className="text-meta grid gap-2 lg:col-span-5 lg:pl-12">
          <li className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[7px] w-10 bg-flow-in" />
            What comes in
          </li>
          <li className="flex items-center gap-3">
            <span aria-hidden="true" className="h-5 w-10 rounded-block bg-ink" />
            What I built or changed
          </li>
          <li className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[7px] w-10 bg-flow-out" />
            What goes out
          </li>
        </ul>
      </div>

      <ol>
        {projects.map((project) => (
          <li key={project.title} className="grid lg:grid-cols-12">
            <div className="pb-7 lg:col-span-5 lg:border-t-2 lg:border-rule lg:py-12 lg:pr-12">
              <h3 className="text-display-sm">{project.title}</h3>
              <p className="text-meta mt-1 text-text-muted">{project.role}</p>
              <p className="mt-4 max-w-[60ch]">{project.description}</p>
              <p className="text-meta mt-4 text-text-muted">{project.stack.join(", ")}</p>
            </div>
            <div className="-mx-5 mb-14 bg-panel px-5 py-8 sm:-mx-8 sm:px-8 lg:bleed-right lg:col-span-7 lg:mx-0 lg:mb-0 lg:flex lg:items-center lg:py-10 lg:pr-0 lg:pl-12">
              <FlowDiagram stages={project.flow} className="w-full" />
            </div>
          </li>
        ))}
      </ol>
    </SectionBand>
  )
}
