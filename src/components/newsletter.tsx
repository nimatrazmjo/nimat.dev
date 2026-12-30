import { SectionBand } from "@/components/ui/section-band"
import { SplitSection } from "@/components/ui/split-section"
import { SubscribeForm } from "@/components/subscribe-form"

export function Newsletter() {
  return (
    <SectionBand id="newsletter" inner="pb-20 lg:pb-28">
      <SplitSection title="Get the next one by email">
        <div className="border-t-2 border-rule pt-6">
          <p className="max-w-[60ch]">
            Deep dives into cloud architecture, performance optimization, and modern web patterns,
            sent through Substack.
          </p>
          <SubscribeForm className="mt-6 max-w-xl" />
        </div>
      </SplitSection>
    </SectionBand>
  )
}
