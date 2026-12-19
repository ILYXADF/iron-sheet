export type Discipline = "weightlifting" | "powerlifting"

export type LiftKey =
  | "snatch"
  | "clean_and_jerk"
  | "front_squat"
  | "back_squat"
  | "bench_press"
  | "deadlift"

export type Unit = "kg" | "lb"

export const LIFT_LABELS: Record<LiftKey, string> = {
  snatch: "Snatch",
  clean_and_jerk: "Clean & Jerk",
  front_squat: "Front Squat",
  back_squat: "Back Squat",
  bench_press: "Bench Press",
  deadlift: "Deadlift",
}

export interface ProgramRow {
  id: string
  day: string
  exercise: string
  liftKey: LiftKey
  sets: number
  reps: string
  percent: number
  addKg?: number
  notes?: string
}

export interface ProgramWeek {
  week: number
  label: string
  rows: ProgramRow[]
}

export interface TrainingProgram {
  slug: string
  name: string
  discipline: Discipline
  category: string
  primaryLifts: LiftKey[]
  durationWeeks: number
  daysPerWeek: number
  defaultTmPercent: number
  styleTag: string
  description: string
  weeks: ProgramWeek[]
}
