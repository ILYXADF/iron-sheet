"use client"

import * as React from "react"
import type {
  KgIncrement,
  LbIncrement,
  RoundingIncrement,
} from "@/lib/calc"
import type {
  Discipline,
  LiftKey,
  SavedProgramRun,
  Unit,
} from "@/lib/programs/types"
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client"

const STORAGE_KEY = "iron-sheet:v1"
const PENDING_SAVE_KEY = "iron-sheet:pending-save"
const KG_TO_LB = 2.20462

export type SaveProgramRunInput = Omit<
  SavedProgramRun,
  "id" | "completedAt"
> & {
  updateCurrentOneRms?: boolean
}

interface PendingGuestSave {
  run?: SaveProgramRunInput
  oneRms: Record<LiftKey, number>
  completedRows: Record<string, boolean>
  unit: Unit
}

const DEFAULT_ONE_RMS_KG: Record<LiftKey, number> = {
  snatch: 80,
  clean_and_jerk: 100,
  front_squat: 120,
  back_squat: 140,
  bench_press: 100,
  deadlift: 180,
  weighted_pullup: 30,
  weighted_dip: 40,
  muscle_up: 10,
}

interface TrainingContextValue {
  mode: "guest" | "authenticated"
  userEmail: string | null
  supabaseConfigured: boolean
  hydrated: boolean
  unit: Unit
  roundingIncrement: RoundingIncrement
  oneRms: Record<LiftKey, number>
  completedRows: Record<string, boolean>
  savedRuns: SavedProgramRun[]
  setUnit: (unit: Unit) => void
  setRoundingIncrement: (inc: RoundingIncrement) => void
  setOneRm: (lift: LiftKey, value: number) => void
  toggleRowCompleted: (programSlug: string, rowId: string) => void
  isRowCompleted: (programSlug: string, rowId: string) => boolean
  saveProgramRun: (run: SaveProgramRunInput) => SavedProgramRun | null
  queueGuestSave: (run?: SaveProgramRunInput) => void
  deleteProgramRun: (id: string) => void
  enterAsGuest: () => void
  signInWithGoogle: (nextPath?: string) => Promise<{ error: string | null }>
  signInWithGoogleIdToken: (
    token: string,
    nonce: string
  ) => Promise<{ error: string | null }>
  signInWithEmail: (
    email: string,
    password: string
  ) => Promise<{ error: string | null }>
  signUpWithEmail: (
    email: string,
    password: string
  ) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
}

const TrainingContext = React.createContext<TrainingContextValue | null>(null)

function convertOneRms(
  oneRms: Record<LiftKey, number>,
  from: Unit,
  to: Unit
): Record<LiftKey, number> {
  if (from === to) return oneRms
  const factor = to === "lb" ? KG_TO_LB : 1 / KG_TO_LB
  const next = { ...oneRms }
  for (const key of Object.keys(next) as LiftKey[]) {
    next[key] = Math.round(next[key] * factor)
  }
  return next
}

