"use client"

import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[1rem] text-[0.95rem] font-semibold tracking-[0.01em] transition-[transform,filter,box-shadow,background-color,border-color,color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500/60 disabled:pointer-events-none disabled:opacity-50 transform-gpu [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-slate-900/90 bg-slate-950 text-white shadow-[0_16px_34px_rgba(15,23,42,0.16)] hover:border-slate-800 hover:bg-slate-900 hover:shadow-[0_18px_36px_rgba(15,23,42,0.2)]",
        premium:
          "border border-cyan-400/25 bg-[linear-gradient(135deg,rgba(8,15,34,1),rgba(16,37,72,0.98))] text-white shadow-[0_20px_44px_rgba(8,22,46,0.24)] hover:brightness-[1.04] hover:shadow-[0_24px_52px_rgba(8,22,46,0.3)]",
        destructive:
          "border border-rose-600/80 bg-rose-600 text-white shadow-lg hover:bg-rose-500",
        outline:
          "border border-slate-300/90 bg-white/92 text-slate-900 shadow-[0_10px_24px_rgba(15,23,42,0.06)] hover:border-slate-400 hover:bg-white",
        secondary:
          "border border-slate-200/90 bg-slate-50 text-slate-900 shadow-[0_10px_22px_rgba(15,23,42,0.04)] hover:bg-slate-100",
        ghost:
          "text-slate-700 hover:bg-slate-100",
        link:
          "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 rounded-[0.85rem] px-4 text-sm",
        lg: "h-12 rounded-[1rem] px-8 text-base",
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
    const reducedMotion = useReducedMotion()
    const Comp = asChild ? Slot : "button"

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        />
      )
    }

    return (
      <motion.button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        transition={
          reducedMotion
            ? undefined
            : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
        }
        whileHover={
          reducedMotion
            ? undefined
            : variant === "link"
              ? { opacity: 0.9 }
              : { scale: 1.015, y: -1 }
        }
        whileTap={
          reducedMotion
            ? undefined
            : variant === "link"
              ? { opacity: 0.85 }
              : { scale: 0.985, y: 0 }
        }
        {...(props as any)}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
