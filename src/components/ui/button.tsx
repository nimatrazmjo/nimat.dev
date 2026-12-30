import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/** Two buttons exist, solid and outlined. Both follow the band's text colour, so no overrides. */
const buttonVariants = cva(
  [
    "inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center rounded-block px-6 py-2",
    "text-center font-display text-[1.0625rem] leading-tight font-semibold",
    "border-2 border-text transition-colors duration-100",
    "disabled:cursor-default disabled:opacity-60",
  ],
  {
    variants: {
      variant: {
        primary: "bg-text text-(--on-text) enabled:hover:bg-text-muted [a]:hover:bg-text-muted",
        secondary: "bg-transparent text-text hover:bg-text hover:text-(--on-text)",
      },
    },
    defaultVariants: { variant: "primary" },
  }
)

function Button({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  return <Comp className={cn(buttonVariants({ variant, className }))} {...props} />
}

export { Button }
