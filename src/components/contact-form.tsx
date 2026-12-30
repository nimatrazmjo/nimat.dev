"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { sendEmail } from "@/actions/contact"
import { cn } from "@/lib/utils"

const labelClass = "mb-2 block font-display font-semibold"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [status, setStatus] = React.useState<{ type: "success" | "error"; message: string } | null>(
    null
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setIsSubmitting(true)
    setStatus(null)

    const formData = new FormData(form)
    try {
      const result = await sendEmail({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        message: String(formData.get("message")),
      })
      if (result.success) {
        setStatus({ type: "success", message: "Message sent. I'll get back to you soon." })
        form.reset()
      } else {
        setStatus({ type: "error", message: result.error || "Your message wasn't sent." })
      }
    } catch {
      setStatus({
        type: "error",
        message: "Your message wasn't sent. Try again, or write to me by email.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Full name
        </label>
        <Input id="contact-name" name="name" required autoComplete="name" />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email address
        </label>
        <Input id="contact-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Your project
        </label>
        <Textarea id="contact-message" name="message" required rows={6} />
      </div>
      <Button type="submit" disabled={isSubmitting} className="sm:justify-self-start sm:px-10">
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
      {/* Always mounted, so a screen reader announces the text when it arrives. */}
      <p
        role="status"
        className={cn(
          status && "rounded-block border-2 bg-enamel px-4 py-3",
          status?.type === "success" ? "border-ink" : "border-flow-out"
        )}
      >
        {status?.message}
      </p>
    </form>
  )
}
