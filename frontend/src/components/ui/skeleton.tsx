import * as React from "react"

import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("shimmer rounded-xl bg-bg-muted", className)}
      {...props}
    />
  )
}
Skeleton.displayName = "Skeleton"

export { Skeleton }