export function TrainingProvider({ children }: { children: React.ReactNode }) {
  const supabaseConfigured = isSupabaseConfigured()
  const [hydrated, setHydrated] = React.useState(false)
  const [mode, setMode] = React.useState<"guest" | "authenticated">("guest")
  const [userId, setUserId] = React.useState<string | null>(null)
  const [userEmail, setUserEmail] = React.useState<string | null>(null)

  const [unit, setUnitState] = React.useState<Unit>("kg")
  const [roundingKg, setRoundingKg] = React.useState<KgIncrement>(2.5)
  const [roundingLb, setRoundingLb] = React.useState<LbIncrement>(5)
  const [oneRms, setOneRms] =
    React.useState<Record<LiftKey, number>>(DEFAULT_ONE_RMS_KG)
  const [completedRows, setCompletedRows] = React.useState<
    Record<string, boolean>
  >({})
  const [savedRuns, setSavedRuns] = React.useState<SavedProgramRun[]>([])
  const guestOverrideRef = React.useRef(false)

  const roundingIncrement: RoundingIncrement =
    unit === "kg" ? roundingKg : roundingLb

  // Clear any legacy local guest storage on mount; guest mode does not persist locally
  React.useEffect(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true)
    }
  }, [])

  const loadRemoteData = React.useCallback(
    async (uid: string, currentUnit: Unit) => {
      const supabase = createBrowserSupabaseClient()
      if (!supabase) return

      const [rmRes, doneRes, runsRes] = await Promise.all([
        supabase
          .from("user_one_rms")
          .select("lift_key, value_kg")
          .eq("user_id", uid),
        supabase
          .from("completed_rows")
          .select("program_slug, row_id")
          .eq("user_id", uid),
        supabase
          .from("program_runs")
          .select("*")
          .eq("user_id", uid)
          .order("completed_at", { ascending: false }),
      ])

      if (rmRes.data && rmRes.data.length > 0) {
        setOneRms((prev) => {
          const updated = { ...prev }
          for (const row of rmRes.data) {
            const key = row.lift_key as LiftKey
            const kg = Number(row.value_kg)
            if (Number.isFinite(kg)) {
              updated[key] =
                currentUnit === "lb" ? Math.round(kg * KG_TO_LB) : kg
            }
          }
          return updated
        })
      }

      if (doneRes.data && doneRes.data.length > 0) {
        setCompletedRows((prev) => {
          const merged = { ...prev }
          for (const row of doneRes.data) {
            merged[`${row.program_slug}:${row.row_id}`] = true
          }
          return merged
        })
      }

      if (runsRes.data && runsRes.data.length > 0) {
        const mapped: SavedProgramRun[] = runsRes.data.map((r) => ({
          id: String(r.id),
          programSlug: String(r.program_slug),
          programName: String(r.program_name),
          discipline: r.discipline as Discipline,
          unit: (r.unit === "lb" ? "lb" : "kg") as Unit,
          durationWeeks: Number(r.duration_weeks),
          includePeak: Boolean(r.include_peak),
          completionRate: Number(r.completion_rate),
          startOneRms: (r.start_one_rms ?? {}) as Partial<Record<LiftKey, number>>,
          endOneRms: (r.end_one_rms ?? {}) as Partial<Record<LiftKey, number>>,
          percentGainPerBlock: Number(r.percent_gain_per_block),
          totalAddedLoad: Number(r.total_added_load),
          notes: r.notes ? String(r.notes) : undefined,
          completedAt: String(r.completed_at),
        }))
        setSavedRuns(mapped)
      }
    },
    []
  )

  const flushPendingSave = React.useCallback(async (uid: string) => {
    let raw: string | null = null
    try {
      raw = window.sessionStorage.getItem(PENDING_SAVE_KEY)
      if (raw) {
        window.sessionStorage.removeItem(PENDING_SAVE_KEY)
      }
    } catch {
      return
    }
    if (!raw) return

    let pending: PendingGuestSave
    try {
      pending = JSON.parse(raw) as PendingGuestSave
    } catch {
      return
    }

    const supabase = createBrowserSupabaseClient()
    if (!supabase) return

    const finalOneRms = { ...pending.oneRms }
    if (pending.run?.updateCurrentOneRms && pending.run.endOneRms) {
      for (const [k, v] of Object.entries(pending.run.endOneRms)) {
        if (typeof v === "number" && Number.isFinite(v) && v > 0) {
          finalOneRms[k as LiftKey] = v
        }
      }
    }

    const nowIso = new Date().toISOString()
    const oneRmRows = (Object.entries(finalOneRms) as Array<[LiftKey, number]>)
      .filter(([, val]) => typeof val === "number" && Number.isFinite(val) && val >= 0)
      .map(([liftKey, val]) => {
        const valueKg = pending.unit === "lb" ? val / KG_TO_LB : val
        return {
          user_id: uid,
          lift_key: liftKey,
          value_kg: Number(valueKg.toFixed(2)),
          updated_at: nowIso,
        }
      })

    const completedEntries = Object.entries(pending.completedRows ?? {})
      .filter(([, done]) => Boolean(done))
      .map(([key]) => {
        const sep = key.indexOf(":")
        if (sep <= 0) return null
        return {
          user_id: uid,
          program_slug: key.slice(0, sep),
          row_id: key.slice(sep + 1),
        }
      })
      .filter((entry): entry is { user_id: string; program_slug: string; row_id: string } => entry !== null)

    const ops: Array<PromiseLike<unknown>> = []

    if (oneRmRows.length > 0) {
      ops.push(
        supabase
          .from("user_one_rms")
          .upsert(oneRmRows, { onConflict: "user_id,lift_key" })
      )
    }

    if (completedEntries.length > 0) {
      ops.push(
        supabase
          .from("completed_rows")
          .upsert(completedEntries, { onConflict: "user_id,program_slug,row_id" })
      )
    }

    if (pending.run) {
      const { updateCurrentOneRms: _unused, ...runData } = pending.run
      const id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      ops.push(
        supabase.from("program_runs").upsert(
          {
            id,
            user_id: uid,
            program_slug: runData.programSlug,
            program_name: runData.programName,
            discipline: runData.discipline,
            unit: runData.unit,
            duration_weeks: runData.durationWeeks,
            include_peak: runData.includePeak,
            completion_rate: runData.completionRate,
            start_one_rms: runData.startOneRms,
            end_one_rms: runData.endOneRms,
            percent_gain_per_block: runData.percentGainPerBlock,
            total_added_load: runData.totalAddedLoad,
            notes: runData.notes ?? null,
            completed_at: nowIso,
          },
          { onConflict: "user_id,id" }
        )
      )
    }

    await Promise.all(ops)
  }, [])

  const syncAuthenticatedUser = React.useCallback(
    async (uid: string, email: string | null) => {
      setMode("authenticated")
      setUserId(uid)
      setUserEmail(email)
      await flushPendingSave(uid)
      await loadRemoteData(uid, unit)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flushPendingSave, loadRemoteData]
  )

  // Check Supabase auth session on mount
  React.useEffect(() => {
    const supabase = createBrowserSupabaseClient()
    if (!supabase) return

    supabase.auth.getUser().then(({ data }) => {
      if (data.user && !guestOverrideRef.current) {
        void syncAuthenticatedUser(data.user.id, data.user.email ?? null)
      }
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        if (!guestOverrideRef.current) {
          void syncAuthenticatedUser(session.user.id, session.user.email ?? null)
        }
      } else {
        setMode("guest")
        setUserId(null)
        setUserEmail(null)
      }
    })

    return () => sub.subscription.unsubscribe()
  }, [syncAuthenticatedUser])

  const setUnit = React.useCallback(
    (nextUnit: Unit) => {
      if (nextUnit === unit) return
      setOneRms((prev) => convertOneRms(prev, unit, nextUnit))
      setUnitState(nextUnit)
    },
    [unit]
  )

  const setRoundingIncrement = React.useCallback(
    (inc: RoundingIncrement) => {
      if (unit === "kg") {
        if (inc === 1 || inc === 2.5 || inc === 5) {
          setRoundingKg(inc)
        }
      } else {
        if (inc === 2.5 || inc === 5 || inc === 10) {
          setRoundingLb(inc)
        }
      }
    },
    [unit]
  )

  const setOneRm = React.useCallback(
    (lift: LiftKey, value: number) => {
      const safe = Number.isFinite(value) && value >= 0 ? value : 0
      setOneRms((prev) => ({ ...prev, [lift]: safe }))

      if (mode === "authenticated" && userId) {
        const supabase = createBrowserSupabaseClient()
        if (supabase) {
          const valueKg = unit === "lb" ? safe / KG_TO_LB : safe
          void supabase.from("user_one_rms").upsert(
            {
              user_id: userId,
              lift_key: lift,
              value_kg: Number(valueKg.toFixed(2)),
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,lift_key" }
          )
        }
      }
    },
    [mode, userId, unit]
  )

  const toggleRowCompleted = React.useCallback(
    (programSlug: string, rowId: string) => {
      const key = `${programSlug}:${rowId}`
      setCompletedRows((prev) => {
        const nextVal = !prev[key]
        const next = { ...prev, [key]: nextVal }

        if (mode === "authenticated" && userId) {
          const supabase = createBrowserSupabaseClient()
          if (supabase) {
            if (nextVal) {
              void supabase.from("completed_rows").upsert(
                {
                  user_id: userId,
                  program_slug: programSlug,
                  row_id: rowId,
                },
                { onConflict: "user_id,program_slug,row_id" }
              )
            } else {
              void supabase
                .from("completed_rows")
                .delete()
                .eq("user_id", userId)
                .eq("program_slug", programSlug)
                .eq("row_id", rowId)
            }
          }
        }

        return next
      })
    },
    [mode, userId]
  )

  const isRowCompleted = React.useCallback(
    (programSlug: string, rowId: string) => {
      return Boolean(completedRows[`${programSlug}:${rowId}`])
    },
    [completedRows]
  )

  const queueGuestSave = React.useCallback(
    (run?: SaveProgramRunInput) => {
      try {
        const payload: PendingGuestSave = {
          run,
          oneRms,
          completedRows,
          unit,
        }
        window.sessionStorage.setItem(PENDING_SAVE_KEY, JSON.stringify(payload))
      } catch {
        // Ignore storage errors
      }
    },
    [oneRms, completedRows, unit]
  )

  const saveProgramRun = React.useCallback(
    (input: SaveProgramRunInput) => {
      if (mode !== "authenticated" || !userId) {
        return null
      }

      const { updateCurrentOneRms, ...runData } = input
      const id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const completedAt = new Date().toISOString()
      const newRun: SavedProgramRun = { ...runData, id, completedAt }

      setSavedRuns((prev) => [newRun, ...prev])

      if (updateCurrentOneRms) {
        for (const [k, v] of Object.entries(runData.endOneRms)) {
          if (typeof v === "number" && v > 0) {
            setOneRm(k as LiftKey, v)
          }
        }
      }

      const supabase = createBrowserSupabaseClient()
      if (supabase) {
        void supabase.from("program_runs").upsert(
          {
            id: newRun.id,
            user_id: userId,
            program_slug: newRun.programSlug,
            program_name: newRun.programName,
            discipline: newRun.discipline,
            unit: newRun.unit,
            duration_weeks: newRun.durationWeeks,
            include_peak: newRun.includePeak,
            completion_rate: newRun.completionRate,
            start_one_rms: newRun.startOneRms,
            end_one_rms: newRun.endOneRms,
            percent_gain_per_block: newRun.percentGainPerBlock,
            total_added_load: newRun.totalAddedLoad,
            notes: newRun.notes ?? null,
            completed_at: newRun.completedAt,
          },
          { onConflict: "user_id,id" }
        )
      }

      return newRun
    },
    [mode, userId, setOneRm]
  )

  const deleteProgramRun = React.useCallback(
    (id: string) => {
      setSavedRuns((prev) => prev.filter((r) => r.id !== id))
      if (mode === "authenticated" && userId) {
        const supabase = createBrowserSupabaseClient()
        if (supabase) {
          void supabase
            .from("program_runs")
            .delete()
            .eq("user_id", userId)
            .eq("id", id)
        }
      }
    },
    [mode, userId]
  )

  const enterAsGuest = React.useCallback(() => {
    guestOverrideRef.current = true
    setMode("guest")
    setUserId(null)
    setUserEmail(null)
    setOneRms(DEFAULT_ONE_RMS_KG)
    setCompletedRows({})
    setSavedRuns([])
    try {
      window.sessionStorage.removeItem(PENDING_SAVE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const signInWithGoogle = React.useCallback(async (nextPath?: string) => {
    guestOverrideRef.current = false
    const supabase = createBrowserSupabaseClient()
    if (!supabase) {
      return { error: "Supabase is not configured yet." }
    }
    const redirectTo = nextPath
      ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`
      : `${window.location.origin}/auth/callback`
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    })
    return { error: error?.message ?? null }
  }, [])

  const signInWithGoogleIdToken = React.useCallback(
    async (token: string, nonce: string) => {
      guestOverrideRef.current = false
      const supabase = createBrowserSupabaseClient()
      if (!supabase) {
        return { error: "Supabase is not configured yet." }
      }
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token,
        nonce,
      })
      if (!error && data.user) {
        await syncAuthenticatedUser(data.user.id, data.user.email ?? null)
      }
      return { error: error?.message ?? null }
    },
    [syncAuthenticatedUser]
  )

  const signInWithEmail = React.useCallback(
    async (email: string, password: string) => {
      guestOverrideRef.current = false
      const supabase = createBrowserSupabaseClient()
      if (!supabase) {
        return { error: "Supabase is not configured yet." }
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (!error && data.user) {
        await syncAuthenticatedUser(data.user.id, data.user.email ?? null)
      }
      return { error: error?.message ?? null }
    },
    [syncAuthenticatedUser]
  )

  const signUpWithEmail = React.useCallback(
    async (email: string, password: string) => {
      guestOverrideRef.current = false
      const supabase = createBrowserSupabaseClient()
      if (!supabase) {
        return { error: "Supabase is not configured yet." }
      }
      const { error } = await supabase.auth.signUp({ email, password })
      return { error: error?.message ?? null }
    },
    []
  )

  const signOut = React.useCallback(async () => {
    const supabase = createBrowserSupabaseClient()
    if (supabase) {
      await supabase.auth.signOut()
    }
    setMode("guest")
    setUserId(null)
    setUserEmail(null)
  }, [])

  const value: TrainingContextValue = {
    mode,
    userEmail,
    supabaseConfigured,
    hydrated,
    unit,
    roundingIncrement,
    oneRms,
    completedRows,
    savedRuns,
    setUnit,
    setRoundingIncrement,
    setOneRm,
    toggleRowCompleted,
    isRowCompleted,
    saveProgramRun,
    queueGuestSave,
    deleteProgramRun,
    enterAsGuest,
    signInWithGoogle,
    signInWithGoogleIdToken,
    signInWithEmail,
    signUpWithEmail,
    signOut,
  }

  return (
    <TrainingContext.Provider value={value}>
      {children}
    </TrainingContext.Provider>
  )
}

export function useTrainingStore(): TrainingContextValue {
  const ctx = React.useContext(TrainingContext)
  if (!ctx) {
    throw new Error("useTrainingStore must be used within a TrainingProvider")
  }
  return ctx
}
