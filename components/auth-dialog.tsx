"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useTrainingStore } from "@/hooks/use-training-store"

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onGuestContinue?: () => void
  onSignedIn?: () => void
}

export function AuthDialog({
  open,
  onOpenChange,
  onGuestContinue,
  onSignedIn,
}: AuthDialogProps) {
  const {
    mode,
    userEmail,
    supabaseConfigured,
    signInWithEmail,
    signUpWithEmail,
    signOut,
  } = useTrainingStore()

  const [tab, setTab] = React.useState<"signin" | "signup">("signin")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<string | null>(null)
  const [submitting, setSubmitting] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    setSubmitting(true)

    const result =
      tab === "signin"
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(email, password)

    setSubmitting(false)
    if (result.error) {
      setError(result.error)
      return
    }

    if (tab === "signup") {
      setNotice("Check your email to confirm your account, or sign in.")
      return
    }

    onOpenChange(false)
    onSignedIn?.()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold tracking-tight">
              {mode === "authenticated" ? "Account" : "Track Progress"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {mode === "authenticated"
                ? `Signed in as ${userEmail ?? "user"}`
                : "Optional account to sync 1RMs & completed sessions."}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
          >
            ✕
          </Button>
        </div>

        {mode === "authenticated" ? (
          <div className="flex flex-col gap-3">
            <p className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
              Your 1RMs and completed sessions are synced to Supabase.
            </p>
            <Button
              variant="outline"
              onClick={async () => {
                await signOut()
                onOpenChange(false)
              }}
            >
              Sign out
            </Button>
          </div>
        ) : !supabaseConfigured ? (
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
              Supabase is not connected yet. Add{" "}
              <code className="font-mono text-foreground">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="font-mono text-foreground">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>{" "}
              to <code className="font-mono text-foreground">.env.local</code>{" "}
              and run{" "}
              <code className="font-mono text-foreground">
                supabase/schema.sql
              </code>{" "}
              to enable cloud sync.
            </div>
            <Button
              onClick={() => {
                onOpenChange(false)
                onGuestContinue?.()
              }}
            >
              Continue as Guest
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-1 rounded-4xl bg-muted p-1">
              <button
                type="button"
                onClick={() => {
                  setTab("signin")
                  setError(null)
                  setNotice(null)
                }}
                className={`rounded-4xl py-1.5 text-xs font-medium transition-colors ${
                  tab === "signin"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("signup")
                  setError(null)
                  setNotice(null)
                }}
                className={`rounded-4xl py-1.5 text-xs font-medium transition-colors ${
                  tab === "signup"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign up
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <Input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <Input
                type="password"
                required
                minLength={6}
                placeholder="Password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={
                  tab === "signin" ? "current-password" : "new-password"
                }
              />
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}
            {notice && (
              <p className="text-xs text-muted-foreground">{notice}</p>
            )}

            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Working..."
                : tab === "signin"
                  ? "Log in"
                  : "Create account"}
            </Button>
          </form>
        )}
      </div>
    </Dialog>
  )
}
