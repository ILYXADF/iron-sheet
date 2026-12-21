import { notFound } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { ProgramSheet } from "@/components/program/program-sheet"
import { getProgramBySlug } from "@/lib/programs"

export default async function ProgramSheetPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const program = getProgramBySlug(slug)
  if (!program) {
    notFound()
  }

  return (
    <div className="min-h-dvh w-full overflow-x-clip">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl min-w-0 px-3 py-6 pb-16 sm:px-4">
        <ProgramSheet program={program} />
      </main>
    </div>
  )
}
