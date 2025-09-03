import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-premium-loading bg-gray-200 dark:bg-gray-700 rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
