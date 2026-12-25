"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { SectionBand } from "@/components/ui/section-band"
import { CalendarButton } from "./calendar-button"

const navItems = [
  { name: "Home", id: "home", href: "/#home" },
  { name: "Projects", id: "projects", href: "/#projects" },
  { name: "Articles", id: "articles", href: "/#articles" },
  { name: "Resources", id: "resources", href: "/resources" },
  { name: "Contact", id: "contact", href: "/#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState("home")
  const pathname = usePathname()
  const isHome = pathname === "/"
  // Scroll position only means something on the home page; elsewhere the route decides.
  const active = isHome ? activeSection : pathname.slice(1)

  React.useEffect(() => {
    if (!isHome) return

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  return (
    <SectionBand
      as="header"
      tone="base"
      className="sticky top-0 z-50 border-b border-border bg-band-base/85 backdrop-blur-md"
      inner="flex items-center justify-between py-5"
    >
      <Link
        href="/#home"
        className="flex items-center gap-2.5 font-mono text-sm font-semibold !text-band-ink"
      >
        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-brand text-[12px] font-bold text-[#04222b]">
          NR
        </span>
        nimat.razmjo
      </Link>

      {/* Nav labels stay monospace; active/hover is an accent job. */}
      <nav className="hidden items-center gap-5 font-mono text-meta uppercase md:flex lg:gap-8">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={active === item.id ? "true" : undefined}
            className={cn(
              "transition-colors hover:!text-brand-ink",
              active === item.id ? "!text-brand-ink" : "!text-band-ink-muted"
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="hidden md:block">
          <CalendarButton />
        </div>
        <button
          className="text-band-ink md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-border bg-band-base md:hidden"
          >
            <nav className="flex flex-col gap-1 p-6 font-mono text-xs uppercase tracking-wider">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "py-3 transition-colors hover:!text-brand-ink",
                    active === item.id ? "!text-brand-ink" : "!text-band-ink-muted"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="mt-4 border-t border-border pt-4">
                <CalendarButton className="w-full" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionBand>
  )
}
