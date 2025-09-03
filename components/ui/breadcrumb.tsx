"use client"

import * as React from "react"
import { ChevronRight, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BreadcrumbItem {
  label: string
  href?: string
  icon?: React.ComponentType<{ className?: string }>
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  onNavigate?: (href: string) => void
}

export function Breadcrumb({ items, className, onNavigate }: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center space-x-1 text-sm", className)}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onNavigate?.("/")}
        className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
      >
        <Home className="w-4 h-4" />
      </Button>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          {item.href ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate?.(item.href!)}
              className="h-8 px-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              {item.icon && <item.icon className="w-4 h-4 mr-1" />}
              {item.label}
            </Button>
          ) : (
            <span className="px-2 py-1 text-gray-900 dark:text-white font-medium">
              {item.icon && <item.icon className="w-4 h-4 mr-1 inline" />}
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
