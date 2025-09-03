"use client"

import * as React from "react"
import { Search, Filter, X, TrendingUp, Users, DollarSign, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SearchSuggestion {
  id: string
  type: "recent" | "popular" | "suggestion"
  text: string
  icon: React.ComponentType<{ className?: string }>
  category: string
}

interface SearchFilter {
  id: string
  label: string
  value: string
  options: { label: string; value: string }[]
}

interface AdvancedSearchProps {
  placeholder?: string
  onSearch?: (query: string, filters: Record<string, string>) => void
  suggestions?: SearchSuggestion[]
  filters?: SearchFilter[]
  className?: string
}

export function AdvancedSearch({
  placeholder = "Search everything...",
  onSearch,
  suggestions = [],
  filters = [],
  className,
}: AdvancedSearchProps) {
  const [query, setQuery] = React.useState("")
  const [isExpanded, setIsExpanded] = React.useState(false)
  const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({})
  const [showSuggestions, setShowSuggestions] = React.useState(false)

  const handleSearch = () => {
    onSearch?.(query, activeFilters)
    setShowSuggestions(false)
  }

  const handleFilterChange = (filterId: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterId]: value
    }))
  }

  const removeFilter = (filterId: string) => {
    const newFilters = { ...activeFilters }
    delete newFilters[filterId]
    setActiveFilters(newFilters)
  }

  const clearAllFilters = () => {
    setActiveFilters({})
  }

  const hasActiveFilters = Object.keys(activeFilters).length > 0

  return (
    <div className={cn("relative", className)}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="pl-10 pr-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 focus:ring-2 focus:ring-black dark:focus:ring-white rounded-xl"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className={cn(
              "h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200",
              isExpanded && "bg-gray-100 dark:bg-gray-800"
            )}
          >
            <Filter className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleSearch}
            className="btn-premium h-8 px-4 text-sm"
          >
            Search
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="text-sm text-gray-600 dark:text-gray-400">Filters:</span>
          {Object.entries(activeFilters).map(([filterId, value]) => {
            const filter = filters.find(f => f.id === filterId)
            const option = filter?.options.find(o => o.value === value)
            return (
              <Badge
                key={filterId}
                variant="secondary"
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {filter?.label}: {option?.label}
                <button
                  onClick={() => removeFilter(filterId)}
                  className="ml-2 hover:text-red-500 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )
          })}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="mt-4 p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 rounded-2xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filters.map((filter) => (
              <div key={filter.id} className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {filter.label}
                </label>
                <select
                  value={activeFilters[filter.id] || ""}
                  onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                >
                  <option value="">All</option>
                  {filter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-gray-200/30 dark:border-gray-700/30 rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4">
            <div className="space-y-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => {
                    setQuery(suggestion.text)
                    setShowSuggestions(false)
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                >
                  <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                    <suggestion.icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {suggestion.text}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {suggestion.category}
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "text-xs",
                      suggestion.type === "recent" && "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
                      suggestion.type === "popular" && "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
                      suggestion.type === "suggestion" && "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                    )}
                  >
                    {suggestion.type}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
