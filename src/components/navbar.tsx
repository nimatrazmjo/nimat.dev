"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { SectionBand } from "@/components/ui/section-band"
import { LogoMark } from "@/components/logo-mark"
import { CalendarButton } from "./calendar-button"

const navItems = [
  { name: "Projects", id: "projects", href: "/#projects" },
  { name: "Articles", id: "articles", href: "/#articles" },
  { name: "Resources", id: "resources", href: "/resources" },
  { name: "Contact", id: "contact", href: "/#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [activeSection, setActiveSection] = React.useState("home")
  const menuButton = React.useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"
  // Scroll position only means something on the home page; elsewhere the route decides.
  const active = isHome ? activeSection : pathname.split("/")[1]

  React.useEffect(() => {
    if (!isHome) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    )

    for (const id of ["home", ...navItems.map((item) => item.id)]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [isHome])

  React.useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [isOpen])

  const links = navItems.map((item) => (
    <Link
      key={item.id}
      href={item.href}
      onClick={() => setIsOpen(false)}
      aria-current={active !== item.id ? undefined : pathname === item.href ? "page" : "true"}
      className={cn(
        "flex min-h-11 items-center underline decoration-transparent decoration-3 underline-offset-8 transition-colors hover:decoration-ink",
        active === item.id && "decoration-ink"
      )}
    >
      {item.name}
    </Link>
  ))

  return (
    <SectionBand
      as="header"
      tone="panel"
      className="sticky top-0 z-50 border-b-2 border-panel-seam"
      inner="flex h-[74px] items-center justify-between gap-6"
    >
      <Link
        href="/#home"
        className="flex min-h-11 items-center gap-3 font-display text-[1.375rem] font-bold tracking-tight whitespace-nowrap"
      >
        <LogoMark className="h-8" />
        Nimat Razmjo
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-5 font-display font-semibold md:flex lg:gap-8">
        {links}
        <CalendarButton variant="secondary" className="min-h-11 px-5" />
      </nav>

      <button
        ref={menuButton}
        type="button"
        className="-mr-3 min-h-11 cursor-pointer px-3 font-display text-lg font-semibold md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b-2 border-panel-seam bg-panel px-5 pt-2 pb-6 font-display text-xl font-semibold sm:px-8 md:hidden"
      >
        {links}
        <CalendarButton className="mt-4 w-full" />
      </nav>
    </SectionBand>
  )
}
