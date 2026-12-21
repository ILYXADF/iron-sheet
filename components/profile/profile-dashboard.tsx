"use client"

import * as React from "react"
import Link from "next/link"
import { AuthDialog } from "@/components/auth-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useTrainingStore } from "@/hooks/use-training-store"
import {
  LIFT_LABELS,
  type Discipline,
  type LiftKey,
  type SavedProgramRun,
} from "@/lib/programs/types"

const ONE_RM_CATEGORY_STORAGE_KEY = "iron-sheet:profile-1rm-category"

const DISCIPLINE_OPTIONS: Array<{ value: Discipline; label: string }> = [
  { value: "powerlifting", label: "Powerlifting (PL)" },
  { value: "weightlifting", label: "Weightlifting (WL)" },
  { value: "streetlifting", label: "Streetlifting (SL)" },
  { value: "bodybuilding", label: "Bodybuilding (BB)" },
]

const DISCIPLINE_LIFTS: Record<Discipline, LiftKey[]> = {
  powerlifting: ["back_squat", "bench_press", "deadlift"],
  weightlifting: ["snatch", "clean_and_jerk", "front_squat", "back_squat"],
  streetlifting: ["weighted_pullup", "weighted_dip", "muscle_up", "back_squat"],
  bodybuilding: ["back_squat", "bench_press", "deadlift"],
}

