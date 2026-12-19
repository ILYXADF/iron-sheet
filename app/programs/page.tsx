import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { AppHeader } from "@/components/app-header"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getProgramsByDiscipline } from "@/lib/programs"

export default function DisciplinePage() {
  const wlCount = getProgramsByDiscipline("weightlifting").length
  const plCount = getProgramsByDiscipline("powerlifting").length

  return (
    <div className="min-h-dvh">
      <AppHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Step 1 · Discipline
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Choose your focus
          </h1>
          <p className="text-sm text-muted-foreground">
            Select a discipline to browse general and movement-specific
            programs.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/programs/weightlifting" className="group block">
            <Card className="h-full transition-colors group-hover:border-foreground/40">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    OLYMPIC
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {wlCount} programs
                  </span>
                </div>
                <CardTitle className="pt-2 text-xl">Weightlifting</CardTitle>
                <CardDescription>
                  Snatch, Clean &amp; Jerk, Front Squat, and General Olympic
                  blocks.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {["General", "Snatch", "Clean & Jerk", "Front Squat"].map(
                    (tag) => (
                      <Badge key={tag} variant="outline" className="text-[11px]">
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
              <CardFooter className="mt-auto text-xs font-medium text-foreground">
                <span>Browse Weightlifting</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </CardFooter>
            </Card>
          </Link>

          <Link href="/programs/powerlifting" className="group block">
            <Card className="h-full transition-colors group-hover:border-foreground/40">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    SBD
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {plCount} programs
                  </span>
                </div>
                <CardTitle className="pt-2 text-xl">Powerlifting</CardTitle>
                <CardDescription>
                  Squat, Bench Press, Deadlift, and full SBD strength blocks.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {["General", "Squat", "Bench Press", "Deadlift"].map(
                    (tag) => (
                      <Badge key={tag} variant="outline" className="text-[11px]">
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
              <CardFooter className="mt-auto text-xs font-medium text-foreground">
                <span>Browse Powerlifting</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </CardFooter>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
