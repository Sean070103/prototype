"use client"

import * as React from "react"
import { Moon, Sun, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="outline" size="sm" className="btn-premium-outline w-12 h-12 p-0">
        <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setTheme("light")}
        className={`w-12 h-12 p-0 transition-all duration-300 ${
          theme === "light" 
            ? "btn-premium shadow-lg" 
            : "btn-premium-outline hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <Sun className="w-4 h-4" />
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => setTheme("system")}
        className={`w-12 h-12 p-0 transition-all duration-300 ${
          theme === "system" 
            ? "btn-premium shadow-lg" 
            : "btn-premium-outline hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <Monitor className="w-4 h-4" />
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => setTheme("dark")}
        className={`w-12 h-12 p-0 transition-all duration-300 ${
          theme === "dark" 
            ? "btn-premium shadow-lg" 
            : "btn-premium-outline hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <Moon className="w-4 h-4" />
      </Button>
    </div>
  )
}