export function ProfileDashboard() {
  const {
    mode,
    userEmail,
    unit,
    oneRms,
    savedRuns,
    setOneRm,
    queueGuestSave,
    deleteProgramRun,
  } = useTrainingStore()

  const [authOpen, setAuthOpen] = React.useState(false)
  const [compareAId, setCompareAId] = React.useState<string>("")
  const [compareBId, setCompareBId] = React.useState<string>("")
  const [oneRmCategory, setOneRmCategory] =
    React.useState<Discipline>("powerlifting")

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(ONE_RM_CATEGORY_STORAGE_KEY)
      if (stored && stored in DISCIPLINE_LIFTS) {
        setOneRmCategory(stored as Discipline)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const handleOneRmCategoryChange = React.useCallback((next: Discipline) => {
    setOneRmCategory(next)
    try {
      window.localStorage.setItem(ONE_RM_CATEGORY_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }, [])

  React.useEffect(() => {
    if (savedRuns.length >= 1 && !compareAId) {
      setCompareAId(savedRuns[0].id)
    }
    if (savedRuns.length >= 2 && !compareBId) {
      setCompareBId(savedRuns[1].id)
    }
  }, [savedRuns, compareAId, compareBId])

  const avgGain = React.useMemo(() => {
    if (savedRuns.length === 0) return 0
    const sum = savedRuns.reduce((acc, r) => acc + r.percentGainPerBlock, 0)
    return Math.round((sum / savedRuns.length) * 100) / 100
  }, [savedRuns])

  const groupedByProgram = React.useMemo(() => {
    const map = new Map<
      string,
      {
        programName: string
        discipline: string
        runs: SavedProgramRun[]
        avgPercentPerBlock: number
        avgPercentPerWeek: number
      }
    >()

    for (const run of savedRuns) {
      const existing = map.get(run.programSlug)
      if (existing) {
        existing.runs.push(run)
      } else {
        map.set(run.programSlug, {
          programName: run.programName,
          discipline: run.discipline,
          runs: [run],
          avgPercentPerBlock: 0,
          avgPercentPerWeek: 0,
        })
      }
    }

    const list = Array.from(map.values()).map((entry) => {
      const avgBlock =
        entry.runs.reduce((a, r) => a + r.percentGainPerBlock, 0) /
        entry.runs.length
      const avgWeek =
        entry.runs.reduce(
          (a, r) => a + r.percentGainPerBlock / Math.max(1, r.durationWeeks),
          0
        ) / entry.runs.length
      return {
        ...entry,
        avgPercentPerBlock: Math.round(avgBlock * 100) / 100,
        avgPercentPerWeek: Math.round(avgWeek * 100) / 100,
      }
    })

    return list.sort((a, b) => b.avgPercentPerBlock - a.avgPercentPerBlock)
  }, [savedRuns])

  const maxAbsGain = React.useMemo(() => {
    return Math.max(
      1,
      ...groupedByProgram.map((g) => Math.abs(g.avgPercentPerBlock))
    )
  }, [groupedByProgram])

  const runA = savedRuns.find((r) => r.id === compareAId)
  const runB = savedRuns.find((r) => r.id === compareBId)

  return (
    <div className="flex flex-col gap-6">
      {/* Account Banner */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight">
                Profile &amp; Progress
              </h1>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {mode === "authenticated" ? "SYNCED" : "GUEST"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {mode === "authenticated"
                ? `Signed in as ${userEmail ?? "user"} — saved blocks sync across devices.`
                : "Guest mode does not save data. Sign in to save your 1RMs and completed blocks."}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (mode !== "authenticated") {
                queueGuestSave()
              }
              setAuthOpen(true)
            }}
          >
            {mode === "authenticated" ? "Account" : "Sign in with Google"}
          </Button>
        </CardContent>
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4">
          <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
            Blocks
          </p>
          <p className="font-mono text-xl font-semibold tabular-nums">
            {savedRuns.length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
            Avg % / Block
          </p>
          <p className="font-mono text-xl font-semibold tabular-nums">
            {avgGain >= 0 ? `+${avgGain}%` : `${avgGain}%`}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
            Top Program
          </p>
          <p className="truncate text-sm font-semibold">
            {groupedByProgram[0]?.programName ?? "—"}
          </p>
        </Card>
      </div>

      {/* Program Comparison & Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>Program Progress Comparison (% Gain / Block)</CardTitle>
        </CardHeader>
        <CardContent>
          {groupedByProgram.length === 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
              <p>
                No completed blocks saved yet. Open any program and click{" "}
                <strong className="text-foreground">
                  Finish &amp; Save Block
                </strong>{" "}
                to track your % gain per block and compare programs.
              </p>
              <Link href="/programs">
                <Button size="sm">Browse Programs</Button>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {groupedByProgram.map((item) => {
                const widthPct = Math.min(
                  100,
                  Math.round(
                    (Math.abs(item.avgPercentPerBlock) / maxAbsGain) * 100
                  )
                )
                return (
                  <div key={item.programName} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="truncate font-medium">
                          {item.programName}
                        </span>
                        <Badge
                          variant="outline"
                          className="font-mono text-[10px]"
                        >
                          {item.runs.length}×
                        </Badge>
                      </div>
                      <span className="shrink-0 font-mono font-semibold tabular-nums">
                        {item.avgPercentPerBlock >= 0
                          ? `+${item.avgPercentPerBlock}%`
                          : `${item.avgPercentPerBlock}%`}{" "}
                        <span className="text-muted-foreground">
                          ({item.avgPercentPerWeek >= 0 ? "+" : ""}
                          {item.avgPercentPerWeek}%/wk)
                        </span>
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${Math.max(4, widthPct)}%` }}
                      />
                    </div>
                  </div>
                )
              })}

              {savedRuns.length >= 2 && runA && runB && (
                <div className="mt-2 flex flex-col gap-3 border-t border-border/60 pt-4">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Side-by-Side Run Comparison
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={compareAId}
                      onChange={(e) => setCompareAId(e.target.value)}
                      className="h-9 rounded-xl border border-input bg-background px-2 text-xs"
                    >
                      {savedRuns.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.programName} (
                          {new Date(r.completedAt).toLocaleDateString()})
                        </option>
                      ))}
                    </select>
                    <select
                      value={compareBId}
                      onChange={(e) => setCompareBId(e.target.value)}
                      className="h-9 rounded-xl border border-input bg-background px-2 text-xs"
                    >
                      {savedRuns.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.programName} (
                          {new Date(r.completedAt).toLocaleDateString()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/20 p-3 font-mono text-xs">
                    {[runA, runB].map((r) => (
                      <div key={r.id} className="flex flex-col gap-1">
                        <span className="truncate font-sans font-semibold">
                          {r.programName}
                        </span>
                        <span className="text-muted-foreground">
                          {r.durationWeeks} wks · {r.completionRate}% done
                        </span>
                        <span>
                          Gain:{" "}
                          <strong>
                            {r.percentGainPerBlock >= 0 ? "+" : ""}
                            {r.percentGainPerBlock}%
                          </strong>
                        </span>
                        <span>
                          Added:{" "}
                          <strong>
                            {r.totalAddedLoad >= 0 ? "+" : ""}
                            {r.totalAddedLoad} {r.unit}
                          </strong>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current 1RMs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle>Current 1RMs ({unit})</CardTitle>
          <select
            aria-label="1RM category"
            value={oneRmCategory}
            onChange={(e) =>
              handleOneRmCategoryChange(e.target.value as Discipline)
            }
            className="h-8 rounded-xl border border-input bg-background px-2.5 text-xs font-medium"
          >
            {DISCIPLINE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {DISCIPLINE_LIFTS[oneRmCategory].map((lift) => (
              <label key={lift} className="flex flex-col gap-1">
                <span className="truncate text-[11px] font-medium text-muted-foreground uppercase">
                  {LIFT_LABELS[lift]}
                </span>
                <Input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={oneRms[lift] || ""}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value)
                    setOneRm(lift, Number.isNaN(val) ? 0 : val)
                  }}
                  className="h-9 font-mono tabular-nums"
                />
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Saved Block History */}
      {savedRuns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Saved Block History</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {savedRuns.map((run) => (
              <div
                key={run.id}
                className="flex flex-col gap-2 rounded-xl border border-border/80 bg-muted/20 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{run.programName}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {new Date(run.completedAt).toLocaleDateString()} ·{" "}
                      {run.durationWeeks} wks · {run.completionRate}% done
                      {run.includePeak ? " · Peak included" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {run.percentGainPerBlock >= 0 ? "+" : ""}
                      {run.percentGainPerBlock}%
                    </Badge>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => deleteProgramRun(run.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {Object.entries(run.endOneRms).map(([k, endVal]) => {
                    const lift = k as LiftKey
                    const startVal = run.startOneRms[lift] ?? 0
                    const delta =
                      Math.round(((endVal ?? 0) - startVal) * 10) / 10
                    return (
                      <span
                        key={lift}
                        className="rounded-lg border border-border bg-background px-2 py-1"
                      >
                        {LIFT_LABELS[lift]}: {startVal}→{endVal} {run.unit} (
                        {delta >= 0 ? `+${delta}` : delta})
                      </span>
                    )
                  })}
                </div>

                {run.notes && (
                  <p className="text-xs text-muted-foreground">{run.notes}</p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        nextPath="/profile"
      />
    </div>
  )
}
