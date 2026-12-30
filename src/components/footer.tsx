import Link from "next/link"
import { SectionBand } from "@/components/ui/section-band"
import { LogoMark } from "@/components/logo-mark"
import { SubscribeForm } from "@/components/subscribe-form"
import { AVAILABILITY, ROLE } from "@/config"

const siteLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#articles", label: "Engineering notes" },
  { href: "/resources", label: "Resources" },
  { href: "/#contact", label: "Contact" },
]

const profiles = [
  { href: "https://github.com/nimatrazmjo", label: "GitHub" },
  { href: "https://linkedin.com/in/nimatrazmjo", label: "LinkedIn" },
  { href: "https://twitter.com/nimatrazmjo", label: "Twitter" },
]

const linkClass =
  "inline-flex min-h-11 items-center decoration-2 underline-offset-4 hover:underline"

/** `newsletter` is off on the home page, which has the same form further up. */
export function Footer({ newsletter = true }: { newsletter?: boolean }) {
  return (
    <SectionBand as="footer" tone="ink" inner="grid gap-x-12 gap-y-10 py-14 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-6">
        <p className="text-display-md flex items-center gap-4 font-display font-bold">
          <LogoMark className="h-[1.2em]" />
          Nimat Razmjo
        </p>
        <p className="mt-3 text-text-muted">
          {ROLE}. {AVAILABILITY}.
        </p>
        {newsletter && (
          <div className="mt-9 max-w-md">
            <p className="mb-3">New engineering notes by email, on Substack.</p>
            <SubscribeForm />
          </div>
        )}
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-6">
        <ul>
          {siteLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {profiles.map(({ href, label }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {label}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-meta border-t-2 border-rule pt-6 text-text-muted lg:col-span-12">
        © {new Date().getFullYear()} Nimat Razmjo. All rights reserved.
      </p>
    </SectionBand>
  )
}
