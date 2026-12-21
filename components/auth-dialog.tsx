"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useTrainingStore } from "@/hooks/use-training-store"

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string
            nonce?: string
            callback: (response: { credential: string }) => void
          }) => void
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: "outline" | "filled_blue" | "filled_black"
              size?: "large" | "medium" | "small"
              shape?: "rectangular" | "pill" | "circle" | "square"
              text?: "signin_with" | "signup_with" | "continue_with" | "signin"
              width?: number
            }
          ) => void
        }
      }
    }
  }
}

const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID

async function generateNoncePair(): Promise<{
  nonce: string
  hashedNonce: string
}> {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  const nonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(
    ""
  )
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(nonce)
  )
  const hashedNonce = Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("")
  return { nonce, hashedNonce }
}

function loadGoogleGsiScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve()
  if (window.google?.accounts?.id) return Promise.resolve()

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    )
    if (existing) {
      if (window.google?.accounts?.id) {
        resolve()
        return
      }
      existing.addEventListener("load", () => resolve(), { once: true })
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load Google Sign-In.")),
        { once: true }
      )
      return
    }

    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("Failed to load Google Sign-In."))
    document.head.appendChild(script)
  })
}

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onGuestContinue?: () => void
  onSignedIn?: () => void
  title?: string
  description?: string
  nextPath?: string
}

function GoogleMark() {
  return (
    <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

export function AuthDialog({
  open,
  onOpenChange,
  onGuestContinue,
  onSignedIn,
  title,
  description,
  nextPath,
}: AuthDialogProps) {
  const { resolvedTheme } = useTheme()
  const {
    mode,
    userEmail,
    supabaseConfigured,
    signInWithGoogle,
    signInWithGoogleIdToken,
    signInWithEmail,
    signUpWithEmail,
    signOut,
  } = useTrainingStore()

  const [showEmailForm, setShowEmailForm] = React.useState(false)
  const [tab, setTab] = React.useState<"signin" | "signup">("signin")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<string | null>(null)
  const [submitting, setSubmitting] = React.useState(false)
  const [gsiReady, setGsiReady] = React.useState(false)
  const googleBtnRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!open || mode === "authenticated" || !supabaseConfigured || !googleClientId) {
      return
    }

    let cancelled = false

    const initGsi = async () => {
      try {
        await loadGoogleGsiScript()
        if (cancelled) return
        const gsi = window.google?.accounts?.id
        const el = googleBtnRef.current
        if (!gsi || !el) return

        const { nonce, hashedNonce } = await generateNoncePair()
        if (cancelled) return

        gsi.initialize({
          client_id: googleClientId,
          nonce: hashedNonce,
          callback: async (resp) => {
            setError(null)
            setSubmitting(true)
            const res = await signInWithGoogleIdToken(resp.credential, nonce)
            setSubmitting(false)
            if (res.error) {
              setError(res.error)
              return
            }
            onOpenChange(false)
            onSignedIn?.()
          },
        })

        el.innerHTML = ""
        gsi.renderButton(el, {
          theme: resolvedTheme === "dark" ? "filled_black" : "outline",
          size: "large",
          shape: "pill",
          text: "continue_with",
          width: Math.min(360, el.offsetWidth || 320),
        })
        if (!cancelled) {
          setGsiReady(true)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load Google Sign-In."
          )
        }
      }
    }

    void initGsi()

    return () => {
      cancelled = true
    }
  }, [
    open,
    mode,
    supabaseConfigured,
    resolvedTheme,
    signInWithGoogleIdToken,
    onOpenChange,
    onSignedIn,
  ])

  const handleGoogle = async () => {
    setError(null)
    setSubmitting(true)
    const res = await signInWithGoogle(nextPath)
    setSubmitting(false)
    if (res.error) {
      setError(res.error)
    }
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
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
              {mode === "authenticated" ? "Account" : (title ?? "Sign in")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {mode === "authenticated"
                ? `Signed in as ${userEmail ?? "user"}`
                : (description ?? "Sync your 1RMs, workouts, and block progress.")}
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
          <div className="flex flex-col gap-2.5">
            <p className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
              Your 1RMs, completed sets, and saved program blocks are synced to
              Supabase.
            </p>
            <Link href="/profile" onClick={() => onOpenChange(false)}>
              <Button className="w-full">View Profile &amp; Progress</Button>
            </Link>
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
              and enable Google in Supabase Auth.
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
          <div className="flex flex-col gap-3">
            {googleClientId ? (
              <>
                <div
                  ref={googleBtnRef}
                  className="flex min-h-10 w-full items-center justify-center"
                />
                {!gsiReady && (
                  <Button size="lg" className="w-full" disabled>
                    Loading Google Sign-In...
                  </Button>
                )}
              </>
            ) : (
              <Button
                size="lg"
                className="w-full gap-2.5"
                onClick={handleGoogle}
                disabled={submitting}
              >
                <GoogleMark />
                <span>Continue with Google</span>
              </Button>
            )}

            {error && <p className="text-xs text-destructive">{error}</p>}
            {notice && (
              <p className="text-xs text-muted-foreground">{notice}</p>
            )}

            <button
              type="button"
              onClick={() => setShowEmailForm((v) => !v)}
              className="text-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {showEmailForm
                ? "Hide email & password"
                : "Or use email & password"}
            </button>

            {showEmailForm && (
              <form
                onSubmit={handleEmailSubmit}
                className="flex flex-col gap-2.5 border-t border-border/60 pt-3"
              >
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
                <Button type="submit" variant="outline" disabled={submitting}>
                  {submitting
                    ? "Working..."
                    : tab === "signin"
                      ? "Log in with Email"
                      : "Create Email Account"}
                </Button>
              </form>
            )}
          </div>
        )}
      </div>
    </Dialog>
  )
}
