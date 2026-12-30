import * as React from "react"

import { cn } from "@/lib/utils"

const fieldClass =
  "w-full min-w-0 rounded-block border-2 border-text-muted bg-enamel px-4 text-base text-ink placeholder:text-ink/75 hover:border-text"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(fieldClass, "h-12", className)} {...props} />
}

export { Input, fieldClass }
