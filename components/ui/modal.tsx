"use client"

import * as React from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
  showCloseButton?: boolean
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className,
  showCloseButton = true,
}: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 dark:bg-white/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        className={cn(
          "relative w-full max-w-2xl mx-4 bg-white/95 dark:bg-black/95 backdrop-blur-xl rounded-3xl border border-gray-200/30 dark:border-gray-700/30 shadow-2xl animate-premium-enter",
          className
        )}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200/30 dark:border-gray-700/30">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-10 w-10 p-0 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5" />
              </Button>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

// Modal trigger button component
interface ModalTriggerProps {
  children: React.ReactNode
  onClick: () => void
  variant?: "default" | "outline" | "secondary"
  size?: "sm" | "md" | "lg"
  className?: string
}

export function ModalTrigger({
  children,
  onClick,
  variant = "default",
  size = "md",
  className,
}: ModalTriggerProps) {
  const buttonClasses = cn(
    variant === "default" && "btn-premium",
    variant === "outline" && "btn-premium-outline",
    variant === "secondary" && "btn-premium-secondary",
    size === "sm" && "px-4 py-2 text-sm",
    size === "md" && "px-6 py-3",
    size === "lg" && "px-8 py-4 text-lg",
    className
  )

  return (
    <Button onClick={onClick} className={buttonClasses}>
      {children}
    </Button>
  )
}
