"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { AuthDialog } from "@/components/auth-dialog"
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useTrainingStore } from "@/hooks/use-training-store"
import { calculateBlockProgress, calculateEpley1RM } from "@/lib/calc"
import {
  LIFT_LABELS,
  type LiftKey,
  type TrainingProgram,
} from "@/lib/programs/types"

interface SaveBlockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  program: TrainingProgram
  includePeak: boolean
  completionRate: number
}

export function SaveBlockDialog({
  open,
  onOpenChange,
  program,
  includePeak,
  completionRate,
}: SaveBlockDialogProps) {
  const router = useRouter()
  const { mode, unit, oneRms, saveProgramRun, queueGuestSave } = useTrainingStore()
  const [authPromptOpen, setAuthPromptOpen] = React.useState(false)

  const [endOneRms, setEndOneRms] = React.useState<Partial<Record<LiftKey, number>>>({})
  const [updateCurrentOneRms, setUpdateCurrentOneRms] = React.useState(true)
  const [notes, setNotes] = React.useState("")

  // Inline Epley e1RM helper state
  const [showCalc, setShowCalc] = React.useState(false)
  const [calcLift, setCalcLift] = React.useState<LiftKey>(program.primaryLifts[0])
  const [calcWeight, setCalcWeight] = React.useState("")
  const [calcReps, setCalcReps] = React.useState("")

  React.useEffect(() => {
    if (!open) return
    const initial: Partial<Record<LiftKey, number>> = {}
    for (const lift of program.primaryLifts) {
      initial[lift] = oneRms[lift] ?? 0
    }
    setEndOneRms(initial)
    setCalcLift(program.primaryLifts[0])
  }, [open, program.primaryLifts, oneRms])

  const startOneRms = React.useMemo(() => {
    const start: Partial<Record<LiftKey, number>> = {}
    for (const lift of program.primaryLifts) {
      start[lift] = oneRms[lift] ?? 0
    }
    return start
  }, [program.primaryLifts, oneRms])

  const { percentGainPerBlock, totalAddedLoad } = React.useMemo(
    () => calculateBlockProgress(startOneRms, endOneRms, program.primaryLifts),
    [startOneRms, endOneRms, program.primaryLifts]
  )

  const e1rmPreview = React.useMemo(() => {
    const w = parseFloat(calcWeight)
    const r = parseFloat(calcReps)
    if (!w || !r) return 0
    return calculateEpley1RM(w, r)
  }, [calcWeight, calcReps])

  const totalWeeks = includePeak
    ? program.weeks.length + program.peakWeeks.length
    : program.weeks.length

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const runInput = {
      programSlug: program.slug,
      programName: program.name,
      discipline: program.discipline,
      unit,
      durationWeeks: totalWeeks,
      includePeak,
      completionRate,
      startOneRms,
      endOneRms,
      percentGainPerBlock,
      totalAddedLoad,
      notes: notes.trim() || undefined,
      updateCurrentOneRms,
    }

    if (mode !== "authenticated") {
      queueGuestSave(runInput)
      onOpenChange(false)
      setAuthPromptOpen(true)
      return
    }

    saveProgramRun(runInput)
    onOpenChange(false)
    router.push("/profile")
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
      <form onSubmit={handleSave} className="flex max-h-[82dvh] flex-col gap-3.5 overflow-y-auto">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold tracking-tight">
              Save Completed Block
            </h2>
            <p className="text-xs text-muted-foreground">
              {program.name} · {totalWeeks} wks · {completionRate}% rows checked
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
          >
            ✕
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            <span>Lift</span>
            <span>Start → End ({unit})</span>
          </div>
          {program.primaryLifts.map((lift) => {
            const start = startOneRms[lift] ?? 0
            const end = endOneRms[lift] ?? start
            return (
              <div
                key={lift}
                className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/20 px-3 py-2"
              >
                <span className="text-xs font-medium">{LIFT_LABELS[lift]}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {start}
                  </span>
                  <span className="text-xs text-muted-foreground">→</span>
                  <Input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min={0}
                    value={end || ""}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value)
                      setEndOneRms((prev) => ({
                        ...prev,
                        [lift]: Number.isNaN(val) ? 0 : val,
                      }))
                    }}
                    className="h-8 w-20 text-right font-mono text-xs tabular-nums"
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Inline Epley e1RM Calculator */}
        <div className="rounded-xl border border-border/70 bg-muted/20 p-2.5">
          <button
            type="button"
            onClick={() => setShowCalc((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <span>No peak? Calculate e1RM (Epley)</span>
            <span>{showCalc ? "−" : "+"}</span>
          </button>

          {showCalc && (
            <div className="mt-2.5 flex flex-col gap-2 border-t border-border/60 pt-2.5">
              <select
                value={calcLift}
                onChange={(e) => setCalcLift(e.target.value as LiftKey)}
                className="h-8 rounded-lg border border-input bg-background px-2 text-xs"
              >
                {program.primaryLifts.map((l) => (
                  <option key={l} value={l}>
                    {LIFT_LABELS[l]}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  inputMode="decimal"
                  placeholder={`Weight (${unit})`}
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(e.target.value)}
                  className="h-8 font-mono text-xs"
                />
                <Input
                  type="number"
                  inputMode="numeric"
                  placeholder="Reps (e.g. 4)"
                  value={calcReps}
                  onChange={(e) => setCalcReps(e.target.value)}
                  className="h-8 font-mono text-xs"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  e1RM:{" "}
                  <strong className="text-foreground">
                    {e1rmPreview > 0 ? `${e1rmPreview} ${unit}` : "—"}
                  </strong>
                </span>
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  disabled={e1rmPreview <= 0}
                  onClick={() =>
                    setEndOneRms((prev) => ({
                      ...prev,
                      [calcLift]: e1rmPreview,
                    }))
                  }
                >
                  Apply
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Summary metric */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/40 p-3">
          <div>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Total Added
            </p>
            <p className="font-mono text-sm font-semibold tabular-nums">
              {totalAddedLoad >= 0 ? `+${totalAddedLoad}` : totalAddedLoad} {unit}
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              % Gain / Block
            </p>
            <p className="font-mono text-sm font-semibold tabular-nums">
              {percentGainPerBlock >= 0
                ? `+${percentGainPerBlock}%`
                : `${percentGainPerBlock}%`}
            </p>
          </div>
        </div>

        <Input
          placeholder="Optional notes (sleep, bodyweight, RPE feel...)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="h-8 text-xs"
        />

        <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={updateCurrentOneRms}
            onChange={(e) => setUpdateCurrentOneRms(e.target.checked)}
            className="size-4 accent-primary"
          />
          <span>Update my current 1RMs with these end numbers</span>
        </label>

        <Button type="submit" className="w-full">
          {mode === "authenticated"
            ? "Save to Profile & Compare"
            : "Log in & Save Block"}
        </Button>
      </form>
    </Dialog>

    <AuthDialog
      open={authPromptOpen}
      onOpenChange={setAuthPromptOpen}
      title="Log in to save your data"
      description="Sign in to save your completed block, 1RMs, and workout progress to your account."
      nextPath="/profile"
      onSignedIn={() => router.push("/profile")}
    />
    </>
  )
}
