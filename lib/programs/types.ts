export type Discipline =
  | "weightlifting"
  | "powerlifting"
  | "streetlifting"
  | "bodybuilding"

export type LiftKey =
  | "snatch"
  | "clean_and_jerk"
  | "front_squat"
  | "back_squat"
  | "bench_press"
  | "deadlift"
  | "weighted_pullup"
  | "weighted_dip"
  | "muscle_up"

export type Unit = "kg" | "lb"

export const LIFT_LABELS: Record<LiftKey, string> = {
  snatch: "Snatch",
  clean_and_jerk: "Clean & Jerk",
  front_squat: "Front Squat",
  back_squat: "Back Squat",
  bench_press: "Bench Press",
  deadlift: "Deadlift",
  weighted_pullup: "Weighted Pull-Up",
  weighted_dip: "Weighted Dip",
  muscle_up: "Muscle-Up",
}

export type WeekPhase = "hypertrophy" | "strength" | "deload" | "peak"

export interface ProgramRow {
  id: string
  day: string
  exercise: string
  liftKey?: LiftKey
  sets: number
  reps: string
  percent?: number
  rpe?: string
  isAccessory?: boolean
  addKg?: number
  addLb?: number
  notes?: string
}

export interface ProgramWeek {
  week: number
  label: string
  phase?: WeekPhase
  rows: ProgramRow[]
}

export interface TrainingProgram {
  slug: string
  name: string
  discipline: Discipline
  category: string
  methodTag?: string
  primaryLifts: LiftKey[]
  durationWeeks: number
  daysPerWeek: number
  defaultTmPercent: number
  hasBuiltInPeak?: boolean
  styleTag: string
  description: string
  weeks: ProgramWeek[]
  peakWeeks: ProgramWeek[]
}

export interface SavedProgramRun {
  id: string
  programSlug: string
  programName: string
  discipline: Discipline
  unit: Unit
  durationWeeks: number
  includePeak: boolean
  completionRate: number
  startOneRms: Partial<Record<LiftKey, number>>
  endOneRms: Partial<Record<LiftKey, number>>
  percentGainPerBlock: number
  totalAddedLoad: number
  notes?: string
  completedAt: string
}
