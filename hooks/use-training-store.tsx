"use client"

import * as React from "react"
import type { LiftKey, Unit } from "@/lib/programs/types"
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client"

export type RoundingIncrement = 1 | 2.5 | 5

const STORAGE_KEY = "iron-sheet:v1"
const KG_TO_LB = 2.20462

const DEFAULT_ONE_RMS_KG: Record<LiftKey, number> = {
  snatch: 80,
  clean_and_jerk: 100,
  front_squat: 120,
  back_squat: 140,
  bench_press: 100,
  deadlift: 180,
}

interface PersistedState {
  unit: Unit
  roundingIncrement: RoundingIncrement
  oneRms: Record<LiftKey, number>
  completedRows: Record<string, boolean>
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
  setUnit: (unit: Unit) => void
  setRoundingIncrement: (inc: RoundingIncrement) => void
  setOneRm: (lift: LiftKey, value: number) => void
  toggleRowCompleted: (programSlug: string, rowId: string) => void
  isRowCompleted: (programSlug: string, rowId: string) => boolean
  enterAsGuest: () => void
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
  const [roundingIncrement, setRoundingIncrementState] =
    React.useState<RoundingIncrement>(2.5)
  const [oneRms, setOneRms] =
    React.useState<Record<LiftKey, number>>(DEFAULT_ONE_RMS_KG)
  const [completedRows, setCompletedRows] = React.useState<
    Record<string, boolean>
  >({})

  // Hydrate local state
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>
        if (parsed.unit === "kg" || parsed.unit === "lb") {
          setUnitState(parsed.unit)
        }
        if (
          parsed.roundingIncrement === 1 ||
          parsed.roundingIncrement === 2.5 ||
          parsed.roundingIncrement === 5
        ) {
          setRoundingIncrementState(parsed.roundingIncrement)
        }
        if (parsed.oneRms) {
          setOneRms({ ...DEFAULT_ONE_RMS_KG, ...parsed.oneRms })
        }
        if (parsed.completedRows) {
          setCompletedRows(parsed.completedRows)
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true)
    }
  }, [])

  // Persist to localStorage
  React.useEffect(() => {
    if (!hydrated) return
    try {
      const payload: PersistedState = {
        unit,
        roundingIncrement,
        oneRms,
        completedRows,
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, unit, roundingIncrement, oneRms, completedRows])

  const loadRemoteData = React.useCallback(
    async (uid: string, currentUnit: Unit) => {
      const supabase = createBrowserSupabaseClient()
      if (!supabase) return

      const [rmRes, doneRes] = await Promise.all([
        supabase
          .from("user_one_rms")
          .select("lift_key, value_kg")
          .eq("user_id", uid),
        supabase
          .from("completed_rows")
          .select("program_slug, row_id")
          .eq("user_id", uid),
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
    },
    []
  )

  // Check Supabase auth session on mount
  React.useEffect(() => {
    const supabase = createBrowserSupabaseClient()
    if (!supabase) return

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setMode("authenticated")
        setUserId(data.user.id)
        setUserEmail(data.user.email ?? null)
        void loadRemoteData(data.user.id, unit)
      }
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setMode("authenticated")
        setUserId(session.user.id)
        setUserEmail(session.user.email ?? null)
        void loadRemoteData(session.user.id, unit)
      } else {
        setMode("guest")
        setUserId(null)
        setUserEmail(null)
      }
    })

    return () => sub.subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadRemoteData])

  const setUnit = React.useCallback(
    (nextUnit: Unit) => {
      if (nextUnit === unit) return
      setOneRms((prev) => convertOneRms(prev, unit, nextUnit))
      setUnitState(nextUnit)
      if (nextUnit === "lb" && roundingIncrement === 1) {
        setRoundingIncrementState(5)
      } else if (nextUnit === "kg" && roundingIncrement === 5) {
        setRoundingIncrementState(2.5)
      }
    },
    [unit, roundingIncrement]
  )

  const setRoundingIncrement = React.useCallback((inc: RoundingIncrement) => {
    setRoundingIncrementState(inc)
  }, [])

  const setOneRm = React.useCallback(
    (lift: LiftKey, value: number) => {
      const safe = Number.isFinite(value) && value >= 0 ? value : 0
      setOneRms((prev) => ({ ...prev, [lift]: safe }))

      if (userId) {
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
    [userId, unit]
  )

  const toggleRowCompleted = React.useCallback(
    (programSlug: string, rowId: string) => {
      const key = `${programSlug}:${rowId}`
      setCompletedRows((prev) => {
        const nextVal = !prev[key]
        const next = { ...prev, [key]: nextVal }

        if (userId) {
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
    [userId]
  )

  const isRowCompleted = React.useCallback(
    (programSlug: string, rowId: string) => {
      return Boolean(completedRows[`${programSlug}:${rowId}`])
    },
    [completedRows]
  )

  const enterAsGuest = React.useCallback(() => {
    setMode("guest")
  }, [])

  const signInWithEmail = React.useCallback(
    async (email: string, password: string) => {
      const supabase = createBrowserSupabaseClient()
      if (!supabase) {
        return { error: "Supabase is not configured yet." }
      }
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      return { error: error?.message ?? null }
    },
    []
  )

  const signUpWithEmail = React.useCallback(
    async (email: string, password: string) => {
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
    setUnit,
    setRoundingIncrement,
    setOneRm,
    toggleRowCompleted,
    isRowCompleted,
    enterAsGuest,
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
