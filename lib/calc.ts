import type { LiftKey, TrainingProgram, Unit } from "./programs/types"

const KG_TO_LB = 2.20462

export function roundToIncrement(value: number, increment: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  if (!Number.isFinite(increment) || increment <= 0) return Math.round(value)
  return Math.round(value / increment) * increment
}

export function calculateLoad(
  oneRm: number,
  percent: number,
  tmPercent: number,
  increment: number,
  addKg: number | undefined,
  unit: Unit
): number {
  if (!Number.isFinite(oneRm) || oneRm <= 0) return 0
  const workingMax = oneRm * (tmPercent / 100)
  const baseLoad = workingMax * (percent / 100)
  const offset = addKg ? (unit === "lb" ? addKg * KG_TO_LB : addKg) : 0
  return roundToIncrement(baseLoad + offset, increment)
}

export function formatLoad(load: number, unit: Unit): string {
  if (!Number.isFinite(load) || load <= 0) return "—"
  const formatted = Number.isInteger(load) ? String(load) : load.toFixed(1)
  return `${formatted} ${unit}`
}

export function buildProgramCsv(
  program: TrainingProgram,
  oneRms: Record<LiftKey, number>,
  tmPercent: number,
  increment: number,
  unit: Unit
): string {
  const header = [
    "Week",
    "Day",
    "Movement",
    "Sets",
    "Reps",
    "% 1RM",
    `Load (${unit})`,
    "Notes",
  ].join(",")

  const lines: string[] = [header]

  for (const week of program.weeks) {
    for (const row of week.rows) {
      const oneRm = oneRms[row.liftKey] ?? 0
      const load = calculateLoad(
        oneRm,
        row.percent,
        tmPercent,
        increment,
        row.addKg,
        unit
      )
      const cells = [
        `W${week.week}`,
        row.day,
        `"${row.exercise.replace(/"/g, '""')}"`,
        String(row.sets),
        `"${row.reps}"`,
        `${row.percent}%`,
        load > 0 ? String(load) : "",
        `"${(row.notes ?? "").replace(/"/g, '""')}"`,
      ]
      lines.push(cells.join(","))
    }
  }

  return lines.join("\n")
}
