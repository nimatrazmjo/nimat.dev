import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionBand } from "@/components/ui/section-band"

/** Ends the reading pages: the way from an engineer's visit to a consulting conversation. */
export function ConsultingPrompt({ question }: { question: string }) {
  return (
    <SectionBand
      tone="panel"
      aria-label="Consulting"
      inner="flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:py-16"
    >
      <p className="text-display-md font-display font-bold text-balance">
        {question}
      </p>
      <Button asChild>
        <Link href="/#contact">Get in touch</Link>
      </Button>
    </SectionBand>
  )
}
