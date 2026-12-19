import Link from "next/link"
import { notFound } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"
import { AppHeader } from "@/components/app-header"
import { ProgramBrowser } from "@/components/program/program-browser"
import {
  getCategoriesForDiscipline,
  getProgramsByDiscipline,
  type Discipline,
} from "@/lib/programs"

export default async function DisciplineProgramsPage({
  params,
}: {
  params: Promise<{ discipline: string }>
}) {
  const { discipline } = await params
  if (discipline !== "weightlifting" && discipline !== "powerlifting") {
    notFound()
  }

  const typedDiscipline: Discipline = discipline
  const programs = getProgramsByDiscipline(typedDiscipline)
  const categories = getCategoriesForDiscipline(typedDiscipline)
  const title =
    typedDiscipline === "weightlifting" ? "Weightlifting" : "Powerlifting"

  return (
    <div className="min-h-dvh">
      <AppHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
        <div className="flex flex-col gap-2">
          <Link
            href="/programs"
            className="inline-flex w-fit items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
            <span>Disciplines</span>
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">
            Pick a general block or a movement-specific program, then enter
            your 1RM.
          </p>
        </div>

        <ProgramBrowser programs={programs} categories={categories} />
      </main>
    </div>
  )
}
