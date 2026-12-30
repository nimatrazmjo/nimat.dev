"use client"

import { Button } from "@/components/ui/button"

const APPOINTMENT_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3EMlsl4mH3NKHCy9AFYbpU814R5lEWOQaDNFNcK8wcxzExE7YbyNl7GytRnvFgIRDJQ_gmKBb7?gv=true"

export function CalendarButton({ className }: { className?: string }) {
  return (
    <Button asChild variant="primary" size="sm" className={className}>
      <a href={APPOINTMENT_URL} target="_blank" rel="noopener noreferrer">
        Book a Meeting
      </a>
    </Button>
  )
}
