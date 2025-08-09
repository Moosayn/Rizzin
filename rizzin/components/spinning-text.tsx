"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

interface SpinningTextProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function SpinningText({ children, className, ...props }: SpinningTextProps) {
  return (
    <div
      className={cn("inline-block font-extrabold text-6xl md:text-8xl lg:text-9xl animate-spin-slow", className)}
      {...props}
    >
      {children}
    </div>
  )
}
