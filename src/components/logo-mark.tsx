import { cn } from "@/lib/utils"

/**
 * The N from Nimat's logo: two lines that run through each other. The logo's thin R is left out,
 * because it breaks up at this size. Decorative, so set it beside the name and never on its own.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 119.4 133"
      fill="currentColor"
      className={cn("w-auto shrink-0", className)}
    >
      <path d="M28.7837 60.8532V84.3532L46.7537 94.7232L70.4937 108.433L88.1337 118.613L100.954 110.623L105.414 107.843L118.934 99.4131V32.0632L114.994 29.7932L64.7437 0.783203L55.7537 16.3432L100.954 42.4432V89.4332L87.7737 97.6531L46.7537 73.9732V60.8532H28.7837Z" />
      <path d="M0.443359 34.4532V101.323L18.4133 111.693L55.1533 132.913L64.1433 117.343L18.4133 90.9432V44.4232L31.9534 35.9832L72.3633 59.3132V72.8732H90.3333V48.9332L82.9534 44.6732L47.8733 24.4232L31.5933 15.0232L26.8433 17.9732L26.8333 17.9832L5.05334 31.5732L0.443359 34.4532Z" />
    </svg>
  )
}
