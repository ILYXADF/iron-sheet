"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Analytics01Icon,
  Moon02Icon,
  Sun01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"
import { AuthDialog } from "@/components/auth-dialog"
import { Button } from "@/components/ui/button"
import { useTrainingStore } from "@/hooks/use-training-store"

export function AppHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const { mode, userEmail, unit, setUnit } = useTrainingStore()
  const [authOpen, setAuthOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-4xl min-w-0 items-center justify-between gap-2 px-3 sm:px-4">
          <Link
            href="/programs"
            className="shrink-0 font-mono text-xs font-semibold tracking-widest uppercase sm:text-sm"
          >
            IRON SHEET
          </Link>

          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <div
              className="inline-flex shrink-0 items-center rounded-4xl border border-border bg-muted/50 p-0.5"
              role="group"
              aria-label="Weight unit"
            >
              {(["kg", "lb"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`rounded-4xl px-2 py-1 font-mono text-[11px] font-medium uppercase transition-colors sm:px-2.5 sm:text-xs ${
                    unit === u
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            <Link href="/profile" aria-label="Profile & Progress">
              <Button variant="ghost" size="icon-sm" aria-label="Profile">
                <HugeiconsIcon
                  icon={Analytics01Icon}
                  size={16}
                  strokeWidth={1.75}
                />
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              {mounted && resolvedTheme === "dark" ? (
                <HugeiconsIcon icon={Sun01Icon} size={16} strokeWidth={1.75} />
              ) : (
                <HugeiconsIcon icon={Moon02Icon} size={16} strokeWidth={1.75} />
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setAuthOpen(true)}
              className="gap-1.5 px-2.5 text-xs sm:px-3"
            >
              <HugeiconsIcon icon={UserIcon} size={14} strokeWidth={1.75} />
              <span className="max-w-16 truncate sm:max-w-24">
                {mode === "authenticated"
                  ? (userEmail?.split("@")[0] ?? "Account")
                  : "Guest"}
              </span>
            </Button>
          </div>
        </div>
      </header>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}
