import { BODYBUILDING_PROGRAMS } from "./bodybuilding"
import { POWERLIFTING_PROGRAMS } from "./powerlifting"
import { STREETLIFTING_PROGRAMS } from "./streetlifting"
import { WEIGHTLIFTING_PROGRAMS } from "./weightlifting"
import type { Discipline, TrainingProgram } from "./types"

export * from "./types"

export const ALL_PROGRAMS: TrainingProgram[] = [
  ...WEIGHTLIFTING_PROGRAMS,
  ...POWERLIFTING_PROGRAMS,
  ...STREETLIFTING_PROGRAMS,
  ...BODYBUILDING_PROGRAMS,
]

export function getProgramsByDiscipline(
  discipline: Discipline
): TrainingProgram[] {
  return ALL_PROGRAMS.filter((p) => p.discipline === discipline)
}

export function getProgramBySlug(slug: string): TrainingProgram | undefined {
  return ALL_PROGRAMS.find((p) => p.slug === slug)
}

export function getCategoriesForDiscipline(discipline: Discipline): string[] {
  const categories = new Set(
    getProgramsByDiscipline(discipline).map((p) => p.category)
  )
  return ["All", ...Array.from(categories)]
}
