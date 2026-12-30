"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const SUBSTACK_URL = "https://nimatrazmjo.substack.com"

/** Opens Substack's subscribe page in a new tab with the address filled in. */
export function SubscribeForm({ className }: { className?: string }) {
  return (
    <form
      className={cn("flex flex-col gap-3 sm:flex-row", className)}
      onSubmit={(event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get("email"))
        window.open(`${SUBSTACK_URL}/subscribe?email=${encodeURIComponent(email)}`, "_blank")
      }}
    >
      <Input
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        aria-label="Email address"
      />
      <Button type="submit">Join on Substack</Button>
    </form>
  )
}
