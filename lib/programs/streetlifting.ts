import type { ProgramWeek, TrainingProgram, WeekPhase } from "./types"

function buildStreetliftingTotalLoad(): { weeks: ProgramWeek[]; peakWeeks: ProgramWeek[] } {
  const waves: Array<{
    label: string
    phase: WeekPhase
    pct: number
    sets: number
    reps: string
  }> = [
    { label: "Volume Base", phase: "hypertrophy", pct: 72.5, sets: 5, reps: "5" },
    { label: "Transition", phase: "hypertrophy", pct: 77.5, sets: 5, reps: "4" },
    { label: "Intensification 1", phase: "strength", pct: 82.5, sets: 4, reps: "3" },
    { label: "Heavy Strength", phase: "strength", pct: 87.5, sets: 4, reps: "2" },
    { label: "Back-Off Recovery", phase: "deload", pct: 75, sets: 4, reps: "5" },
    { label: "Intensification 2", phase: "strength", pct: 80, sets: 4, reps: "4" },
    { label: "Peak Strength", phase: "strength", pct: 85, sets: 3, reps: "3" },
    { label: "Pre-Peak Doubles", phase: "strength", pct: 90, sets: 3, reps: "2" },
  ]

  const weeks: ProgramWeek[] = waves.map((wv, idx) => {
    const w = idx + 1
    return {
      week: w,
      label: wv.label,
      phase: wv.phase,
      rows: [
        { id: `sl-tl-w${w}-1`, day: "Mon", exercise: "Weighted Dip (Main)", liftKey: "weighted_dip", sets: wv.sets, reps: wv.reps, percent: wv.pct, rpe: "RPE 8" },
        { id: `sl-tl-w${w}-2`, day: "Mon", exercise: "Weighted Pull-Up (Volume)", liftKey: "weighted_pullup", sets: 3, reps: "6-8", percent: 70 },
        { id: `sl-tl-w${w}-3`, day: "Mon", exercise: "Overhead Triceps Ext + Face Pulls", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8" },
        { id: `sl-tl-w${w}-4`, day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: wv.reps, percent: wv.pct },
        { id: `sl-tl-w${w}-5`, day: "Tue", exercise: "Bulgarian Split Squat + Hanging Leg Raise", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
        { id: `sl-tl-w${w}-6`, day: "Thu", exercise: "Weighted Pull-Up (Main)", liftKey: "weighted_pullup", sets: wv.sets, reps: wv.reps, percent: wv.pct, rpe: "RPE 8" },
        { id: `sl-tl-w${w}-7`, day: "Thu", exercise: "Weighted Dip (Volume)", liftKey: "weighted_dip", sets: 3, reps: "6-8", percent: 70 },
        { id: `sl-tl-w${w}-8`, day: "Thu", exercise: "Weighted Muscle-Up (Technical)", liftKey: "muscle_up", sets: 3, reps: "2-3", percent: Math.min(85, Math.round(wv.pct - 2)) },
        { id: `sl-tl-w${w}-9`, day: "Thu", exercise: "Chest-Supported Row + Bicep Curls", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8", notes: "Elbow & tendon prehab" },
        { id: `sl-tl-w${w}-10`, day: "Sat", exercise: "Back Squat (Speed / Technique)", liftKey: "back_squat", sets: 3, reps: "4", percent: 70 },
      ],
    }
  })

  const peakWeeks: ProgramWeek[] = [
    {
      week: 9,
      label: "Singles Practice",
      phase: "peak",
      rows: [
        { id: "sl-tl-w9-1", day: "Mon", exercise: "Weighted Dip (Heavy Singles)", liftKey: "weighted_dip", sets: 3, reps: "1", percent: 93 },
        { id: "sl-tl-w9-2", day: "Tue", exercise: "Back Squat (Heavy Singles)", liftKey: "back_squat", sets: 3, reps: "1", percent: 93 },
        { id: "sl-tl-w9-3", day: "Thu", exercise: "Weighted Pull-Up (Heavy Singles)", liftKey: "weighted_pullup", sets: 3, reps: "1", percent: 93 },
        { id: "sl-tl-w9-4", day: "Sat", exercise: "Weighted Muscle-Up (Singles)", liftKey: "muscle_up", sets: 3, reps: "1", percent: 92 },
      ],
    },
    {
      week: 10,
      label: "1RM Max Test",
      phase: "peak",
      rows: [
        { id: "sl-tl-w10-1", day: "Mon", exercise: "Weighted Muscle-Up (1RM Test)", liftKey: "muscle_up", sets: 1, reps: "1", percent: 102 },
        { id: "sl-tl-w10-2", day: "Wed", exercise: "Weighted Pull-Up (1RM Test)", liftKey: "weighted_pullup", sets: 1, reps: "1", percent: 102 },
        { id: "sl-tl-w10-3", day: "Fri", exercise: "Weighted Dip (1RM Test)", liftKey: "weighted_dip", sets: 1, reps: "1", percent: 102 },
        { id: "sl-tl-w10-4", day: "Sat", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
      ],
    },
  ]

  return { weeks, peakWeeks }
}

const TOTAL_LOAD_DATA = buildStreetliftingTotalLoad()

export const STREETLIFTING_PROGRAMS: TrainingProgram[] = [
  {
    slug: "general-streetlifting-4w",
    name: "General Streetlifting Block",
    discipline: "streetlifting",
    category: "General",
    methodTag: "DUP + Block",
    primaryLifts: ["weighted_pullup", "weighted_dip", "back_squat", "muscle_up"],
    durationWeeks: 4,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Pull / Dip / Squat / MU",
    description:
      "Balanced 4-day Streetlifting cycle combining Weighted Pull-Ups, Weighted Dips, Back Squats, and Muscle-Ups with scapular & forearm accessories.",
    weeks: [
      {
        week: 1,
        label: "Base Volume",
        phase: "hypertrophy",
        rows: [
          { id: "sl-gen-w1-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "6", percent: 72, rpe: "RPE 7.5" },
          { id: "sl-gen-w1-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "8", percent: 70, rpe: "RPE 7.5" },
          { id: "sl-gen-w1-3", day: "Mon", exercise: "Scapular Pull-Ups", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "sl-gen-w1-4", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "6", percent: 74, rpe: "RPE 7.5" },
          { id: "sl-gen-w1-5", day: "Tue", exercise: "Hanging Leg Raises", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-gen-w1-6", day: "Thu", exercise: "Muscle-Up (Strict/Weighted)", liftKey: "muscle_up", sets: 4, reps: "3", percent: 72, rpe: "RPE 7.5" },
          { id: "sl-gen-w1-7", day: "Thu", exercise: "Weighted Dip (Pause)", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 76, rpe: "RPE 8" },
          { id: "sl-gen-w1-8", day: "Thu", exercise: "Hammer Curls + Face Pulls", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8.5", notes: "Elbow & shoulder prehab" },
          { id: "sl-gen-w1-9", day: "Sat", exercise: "Weighted Pull-Up (Heavy)", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 80, rpe: "RPE 8" },
          { id: "sl-gen-w1-10", day: "Sat", exercise: "Back Squat (Speed)", liftKey: "back_squat", sets: 3, reps: "5", percent: 70, rpe: "RPE 7" },
        ],
      },
      {
        week: 2,
        label: "Volume Step",
        phase: "hypertrophy",
        rows: [
          { id: "sl-gen-w2-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "5", percent: 76, rpe: "RPE 8" },
          { id: "sl-gen-w2-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "7", percent: 74, rpe: "RPE 8" },
          { id: "sl-gen-w2-3", day: "Mon", exercise: "Chest-Supported Row", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8.5" },
          { id: "sl-gen-w2-4", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 78, rpe: "RPE 8" },
          { id: "sl-gen-w2-5", day: "Tue", exercise: "Romanian Deadlift", isAccessory: true, sets: 3, reps: "8-10", rpe: "RPE 8" },
          { id: "sl-gen-w2-6", day: "Thu", exercise: "Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "3", percent: 76, rpe: "RPE 8" },
          { id: "sl-gen-w2-7", day: "Thu", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 80, rpe: "RPE 8" },
          { id: "sl-gen-w2-8", day: "Thu", exercise: "Triceps Pushdown + Band Pull-Aparts", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8.5" },
          { id: "sl-gen-w2-9", day: "Sat", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 84, rpe: "RPE 8.5" },
          { id: "sl-gen-w2-10", day: "Sat", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "4", percent: 75, rpe: "RPE 7.5" },
        ],
      },
      {
        week: 3,
        label: "Strength Intensification",
        phase: "strength",
        rows: [
          { id: "sl-gen-w3-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 82, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 80, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-3", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 84, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-4", day: "Tue", exercise: "Ab Wheel Rollout", isAccessory: true, sets: 2, reps: "10", rpe: "RPE 8", notes: "Accessories trimmed for strength" },
          { id: "sl-gen-w3-5", day: "Thu", exercise: "Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "2", percent: 84, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-6", day: "Thu", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "3", percent: 86, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-7", day: "Thu", exercise: "Face Pulls", isAccessory: true, sets: 2, reps: "15", rpe: "RPE 8" },
          { id: "sl-gen-w3-8", day: "Sat", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "2", percent: 88, rpe: "RPE 8.5" },
          { id: "sl-gen-w3-9", day: "Sat", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 80, rpe: "RPE 8" },
        ],
      },
      {
        week: 4,
        label: "Deload & Consolidate",
        phase: "deload",
        rows: [
          { id: "sl-gen-w4-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "3", percent: 70, rpe: "RPE 6" },
          { id: "sl-gen-w4-2", day: "Tue", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 68, rpe: "RPE 6" },
          { id: "sl-gen-w4-3", day: "Thu", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 70, rpe: "RPE 6" },
          { id: "sl-gen-w4-4", day: "Sat", exercise: "Muscle-Up", liftKey: "muscle_up", sets: 3, reps: "2", percent: 70, rpe: "RPE 6", notes: "Accessories removed for recovery" },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Peak & Max Out",
        phase: "peak",
        rows: [
          { id: "sl-gen-p1-1", day: "Mon", exercise: "Muscle-Up (1RM Test)", liftKey: "muscle_up", sets: 2, reps: "1", percent: 95, notes: "Work to 100%+ if crisp" },
          { id: "sl-gen-p1-2", day: "Wed", exercise: "Weighted Pull-Up (1RM Test)", liftKey: "weighted_pullup", sets: 2, reps: "1", percent: 98, notes: "Attempt 100-103% PR" },
          { id: "sl-gen-p1-3", day: "Fri", exercise: "Weighted Dip (1RM Test)", liftKey: "weighted_dip", sets: 2, reps: "1", percent: 98, notes: "Attempt 100-103% PR" },
          { id: "sl-gen-p1-4", day: "Sat", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 2, reps: "1", percent: 98, notes: "Attempt 100-103% PR" },
        ],
      },
    ],
  },
  {
    slug: "streetlifting-classic-6w",
    name: "Streetlifting Classic 3-Lift (6w)",
    discipline: "streetlifting",
    category: "General",
    methodTag: "Block + DUP",
    primaryLifts: ["weighted_pullup", "weighted_dip", "back_squat"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Pull-Up / Dip / Squat",
    description:
      "6-week competition-style 3-lift Streetlifting block: 3 weeks accumulation followed by 3 weeks intensification.",
    weeks: [
      {
        week: 1,
        label: "Accumulation 1",
        phase: "hypertrophy",
        rows: [
          { id: "sl-c-w1-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "6", percent: 72 },
          { id: "sl-c-w1-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "8", percent: 70 },
          { id: "sl-c-w1-3", day: "Mon", exercise: "Ring Rows + Biceps", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-c-w1-4", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "6", percent: 74 },
          { id: "sl-c-w1-5", day: "Wed", exercise: "Bulgarian Split Squat", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "sl-c-w1-6", day: "Fri", exercise: "Weighted Pull-Up (Pause)", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 78 },
          { id: "sl-c-w1-7", day: "Fri", exercise: "Weighted Dip (Heavy)", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 78 },
        ],
      },
      {
        week: 2,
        label: "Accumulation 2",
        phase: "hypertrophy",
        rows: [
          { id: "sl-c-w2-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "6", percent: 75 },
          { id: "sl-c-w2-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "7", percent: 73 },
          { id: "sl-c-w2-3", day: "Mon", exercise: "Face Pulls + Forearms", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "sl-c-w2-4", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 78 },
          { id: "sl-c-w2-5", day: "Wed", exercise: "Hanging Leg Raises", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-c-w2-6", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 81 },
          { id: "sl-c-w2-7", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 81 },
        ],
      },
      {
        week: 3,
        label: "Accumulation 3",
        phase: "hypertrophy",
        rows: [
          { id: "sl-c-w3-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 5, reps: "5", percent: 78 },
          { id: "sl-c-w3-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 5, reps: "6", percent: 76 },
          { id: "sl-c-w3-3", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 5, reps: "4", percent: 82 },
          { id: "sl-c-w3-4", day: "Wed", exercise: "Hamstring Curls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-c-w3-5", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 84 },
          { id: "sl-c-w3-6", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 84 },
        ],
      },
      {
        week: 4,
        label: "Intensification 1",
        phase: "strength",
        rows: [
          { id: "sl-c-w4-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 84 },
          { id: "sl-c-w4-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 83 },
          { id: "sl-c-w4-3", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 85 },
          { id: "sl-c-w4-4", day: "Wed", exercise: "Core Planks", isAccessory: true, sets: 2, reps: "45s", rpe: "RPE 8" },
          { id: "sl-c-w4-5", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "2", percent: 88 },
          { id: "sl-c-w4-6", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 88 },
        ],
      },
      {
        week: 5,
        label: "Intensification 2",
        phase: "strength",
        rows: [
          { id: "sl-c-w5-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "2", percent: 88 },
          { id: "sl-c-w5-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "3", percent: 88 },
          { id: "sl-c-w5-3", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "2", percent: 90 },
          { id: "sl-c-w5-4", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "2", percent: 92 },
          { id: "sl-c-w5-5", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "2", percent: 92 },
        ],
      },
      {
        week: 6,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "sl-c-w6-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "2", percent: 70 },
          { id: "sl-c-w6-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 70 },
          { id: "sl-c-w6-3", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "2", percent: 70, notes: "Accessories removed for recovery" },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "Competition Peak",
        phase: "peak",
        rows: [
          { id: "sl-c-p1-1", day: "Mon", exercise: "Weighted Pull-Up (Test)", liftKey: "weighted_pullup", sets: 2, reps: "1", percent: 100 },
          { id: "sl-c-p1-2", day: "Wed", exercise: "Weighted Dip (Test)", liftKey: "weighted_dip", sets: 2, reps: "1", percent: 100 },
          { id: "sl-c-p1-3", day: "Fri", exercise: "Back Squat (Test)", liftKey: "back_squat", sets: 2, reps: "1", percent: 100 },
        ],
      },
    ],
  },
  {
    slug: "weighted-pullup-dup-4w",
    name: "Weighted Pull-Up DUP (4w)",
    discipline: "streetlifting",
    category: "Pull-Up",
    methodTag: "DUP",
    primaryLifts: ["weighted_pullup"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Hypertrophy / Power / Strength",
    description:
      "3×/week Daily Undulating Periodization for Weighted Pull-Ups with scapular & biceps prehab accessories.",
    weeks: [
      {
        week: 1,
        label: "DUP Wave 1",
        phase: "hypertrophy",
        rows: [
          { id: "sl-pu-w1-1", day: "Mon", exercise: "Weighted Pull-Up (Volume)", liftKey: "weighted_pullup", sets: 4, reps: "8", percent: 68 },
          { id: "sl-pu-w1-2", day: "Mon", exercise: "Seated Cable Row", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-pu-w1-3", day: "Wed", exercise: "Weighted Pull-Up (Explosive)", liftKey: "weighted_pullup", sets: 5, reps: "3", percent: 75, notes: "Fast concentric" },
          { id: "sl-pu-w1-4", day: "Wed", exercise: "Hammer Curls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "sl-pu-w1-5", day: "Fri", exercise: "Weighted Pull-Up (Strength)", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 82 },
        ],
      },
      {
        week: 2,
        label: "DUP Wave 2",
        phase: "hypertrophy",
        rows: [
          { id: "sl-pu-w2-1", day: "Mon", exercise: "Weighted Pull-Up (Volume)", liftKey: "weighted_pullup", sets: 4, reps: "7", percent: 72 },
          { id: "sl-pu-w2-2", day: "Mon", exercise: "Chest-Supported Row", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "sl-pu-w2-3", day: "Wed", exercise: "Weighted Pull-Up (Explosive)", liftKey: "weighted_pullup", sets: 5, reps: "3", percent: 78 },
          { id: "sl-pu-w2-4", day: "Wed", exercise: "Face Pulls", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "sl-pu-w2-5", day: "Fri", exercise: "Weighted Pull-Up (Strength)", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 86 },
        ],
      },
      {
        week: 3,
        label: "DUP Wave 3",
        phase: "strength",
        rows: [
          { id: "sl-pu-w3-1", day: "Mon", exercise: "Weighted Pull-Up (Volume)", liftKey: "weighted_pullup", sets: 4, reps: "6", percent: 76 },
          { id: "sl-pu-w3-2", day: "Wed", exercise: "Weighted Pull-Up (Pause Top)", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 80 },
          { id: "sl-pu-w3-3", day: "Wed", exercise: "Hammer Curls", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 8" },
          { id: "sl-pu-w3-4", day: "Fri", exercise: "Weighted Pull-Up (Heavy)", liftKey: "weighted_pullup", sets: 4, reps: "2", percent: 90 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "sl-pu-w4-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "3", percent: 70 },
          { id: "sl-pu-w4-2", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 2, reps: "2", percent: 75, notes: "Accessories removed" },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "1RM Peak Test",
        phase: "peak",
        rows: [
          { id: "sl-pu-p1-1", day: "Mon", exercise: "Weighted Pull-Up (Opener)", liftKey: "weighted_pullup", sets: 2, reps: "1", percent: 88 },
          { id: "sl-pu-p1-2", day: "Fri", exercise: "Weighted Pull-Up (1RM Test)", liftKey: "weighted_pullup", sets: 1, reps: "1", percent: 102, notes: "Target new PR" },
        ],
      },
    ],
  },
  {
    slug: "weighted-dip-strength-4w",
    name: "Weighted Dip Strength Block (4w)",
    discipline: "streetlifting",
    category: "Dip",
    methodTag: "Linear + Prehab",
    primaryLifts: ["weighted_dip"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Dip Specialization",
    description:
      "Focused Weighted Dip progression with shoulder stability and triceps accessories that taper off in Week 4.",
    weeks: [
      {
        week: 1,
        label: "Base",
        phase: "hypertrophy",
        rows: [
          { id: "sl-dp-w1-1", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "6", percent: 74 },
          { id: "sl-dp-w1-2", day: "Mon", exercise: "Incline DB Press", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "sl-dp-w1-3", day: "Wed", exercise: "Weighted Dip (2s Pause Bottom)", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 72 },
          { id: "sl-dp-w1-4", day: "Wed", exercise: "Lateral Raises + Face Pulls", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8.5" },
          { id: "sl-dp-w1-5", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 80 },
        ],
      },
      {
        week: 2,
        label: "Build",
        phase: "hypertrophy",
        rows: [
          { id: "sl-dp-w2-1", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 78 },
          { id: "sl-dp-w2-2", day: "Mon", exercise: "Triceps Overhead Extension", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "sl-dp-w2-3", day: "Wed", exercise: "Weighted Dip (Pause)", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 76 },
          { id: "sl-dp-w2-4", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 84 },
        ],
      },
      {
        week: 3,
        label: "Heavy",
        phase: "strength",
        rows: [
          { id: "sl-dp-w3-1", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 82 },
          { id: "sl-dp-w3-2", day: "Wed", exercise: "Weighted Dip (Pause)", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 80 },
          { id: "sl-dp-w3-3", day: "Wed", exercise: "Face Pulls", isAccessory: true, sets: 2, reps: "15", rpe: "RPE 8" },
          { id: "sl-dp-w3-4", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "2", percent: 90 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "sl-dp-w4-1", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 70 },
          { id: "sl-dp-w4-2", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 2, reps: "2", percent: 75 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "1RM Peak Test",
        phase: "peak",
        rows: [
          { id: "sl-dp-p1-1", day: "Mon", exercise: "Weighted Dip (Opener)", liftKey: "weighted_dip", sets: 2, reps: "1", percent: 88 },
          { id: "sl-dp-p1-2", day: "Fri", exercise: "Weighted Dip (1RM Test)", liftKey: "weighted_dip", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "streetlifting-10w-total-load",
    name: "10-Week Total Load Streetlifting Peak",
    discipline: "streetlifting",
    category: "General",
    methodTag: "Undulating Peak",
    primaryLifts: ["weighted_pullup", "weighted_dip", "muscle_up", "back_squat"],
    durationWeeks: 10,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    hasBuiltInPeak: true,
    styleTag: "4×/wk · Total Load % Peak",
    description:
      "10-week undulating Streetlifting progression (72.5% → 90% → Week 10 1RM test). Enter your Total Load (Bodyweight + Added Weight) as 1RM, then subtract bodyweight for belt load.",
    weeks: TOTAL_LOAD_DATA.weeks,
    peakWeeks: TOTAL_LOAD_DATA.peakWeeks,
  },
  {
    slug: "mathew-zlat-strength-6w",
    name: "Heavy Pull & Dip Strength (Zlat-Style, 6w)",
    discipline: "streetlifting",
    category: "General",
    methodTag: "High-Intensity",
    primaryLifts: ["weighted_pullup", "weighted_dip", "back_squat"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Heavy Competition Style",
    description:
      "Mathew Zlat-inspired 3-day competition-standard Streetlifting strength block: low-rep heavy Pull-Ups and Dips with full rest days for tendon recovery.",
    weeks: [
      {
        week: 1,
        label: "Strength Base 1",
        phase: "strength",
        rows: [
          { id: "zlat-w1-1", day: "Mon", exercise: "Weighted Pull-Up (Strict Dead Hang)", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 80, rpe: "RPE 8" },
          { id: "zlat-w1-2", day: "Mon", exercise: "Weighted Dip (Full Depth)", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 78, rpe: "RPE 8" },
          { id: "zlat-w1-3", day: "Mon", exercise: "Scapular Pull-Ups + Hammer Curls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "zlat-w1-4", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 78, rpe: "RPE 8" },
          { id: "zlat-w1-5", day: "Wed", exercise: "Hanging Leg Raises", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "zlat-w1-6", day: "Fri", exercise: "Weighted Pull-Up (Pause Chin Over)", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 83 },
          { id: "zlat-w1-7", day: "Fri", exercise: "Weighted Dip (2s Pause Bottom)", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 82 },
        ],
      },
      {
        week: 2,
        label: "Strength Base 2",
        phase: "strength",
        rows: [
          { id: "zlat-w2-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 84 },
          { id: "zlat-w2-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 83 },
          { id: "zlat-w2-3", day: "Mon", exercise: "Face Pulls + Forearm Wrist Curls", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "zlat-w2-4", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 82 },
          { id: "zlat-w2-5", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 86 },
          { id: "zlat-w2-6", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "3", percent: 86 },
        ],
      },
      {
        week: 3,
        label: "Heavy Triples",
        phase: "strength",
        rows: [
          { id: "zlat-w3-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 87 },
          { id: "zlat-w3-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "3", percent: 87 },
          { id: "zlat-w3-3", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 86 },
          { id: "zlat-w3-4", day: "Wed", exercise: "Hammer Curls", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 8" },
          { id: "zlat-w3-5", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "2", percent: 90 },
          { id: "zlat-w3-6", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "2", percent: 90 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "zlat-w4-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "3", percent: 72 },
          { id: "zlat-w4-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 72 },
          { id: "zlat-w4-3", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 72 },
        ],
      },
      {
        week: 5,
        label: "Heavy Doubles",
        phase: "strength",
        rows: [
          { id: "zlat-w5-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "2", percent: 90 },
          { id: "zlat-w5-2", day: "Mon", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "2", percent: 90 },
          { id: "zlat-w5-3", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 90 },
          { id: "zlat-w5-4", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "1", percent: 94 },
          { id: "zlat-w5-5", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "1", percent: 94 },
        ],
      },
      {
        week: 6,
        label: "Pre-Peak Singles",
        phase: "strength",
        rows: [
          { id: "zlat-w6-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "1", percent: 95 },
          { id: "zlat-w6-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 2, reps: "2", percent: 85 },
          { id: "zlat-w6-3", day: "Fri", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "1", percent: 95 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "Competition 1RM Test",
        phase: "peak",
        rows: [
          { id: "zlat-p1-1", day: "Mon", exercise: "Weighted Pull-Up (1RM Test)", liftKey: "weighted_pullup", sets: 1, reps: "1", percent: 102 },
          { id: "zlat-p1-2", day: "Wed", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "zlat-p1-3", day: "Fri", exercise: "Weighted Dip (1RM Test)", liftKey: "weighted_dip", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "smolov-jr-pullup-3w",
    name: "Smolov Jr. Weighted Pull-Up (3w)",
    discipline: "streetlifting",
    category: "Pull-Up",
    methodTag: "Smolov Jr.",
    primaryLifts: ["weighted_pullup"],
    durationWeeks: 3,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · High-Frequency Peak",
    description:
      "3-week Smolov Jr. adapted for Weighted Pull-Ups: 6×6@70%, 7×5@75%, 8×4@80%, 10×3@85% (+2.5 kg / +5 lb W2, +5 kg / +10 lb W3).",
    weeks: [
      {
        week: 1,
        label: "Base Week",
        phase: "hypertrophy",
        rows: [
          { id: "smpu-w1-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 6, reps: "6", percent: 70 },
          { id: "smpu-w1-2", day: "Wed", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 7, reps: "5", percent: 75 },
          { id: "smpu-w1-3", day: "Wed", exercise: "Hammer Curls + Wrist Ext", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 7.5", notes: "Elbow tendon prehab" },
          { id: "smpu-w1-4", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 8, reps: "4", percent: 80 },
          { id: "smpu-w1-5", day: "Sat", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 10, reps: "3", percent: 85 },
        ],
      },
      {
        week: 2,
        label: "+2.5 kg / +5 lb",
        phase: "strength",
        rows: [
          { id: "smpu-w2-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 6, reps: "6", percent: 70, addKg: 2.5, addLb: 5 },
          { id: "smpu-w2-2", day: "Wed", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 7, reps: "5", percent: 75, addKg: 2.5, addLb: 5 },
          { id: "smpu-w2-3", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 8, reps: "4", percent: 80, addKg: 2.5, addLb: 5 },
          { id: "smpu-w2-4", day: "Sat", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 10, reps: "3", percent: 85, addKg: 2.5, addLb: 5 },
        ],
      },
      {
        week: 3,
        label: "+5 kg / +10 lb",
        phase: "strength",
        rows: [
          { id: "smpu-w3-1", day: "Mon", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 6, reps: "6", percent: 70, addKg: 5, addLb: 10 },
          { id: "smpu-w3-2", day: "Wed", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 7, reps: "5", percent: 75, addKg: 5, addLb: 10 },
          { id: "smpu-w3-3", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 8, reps: "4", percent: 80, addKg: 5, addLb: 10 },
          { id: "smpu-w3-4", day: "Sat", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 10, reps: "3", percent: 85, addKg: 5, addLb: 10 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 4,
        label: "Taper & 1RM Test",
        phase: "peak",
        rows: [
          { id: "smpu-p1-1", day: "Mon", exercise: "Weighted Pull-Up (Flush)", liftKey: "weighted_pullup", sets: 3, reps: "2", percent: 65 },
          { id: "smpu-p1-2", day: "Fri", exercise: "Weighted Pull-Up (1RM Test)", liftKey: "weighted_pullup", sets: 1, reps: "1", percent: 103, notes: "Test new Pull-Up 1RM" },
        ],
      },
    ],
  },
  {
    slug: "weighted-muscle-up-6w",
    name: "Weighted Muscle-Up Progression (6w)",
    discipline: "streetlifting",
    category: "Muscle-Up",
    methodTag: "Technical + Strength",
    primaryLifts: ["muscle_up", "weighted_pullup", "weighted_dip"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Strict MU + High Pull",
    description:
      "6-week Weighted Muscle-Up specialization combining strict weighted Muscle-Ups, explosive chest-to-bar pull-ups, and deep straight-bar dips.",
    weeks: [
      {
        week: 1,
        label: "Transition Control 1",
        phase: "hypertrophy",
        rows: [
          { id: "wmu-w1-1", day: "Mon", exercise: "Weighted Muscle-Up (Strict)", liftKey: "muscle_up", sets: 4, reps: "3", percent: 70 },
          { id: "wmu-w1-2", day: "Mon", exercise: "Explosive High Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 72 },
          { id: "wmu-w1-3", day: "Mon", exercise: "False Grip Hang + Scap Pulls", isAccessory: true, sets: 3, reps: "20s", rpe: "RPE 8" },
          { id: "wmu-w1-4", day: "Wed", exercise: "Straight-Bar Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "6", percent: 74 },
          { id: "wmu-w1-5", day: "Fri", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "2", percent: 76 },
        ],
      },
      {
        week: 2,
        label: "Transition Control 2",
        phase: "hypertrophy",
        rows: [
          { id: "wmu-w2-1", day: "Mon", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "3", percent: 74 },
          { id: "wmu-w2-2", day: "Mon", exercise: "Explosive High Pull-Up", liftKey: "weighted_pullup", sets: 4, reps: "4", percent: 76 },
          { id: "wmu-w2-3", day: "Wed", exercise: "Straight-Bar Weighted Dip", liftKey: "weighted_dip", sets: 4, reps: "5", percent: 78 },
          { id: "wmu-w2-4", day: "Wed", exercise: "Hammer Curls + Band Pull-Aparts", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "wmu-w2-5", day: "Fri", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "2", percent: 80 },
        ],
      },
      {
        week: 3,
        label: "Power Build 1",
        phase: "strength",
        rows: [
          { id: "wmu-w3-1", day: "Mon", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "2", percent: 82 },
          { id: "wmu-w3-2", day: "Mon", exercise: "Weighted Pull-Up (Heavy)", liftKey: "weighted_pullup", sets: 4, reps: "3", percent: 82 },
          { id: "wmu-w3-3", day: "Wed", exercise: "Weighted Dip (Heavy)", liftKey: "weighted_dip", sets: 4, reps: "4", percent: 84 },
          { id: "wmu-w3-4", day: "Fri", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "2", percent: 85 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "wmu-w4-1", day: "Mon", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 3, reps: "2", percent: 70 },
          { id: "wmu-w4-2", day: "Fri", exercise: "Weighted Pull-Up", liftKey: "weighted_pullup", sets: 3, reps: "3", percent: 70 },
        ],
      },
      {
        week: 5,
        label: "Heavy Singles",
        phase: "strength",
        rows: [
          { id: "wmu-w5-1", day: "Mon", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 4, reps: "1", percent: 88 },
          { id: "wmu-w5-2", day: "Wed", exercise: "Weighted Dip", liftKey: "weighted_dip", sets: 3, reps: "3", percent: 88 },
          { id: "wmu-w5-3", day: "Fri", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 3, reps: "1", percent: 92 },
        ],
      },
      {
        week: 6,
        label: "Pre-Peak",
        phase: "strength",
        rows: [
          { id: "wmu-w6-1", day: "Mon", exercise: "Weighted Muscle-Up", liftKey: "muscle_up", sets: 3, reps: "1", percent: 94 },
          { id: "wmu-w6-2", day: "Fri", exercise: "Weighted Muscle-Up (Opener)", liftKey: "muscle_up", sets: 2, reps: "1", percent: 88 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "1RM Peak Test",
        phase: "peak",
        rows: [
          { id: "wmu-p1-1", day: "Mon", exercise: "Weighted Muscle-Up (Warmup)", liftKey: "muscle_up", sets: 2, reps: "1", percent: 85 },
          { id: "wmu-p1-2", day: "Fri", exercise: "Weighted Muscle-Up (1RM Test)", liftKey: "muscle_up", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
]
