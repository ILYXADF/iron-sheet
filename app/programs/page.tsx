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
  const slCount = getProgramsByDiscipline("streetlifting").length
  const bbCount = getProgramsByDiscipline("bodybuilding").length

  return (
    <div className="min-h-dvh w-full overflow-x-clip">
      <AppHeader />

      <main className="mx-auto flex w-full max-w-4xl min-w-0 flex-col gap-6 px-3 py-8 sm:px-4">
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
          <Link href="/programs/weightlifting" className="group block min-w-0">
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
                  {["General", "Snatch", "Clean & Jerk", "Squat"].map(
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

          <Link href="/programs/powerlifting" className="group block min-w-0">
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
                  DUP, Block+DUP, Conjugate, High-Freq, MED, and single-lift
                  cycles.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {["General SBD", "Squat", "Bench Press", "Deadlift"].map(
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

          <Link href="/programs/streetlifting" className="group block min-w-0">
            <Card className="h-full transition-colors group-hover:border-foreground/40">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    CALISTHENICS+
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {slCount} programs
                  </span>
                </div>
                <CardTitle className="pt-2 text-xl">Streetlifting</CardTitle>
                <CardDescription>
                  Weighted Pull-Up, Weighted Dip, Muscle-Up, and Back Squat
                  blocks.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {["General", "Pull-Up", "Dip", "Muscle-Up"].map((tag) => (
                    <Badge key={tag} variant="outline" className="text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="mt-auto text-xs font-medium text-foreground">
                <span>Browse Streetlifting</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </CardFooter>
            </Card>
          </Link>

          <Link href="/programs/bodybuilding" className="group block min-w-0">
            <Card className="h-full transition-colors group-hover:border-foreground/40">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    HYPERTROPHY
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {bbCount} programs
                  </span>
                </div>
                <CardTitle className="pt-2 text-xl">Bodybuilding</CardTitle>
                <CardDescription>
                  PPL, PPLUL, Upper/Lower, PHUL, Full Body, Arnold Split, Bro
                  Split, and more.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {["PPL", "PPLUL", "UL", "FB", "Arnold", "Bro Split"].map(
                    (tag) => (
                      <Badge key={tag} variant="outline" className="text-[11px]">
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
              <CardFooter className="mt-auto text-xs font-medium text-foreground">
                <span>Browse Bodybuilding</span>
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
