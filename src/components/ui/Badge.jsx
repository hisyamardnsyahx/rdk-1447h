import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "./lib/utils.js"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-rdk-maroon text-rdk-cream shadow hover:bg-rdk-maroon/80",
        secondary:
          "border-transparent bg-rdk-gold text-rdk-maroon hover:bg-rdk-gold/80",
        destructive:
          "border-transparent bg-[#D0021B] text-white shadow hover:bg-[#D0021B]/80", // Hardcoded bright red from image
        outline: "text-rdk-maroon border-rdk-maroon",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge }