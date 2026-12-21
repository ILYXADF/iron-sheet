import type { LiftKey, TrainingProgram, Unit } from "./programs/types"

const KG_TO_LB = 2.20462

export const KG_INCREMENTS = [1, 2.5, 5] as const
export const LB_INCREMENTS = [2.5, 5, 10] as const

export type KgIncrement = (typeof KG_INCREMENTS)[number]
export type LbIncrement = (typeof LB_INCREMENTS)[number]
export type RoundingIncrement = KgIncrement | LbIncrement

export function roundToIncrement(value: number, increment: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  if (!Number.isFinite(increment) || increment <= 0) return Math.round(value)
  return Math.round(value / increment) * increment
}

export function calculateLoad(
  oneRm: number,
  percent: number | undefined,
  tmPercent: number,
  increment: number,
  addKg: number | undefined,
  addLb: number | undefined,
  unit: Unit
): number {
  if (!Number.isFinite(oneRm) || oneRm <= 0 || !percent || percent <= 0) {
    return 0
  }
  const workingMax = oneRm * (tmPercent / 100)
  const baseLoad = workingMax * (percent / 100)
  const offset =
    unit === "lb"
      ? (addLb ?? (addKg ? Math.round(addKg * KG_TO_LB) : 0))
      : (addKg ?? 0)
  return roundToIncrement(baseLoad + offset, increment)
}

export function formatLoad(load: number, unit: Unit): string {
  if (!Number.isFinite(load) || load <= 0) return "—"
  const formatted = Number.isInteger(load) ? String(load) : load.toFixed(1)
  return `${formatted} ${unit}`
}

export function calculateEpley1RM(weight: number, reps: number): number {
  if (!Number.isFinite(weight) || weight <= 0) return 0
  if (!Number.isFinite(reps) || reps <= 1) return Math.round(weight * 10) / 10
  return Math.round(weight * (1 + 0.0333 * reps) * 10) / 10
}

export function calculateBlockProgress(
  startOneRms: Partial<Record<LiftKey, number>>,
  endOneRms: Partial<Record<LiftKey, number>>,
  lifts: LiftKey[]
): { percentGainPerBlock: number; totalAddedLoad: number } {
  let startSum = 0
  let endSum = 0

  for (const lift of lifts) {
    const start = Number(startOneRms[lift] ?? 0)
    const end = Number(endOneRms[lift] ?? start)
    if (start > 0 && end > 0) {
      startSum += start
      endSum += end
    }
  }

  if (startSum <= 0) {
    return { percentGainPerBlock: 0, totalAddedLoad: 0 }
  }

  const totalAddedLoad = Math.round((endSum - startSum) * 10) / 10
  const percentGainPerBlock =
    Math.round(((endSum - startSum) / startSum) * 10000) / 100

  return { percentGainPerBlock, totalAddedLoad }
}

export function buildProgramCsv(
  program: TrainingProgram,
  oneRms: Record<LiftKey, number>,
  tmPercent: number,
  increment: number,
  unit: Unit,
  includePeak: boolean
): string {
  const header = [
    "Week",
    "Phase",
    "Day",
    "Type",
    "Movement",
    "Sets",
    "Reps",
    "% 1RM / RPE",
    `Load (${unit})`,
    "Notes",
  ].join(",")

  const lines: string[] = [header]
  const weeks = includePeak
    ? [...program.weeks, ...program.peakWeeks]
    : program.weeks

  for (const week of weeks) {
    for (const row of week.rows) {
      const isAcc = Boolean(row.isAccessory)
      const oneRm = row.liftKey ? (oneRms[row.liftKey] ?? 0) : 0
      const load =
        !isAcc && row.percent
          ? calculateLoad(
              oneRm,
              row.percent,
              tmPercent,
              increment,
              row.addKg,
              row.addLb,
              unit
            )
          : 0

      const intensity = isAcc
        ? (row.rpe ?? "RPE 8")
        : row.percent
          ? `${row.percent}%${row.rpe ? ` (${row.rpe})` : ""}`
          : (row.rpe ?? "")

      const cells = [
        `W${week.week}`,
        week.phase ?? "",
        row.day,
        isAcc ? "Accessory" : "Main",
        `"${row.exercise.replace(/"/g, '""')}"`,
        String(row.sets),
        `"${row.reps}"`,
        `"${intensity.replace(/"/g, '""')}"`,
        load > 0 ? String(load) : "",
        `"${(row.notes ?? "").replace(/"/g, '""')}"`,
      ]
      lines.push(cells.join(","))
    }
  }

  return lines.join("\n")
}
