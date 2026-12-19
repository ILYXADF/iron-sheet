import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { TrainingProgram } from "@/lib/programs/types"

export function ProgramCard({ program }: { program: TrainingProgram }) {
  return (
    <Link href={`/sheet/${program.slug}`} className="group block h-full">
      <Card className="h-full transition-colors group-hover:border-foreground/40">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary" className="font-mono text-[11px]">
              {program.category.toUpperCase()}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {program.durationWeeks} WKS
            </span>
          </div>
          <CardTitle className="pt-2">{program.name}</CardTitle>
          <CardDescription className="line-clamp-2">
            {program.description}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto border-t border-border/60 pt-3 font-mono text-xs text-muted-foreground">
          <span>{program.styleTag}</span>
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            size={15}
            strokeWidth={1.75}
            className="text-foreground transition-transform group-hover:translate-x-0.5"
          />
        </CardFooter>
      </Card>
    </Link>
  )
}
