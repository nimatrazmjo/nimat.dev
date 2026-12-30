import { SectionBand } from "@/components/ui/section-band"
import { ContactForm } from "@/components/contact-form"
import { AUTHORIZED_EMAIL, CAPABILITIES } from "@/config"

export function Contact() {
  return (
    <SectionBand id="contact" tone="panel" inner="py-20 lg:py-28">
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-display-lg max-w-[14ch]">Tell me what you&apos;re building.</h2>
          <p className="text-lead mt-6 max-w-[50ch]">
            I take consulting engagements: backend and cloud architecture, migrations, or shipping a
            feature end to end. I&apos;m not looking for full-time roles.
          </p>
          <ul className="mt-8 max-w-[50ch] border-b-2 border-panel-seam">
            {CAPABILITIES.map((capability) => (
              <li
                key={capability}
                className="border-t-2 border-panel-seam py-2.5 font-display font-semibold"
              >
                {capability}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-[auto_1fr]">
            <div>
              <dt className="text-meta text-text-muted">Email</dt>
              <dd>
                <a href={`mailto:${AUTHORIZED_EMAIL}`} className="link inline-flex min-h-11 items-center">
                  {AUTHORIZED_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-meta text-text-muted">Discord and Telegram</dt>
              <dd className="flex min-h-11 items-center">@nimatrazmjo</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </SectionBand>
  )
}
