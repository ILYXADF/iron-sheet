"use client"

import * as React from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  CircleIcon,
  Download01Icon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  useTrainingStore,
  type RoundingIncrement,
} from "@/hooks/use-training-store"
import { buildProgramCsv, calculateLoad, formatLoad } from "@/lib/calc"
import {
  LIFT_LABELS,
  type ProgramWeek,
  type TrainingProgram,
} from "@/lib/programs/types"

export function ProgramSheet({ program }: { program: TrainingProgram }) {
  const {
    unit,
    roundingIncrement,
    oneRms,
    setRoundingIncrement,
    setOneRm,
    toggleRowCompleted,
    isRowCompleted,
  } = useTrainingStore()

  const [tmPercent, setTmPercent] = React.useState<number>(
    program.defaultTmPercent
  )
  const [selectedView, setSelectedView] = React.useState<number | "grid">(1)

  const totalRows = React.useMemo(
    () => program.weeks.reduce((acc, w) => acc + w.rows.length, 0),
    [program.weeks]
  )

  const completedCount = React.useMemo(() => {
    let count = 0
    for (const week of program.weeks) {
      for (const row of week.rows) {
        if (isRowCompleted(program.slug, row.id)) count += 1
      }
    }
    return count
  }, [program.slug, program.weeks, isRowCompleted])

  const visibleWeeks: ProgramWeek[] =
    selectedView === "grid"
      ? program.weeks
      : program.weeks.filter((w) => w.week === selectedView)

  const handleExportCsv = () => {
    const csv = buildProgramCsv(
      program,
      oneRms,
      tmPercent,
      roundingIncrement,
      unit
    )
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${program.slug}-${unit}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Top breadcrumb & title */}
      <div className="flex flex-col gap-2">
        <Link
          href={`/programs/${program.discipline}`}
          className="inline-flex w-fit items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
          <span>
            {program.discipline === "weightlifting"
              ? "Weightlifting"
              : "Powerlifting"}
          </span>
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                {program.name}
              </h1>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {completedCount}/{totalRows}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {program.description}
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            <HugeiconsIcon icon={Download01Icon} size={15} strokeWidth={1.75} />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* Sticky 1RM & Sheet Controls */}
      <div className="sticky top-14 z-30 rounded-2xl border border-border bg-card/95 p-3.5 shadow-xs backdrop-blur-md">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-end">
            {program.primaryLifts.map((liftKey) => (
              <label key={liftKey} className="flex flex-col gap-1 sm:w-36">
                <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  {LIFT_LABELS[liftKey]} 1RM ({unit})
                </span>
                <Input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={oneRms[liftKey] || ""}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value)
                    setOneRm(liftKey, Number.isNaN(val) ? 0 : val)
                  }}
                  className="h-9 font-mono tabular-nums"
                />
              </label>
            ))}

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                Round ({unit})
              </span>
              <div className="inline-flex h-9 items-center rounded-xl border border-border bg-muted/40 p-0.5">
                {([1, 2.5, 5] as RoundingIncrement[]).map((inc) => (
                  <button
                    key={inc}
                    type="button"
                    onClick={() => setRoundingIncrement(inc)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-colors ${
                      roundingIncrement === inc
                        ? "bg-background text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {inc}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                Training Max
              </span>
              <div className="inline-flex h-9 items-center rounded-xl border border-border bg-muted/40 p-0.5">
                {[100, 90].map((tm) => (
                  <button
                    key={tm}
                    type="button"
                    onClick={() => setTmPercent(tm)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-colors ${
                      tmPercent === tm
                        ? "bg-background text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tm}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Week Tabs + Full Grid Toggle */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
            {program.weeks.map((w) => {
              const active = selectedView === w.week
              return (
                <button
                  key={w.week}
                  type="button"
                  onClick={() => setSelectedView(w.week)}
                  className={`rounded-4xl px-3 py-1 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  W{w.week}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => setSelectedView("grid")}
              className={`ml-auto rounded-4xl border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                selectedView === "grid"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Full Grid
            </button>
          </div>
        </div>
      </div>

      {/* Spreadsheet Table(s) */}
      <div className="flex flex-col gap-5">
        {visibleWeeks.map((week) => (
          <section
            key={week.week}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold">
                  WEEK {week.week}
                </span>
                <span className="text-xs text-muted-foreground">
                  · {week.label}
                </span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                {week.rows.filter((r) => isRowCompleted(program.slug, r.id)).length}
                /{week.rows.length}
              </span>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="bg-muted/20 hover:bg-muted/20">
                  <TableHead className="w-14">Day</TableHead>
                  <TableHead>Movement</TableHead>
                  <TableHead className="w-24 text-right">Sets×Reps</TableHead>
                  <TableHead className="w-16 text-right">%</TableHead>
                  <TableHead className="w-24 text-right">Load</TableHead>
                  <TableHead className="w-12 text-center">Done</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {week.rows.map((row, idx) => {
                  const done = isRowCompleted(program.slug, row.id)
                  const oneRm = oneRms[row.liftKey] ?? 0
                  const load = calculateLoad(
                    oneRm,
                    row.percent,
                    tmPercent,
                    roundingIncrement,
                    row.addKg,
                    unit
                  )

                  return (
                    <TableRow
                      key={row.id}
                      onClick={() => toggleRowCompleted(program.slug, row.id)}
                      className={`cursor-pointer select-none ${
                        done
                          ? "bg-muted/50 text-muted-foreground"
                          : idx % 2 === 1
                            ? "bg-muted/15"
                            : ""
                      }`}
                    >
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {row.day}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span
                            className={`text-sm font-medium ${
                              done ? "line-through" : ""
                            }`}
                          >
                            {row.exercise}
                          </span>
                          {row.notes && (
                            <span className="text-[11px] text-muted-foreground">
                              {row.notes}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs tabular-nums">
                        {row.sets} × {row.reps}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs text-muted-foreground tabular-nums">
                        {row.percent}%
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm font-semibold text-foreground tabular-nums">
                        {formatLoad(load, unit)}
                      </TableCell>
                      <TableCell className="text-center">
                        <button
                          type="button"
                          aria-label={
                            done ? "Mark incomplete" : "Mark complete"
                          }
                          className="inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          {done ? (
                            <HugeiconsIcon
                              icon={CheckmarkCircle02Icon}
                              size={18}
                              strokeWidth={2}
                              className="text-foreground"
                            />
                          ) : (
                            <HugeiconsIcon
                              icon={CircleIcon}
                              size={18}
                              strokeWidth={1.5}
                            />
                          )}
                        </button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </section>
        ))}
      </div>
    </div>
  )
}
