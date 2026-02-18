import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-accent text-white border-4 border-secondary shadow-hard hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
        destructive: "bg-red-500 text-white border-4 border-secondary shadow-hard hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
        outline: "border-4 border-secondary bg-white text-black shadow-hard hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
        secondary: "bg-secondary text-white border-4 border-white shadow-hard hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
        ghost: "hover:bg-accent/10 hover:text-accent",
        link: "text-accent underline-offset-4 hover:underline",
        brutal: "bg-accent text-white border-2 border-secondary font-heading text-base lg:text-lg uppercase tracking-wider glitch-hover",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-14 px-8 text-lg",
        "2xl": "h-20 px-12 text-xl",
        "3xl": "h-24 px-16 text-2xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
