"use client"

import * as React from "react"
import { ProgramCard } from "@/components/program/program-card"
import type { TrainingProgram } from "@/lib/programs/types"

interface ProgramBrowserProps {
  programs: TrainingProgram[]
  categories: string[]
}

export function ProgramBrowser({
  programs,
  categories,
}: ProgramBrowserProps) {
  const [selectedCategory, setSelectedCategory] = React.useState("All")

  const filtered =
    selectedCategory === "All"
      ? programs
      : programs.filter((p) => p.category === selectedCategory)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-1.5" role="tablist">
        {categories.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-4xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((program) => (
          <ProgramCard key={program.slug} program={program} />
        ))}
      </div>
    </div>
  )
}
