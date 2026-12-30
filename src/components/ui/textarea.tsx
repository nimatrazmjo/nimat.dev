import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldClass } from "@/components/ui/input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea className={cn(fieldClass, "field-sizing-content min-h-36 py-3", className)} {...props} />
  )
}

export { Textarea }
