"use client"

import * as React from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  CircleIcon,
  Download01Icon,
} from "@hugeicons/core-free-icons"
import { SaveBlockDialog } from "@/components/program/save-block-dialog"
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
import { useTrainingStore } from "@/hooks/use-training-store"
import {
  KG_INCREMENTS,
  LB_INCREMENTS,
  buildProgramCsv,
  calculateLoad,
  formatLoad,
} from "@/lib/calc"
import {
  LIFT_LABELS,
  type ProgramWeek,
  type TrainingProgram,
} from "@/lib/programs/types"

const DISCIPLINE_LABEL = {
  weightlifting: "Weightlifting",
  powerlifting: "Powerlifting",
  streetlifting: "Streetlifting",
  bodybuilding: "Bodybuilding",
} as const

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
  const [includePeak, setIncludePeak] = React.useState<boolean>(
    Boolean(program.hasBuiltInPeak)
  )
  const [selectedView, setSelectedView] = React.useState<number | "grid">(1)
  const [openAccessories, setOpenAccessories] = React.useState<
    Record<string, boolean>
  >({})
  const [saveOpen, setSaveOpen] = React.useState(false)

  React.useEffect(() => {
    setIncludePeak(Boolean(program.hasBuiltInPeak))
    setOpenAccessories({})
  }, [program.slug, program.hasBuiltInPeak])

  const toggleAccessories = React.useCallback((key: string) => {
    setOpenAccessories((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const activeWeeks = React.useMemo(
    () =>
      includePeak ? [...program.weeks, ...program.peakWeeks] : program.weeks,
    [includePeak, program.weeks, program.peakWeeks]
  )

  React.useEffect(() => {
    if (
      selectedView !== "grid" &&
      !activeWeeks.some((w) => w.week === selectedView)
    ) {
      setSelectedView(1)
    }
  }, [activeWeeks, selectedView])

  const totalRows = React.useMemo(
    () =>
      activeWeeks.reduce(
        (acc, w) => acc + w.rows.filter((r) => !r.isAccessory).length,
        0
      ),
    [activeWeeks]
  )

  const completedCount = React.useMemo(() => {
    let count = 0
    for (const week of activeWeeks) {
      for (const row of week.rows) {
        if (!row.isAccessory && isRowCompleted(program.slug, row.id)) {
          count += 1
        }
      }
    }
    return count
  }, [program.slug, activeWeeks, isRowCompleted])

  const completionRate =
    totalRows > 0 ? Math.round((completedCount / totalRows) * 100) : 0

  const visibleWeeks: ProgramWeek[] =
    selectedView === "grid"
      ? activeWeeks
      : activeWeeks.filter((w) => w.week === selectedView)

  const increments = unit === "kg" ? KG_INCREMENTS : LB_INCREMENTS

  const handleExportCsv = () => {
    const csv = buildProgramCsv(
      program,
      oneRms,
      tmPercent,
      roundingIncrement,
      unit,
      includePeak
    )
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${program.slug}-${unit}${includePeak ? "-peak" : ""}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      {/* Top breadcrumb & title */}
      <div className="flex flex-col gap-2">
        <Link
          href={`/programs/${program.discipline}`}
          className="inline-flex w-fit items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
          <span>{DISCIPLINE_LABEL[program.discipline]}</span>
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {program.name}
              </h1>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {completedCount}/{totalRows} ({completionRate}%)
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {program.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportCsv}>
              <HugeiconsIcon
                icon={Download01Icon}
                size={15}
                strokeWidth={1.75}
              />
              <span>CSV</span>
            </Button>
            <Button size="sm" onClick={() => setSaveOpen(true)}>
              Finish &amp; Save Block
            </Button>
          </div>
        </div>
      </div>

      {/* Sticky 1RM & Sheet Controls */}
      <div className="sticky top-14 z-30 rounded-2xl border border-border bg-card/95 p-3 shadow-xs backdrop-blur-md sm:p-3.5">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-end">
            {program.primaryLifts.map((liftKey) => (
              <label key={liftKey} className="flex flex-col gap-1 sm:w-36">
                <span className="truncate text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  {LIFT_LABELS[liftKey]} ({unit})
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
                {increments.map((inc) => (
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

            {program.peakWeeks.length > 0 && (
              <label className="col-span-2 flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 text-xs font-medium select-none sm:col-span-1">
                <input
                  type="checkbox"
                  checked={includePeak}
                  onChange={(e) => setIncludePeak(e.target.checked)}
                  className="size-4 accent-primary"
                />
                <span>
                  {program.hasBuiltInPeak
                    ? `Include Peak Phase (W${program.peakWeeks[0].week}${
                        program.peakWeeks.length > 1
                          ? `–W${program.peakWeeks[program.peakWeeks.length - 1].week}`
                          : ""
                      })`
                    : `Include Peak Week (+${program.peakWeeks.length} wk${
                        program.peakWeeks.length > 1 ? "s" : ""
                      })`}
                </span>
              </label>
            )}
          </div>

          {/* Week Tabs + Full Grid Toggle */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
            {activeWeeks.map((w) => {
              const active = selectedView === w.week
              const isPeak = w.phase === "peak"
              return (
                <button
                  key={w.week}
                  type="button"
                  onClick={() => setSelectedView(w.week)}
                  className={`rounded-4xl px-2.5 py-1 font-mono text-xs font-medium transition-colors sm:px-3 ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : isPeak
                        ? "border border-border bg-muted/40 text-foreground hover:bg-muted"
                        : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  W{w.week}
                  {isPeak ? "★" : ""}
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
            <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2.5 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 font-mono text-xs font-semibold">
                  WEEK {week.week}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  · {week.label}
                </span>
                {week.phase && (
                  <Badge
                    variant="outline"
                    className="hidden font-mono text-[10px] uppercase sm:inline-flex"
                  >
                    {week.phase}
                  </Badge>
                )}
              </div>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {
                  week.rows.filter(
                    (r) => !r.isAccessory && isRowCompleted(program.slug, r.id)
                  ).length
                }
                /{week.rows.filter((r) => !r.isAccessory).length}
              </span>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="bg-muted/20 hover:bg-muted/20">
                  <TableHead className="w-11 px-2 sm:w-14 sm:px-3">
                    Day
                  </TableHead>
                  <TableHead className="px-2 sm:px-3">Movement</TableHead>
                  <TableHead className="w-16 px-2 text-right sm:w-24 sm:px-3">
                    Sets×Reps
                  </TableHead>
                  <TableHead className="hidden w-16 px-2 text-right sm:table-cell sm:px-3">
                    %
                  </TableHead>
                  <TableHead className="w-20 px-2 text-right sm:w-24 sm:px-3">
                    Load
                  </TableHead>
                  <TableHead className="w-10 px-2 text-center sm:w-12 sm:px-3">
                    Done
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(() => {
                  const dayGroups: Array<{
                    day: string
                    mainRows: typeof week.rows
                    accRows: typeof week.rows
                  }> = []
                  const byDay = new Map<
                    string,
                    {
                      day: string
                      mainRows: typeof week.rows
                      accRows: typeof week.rows
                    }
                  >()
                  for (const row of week.rows) {
                    let grp = byDay.get(row.day)
                    if (!grp) {
                      grp = { day: row.day, mainRows: [], accRows: [] }
                      byDay.set(row.day, grp)
                      dayGroups.push(grp)
                    }
                    if (row.isAccessory) {
                      grp.accRows.push(row)
                    } else {
                      grp.mainRows.push(row)
                    }
                  }

                  let rowCounter = 0
                  return dayGroups.map((group) => {
                    const accKey = `${week.week}-${group.day}`
                    const accOpen = Boolean(openAccessories[accKey])
                    const accDoneCount = group.accRows.filter((r) =>
                      isRowCompleted(program.slug, r.id)
                    ).length

                    return (
                      <React.Fragment key={accKey}>
                        {group.mainRows.map((row) => {
                          const idx = rowCounter++
                          const done = isRowCompleted(program.slug, row.id)
                          const oneRm = row.liftKey
                            ? (oneRms[row.liftKey] ?? 0)
                            : 0
                          const load = row.percent
                            ? calculateLoad(
                                oneRm,
                                row.percent,
                                tmPercent,
                                roundingIncrement,
                                row.addKg,
                                row.addLb,
                                unit
                              )
                            : 0

                          return (
                            <TableRow
                              key={row.id}
                              onClick={() =>
                                toggleRowCompleted(program.slug, row.id)
                              }
                              className={`cursor-pointer select-none ${
                                done
                                  ? "bg-muted/50 text-muted-foreground"
                                  : idx % 2 === 1
                                    ? "bg-muted/15"
                                    : ""
                              }`}
                            >
                              <TableCell className="px-2 py-2 font-mono text-xs text-muted-foreground sm:px-3 sm:py-2.5">
                                {row.day}
                              </TableCell>
                              <TableCell className="px-2 py-2 sm:px-3 sm:py-2.5">
                                <div className="flex flex-col gap-0.5">
                                  <span
                                    className={`text-xs font-medium sm:text-sm ${
                                      done ? "line-through" : ""
                                    }`}
                                  >
                                    {row.exercise}
                                  </span>
                                  {(row.notes || row.rpe) && (
                                    <span className="text-[11px] text-muted-foreground">
                                      {[row.rpe, row.notes]
                                        .filter(Boolean)
                                        .join(" · ")}
                                    </span>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-2 py-2 text-right font-mono text-xs tabular-nums sm:px-3 sm:py-2.5">
                                {row.sets}×{row.reps}
                              </TableCell>
                              <TableCell className="hidden px-2 py-2 text-right font-mono text-xs text-muted-foreground tabular-nums sm:table-cell sm:px-3 sm:py-2.5">
                                {row.percent ? `${row.percent}%` : "—"}
                              </TableCell>
                              <TableCell className="px-2 py-2 text-right font-mono text-xs font-semibold text-foreground tabular-nums sm:px-3 sm:py-2.5 sm:text-sm">
                                {load > 0 ? (
                                  formatLoad(load, unit)
                                ) : row.rpe ? (
                                  <span className="text-xs font-medium text-muted-foreground">
                                    {row.rpe}
                                  </span>
                                ) : (
                                  "—"
                                )}
                              </TableCell>
                              <TableCell className="px-2 py-2 text-center sm:px-3 sm:py-2.5">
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

                        {group.accRows.length > 0 && (
                          <TableRow
                            onClick={() => toggleAccessories(accKey)}
                            className="cursor-pointer bg-muted/10 hover:bg-muted/30 select-none"
                          >
                            <TableCell
                              colSpan={6}
                              className="px-2 py-1.5 sm:px-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                  <HugeiconsIcon
                                    icon={ArrowRight01Icon}
                                    size={14}
                                    strokeWidth={1.75}
                                    className={`transition-transform ${
                                      accOpen ? "rotate-90 text-foreground" : ""
                                    }`}
                                  />
                                  <span className="font-medium text-foreground/85">
                                    Optional Accessories ({group.accRows.length})
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className="px-1.5 py-0 font-mono text-[9px] text-muted-foreground"
                                  >
                                    OPTIONAL
                                  </Badge>
                                </div>
                                {accDoneCount > 0 && (
                                  <span className="font-mono text-[11px] text-muted-foreground">
                                    {accDoneCount}/{group.accRows.length}
                                  </span>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        )}

                        {accOpen &&
                          group.accRows.map((row) => {
                            const done = isRowCompleted(program.slug, row.id)
                            return (
                              <TableRow
                                key={row.id}
                                onClick={() =>
                                  toggleRowCompleted(program.slug, row.id)
                                }
                                className={`cursor-pointer bg-muted/25 select-none ${
                                  done ? "text-muted-foreground opacity-75" : ""
                                }`}
                              >
                                <TableCell className="px-2 py-2 font-mono text-[11px] text-muted-foreground sm:px-3">
                                  ↳
                                </TableCell>
                                <TableCell className="px-2 py-2 sm:px-3">
                                  <div className="flex flex-col gap-0.5 pl-1">
                                    <div className="flex items-center gap-1.5">
                                      <span
                                        className={`text-xs font-medium ${
                                          done ? "line-through" : ""
                                        }`}
                                      >
                                        {row.exercise}
                                      </span>
                                      <Badge
                                        variant="outline"
                                        className="px-1.5 py-0 font-mono text-[9px] text-muted-foreground"
                                      >
                                        OPTIONAL
                                      </Badge>
                                    </div>
                                    {row.notes && (
                                      <span className="text-[11px] text-muted-foreground">
                                        {row.notes}
                                      </span>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell className="px-2 py-2 text-right font-mono text-xs tabular-nums sm:px-3">
                                  {row.sets}×{row.reps}
                                </TableCell>
                                <TableCell className="hidden px-2 py-2 text-right font-mono text-xs text-muted-foreground sm:table-cell sm:px-3">
                                  —
                                </TableCell>
                                <TableCell className="px-2 py-2 text-right font-mono text-xs font-medium text-muted-foreground sm:px-3">
                                  {row.rpe ?? "RPE 8"}
                                </TableCell>
                                <TableCell className="px-2 py-2 text-center sm:px-3">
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
                                        size={17}
                                        strokeWidth={2}
                                        className="text-foreground"
                                      />
                                    ) : (
                                      <HugeiconsIcon
                                        icon={CircleIcon}
                                        size={17}
                                        strokeWidth={1.5}
                                      />
                                    )}
                                  </button>
                                </TableCell>
                              </TableRow>
                            )
                          })}
                      </React.Fragment>
                    )
                  })
                })()}
              </TableBody>
            </Table>
          </section>
        ))}
      </div>

      <SaveBlockDialog
        open={saveOpen}
        onOpenChange={setSaveOpen}
        program={program}
        includePeak={includePeak}
        completionRate={completionRate}
      />
    </div>
  )
}
