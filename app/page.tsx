"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { AuthDialog } from "@/components/auth-dialog"
import { Button } from "@/components/ui/button"
import { useTrainingStore } from "@/hooks/use-training-store"

export default function WelcomePage() {
  const router = useRouter()
  const { enterAsGuest } = useTrainingStore()
  const [authOpen, setAuthOpen] = React.useState(false)

  const handleGuest = () => {
    enterAsGuest()
    router.push("/programs")
  }

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center overflow-x-clip px-5 py-12">
      <div className="flex w-full max-w-xs flex-col items-center gap-8 text-center">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-[0.28em] text-muted-foreground uppercase">
            Strength Blocks
          </p>
          <h1 className="font-mono text-3xl font-semibold tracking-tight">
            IRON SHEET
          </h1>
          <p className="text-sm text-muted-foreground">
            Weightlifting, Powerlifting, Streetlifting &amp; Bodybuilding programs
            adapted to your 1RM.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5">
          <Button size="lg" className="w-full" onClick={handleGuest}>
            Continue as Guest
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full"
            onClick={() => setAuthOpen(true)}
          >
            Log in to Track Progress
          </Button>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Browse programs and calculate loads as a guest. Log in to save your
          1RMs, completed sets, and progress.
        </p>
      </div>

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        onGuestContinue={handleGuest}
        onSignedIn={() => router.push("/programs")}
      />
    </main>
  )
}
