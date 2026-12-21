import type { ProgramRow, ProgramWeek, TrainingProgram, WeekPhase } from "./types"

function buildHatchSquatWeeks(): { weeks: ProgramWeek[]; peakWeeks: ProgramWeek[] } {
  type SetSpec = [number, string, number]
  interface HatchDay {
    bs: SetSpec[]
    fs: SetSpec[]
  }
  const schedule: Array<{ label: string; phase: WeekPhase; d1: HatchDay; d2: HatchDay }> = [
    {
      label: "Foundation 1",
      phase: "hypertrophy",
      d1: { bs: [[1, "10", 60], [1, "8", 70], [1, "6", 75], [1, "4", 80]], fs: [[1, "5", 60], [3, "5", 70]] },
      d2: { bs: [[1, "10", 60], [1, "8", 65], [1, "8", 70], [1, "8", 75]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Foundation 2",
      phase: "hypertrophy",
      d1: { bs: [[1, "10", 60], [1, "8", 65], [1, "6", 70], [1, "6", 75], [1, "6", 80]], fs: [[1, "5", 60], [1, "5", 70], [2, "5", 75]] },
      d2: { bs: [[1, "10", 60], [1, "8", 70], [1, "8", 75], [1, "8", 80]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Volume Build 1",
      phase: "hypertrophy",
      d1: { bs: [[1, "8", 65], [1, "8", 70], [1, "6", 80], [1, "6", 85]], fs: [[1, "5", 60], [1, "5", 70], [1, "5", 75], [1, "5", 80]] },
      d2: { bs: [[1, "10", 60], [1, "10", 65], [1, "8", 70], [1, "8", 75]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Volume Build 2",
      phase: "hypertrophy",
      d1: { bs: [[1, "8", 65], [1, "8", 70], [1, "6", 80], [1, "6", 85]], fs: [[1, "5", 70], [1, "5", 75], [1, "5", 80], [1, "5", 85]] },
      d2: { bs: [[1, "8", 65], [1, "8", 70], [1, "8", 75], [1, "8", 80]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Strength Shift 1",
      phase: "strength",
      d1: { bs: [[1, "8", 65], [1, "6", 75], [1, "4", 80], [1, "4", 85], [1, "4", 90]], fs: [[1, "5", 70], [1, "4", 80], [1, "3", 85], [1, "3", 90]] },
      d2: { bs: [[1, "6", 65], [1, "6", 75], [2, "6", 80]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Strength Shift 2",
      phase: "strength",
      d1: { bs: [[1, "6", 70], [1, "6", 80], [1, "3", 90], [1, "2", 95]], fs: [[1, "5", 65], [1, "4", 75], [2, "4", 80]] },
      d2: { bs: [[1, "4", 75], [3, "4", 80]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Heavy Singles 1",
      phase: "strength",
      d1: { bs: [[1, "5", 70], [1, "5", 80], [1, "2", 85], [1, "3", 90], [1, "1", 100]], fs: [[1, "5", 65], [1, "4", 75], [1, "4", 80], [1, "4", 85]] },
      d2: { bs: [[1, "4", 70], [1, "4", 75], [1, "4", 80], [1, "4", 85]], fs: [[1, "5", 60], [3, "5", 70]] },
    },
    {
      label: "Mid-Cycle Deload",
      phase: "deload",
      d1: { bs: [[1, "5", 65], [1, "5", 70], [1, "5", 75], [1, "5", 80]], fs: [[1, "5", 60], [3, "5", 65]] },
      d2: { bs: [[2, "5", 65]], fs: [[4, "5", 60]] },
    },
    {
      label: "Re-Ramp",
      phase: "strength",
      d1: { bs: [[1, "5", 60], [1, "5", 65], [1, "5", 75], [1, "5", 80]], fs: [[4, "5", 65]] },
      d2: { bs: [[2, "5", 65], [3, "5", 70]], fs: [[4, "5", 60]] },
    },
    {
      label: "Pre-Peak",
      phase: "strength",
      d1: { bs: [[1, "5", 70], [1, "3", 80], [1, "3", 85], [1, "2", 90]], fs: [[1, "5", 65], [1, "4", 75], [1, "3", 80], [1, "2", 85]] },
      d2: { bs: [[1, "5", 65], [1, "5", 70], [2, "5", 75]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Peak 103% Max",
      phase: "peak",
      d1: { bs: [[1, "3", 75], [1, "2", 85], [1, "1", 95], [1, "1", 103]], fs: [[1, "5", 65], [1, "5", 70], [2, "5", 75]] },
      d2: { bs: [[1, "3", 70], [1, "2", 80], [1, "1", 90]], fs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]] },
    },
    {
      label: "Recovery & Taper",
      phase: "peak",
      d1: { bs: [[1, "5", 60], [1, "5", 65], [2, "5", 70]], fs: [[1, "5", 60], [2, "5", 65]] },
      d2: { bs: [[1, "5", 60], [1, "3", 70], [1, "2", 75]], fs: [[1, "3", 60]] },
    },
  ]

  const allWeeks: ProgramWeek[] = schedule.map((wk, idx) => {
    const w = idx + 1
    const rows: ProgramRow[] = []
    let r = 1
    const addSets = (day: string, name: string, liftKey: "back_squat" | "front_squat", specs: SetSpec[]) => {
      for (const [sets, reps, percent] of specs) {
        rows.push({ id: `hatch-w${w}-${r++}`, day, exercise: name, liftKey, sets, reps, percent })
      }
    }
    addSets("Mon", "Back Squat", "back_squat", wk.d1.bs)
    addSets("Mon", "Front Squat", "front_squat", wk.d1.fs)
    rows.push({ id: `hatch-w${w}-${r++}`, day: "Mon", exercise: "GHD Back Extensions + Hanging Leg Raises", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" })
    addSets("Thu", "Back Squat", "back_squat", wk.d2.bs)
    addSets("Thu", "Front Squat", "front_squat", wk.d2.fs)
    rows.push({ id: `hatch-w${w}-${r++}`, day: "Thu", exercise: "Nordic / Lying Leg Curl + Plank", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8" })
    return { week: w, label: wk.label, phase: wk.phase, rows }
  })

  return { weeks: allWeeks.slice(0, 10), peakWeeks: allWeeks.slice(10) }
}

function buildLsusWeeks(): { weeks: ProgramWeek[]; peakWeeks: ProgramWeek[] } {
  const blocks: Array<{
    phase: WeekPhase
    reps: string
    sqPct: number[]
    snPct: number[]
    cjPct: number[]
    pullPct: number[]
    labels: string[]
  }> = [
    {
      phase: "hypertrophy",
      reps: "10",
      sqPct: [65, 68, 71],
      snPct: [68, 70, 73],
      cjPct: [68, 70, 73],
      pullPct: [85, 88, 92],
      labels: ["10s Block · W1", "10s Block · W2", "10s Block · W3"],
    },
    {
      phase: "strength",
      reps: "5",
      sqPct: [76, 79, 82],
      snPct: [75, 78, 80],
      cjPct: [75, 78, 80],
      pullPct: [95, 98, 102],
      labels: ["5s Block · W1", "5s Block · W2", "5s Block · W3"],
    },
    {
      phase: "strength",
      reps: "3",
      sqPct: [84, 87, 90],
      snPct: [82, 85, 88],
      cjPct: [82, 85, 88],
      pullPct: [102, 105, 108],
      labels: ["3s Block · W1", "3s Block · W2", "3s Block · W3"],
    },
  ]

  const weeks: ProgramWeek[] = []
  let wNum = 1
  for (const b of blocks) {
    for (let i = 0; i < 3; i++) {
      const w = wNum++
      const sq = b.sqPct[i]
      const sn = b.snPct[i]
      const cj = b.cjPct[i]
      const pl = b.pullPct[i]
      weeks.push({
        week: w,
        label: b.labels[i],
        phase: b.phase,
        rows: [
          { id: `lsus-w${w}-1`, day: "Mon", exercise: `Back Squat (${b.reps}s Top + Drops)`, liftKey: "back_squat", sets: 3, reps: b.reps, percent: sq, notes: "Top set then -5% / -10% drops" },
          { id: `lsus-w${w}-2`, day: "Mon", exercise: "Push Press + Strict Press", isAccessory: true, sets: 3, reps: b.reps, rpe: "RPE 8" },
          { id: `lsus-w${w}-3`, day: "Tue", exercise: "Hang Snatch", liftKey: "snatch", sets: 4, reps: b.reps === "10" ? "3" : "2", percent: sn },
          { id: `lsus-w${w}-4`, day: "Tue", exercise: "Snatch Pull", liftKey: "snatch", sets: 3, reps: b.reps === "10" ? "5" : b.reps, percent: pl },
          { id: `lsus-w${w}-5`, day: "Tue", exercise: "RDL + Bent-Over Row + Shrugs", isAccessory: true, sets: 3, reps: b.reps, rpe: "RPE 8" },
          { id: `lsus-w${w}-6`, day: "Wed", exercise: "Back Squat (Light 90% of Mon)", liftKey: "back_squat", sets: 3, reps: b.reps, percent: Math.round(sq * 0.9) },
          { id: `lsus-w${w}-7`, day: "Wed", exercise: "Bench Press + Pull-Ups", isAccessory: true, sets: 3, reps: b.reps, rpe: "RPE 8" },
          { id: `lsus-w${w}-8`, day: "Thu", exercise: "Hang Clean + Power Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "2+1", percent: cj },
          { id: `lsus-w${w}-9`, day: "Thu", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 3, reps: b.reps === "10" ? "5" : b.reps, percent: pl },
          { id: `lsus-w${w}-10`, day: "Thu", exercise: "Clean RDL + Pull-Ups", isAccessory: true, sets: 3, reps: b.reps, rpe: "RPE 8" },
          { id: `lsus-w${w}-11`, day: "Sat", exercise: "Snatch (Classic Singles)", liftKey: "snatch", sets: 5, reps: "1", percent: Math.min(92, sn + 7) },
          { id: `lsus-w${w}-12`, day: "Sat", exercise: "Clean & Jerk (Classic Singles)", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: Math.min(92, cj + 7) },
          { id: `lsus-w${w}-13`, day: "Sat", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: Math.min(92, sq + 5) },
        ],
      })
    }
  }

  const peakWeeks: ProgramWeek[] = [
    {
      week: 10,
      label: "Taper & Max Out",
      phase: "peak",
      rows: [
        { id: "lsus-w10-1", day: "Mon", exercise: "Snatch (Opener Singles)", liftKey: "snatch", sets: 3, reps: "1", percent: 85 },
        { id: "lsus-w10-2", day: "Mon", exercise: "Back Squat (Taper)", liftKey: "back_squat", sets: 3, reps: "2", percent: 80 },
        { id: "lsus-w10-3", day: "Wed", exercise: "Clean & Jerk (Opener Singles)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 85 },
        { id: "lsus-w10-4", day: "Wed", exercise: "Front Squat (Taper)", liftKey: "front_squat", sets: 2, reps: "2", percent: 80 },
        { id: "lsus-w10-5", day: "Sat", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 102, notes: "Attempt 100-103%" },
        { id: "lsus-w10-6", day: "Sat", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 102, notes: "Attempt 100-103%" },
      ],
    },
  ]

  return { weeks, peakWeeks }
}

const HATCH_DATA = buildHatchSquatWeeks()
const LSUS_DATA = buildLsusWeeks()

export const WEIGHTLIFTING_PROGRAMS: TrainingProgram[] = [
  {
    slug: "general-weightlifting-4w",
    name: "General Olympic Weightlifting",
    discipline: "weightlifting",
    category: "General",
    methodTag: "Classic + Strength",
    primaryLifts: ["snatch", "clean_and_jerk", "front_squat", "back_squat"],
    durationWeeks: 4,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Classic + Strength",
    description:
      "Balanced Olympic weightlifting cycle pairing Snatch and Clean & Jerk complexes with Squats and upper-back/core accessories.",
    weeks: [
      {
        week: 1,
        label: "Base Volume",
        phase: "hypertrophy",
        rows: [
          { id: "wl-gen-w1-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 75 },
          { id: "wl-gen-w1-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 75 },
          { id: "wl-gen-w1-3", day: "Mon", exercise: "Good Mornings", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
          { id: "wl-gen-w1-4", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1", percent: 75 },
          { id: "wl-gen-w1-5", day: "Tue", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 95 },
          { id: "wl-gen-w1-6", day: "Tue", exercise: "Strict Press + Pull-Ups", isAccessory: true, sets: 3, reps: "8-10", rpe: "RPE 8" },
          { id: "wl-gen-w1-7", day: "Thu", exercise: "Power Snatch + OHS", liftKey: "snatch", sets: 4, reps: "2+1", percent: 70 },
          { id: "wl-gen-w1-8", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 78 },
          { id: "wl-gen-w1-9", day: "Thu", exercise: "GHD Back Extensions + Core", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "wl-gen-w1-10", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 80 },
          { id: "wl-gen-w1-11", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 80 },
        ],
      },
      {
        week: 2,
        label: "Intensity Build",
        phase: "hypertrophy",
        rows: [
          { id: "wl-gen-w2-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 78 },
          { id: "wl-gen-w2-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 80 },
          { id: "wl-gen-w2-3", day: "Mon", exercise: "Romanian Deadlift", isAccessory: true, sets: 3, reps: "8", rpe: "RPE 8" },
          { id: "wl-gen-w2-4", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1", percent: 78 },
          { id: "wl-gen-w2-5", day: "Tue", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 100 },
          { id: "wl-gen-w2-6", day: "Tue", exercise: "Pendlay Row", isAccessory: true, sets: 3, reps: "8", rpe: "RPE 8" },
          { id: "wl-gen-w2-7", day: "Thu", exercise: "Hang Snatch", liftKey: "snatch", sets: 4, reps: "2", percent: 75 },
          { id: "wl-gen-w2-8", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 82 },
          { id: "wl-gen-w2-9", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 85 },
          { id: "wl-gen-w2-10", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 85 },
        ],
      },
      {
        week: 3,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "wl-gen-w3-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 85 },
          { id: "wl-gen-w3-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 85 },
          { id: "wl-gen-w3-3", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 85 },
          { id: "wl-gen-w3-4", day: "Tue", exercise: "Snatch Pull", liftKey: "snatch", sets: 4, reps: "3", percent: 100 },
          { id: "wl-gen-w3-5", day: "Thu", exercise: "Power Clean + Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1+1", percent: 78 },
          { id: "wl-gen-w3-6", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 88 },
          { id: "wl-gen-w3-7", day: "Thu", exercise: "Ab Wheel + Band Pull-Aparts", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 7.5", notes: "Minimal accessories for heavy week" },
          { id: "wl-gen-w3-8", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 3, reps: "1", percent: 90 },
          { id: "wl-gen-w3-9", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 90 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "wl-gen-w4-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 75 },
          { id: "wl-gen-w4-2", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 75 },
          { id: "wl-gen-w4-3", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 75 },
          { id: "wl-gen-w4-4", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 70, notes: "Accessories removed for taper" },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Competition Max Out",
        phase: "peak",
        rows: [
          { id: "wl-gen-p1-1", day: "Mon", exercise: "Snatch (Opener)", liftKey: "snatch", sets: 3, reps: "1", percent: 85 },
          { id: "wl-gen-p1-2", day: "Wed", exercise: "Clean & Jerk (Opener)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 85 },
          { id: "wl-gen-p1-3", day: "Sat", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 100, notes: "Work up to 100-103%" },
          { id: "wl-gen-p1-4", day: "Sat", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 100, notes: "Work up to 100-103%" },
        ],
      },
    ],
  },
  {
    slug: "wl-beginner-technique-4w",
    name: "Beginner Weightlifting Base (4w)",
    discipline: "weightlifting",
    category: "General",
    methodTag: "Technique + Base",
    primaryLifts: ["snatch", "clean_and_jerk", "front_squat"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Technique & Positions",
    description:
      "Accessible 3-day Olympic weightlifting program focused on bar path, receiving positions, and Front Squat strength.",
    weeks: [
      {
        week: 1,
        label: "Positions",
        phase: "hypertrophy",
        rows: [
          { id: "wl-beg-w1-1", day: "Mon", exercise: "Snatch Balance + OHS", liftKey: "snatch", sets: 4, reps: "2+1", percent: 65 },
          { id: "wl-beg-w1-2", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "5", percent: 70 },
          { id: "wl-beg-w1-3", day: "Mon", exercise: "Push Press", isAccessory: true, sets: 3, reps: "6", rpe: "RPE 7.5" },
          { id: "wl-beg-w1-4", day: "Wed", exercise: "Hang Power Clean + Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "2+1", percent: 68 },
          { id: "wl-beg-w1-5", day: "Wed", exercise: "Snatch Pull", liftKey: "snatch", sets: 4, reps: "3", percent: 90 },
          { id: "wl-beg-w1-6", day: "Wed", exercise: "Romanian Deadlift", isAccessory: true, sets: 3, reps: "8", rpe: "RPE 8" },
          { id: "wl-beg-w1-7", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 70 },
          { id: "wl-beg-w1-8", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1", percent: 70 },
        ],
      },
      {
        week: 2,
        label: "Consistency",
        phase: "hypertrophy",
        rows: [
          { id: "wl-beg-w2-1", day: "Mon", exercise: "Hang Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 72 },
          { id: "wl-beg-w2-2", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "4", percent: 75 },
          { id: "wl-beg-w2-3", day: "Mon", exercise: "Strict Press", isAccessory: true, sets: 3, reps: "6", rpe: "RPE 8" },
          { id: "wl-beg-w2-4", day: "Wed", exercise: "Clean + Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "2+1", percent: 73 },
          { id: "wl-beg-w2-5", day: "Wed", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 95 },
          { id: "wl-beg-w2-6", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 75 },
          { id: "wl-beg-w2-7", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1", percent: 75 },
        ],
      },
      {
        week: 3,
        label: "Crisp Singles",
        phase: "strength",
        rows: [
          { id: "wl-beg-w3-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 80 },
          { id: "wl-beg-w3-2", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 80 },
          { id: "wl-beg-w3-3", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 80 },
          { id: "wl-beg-w3-4", day: "Wed", exercise: "Core Plank + Back Ext", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 7.5" },
          { id: "wl-beg-w3-5", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 85 },
          { id: "wl-beg-w3-6", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 85 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "wl-beg-w4-1", day: "Mon", exercise: "Power Snatch", liftKey: "snatch", sets: 4, reps: "2", percent: 70 },
          { id: "wl-beg-w4-2", day: "Wed", exercise: "Power Clean + Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1+1", percent: 70 },
          { id: "wl-beg-w4-3", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "3", percent: 72 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Max Out",
        phase: "peak",
        rows: [
          { id: "wl-beg-p1-1", day: "Mon", exercise: "Snatch (Warmup Singles)", liftKey: "snatch", sets: 3, reps: "1", percent: 80 },
          { id: "wl-beg-p1-2", day: "Fri", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 98 },
          { id: "wl-beg-p1-3", day: "Fri", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 98 },
        ],
      },
    ],
  },
  {
    slug: "snatch-progression-4w",
    name: "4-Week Snatch Progression",
    discipline: "weightlifting",
    category: "Snatch",
    methodTag: "Specialization",
    primaryLifts: ["snatch"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Technique & Peak",
    description:
      "Focused Snatch specialization combining hang work, pulls, overhead stability accessories, and heavy Friday singles.",
    weeks: [
      {
        week: 1,
        label: "Positions & Volume",
        phase: "hypertrophy",
        rows: [
          { id: "sn-w1-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 6, reps: "2", percent: 75 },
          { id: "sn-w1-2", day: "Mon", exercise: "Sots Press / OHS Hold", isAccessory: true, sets: 3, reps: "5", rpe: "RPE 7.5" },
          { id: "sn-w1-3", day: "Wed", exercise: "Hang Snatch (Above Knee)", liftKey: "snatch", sets: 5, reps: "2", percent: 72 },
          { id: "sn-w1-4", day: "Wed", exercise: "Snatch Pull", liftKey: "snatch", sets: 4, reps: "3", percent: 95 },
          { id: "sn-w1-5", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 82 },
        ],
      },
      {
        week: 2,
        label: "Speed Under Bar",
        phase: "hypertrophy",
        rows: [
          { id: "sn-w2-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 78 },
          { id: "sn-w2-2", day: "Wed", exercise: "Pause Snatch (Knee)", liftKey: "snatch", sets: 5, reps: "2", percent: 75 },
          { id: "sn-w2-3", day: "Wed", exercise: "Snatch Pull", liftKey: "snatch", sets: 4, reps: "3", percent: 100 },
          { id: "sn-w2-4", day: "Wed", exercise: "Band Pull-Aparts", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "sn-w2-5", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 86 },
        ],
      },
      {
        week: 3,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "sn-w3-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 85 },
          { id: "sn-w3-2", day: "Wed", exercise: "Power Snatch + Snatch", liftKey: "snatch", sets: 4, reps: "1+1", percent: 78 },
          { id: "sn-w3-3", day: "Wed", exercise: "Snatch Pull", liftKey: "snatch", sets: 3, reps: "2", percent: 105 },
          { id: "sn-w3-4", day: "Fri", exercise: "Snatch", liftKey: "snatch", sets: 3, reps: "1", percent: 92 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "sn-w4-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 76 },
          { id: "sn-w4-2", day: "Wed", exercise: "Power Snatch", liftKey: "snatch", sets: 3, reps: "2", percent: 70 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "PR Attempt",
        phase: "peak",
        rows: [
          { id: "sn-p1-1", day: "Mon", exercise: "Snatch (Opener)", liftKey: "snatch", sets: 3, reps: "1", percent: 85 },
          { id: "sn-p1-2", day: "Fri", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 100, notes: "Attempt 100-103% on final single" },
        ],
      },
    ],
  },
  {
    slug: "clean-jerk-classic-4w",
    name: "Clean & Jerk Classic Block",
    discipline: "weightlifting",
    category: "Clean & Jerk",
    methodTag: "Complexes",
    primaryLifts: ["clean_and_jerk"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Complexes & Singles",
    description:
      "Build consistency in the rack, pull, and split jerk with progressive Clean & Jerk complexes.",
    weeks: [
      {
        week: 1,
        label: "Complexes",
        phase: "hypertrophy",
        rows: [
          { id: "cj-w1-1", day: "Mon", exercise: "Clean + Front Squat + Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1+1", percent: 75 },
          { id: "cj-w1-2", day: "Mon", exercise: "Strict Press + Core", isAccessory: true, sets: 3, reps: "8", rpe: "RPE 8" },
          { id: "cj-w1-3", day: "Wed", exercise: "Power Clean + Push Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "2+1", percent: 72 },
          { id: "cj-w1-4", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 82 },
        ],
      },
      {
        week: 2,
        label: "Load Progression",
        phase: "hypertrophy",
        rows: [
          { id: "cj-w2-1", day: "Mon", exercise: "Clean + Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "2+1", percent: 78 },
          { id: "cj-w2-2", day: "Wed", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 100 },
          { id: "cj-w2-3", day: "Wed", exercise: "Split Jerk Footwork", isAccessory: true, sets: 3, reps: "3", rpe: "RPE 7" },
          { id: "cj-w2-4", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 86 },
        ],
      },
      {
        week: 3,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "cj-w3-1", day: "Mon", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 85 },
          { id: "cj-w3-2", day: "Wed", exercise: "Jerk from Rack", liftKey: "clean_and_jerk", sets: 4, reps: "2", percent: 88 },
          { id: "cj-w3-3", day: "Fri", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 92 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "cj-w4-1", day: "Mon", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 76 },
          { id: "cj-w4-2", day: "Wed", exercise: "Power Clean + Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1+1", percent: 70 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Max Out",
        phase: "peak",
        rows: [
          { id: "cj-p1-1", day: "Mon", exercise: "Clean & Jerk (Opener)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 86 },
          { id: "cj-p1-2", day: "Fri", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 100, notes: "Work to 100-103% if sharp" },
        ],
      },
    ],
  },
  {
    slug: "front-squat-strength-6w",
    name: "Front Squat Strength Cycle",
    discipline: "weightlifting",
    category: "Front Squat",
    methodTag: "Linear Peak",
    primaryLifts: ["front_squat"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Linear Peak",
    description:
      "6-week Front Squat strength builder tailored for weightlifters needing a stronger clean recovery.",
    weeks: [
      {
        week: 1,
        label: "Base",
        phase: "hypertrophy",
        rows: [
          { id: "fs-w1-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "4", percent: 75 },
          { id: "fs-w1-2", day: "Mon", exercise: "Bulgarian Split Squat", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
          { id: "fs-w1-3", day: "Wed", exercise: "Pause Front Squat (2s)", liftKey: "front_squat", sets: 3, reps: "3", percent: 70 },
          { id: "fs-w1-4", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 80 },
        ],
      },
      {
        week: 2,
        label: "Volume Step",
        phase: "hypertrophy",
        rows: [
          { id: "fs-w2-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "4", percent: 78 },
          { id: "fs-w2-2", day: "Wed", exercise: "Pause Front Squat (2s)", liftKey: "front_squat", sets: 3, reps: "3", percent: 73 },
          { id: "fs-w2-3", day: "Wed", exercise: "GHD / Back Extensions", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "fs-w2-4", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 83 },
        ],
      },
      {
        week: 3,
        label: "Heavy Triples",
        phase: "strength",
        rows: [
          { id: "fs-w3-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 5, reps: "3", percent: 82 },
          { id: "fs-w3-2", day: "Wed", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "3", percent: 75 },
          { id: "fs-w3-3", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "2", percent: 87 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "fs-w4-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "3", percent: 72 },
          { id: "fs-w4-2", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 76 },
        ],
      },
      {
        week: 5,
        label: "Intensification",
        phase: "strength",
        rows: [
          { id: "fs-w5-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "2", percent: 88 },
          { id: "fs-w5-2", day: "Wed", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 80 },
          { id: "fs-w5-3", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 92 },
        ],
      },
      {
        week: 6,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "fs-w6-1", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "1", percent: 94 },
          { id: "fs-w6-2", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 96 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "1RM Peak Test",
        phase: "peak",
        rows: [
          { id: "fs-p1-1", day: "Mon", exercise: "Front Squat (Opener)", liftKey: "front_squat", sets: 2, reps: "1", percent: 85 },
          { id: "fs-p1-2", day: "Fri", exercise: "Front Squat (1RM Test)", liftKey: "front_squat", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "hatch-squat-12w",
    name: "Hatch Squat Cycle (12w)",
    discipline: "weightlifting",
    category: "Squat",
    methodTag: "Hatch Cycle",
    primaryLifts: ["back_squat", "front_squat"],
    durationWeeks: 12,
    daysPerWeek: 2,
    defaultTmPercent: 100,
    hasBuiltInPeak: true,
    styleTag: "2×/wk · Back + Front Squat",
    description:
      "Coach Gayle Hatch's classic 12-week squat specialization pairing Back Squat and Front Squat in every session, peaking at 103% in Week 11.",
    weeks: HATCH_DATA.weeks,
    peakWeeks: HATCH_DATA.peakWeeks,
  },
  {
    slug: "lsus-weightlifting-10w",
    name: "LSUS 10-5-3 Weightlifting (10w)",
    discipline: "weightlifting",
    category: "General",
    methodTag: "LSUS Block",
    primaryLifts: ["snatch", "clean_and_jerk", "back_squat", "front_squat"],
    durationWeeks: 10,
    daysPerWeek: 5,
    defaultTmPercent: 100,
    hasBuiltInPeak: true,
    styleTag: "5×/wk · 10s → 5s → 3s → Peak",
    description:
      "Dr. Kyle Pierce's 10-week linear block periodization: 3 weeks of 10s hypertrophy, 3 weeks of 5s strength, 3 weeks of 3s intensification, and Week 10 peak.",
    weeks: LSUS_DATA.weeks,
    peakWeeks: LSUS_DATA.peakWeeks,
  },
  {
    slug: "bulgarian-daily-max-4w",
    name: "Bulgarian Method Daily Max (4w)",
    discipline: "weightlifting",
    category: "General",
    methodTag: "Bulgarian",
    primaryLifts: ["snatch", "clean_and_jerk", "front_squat", "back_squat"],
    durationWeeks: 4,
    daysPerWeek: 5,
    defaultTmPercent: 100,
    styleTag: "5×/wk · Daily Max Singles",
    description:
      "Abadjiev-inspired high-frequency specificity: daily heavy singles (88–96%) on Snatch, Clean & Jerk, and Squats with minimal back-off volume.",
    weeks: [
      {
        week: 1,
        label: "Acclimation Singles",
        phase: "strength",
        rows: [
          { id: "bulg-w1-1", day: "Mon", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 3, reps: "1", percent: 88 },
          { id: "bulg-w1-2", day: "Mon", exercise: "Clean & Jerk (Daily Max)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 88 },
          { id: "bulg-w1-3", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 90 },
          { id: "bulg-w1-4", day: "Tue", exercise: "Snatch (Back-off)", liftKey: "snatch", sets: 4, reps: "1", percent: 83 },
          { id: "bulg-w1-5", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 86 },
          { id: "bulg-w1-6", day: "Wed", exercise: "Power Snatch", liftKey: "snatch", sets: 3, reps: "1", percent: 78 },
          { id: "bulg-w1-7", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 88 },
          { id: "bulg-w1-8", day: "Thu", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 3, reps: "1", percent: 90 },
          { id: "bulg-w1-9", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 92 },
          { id: "bulg-w1-10", day: "Sat", exercise: "Snatch (Heavy)", liftKey: "snatch", sets: 2, reps: "1", percent: 92 },
          { id: "bulg-w1-11", day: "Sat", exercise: "Clean & Jerk (Heavy)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 92 },
        ],
      },
      {
        week: 2,
        label: "Daily Max Build",
        phase: "strength",
        rows: [
          { id: "bulg-w2-1", day: "Mon", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 3, reps: "1", percent: 90 },
          { id: "bulg-w2-2", day: "Mon", exercise: "Clean & Jerk (Daily Max)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 90 },
          { id: "bulg-w2-3", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 92 },
          { id: "bulg-w2-4", day: "Tue", exercise: "Snatch (Back-off)", liftKey: "snatch", sets: 4, reps: "1", percent: 85 },
          { id: "bulg-w2-5", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 88 },
          { id: "bulg-w2-6", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 90 },
          { id: "bulg-w2-7", day: "Thu", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 3, reps: "1", percent: 92 },
          { id: "bulg-w2-8", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 94 },
          { id: "bulg-w2-9", day: "Sat", exercise: "Snatch (Heavy)", liftKey: "snatch", sets: 2, reps: "1", percent: 94 },
          { id: "bulg-w2-10", day: "Sat", exercise: "Clean & Jerk (Heavy)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 94 },
        ],
      },
      {
        week: 3,
        label: "Peak Daily Singles",
        phase: "strength",
        rows: [
          { id: "bulg-w3-1", day: "Mon", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 3, reps: "1", percent: 92 },
          { id: "bulg-w3-2", day: "Mon", exercise: "Clean & Jerk (Daily Max)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 92 },
          { id: "bulg-w3-3", day: "Mon", exercise: "Front Squat", liftKey: "front_squat", sets: 2, reps: "1", percent: 94 },
          { id: "bulg-w3-4", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 2, reps: "1", percent: 94 },
          { id: "bulg-w3-5", day: "Wed", exercise: "Snatch + Clean & Jerk", liftKey: "snatch", sets: 3, reps: "1", percent: 86 },
          { id: "bulg-w3-6", day: "Thu", exercise: "Snatch (Daily Max)", liftKey: "snatch", sets: 2, reps: "1", percent: 95 },
          { id: "bulg-w3-7", day: "Thu", exercise: "Clean & Jerk (Daily Max)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 95 },
          { id: "bulg-w3-8", day: "Sat", exercise: "Snatch (Max Effort)", liftKey: "snatch", sets: 2, reps: "1", percent: 96 },
          { id: "bulg-w3-9", day: "Sat", exercise: "Clean & Jerk (Max Effort)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 96 },
        ],
      },
      {
        week: 4,
        label: "Unloading",
        phase: "deload",
        rows: [
          { id: "bulg-w4-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 78 },
          { id: "bulg-w4-2", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 78 },
          { id: "bulg-w4-3", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 75 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Competition Max Out",
        phase: "peak",
        rows: [
          { id: "bulg-p1-1", day: "Mon", exercise: "Snatch (Opener)", liftKey: "snatch", sets: 2, reps: "1", percent: 85 },
          { id: "bulg-p1-2", day: "Wed", exercise: "Clean & Jerk (Opener)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 85 },
          { id: "bulg-p1-3", day: "Sat", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 102 },
          { id: "bulg-p1-4", day: "Sat", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "catalyst-classic-6w",
    name: "Catalyst-Style Classic Cycle (6w)",
    discipline: "weightlifting",
    category: "General",
    methodTag: "Catalyst / Technical",
    primaryLifts: ["snatch", "clean_and_jerk", "back_squat", "front_squat"],
    durationWeeks: 6,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Complexes + Squats",
    description:
      "Methodical 6-week Olympic weightlifting cycle blending hang/pause complexes, heavy pulls, and progressive Back & Front Squats.",
    weeks: [
      {
        week: 1,
        label: "Technical Base 1",
        phase: "hypertrophy",
        rows: [
          { id: "cat-w1-1", day: "Mon", exercise: "Snatch + OHS", liftKey: "snatch", sets: 5, reps: "1+1", percent: 72 },
          { id: "cat-w1-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 74 },
          { id: "cat-w1-3", day: "Mon", exercise: "GHD Back Extensions", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "cat-w1-4", day: "Tue", exercise: "Clean + Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "2+1", percent: 72 },
          { id: "cat-w1-5", day: "Tue", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 95 },
          { id: "cat-w1-6", day: "Tue", exercise: "Strict Press + Pull-Ups", isAccessory: true, sets: 3, reps: "8", rpe: "RPE 8" },
          { id: "cat-w1-7", day: "Thu", exercise: "Hang Snatch (Above Knee)", liftKey: "snatch", sets: 4, reps: "2", percent: 70 },
          { id: "cat-w1-8", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 76 },
          { id: "cat-w1-9", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 78 },
          { id: "cat-w1-10", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 78 },
        ],
      },
      {
        week: 2,
        label: "Technical Base 2",
        phase: "hypertrophy",
        rows: [
          { id: "cat-w2-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "2", percent: 76 },
          { id: "cat-w2-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 78 },
          { id: "cat-w2-3", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1+1", percent: 76 },
          { id: "cat-w2-4", day: "Tue", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 4, reps: "3", percent: 100 },
          { id: "cat-w2-5", day: "Tue", exercise: "Pendlay Row + Core", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
          { id: "cat-w2-6", day: "Thu", exercise: "Pause Snatch (Knee)", liftKey: "snatch", sets: 4, reps: "2", percent: 74 },
          { id: "cat-w2-7", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "3", percent: 80 },
          { id: "cat-w2-8", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 82 },
          { id: "cat-w2-9", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 82 },
        ],
      },
      {
        week: 3,
        label: "Strength Build 1",
        phase: "strength",
        rows: [
          { id: "cat-w3-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 5, reps: "1", percent: 82 },
          { id: "cat-w3-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 83 },
          { id: "cat-w3-3", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 5, reps: "1", percent: 82 },
          { id: "cat-w3-4", day: "Tue", exercise: "Snatch Pull", liftKey: "snatch", sets: 4, reps: "3", percent: 102 },
          { id: "cat-w3-5", day: "Thu", exercise: "Power Clean + Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1+1", percent: 78 },
          { id: "cat-w3-6", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 4, reps: "2", percent: 85 },
          { id: "cat-w3-7", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 86 },
          { id: "cat-w3-8", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 86 },
        ],
      },
      {
        week: 4,
        label: "Strength Build 2",
        phase: "strength",
        rows: [
          { id: "cat-w4-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 86 },
          { id: "cat-w4-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "2", percent: 88 },
          { id: "cat-w4-3", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 86 },
          { id: "cat-w4-4", day: "Tue", exercise: "Clean Pull", liftKey: "clean_and_jerk", sets: 3, reps: "2", percent: 105 },
          { id: "cat-w4-5", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 88 },
          { id: "cat-w4-6", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 3, reps: "1", percent: 90 },
          { id: "cat-w4-7", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 90 },
        ],
      },
      {
        week: 5,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "cat-w5-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 88 },
          { id: "cat-w5-2", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 92 },
          { id: "cat-w5-3", day: "Tue", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 88 },
          { id: "cat-w5-4", day: "Thu", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "1", percent: 92 },
          { id: "cat-w5-5", day: "Sat", exercise: "Snatch", liftKey: "snatch", sets: 3, reps: "1", percent: 93 },
          { id: "cat-w5-6", day: "Sat", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 93 },
        ],
      },
      {
        week: 6,
        label: "Taper / Deload",
        phase: "deload",
        rows: [
          { id: "cat-w6-1", day: "Mon", exercise: "Snatch", liftKey: "snatch", sets: 4, reps: "1", percent: 76 },
          { id: "cat-w6-2", day: "Wed", exercise: "Clean & Jerk", liftKey: "clean_and_jerk", sets: 4, reps: "1", percent: 76 },
          { id: "cat-w6-3", day: "Fri", exercise: "Front Squat", liftKey: "front_squat", sets: 3, reps: "2", percent: 74 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "Competition Max Out",
        phase: "peak",
        rows: [
          { id: "cat-p1-1", day: "Mon", exercise: "Snatch (Opener)", liftKey: "snatch", sets: 3, reps: "1", percent: 85 },
          { id: "cat-p1-2", day: "Wed", exercise: "Clean & Jerk (Opener)", liftKey: "clean_and_jerk", sets: 3, reps: "1", percent: 85 },
          { id: "cat-p1-3", day: "Sat", exercise: "Snatch (1RM Test)", liftKey: "snatch", sets: 2, reps: "1", percent: 102 },
          { id: "cat-p1-4", day: "Sat", exercise: "Clean & Jerk (1RM Test)", liftKey: "clean_and_jerk", sets: 2, reps: "1", percent: 102 },
        ],
      },
    ],
  },
]
