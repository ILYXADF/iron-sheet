import type { ProgramWeek, TrainingProgram } from "./types"

function buildSbdHybridWeeks(): ProgramWeek[] {
  const weeks: ProgramWeek[] = []
  // Weeks 1-4: Block 1 Hypertrophy & Offseason (DUP: Squat 2x, Bench 3x, Deadlift 2x + accessories)
  const hypPercents = [
    { sq: 72, bpVol: 70, bpStr: 77, dl: 74 },
    { sq: 74, bpVol: 72, bpStr: 79, dl: 76 },
    { sq: 76, bpVol: 74, bpStr: 81, dl: 78 },
    { sq: 78, bpVol: 75, bpStr: 82, dl: 80 },
  ]
  for (let i = 0; i < 4; i++) {
    const w = i + 1
    const p = hypPercents[i]
    weeks.push({
      week: w,
      label: `Hypertrophy ${w}`,
      phase: "hypertrophy",
      rows: [
        { id: `sbdh-w${w}-1`, day: "Mon", exercise: "Comp. Back Squat", liftKey: "back_squat", sets: 4, reps: "6", percent: p.sq, rpe: "RPE 7-7.5" },
        { id: `sbdh-w${w}-2`, day: "Mon", exercise: "Comp. Bench Press (Vol)", liftKey: "bench_press", sets: 4, reps: "8", percent: p.bpVol, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-3`, day: "Mon", exercise: "Leg Press / Hack Squat", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8.5" },
        { id: `sbdh-w${w}-4`, day: "Mon", exercise: "Lat Pulldown / Pull-Ups", isAccessory: true, sets: 4, reps: "8-10", rpe: "RPE 8.5" },
        { id: `sbdh-w${w}-5`, day: "Wed", exercise: "Comp. Deadlift", liftKey: "deadlift", sets: 3, reps: "5", percent: p.dl, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-6`, day: "Wed", exercise: "2s Pause / Spoto Bench", liftKey: "bench_press", sets: 4, reps: "6", percent: p.bpVol + 3, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-7`, day: "Wed", exercise: "Chest-Supported Row", isAccessory: true, sets: 4, reps: "10-12", rpe: "RPE 8.5" },
        { id: `sbdh-w${w}-8`, day: "Wed", exercise: "Triceps Pushdown + Laterals", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 9" },
        { id: `sbdh-w${w}-9`, day: "Fri", exercise: "Tempo / Pause Squat (3-1-0)", liftKey: "back_squat", sets: 3, reps: "8", percent: p.sq - 4, rpe: "RPE 7" },
        { id: `sbdh-w${w}-10`, day: "Fri", exercise: "Comp. Bench Press (Str)", liftKey: "bench_press", sets: 4, reps: "5", percent: p.bpStr, rpe: "RPE 8" },
        { id: `sbdh-w${w}-11`, day: "Fri", exercise: "Lying Leg Curl", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 9" },
        { id: `sbdh-w${w}-12`, day: "Fri", exercise: "Face Pulls + Biceps (Prehab)", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8.5", notes: "Elbow & shoulder health" },
        { id: `sbdh-w${w}-13`, day: "Sat", exercise: "RDL / Deficit Deadlift", liftKey: "deadlift", sets: 3, reps: "8", percent: p.dl - 8, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-14`, day: "Sat", exercise: "Close-Grip / Incline DB", isAccessory: true, sets: 3, reps: "8-10", rpe: "RPE 8.5" },
        { id: `sbdh-w${w}-15`, day: "Sat", exercise: "Core (Ab Wheel / Hanging Raise)", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8.5" },
      ],
    })
  }

  // Weeks 5-8: Block 2 Strength Intensification (Top-set + Back-offs, accessories trimmed ~35%)
  const strPercents = [
    { sqTop: 84, sqBack: 75, dlTop: 84, dlBack: 75, bpTop: 86, bpBack: 77, topReps: "3" },
    { sqTop: 85, sqBack: 76, dlTop: 85, dlBack: 76, bpTop: 87, bpBack: 78, topReps: "3" },
    { sqTop: 87, sqBack: 77, dlTop: 87, dlBack: 77, bpTop: 89, bpBack: 80, topReps: "2" },
    { sqTop: 89, sqBack: 78, dlTop: 89, dlBack: 78, bpTop: 90, bpBack: 81, topReps: "2" },
  ]
  for (let i = 0; i < 4; i++) {
    const w = i + 5
    const s = strPercents[i]
    weeks.push({
      week: w,
      label: `Strength ${i + 1}`,
      phase: "strength",
      rows: [
        { id: `sbdh-w${w}-1`, day: "Mon", exercise: "Comp. Back Squat (Top Set)", liftKey: "back_squat", sets: 1, reps: s.topReps, percent: s.sqTop, rpe: "RPE 8-8.5" },
        { id: `sbdh-w${w}-2`, day: "Mon", exercise: "Comp. Back Squat (Back-offs)", liftKey: "back_squat", sets: 3, reps: "5", percent: s.sqBack, notes: "-10-12% from top set" },
        { id: `sbdh-w${w}-3`, day: "Mon", exercise: "Comp. Bench Press", liftKey: "bench_press", sets: 4, reps: "6", percent: 75, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-4`, day: "Mon", exercise: "Lat Pulldown + Split Squat", isAccessory: true, sets: 2, reps: "8-10", rpe: "RPE 8", notes: "Volume trimmed for strength" },
        { id: `sbdh-w${w}-5`, day: "Wed", exercise: "Comp. Deadlift (Top Set)", liftKey: "deadlift", sets: 1, reps: s.topReps, percent: s.dlTop, rpe: "RPE 8-8.5" },
        { id: `sbdh-w${w}-6`, day: "Wed", exercise: "Comp. Deadlift (Back-offs)", liftKey: "deadlift", sets: 3, reps: "4", percent: s.dlBack },
        { id: `sbdh-w${w}-7`, day: "Wed", exercise: "Pause Bench / Close-Grip", liftKey: "bench_press", sets: 4, reps: "4", percent: 78, rpe: "RPE 8" },
        { id: `sbdh-w${w}-8`, day: "Wed", exercise: "Chest-Supported Row", isAccessory: true, sets: 2, reps: "8-10", rpe: "RPE 8" },
        { id: `sbdh-w${w}-9`, day: "Fri", exercise: "Light Technical Squat", liftKey: "back_squat", sets: 3, reps: "5", percent: 70, rpe: "RPE 6.5-7" },
        { id: `sbdh-w${w}-10`, day: "Fri", exercise: "Comp. Bench Press (Top Set)", liftKey: "bench_press", sets: 1, reps: s.topReps, percent: s.bpTop, rpe: "RPE 8.5" },
        { id: `sbdh-w${w}-11`, day: "Fri", exercise: "Comp. Bench Press (Back-offs)", liftKey: "bench_press", sets: 4, reps: "4", percent: s.bpBack },
        { id: `sbdh-w${w}-12`, day: "Fri", exercise: "Face Pulls + Light Biceps", isAccessory: true, sets: 2, reps: "15", rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-13`, day: "Sat", exercise: "Pause Deadlift (Knee)", liftKey: "deadlift", sets: 3, reps: "4", percent: 74, rpe: "RPE 7.5" },
        { id: `sbdh-w${w}-14`, day: "Sat", exercise: "Larsen / Incline DB Press", isAccessory: true, sets: 2, reps: "8", rpe: "RPE 8" },
      ],
    })
  }
  return weeks
}

function buildTenWeekDupAmrap(): ProgramWeek[] {
  const weeks: ProgramWeek[] = []
  // Weeks 1-5: Volume/Base Block (W2 & W4 have 4+ AMRAP, W5 Deload)
  const b1 = [
    { sq: 76, bp: 76, dl: 74, amrap: false },
    { sq: 80, bp: 80, dl: 77, amrap: true },
    { sq: 82, bp: 82, dl: 79, amrap: false },
    { sq: 83.5, bp: 83.5, dl: 81, amrap: true },
  ]
  for (let i = 0; i < 4; i++) {
    const w = i + 1
    const c = b1[i]
    weeks.push({
      week: w,
      label: c.amrap ? `Base ${w} (AMRAP)` : `Base ${w}`,
      phase: "hypertrophy",
      rows: [
        { id: `ten-w${w}-1`, day: "Mon", exercise: "Comp. Back Squat", liftKey: "back_squat", sets: c.amrap ? 3 : 4, reps: c.amrap ? "4+" : "5", percent: c.sq, notes: c.amrap ? "Final set 4+ @ RPE 9 for e1RM" : undefined },
        { id: `ten-w${w}-2`, day: "Mon", exercise: "Romanian Deadlift", liftKey: "deadlift", sets: 3, reps: "8", percent: 65, rpe: "RPE 7.5" },
        { id: `ten-w${w}-3`, day: "Mon", exercise: "Band Pull-Aparts + Core", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
        { id: `ten-w${w}-4`, day: "Tue", exercise: "Comp. Bench Press", liftKey: "bench_press", sets: c.amrap ? 3 : 4, reps: c.amrap ? "4+" : "5", percent: c.bp, notes: c.amrap ? "Final set 4+ @ RPE 9" : undefined },
        { id: `ten-w${w}-5`, day: "Tue", exercise: "Incline DB + Lateral Raises", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8" },
        { id: `ten-w${w}-6`, day: "Tue", exercise: "Lat Pulldown", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
        { id: `ten-w${w}-7`, day: "Thu", exercise: "Pause Squat", liftKey: "back_squat", sets: 3, reps: "6", percent: 72 },
        { id: `ten-w${w}-8`, day: "Thu", exercise: "Close-Grip Bench", liftKey: "bench_press", sets: 3, reps: "7", percent: 72 },
        { id: `ten-w${w}-9`, day: "Thu", exercise: "Hack Squat / Bulgarian Split", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
        { id: `ten-w${w}-10`, day: "Sat", exercise: "Comp. Deadlift", liftKey: "deadlift", sets: c.amrap ? 3 : 4, reps: c.amrap ? "4+" : "5", percent: c.dl, notes: c.amrap ? "Final set 4+ @ RPE 9" : undefined },
        { id: `ten-w${w}-11`, day: "Sat", exercise: "Chest-Supported Row + Face Pulls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
      ],
    })
  }
  weeks.push({
    week: 5,
    label: "Mid-Cycle Deload",
    phase: "deload",
    rows: [
      { id: "ten-w5-1", day: "Mon", exercise: "Comp. Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 70 },
      { id: "ten-w5-2", day: "Tue", exercise: "Comp. Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 70 },
      { id: "ten-w5-3", day: "Sat", exercise: "Comp. Deadlift", liftKey: "deadlift", sets: 2, reps: "3", percent: 70, notes: "Accessories removed; update TM from W4 AMRAP" },
    ],
  })

  // Weeks 6-10: Strength Block (W7 & W9 have 3+ AMRAP, W10 Deload)
  const b2 = [
    { sq: 82, bp: 82, dl: 77, amrap: false },
    { sq: 84, bp: 84, dl: 80, amrap: true },
    { sq: 85.5, bp: 85.5, dl: 82, amrap: false },
    { sq: 86.5, bp: 86.5, dl: 84, amrap: true },
  ]
  for (let i = 0; i < 4; i++) {
    const w = i + 6
    const c = b2[i]
    weeks.push({
      week: w,
      label: c.amrap ? `Strength ${i + 1} (AMRAP)` : `Strength ${i + 1}`,
      phase: "strength",
      rows: [
        { id: `ten-w${w}-1`, day: "Mon", exercise: "Comp. Back Squat", liftKey: "back_squat", sets: 4, reps: c.amrap ? "3+" : "4", percent: c.sq, notes: c.amrap ? "Final set 3+ @ RPE 9" : undefined },
        { id: `ten-w${w}-2`, day: "Mon", exercise: "Romanian Deadlift", liftKey: "deadlift", sets: 3, reps: "6", percent: 68 },
        { id: `ten-w${w}-3`, day: "Tue", exercise: "Comp. Bench Press", liftKey: "bench_press", sets: 4, reps: c.amrap ? "3+" : "4", percent: c.bp, notes: c.amrap ? "Final set 3+ @ RPE 9" : undefined },
        { id: `ten-w${w}-4`, day: "Tue", exercise: "Lat Pulldown + Laterals", isAccessory: true, sets: 2, reps: "10-12", rpe: "RPE 8" },
        { id: `ten-w${w}-5`, day: "Thu", exercise: "Pause Squat", liftKey: "back_squat", sets: 3, reps: "5", percent: 75 },
        { id: `ten-w${w}-6`, day: "Thu", exercise: "Close-Grip Bench", liftKey: "bench_press", sets: 3, reps: "6", percent: 75 },
        { id: `ten-w${w}-7`, day: "Sat", exercise: "Comp. Deadlift", liftKey: "deadlift", sets: 3, reps: c.amrap ? "3+" : "4", percent: c.dl, notes: c.amrap ? "Final set 3+ @ RPE 9" : undefined },
        { id: `ten-w${w}-8`, day: "Sat", exercise: "Face Pulls + Biceps", isAccessory: true, sets: 2, reps: "15", rpe: "RPE 7.5" },
      ],
    })
  }
  weeks.push({
    week: 10,
    label: "End-Cycle Deload",
    phase: "deload",
    rows: [
      { id: "ten-w10-1", day: "Mon", exercise: "Comp. Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 70 },
      { id: "ten-w10-2", day: "Tue", exercise: "Comp. Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 70 },
      { id: "ten-w10-3", day: "Sat", exercise: "Comp. Deadlift", liftKey: "deadlift", sets: 2, reps: "2", percent: 70, notes: "Accessories removed; update TM from W9 AMRAP" },
    ],
  })

  return weeks
}

export const POWERLIFTING_PROGRAMS: TrainingProgram[] = [
  {
    slug: "sbd-hybrid-block-dup-8w",
    name: "SBD Hybrid Block + DUP (8w)",
    discipline: "powerlifting",
    category: "General",
    methodTag: "Block + DUP",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 8,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Full-Body SBD + Top Sets",
    description:
      "Modern 8-week SBD hybrid: Weeks 1–4 Hypertrophy DUP (Squat 2×, Bench 3×, Deadlift 2×) → Weeks 5–8 Strength Top-Set + Back-offs with trimmed accessories.",
    weeks: buildSbdHybridWeeks(),
    peakWeeks: [
      {
        week: 9,
        label: "Peak Doubles",
        phase: "peak",
        rows: [
          { id: "sbdh-p1-1", day: "Mon", exercise: "Back Squat (Top Double)", liftKey: "back_squat", sets: 1, reps: "2", percent: 90, rpe: "RPE 8.5" },
          { id: "sbdh-p1-2", day: "Mon", exercise: "Back Squat (Back-offs)", liftKey: "back_squat", sets: 3, reps: "3", percent: 81 },
          { id: "sbdh-p1-3", day: "Wed", exercise: "Deadlift (Top Double)", liftKey: "deadlift", sets: 1, reps: "2", percent: 90, rpe: "RPE 8.5" },
          { id: "sbdh-p1-4", day: "Wed", exercise: "Deadlift (Back-offs)", liftKey: "deadlift", sets: 2, reps: "3", percent: 81 },
          { id: "sbdh-p1-5", day: "Fri", exercise: "Bench Press (Top Double)", liftKey: "bench_press", sets: 1, reps: "2", percent: 91, rpe: "RPE 8.5" },
          { id: "sbdh-p1-6", day: "Fri", exercise: "Bench Press (Back-offs)", liftKey: "bench_press", sets: 3, reps: "3", percent: 82, notes: "Accessories removed for peak" },
        ],
      },
      {
        week: 10,
        label: "Taper & 1RM Test",
        phase: "peak",
        rows: [
          { id: "sbdh-p2-1", day: "Mon", exercise: "SBD Technical Openers", liftKey: "back_squat", sets: 3, reps: "2", percent: 68 },
          { id: "sbdh-p2-2", day: "Wed", exercise: "Bench Technical Singles", liftKey: "bench_press", sets: 3, reps: "1", percent: 72 },
          { id: "sbdh-p2-3", day: "Sat", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "sbdh-p2-4", day: "Sat", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "sbdh-p2-5", day: "Sat", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "sbd-10w-dup-amrap",
    name: "10-Week SBD DUP + AMRAP",
    discipline: "powerlifting",
    category: "General",
    methodTag: "DUP + AMRAP",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 10,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · TSA/Calgary-Style AMRAP",
    description:
      "Two 5-week blocks with 2-day DUP waves, joint-health accessories, and RPE 9 AMRAPs (W2/W4/W7/W9) to auto-calculate your next e1RM.",
    weeks: buildTenWeekDupAmrap(),
    peakWeeks: [
      {
        week: 11,
        label: "Heavy Singles",
        phase: "peak",
        rows: [
          { id: "ten-p1-1", day: "Mon", exercise: "Back Squat (Singles)", liftKey: "back_squat", sets: 3, reps: "1", percent: 93 },
          { id: "ten-p1-2", day: "Tue", exercise: "Bench Press (Singles)", liftKey: "bench_press", sets: 3, reps: "1", percent: 93 },
          { id: "ten-p1-3", day: "Sat", exercise: "Deadlift (Singles)", liftKey: "deadlift", sets: 2, reps: "1", percent: 93 },
        ],
      },
      {
        week: 12,
        label: "Mock Meet / 1RM",
        phase: "peak",
        rows: [
          { id: "ten-p2-1", day: "Mon", exercise: "Back Squat (Opener)", liftKey: "back_squat", sets: 2, reps: "1", percent: 85 },
          { id: "ten-p2-2", day: "Sat", exercise: "Back Squat (1RM)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "ten-p2-3", day: "Sat", exercise: "Bench Press (1RM)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "ten-p2-4", day: "Sat", exercise: "Deadlift (1RM)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "powerbuilding-ul-dup-6w",
    name: "Upper / Lower Powerbuilding DUP (6w)",
    discipline: "powerlifting",
    category: "General",
    methodTag: "Powerbuilding",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 6,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Strength + Hypertrophy",
    description:
      "Cross-paired Upper/Lower split for strength & muscle: Weeks 1–3 Hypertrophy volume → Weeks 4–6 Strength intensification.",
    weeks: [
      {
        week: 1,
        label: "Hypertrophy 1",
        phase: "hypertrophy",
        rows: [
          { id: "ul-w1-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "6", percent: 74, rpe: "RPE 7.5" },
          { id: "ul-w1-2", day: "Mon", exercise: "RDL + Leg Press + Calves", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8.5" },
          { id: "ul-w1-3", day: "Tue", exercise: "Bench Press (Volume)", liftKey: "bench_press", sets: 4, reps: "9", percent: 68, rpe: "RPE 7.5" },
          { id: "ul-w1-4", day: "Tue", exercise: "Pull-Ups + Incline DB + Cable Row", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8.5" },
          { id: "ul-w1-5", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 3, reps: "5", percent: 75, rpe: "RPE 7.5" },
          { id: "ul-w1-6", day: "Thu", exercise: "Pause Squat", liftKey: "back_squat", sets: 3, reps: "8", percent: 66 },
          { id: "ul-w1-7", day: "Fri", exercise: "Bench Press (Strength)", liftKey: "bench_press", sets: 4, reps: "5", percent: 78, rpe: "RPE 8" },
          { id: "ul-w1-8", day: "Fri", exercise: "T-Bar Row + Dips + Face Pulls", isAccessory: true, sets: 3, reps: "10-15", rpe: "RPE 8.5" },
        ],
      },
      {
        week: 2,
        label: "Hypertrophy 2",
        phase: "hypertrophy",
        rows: [
          { id: "ul-w2-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 77 },
          { id: "ul-w2-2", day: "Mon", exercise: "RDL + Bulgarian Split Squat", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "ul-w2-3", day: "Tue", exercise: "Bench Press (Volume)", liftKey: "bench_press", sets: 4, reps: "8", percent: 71 },
          { id: "ul-w2-4", day: "Tue", exercise: "Pull-Ups + Laterals + Biceps", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 9" },
          { id: "ul-w2-5", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 3, reps: "5", percent: 78 },
          { id: "ul-w2-6", day: "Thu", exercise: "Leg Extension + Ab Wheel", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8.5" },
          { id: "ul-w2-7", day: "Fri", exercise: "Bench Press (Strength)", liftKey: "bench_press", sets: 4, reps: "5", percent: 81 },
        ],
      },
      {
        week: 3,
        label: "Hypertrophy 3",
        phase: "hypertrophy",
        rows: [
          { id: "ul-w3-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 80 },
          { id: "ul-w3-2", day: "Tue", exercise: "Bench Press (Volume)", liftKey: "bench_press", sets: 4, reps: "8", percent: 74 },
          { id: "ul-w3-3", day: "Tue", exercise: "Incline DB + Cable Row", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "ul-w3-4", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 3, reps: "4", percent: 81 },
          { id: "ul-w3-5", day: "Fri", exercise: "Bench Press (Strength)", liftKey: "bench_press", sets: 4, reps: "4", percent: 84 },
        ],
      },
      {
        week: 4,
        label: "Strength 1",
        phase: "strength",
        rows: [
          { id: "ul-w4-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 84 },
          { id: "ul-w4-2", day: "Mon", exercise: "RDL + Leg Curl", isAccessory: true, sets: 2, reps: "8-10", rpe: "RPE 8" },
          { id: "ul-w4-3", day: "Tue", exercise: "Bench Press (Volume)", liftKey: "bench_press", sets: 4, reps: "6", percent: 77 },
          { id: "ul-w4-4", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 4, reps: "3", percent: 84 },
          { id: "ul-w4-5", day: "Fri", exercise: "Bench Press (Strength)", liftKey: "bench_press", sets: 5, reps: "3", percent: 86 },
        ],
      },
      {
        week: 5,
        label: "Strength 2",
        phase: "strength",
        rows: [
          { id: "ul-w5-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "2", percent: 88 },
          { id: "ul-w5-2", day: "Tue", exercise: "Bench Press (Volume)", liftKey: "bench_press", sets: 4, reps: "6", percent: 79 },
          { id: "ul-w5-3", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 4, reps: "2", percent: 88 },
          { id: "ul-w5-4", day: "Fri", exercise: "Bench Press (Strength)", liftKey: "bench_press", sets: 4, reps: "2", percent: 90 },
        ],
      },
      {
        week: 6,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "ul-w6-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 68 },
          { id: "ul-w6-2", day: "Tue", exercise: "Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 68 },
          { id: "ul-w6-3", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 2, reps: "3", percent: 68 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 7,
        label: "Peak & 1RM Test",
        phase: "peak",
        rows: [
          { id: "ul-p1-1", day: "Mon", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "ul-p1-2", day: "Wed", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "ul-p1-3", day: "Fri", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "raw-conjugate-4w",
    name: "Raw Conjugate SBD (4w)",
    discipline: "powerlifting",
    category: "General",
    methodTag: "Conjugate",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 4,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Max + Dynamic Effort",
    description:
      "Raw Westside-inspired Conjugate: Max Effort SBD variations, Dynamic Effort speed work, and weak-point repetition accessories.",
    weeks: [
      {
        week: 1,
        label: "ME + DE Wave 1",
        phase: "strength",
        rows: [
          { id: "conj-w1-1", day: "Mon", exercise: "ME: Pause Squat (Top 3RM)", liftKey: "back_squat", sets: 1, reps: "3", percent: 86, rpe: "RPE 9" },
          { id: "conj-w1-2", day: "Mon", exercise: "GHR / Hamstring Curl + Core", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "conj-w1-3", day: "Wed", exercise: "ME: Close-Grip Bench (Top 3RM)", liftKey: "bench_press", sets: 1, reps: "3", percent: 85, rpe: "RPE 9" },
          { id: "conj-w1-4", day: "Wed", exercise: "Chest-Supported Row + Triceps", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8.5" },
          { id: "conj-w1-5", day: "Fri", exercise: "DE: Speed Squat (60s rest)", liftKey: "back_squat", sets: 8, reps: "2", percent: 60 },
          { id: "conj-w1-6", day: "Fri", exercise: "DE: Speed Deadlift (60s rest)", liftKey: "deadlift", sets: 6, reps: "1", percent: 65 },
          { id: "conj-w1-7", day: "Sat", exercise: "DE: Speed Bench (3 grips)", liftKey: "bench_press", sets: 9, reps: "3", percent: 60 },
          { id: "conj-w1-8", day: "Sat", exercise: "Face Pulls + DB Press", isAccessory: true, sets: 3, reps: "12-15", rpe: "RPE 8" },
        ],
      },
      {
        week: 2,
        label: "ME + DE Wave 2",
        phase: "strength",
        rows: [
          { id: "conj-w2-1", day: "Mon", exercise: "ME: Deficit Deadlift (Top 2RM)", liftKey: "deadlift", sets: 1, reps: "2", percent: 88, rpe: "RPE 9" },
          { id: "conj-w2-2", day: "Mon", exercise: "Bulgarian Split Squat", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8.5" },
          { id: "conj-w2-3", day: "Wed", exercise: "ME: 2s Pause Bench (Top 2RM)", liftKey: "bench_press", sets: 1, reps: "2", percent: 89, rpe: "RPE 9" },
          { id: "conj-w2-4", day: "Fri", exercise: "DE: Speed Squat", liftKey: "back_squat", sets: 8, reps: "2", percent: 65 },
          { id: "conj-w2-5", day: "Fri", exercise: "DE: Speed Deadlift", liftKey: "deadlift", sets: 6, reps: "1", percent: 70 },
          { id: "conj-w2-6", day: "Sat", exercise: "DE: Speed Bench", liftKey: "bench_press", sets: 9, reps: "3", percent: 65 },
        ],
      },
      {
        week: 3,
        label: "ME Singles",
        phase: "strength",
        rows: [
          { id: "conj-w3-1", day: "Mon", exercise: "ME: Comp. Back Squat (1RM)", liftKey: "back_squat", sets: 1, reps: "1", percent: 94, rpe: "RPE 9" },
          { id: "conj-w3-2", day: "Wed", exercise: "ME: Comp. Bench Press (1RM)", liftKey: "bench_press", sets: 1, reps: "1", percent: 94, rpe: "RPE 9" },
          { id: "conj-w3-3", day: "Fri", exercise: "DE: Speed Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 70 },
          { id: "conj-w3-4", day: "Fri", exercise: "DE: Speed Deadlift", liftKey: "deadlift", sets: 5, reps: "1", percent: 75 },
          { id: "conj-w3-5", day: "Sat", exercise: "DE: Speed Bench", liftKey: "bench_press", sets: 6, reps: "3", percent: 70 },
        ],
      },
      {
        week: 4,
        label: "Pivot / Deload",
        phase: "deload",
        rows: [
          { id: "conj-w4-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 65 },
          { id: "conj-w4-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 65 },
          { id: "conj-w4-3", day: "Fri", exercise: "Deadlift", liftKey: "deadlift", sets: 2, reps: "3", percent: 65 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "Max Effort 1RM Test",
        phase: "peak",
        rows: [
          { id: "conj-p1-1", day: "Mon", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "conj-p1-2", day: "Wed", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "conj-p1-3", day: "Fri", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "high-freq-submax-4w",
    name: "High-Frequency Submax SBD (4w)",
    discipline: "powerlifting",
    category: "General",
    methodTag: "High-Freq",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 4,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · Norwegian Submax",
    description:
      "Norwegian / Sheiko-inspired submaximal high-frequency SBD (70–82%, RPE 6.5–7.5) for crisp bar speed and technique mastery.",
    weeks: [
      {
        week: 1,
        label: "Submax 1",
        phase: "hypertrophy",
        rows: [
          { id: "hf-w1-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "5", percent: 72, rpe: "RPE 6.5" },
          { id: "hf-w1-2", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 5, reps: "5", percent: 72, rpe: "RPE 6.5" },
          { id: "hf-w1-3", day: "Tue", exercise: "Deadlift", liftKey: "deadlift", sets: 4, reps: "4", percent: 72, rpe: "RPE 6.5" },
          { id: "hf-w1-4", day: "Tue", exercise: "Bench Press (Pause)", liftKey: "bench_press", sets: 4, reps: "4", percent: 70 },
          { id: "hf-w1-5", day: "Thu", exercise: "Back Squat (Pause)", liftKey: "back_squat", sets: 4, reps: "4", percent: 70 },
          { id: "hf-w1-6", day: "Thu", exercise: "Bench Press", liftKey: "bench_press", sets: 4, reps: "6", percent: 70 },
          { id: "hf-w1-7", day: "Sat", exercise: "Deadlift (Pause Knee)", liftKey: "deadlift", sets: 3, reps: "4", percent: 70 },
          { id: "hf-w1-8", day: "Sat", exercise: "Lat Pulldown + Face Pulls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 7.5" },
        ],
      },
      {
        week: 2,
        label: "Submax 2",
        phase: "hypertrophy",
        rows: [
          { id: "hf-w2-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 76, rpe: "RPE 7" },
          { id: "hf-w2-2", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 5, reps: "4", percent: 76, rpe: "RPE 7" },
          { id: "hf-w2-3", day: "Tue", exercise: "Deadlift", liftKey: "deadlift", sets: 4, reps: "4", percent: 76 },
          { id: "hf-w2-4", day: "Thu", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 74 },
          { id: "hf-w2-5", day: "Thu", exercise: "Bench Press", liftKey: "bench_press", sets: 4, reps: "5", percent: 74 },
          { id: "hf-w2-6", day: "Sat", exercise: "Deadlift", liftKey: "deadlift", sets: 3, reps: "3", percent: 78 },
          { id: "hf-w2-7", day: "Sat", exercise: "Rows + Core", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 7.5" },
        ],
      },
      {
        week: 3,
        label: "Submax 3",
        phase: "strength",
        rows: [
          { id: "hf-w3-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "3", percent: 81, rpe: "RPE 7.5" },
          { id: "hf-w3-2", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 5, reps: "3", percent: 81, rpe: "RPE 7.5" },
          { id: "hf-w3-3", day: "Tue", exercise: "Deadlift", liftKey: "deadlift", sets: 4, reps: "3", percent: 80 },
          { id: "hf-w3-4", day: "Thu", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 76 },
          { id: "hf-w3-5", day: "Thu", exercise: "Bench Press", liftKey: "bench_press", sets: 4, reps: "4", percent: 77 },
          { id: "hf-w3-6", day: "Sat", exercise: "Deadlift", liftKey: "deadlift", sets: 3, reps: "2", percent: 82 },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "hf-w4-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "2", percent: 70 },
          { id: "hf-w4-2", day: "Tue", exercise: "Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 70 },
          { id: "hf-w4-3", day: "Thu", exercise: "Deadlift", liftKey: "deadlift", sets: 2, reps: "2", percent: 70 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "1RM Test",
        phase: "peak",
        rows: [
          { id: "hf-p1-1", day: "Mon", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "hf-p1-2", day: "Wed", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "hf-p1-3", day: "Fri", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "med-minimal-sbd-4w",
    name: "MED Minimalist SBD (4w)",
    discipline: "powerlifting",
    category: "General",
    methodTag: "MED",
    primaryLifts: ["back_squat", "bench_press", "deadlift"],
    durationWeeks: 4,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    styleTag: "3×/wk · Minimum Effective Dose",
    description:
      "Evidence-based Minimum Effective Dose protocol: 1 heavy top set + 1–2 back-offs per session for busy schedules or cutting phases.",
    weeks: [
      {
        week: 1,
        label: "MED Week 1",
        phase: "strength",
        rows: [
          { id: "med-w1-1", day: "Mon", exercise: "Back Squat (Top Set)", liftKey: "back_squat", sets: 1, reps: "3", percent: 83, rpe: "RPE 8" },
          { id: "med-w1-2", day: "Mon", exercise: "Back Squat (Back-off)", liftKey: "back_squat", sets: 2, reps: "4", percent: 75 },
          { id: "med-w1-3", day: "Wed", exercise: "Bench Press (Top Set)", liftKey: "bench_press", sets: 1, reps: "3", percent: 84, rpe: "RPE 8" },
          { id: "med-w1-4", day: "Wed", exercise: "Bench Press (Back-off)", liftKey: "bench_press", sets: 2, reps: "5", percent: 76 },
          { id: "med-w1-5", day: "Wed", exercise: "Pull-Ups", isAccessory: true, sets: 2, reps: "8-10", rpe: "RPE 8" },
          { id: "med-w1-6", day: "Fri", exercise: "Deadlift (Top Set)", liftKey: "deadlift", sets: 1, reps: "3", percent: 83, rpe: "RPE 8" },
          { id: "med-w1-7", day: "Fri", exercise: "Deadlift (Back-off)", liftKey: "deadlift", sets: 1, reps: "4", percent: 75 },
        ],
      },
      {
        week: 2,
        label: "MED Week 2",
        phase: "strength",
        rows: [
          { id: "med-w2-1", day: "Mon", exercise: "Back Squat (Top Set)", liftKey: "back_squat", sets: 1, reps: "3", percent: 85, rpe: "RPE 8.5" },
          { id: "med-w2-2", day: "Mon", exercise: "Back Squat (Back-off)", liftKey: "back_squat", sets: 2, reps: "4", percent: 77 },
          { id: "med-w2-3", day: "Wed", exercise: "Bench Press (Top Set)", liftKey: "bench_press", sets: 1, reps: "3", percent: 86, rpe: "RPE 8.5" },
          { id: "med-w2-4", day: "Wed", exercise: "Bench Press (Back-off)", liftKey: "bench_press", sets: 2, reps: "4", percent: 78 },
          { id: "med-w2-5", day: "Fri", exercise: "Deadlift (Top Set)", liftKey: "deadlift", sets: 1, reps: "3", percent: 85, rpe: "RPE 8.5" },
          { id: "med-w2-6", day: "Fri", exercise: "Deadlift (Back-off)", liftKey: "deadlift", sets: 1, reps: "4", percent: 77 },
        ],
      },
      {
        week: 3,
        label: "MED Heavy Doubles",
        phase: "strength",
        rows: [
          { id: "med-w3-1", day: "Mon", exercise: "Back Squat (Top Set)", liftKey: "back_squat", sets: 1, reps: "2", percent: 89, rpe: "RPE 8.5" },
          { id: "med-w3-2", day: "Mon", exercise: "Back Squat (Back-off)", liftKey: "back_squat", sets: 2, reps: "3", percent: 80 },
          { id: "med-w3-3", day: "Wed", exercise: "Bench Press (Top Set)", liftKey: "bench_press", sets: 1, reps: "2", percent: 90, rpe: "RPE 8.5" },
          { id: "med-w3-4", day: "Wed", exercise: "Bench Press (Back-off)", liftKey: "bench_press", sets: 2, reps: "3", percent: 81 },
          { id: "med-w3-5", day: "Fri", exercise: "Deadlift (Top Set)", liftKey: "deadlift", sets: 1, reps: "2", percent: 89, rpe: "RPE 8.5" },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "med-w4-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 2, reps: "3", percent: 68 },
          { id: "med-w4-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 2, reps: "3", percent: 68 },
          { id: "med-w4-3", day: "Fri", exercise: "Deadlift", liftKey: "deadlift", sets: 1, reps: "3", percent: 68 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "1RM Test",
        phase: "peak",
        rows: [
          { id: "med-p1-1", day: "Mon", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 102 },
          { id: "med-p1-2", day: "Wed", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 102 },
          { id: "med-p1-3", day: "Fri", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 102 },
        ],
      },
    ],
  },
  {
    slug: "russian-squat-6w",
    name: "Russian Squat Routine",
    discipline: "powerlifting",
    category: "Squat",
    methodTag: "Classic Peaking",
    primaryLifts: ["back_squat"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    hasBuiltInPeak: true,
    styleTag: "3×/wk · Classic Peaking",
    description:
      "The classic 6-week Soviet squat cycle: 3 weeks of 80% volume accumulation followed by a built-in 3-week peak to 105% (Week 6).",
    weeks: [
      {
        week: 1,
        label: "Accumulation 1",
        phase: "hypertrophy",
        rows: [
          { id: "rsr-w1-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w1-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "3", percent: 80 },
          { id: "rsr-w1-3", day: "Wed", exercise: "Leg Curl + Core", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 8" },
          { id: "rsr-w1-4", day: "Fri", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
        ],
      },
      {
        week: 2,
        label: "Accumulation 2",
        phase: "hypertrophy",
        rows: [
          { id: "rsr-w2-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "4", percent: 80 },
          { id: "rsr-w2-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w2-3", day: "Wed", exercise: "Hanging Leg Raises", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 8" },
          { id: "rsr-w2-4", day: "Fri", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "5", percent: 80 },
        ],
      },
      {
        week: 3,
        label: "Accumulation 3",
        phase: "hypertrophy",
        rows: [
          { id: "rsr-w3-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w3-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "6", percent: 80 },
          { id: "rsr-w3-3", day: "Wed", exercise: "Back Extensions", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 7.5" },
          { id: "rsr-w3-4", day: "Fri", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
        ],
      },
      {
        week: 4,
        label: "Intensification 1",
        phase: "strength",
        rows: [
          { id: "rsr-w4-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 5, reps: "5", percent: 85 },
          { id: "rsr-w4-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w4-3", day: "Fri", exercise: "Back Squat", liftKey: "back_squat", sets: 4, reps: "4", percent: 90 },
        ],
      },
      {
        week: 5,
        label: "Intensification 2",
        phase: "strength",
        rows: [
          { id: "rsr-w5-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w5-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 3, reps: "3", percent: 95 },
          { id: "rsr-w5-3", day: "Fri", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 6,
        label: "Peak & New Max",
        phase: "peak",
        rows: [
          { id: "rsr-w6-1", day: "Mon", exercise: "Back Squat", liftKey: "back_squat", sets: 2, reps: "2", percent: 100 },
          { id: "rsr-w6-2", day: "Wed", exercise: "Back Squat", liftKey: "back_squat", sets: 6, reps: "2", percent: 80 },
          { id: "rsr-w6-3", day: "Fri", exercise: "Back Squat (1RM Test)", liftKey: "back_squat", sets: 1, reps: "1", percent: 105, notes: "Target 105% new PR" },
        ],
      },
    ],
  },
  {
    slug: "russian-bench-6w",
    name: "Russian Bench Routine",
    discipline: "powerlifting",
    category: "Bench Press",
    methodTag: "Classic Peaking",
    primaryLifts: ["bench_press"],
    durationWeeks: 6,
    daysPerWeek: 3,
    defaultTmPercent: 100,
    hasBuiltInPeak: true,
    styleTag: "3×/wk · Classic Peaking",
    description:
      "The 6-week Russian Routine adapted for Bench Press: 3 weeks of 80% volume accumulation followed by a built-in peak to 105% (Week 6).",
    weeks: [
      {
        week: 1,
        label: "Accumulation 1",
        phase: "hypertrophy",
        rows: [
          { id: "rbr-w1-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w1-2", day: "Mon", exercise: "Chest-Supported Row", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
          { id: "rbr-w1-3", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "3", percent: 80 },
          { id: "rbr-w1-4", day: "Wed", exercise: "Face Pulls + Rear Delts", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 8" },
          { id: "rbr-w1-5", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
        ],
      },
      {
        week: 2,
        label: "Accumulation 2",
        phase: "hypertrophy",
        rows: [
          { id: "rbr-w2-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "4", percent: 80 },
          { id: "rbr-w2-2", day: "Mon", exercise: "Lat Pulldown", isAccessory: true, sets: 3, reps: "10", rpe: "RPE 8" },
          { id: "rbr-w2-3", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w2-4", day: "Wed", exercise: "Band Pull-Aparts", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 7.5" },
          { id: "rbr-w2-5", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "5", percent: 80 },
        ],
      },
      {
        week: 3,
        label: "Accumulation 3",
        phase: "hypertrophy",
        rows: [
          { id: "rbr-w3-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w3-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "6", percent: 80 },
          { id: "rbr-w3-3", day: "Wed", exercise: "Chest-Supported Row + Face Pulls", isAccessory: true, sets: 3, reps: "12", rpe: "RPE 8" },
          { id: "rbr-w3-4", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
        ],
      },
      {
        week: 4,
        label: "Intensification 1",
        phase: "strength",
        rows: [
          { id: "rbr-w4-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 5, reps: "5", percent: 85 },
          { id: "rbr-w4-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w4-3", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 4, reps: "4", percent: 90 },
        ],
      },
      {
        week: 5,
        label: "Intensification 2",
        phase: "strength",
        rows: [
          { id: "rbr-w5-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w5-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 3, reps: "3", percent: 95 },
          { id: "rbr-w5-3", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 6,
        label: "Peak & New Max",
        phase: "peak",
        rows: [
          { id: "rbr-w6-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 2, reps: "2", percent: 100 },
          { id: "rbr-w6-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "2", percent: 80 },
          { id: "rbr-w6-3", day: "Fri", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 105, notes: "Target 105% new PR" },
        ],
      },
    ],
  },
  {
    slug: "smolov-jr-bench-3w",
    name: "Smolov Jr. Bench Press",
    discipline: "powerlifting",
    category: "Bench Press",
    methodTag: "High-Freq",
    primaryLifts: ["bench_press"],
    durationWeeks: 3,
    daysPerWeek: 4,
    defaultTmPercent: 100,
    styleTag: "4×/wk · High Frequency",
    description:
      "High-frequency 3-week Bench Press specialization adding +2.5 kg (+5 lb) in Week 2 and +5 kg (+10 lb) in Week 3.",
    weeks: [
      {
        week: 1,
        label: "Base Week",
        phase: "hypertrophy",
        rows: [
          { id: "sm-w1-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "6", percent: 70 },
          { id: "sm-w1-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 7, reps: "5", percent: 75 },
          { id: "sm-w1-3", day: "Wed", exercise: "Face Pulls + Light Curls", isAccessory: true, sets: 3, reps: "15", rpe: "RPE 7.5", notes: "Shoulder & elbow prehab" },
          { id: "sm-w1-4", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 8, reps: "4", percent: 80 },
          { id: "sm-w1-5", day: "Sat", exercise: "Bench Press", liftKey: "bench_press", sets: 10, reps: "3", percent: 85 },
        ],
      },
      {
        week: 2,
        label: "+2.5 kg / +5 lb",
        phase: "strength",
        rows: [
          { id: "sm-w2-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "6", percent: 70, addKg: 2.5, addLb: 5, notes: "+2.5 kg / +5 lb" },
          { id: "sm-w2-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 7, reps: "5", percent: 75, addKg: 2.5, addLb: 5, notes: "+2.5 kg / +5 lb" },
          { id: "sm-w2-3", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 8, reps: "4", percent: 80, addKg: 2.5, addLb: 5, notes: "+2.5 kg / +5 lb" },
          { id: "sm-w2-4", day: "Sat", exercise: "Bench Press", liftKey: "bench_press", sets: 10, reps: "3", percent: 85, addKg: 2.5, addLb: 5, notes: "+2.5 kg / +5 lb" },
        ],
      },
      {
        week: 3,
        label: "+5 kg / +10 lb",
        phase: "strength",
        rows: [
          { id: "sm-w3-1", day: "Mon", exercise: "Bench Press", liftKey: "bench_press", sets: 6, reps: "6", percent: 70, addKg: 5, addLb: 10, notes: "+5 kg / +10 lb" },
          { id: "sm-w3-2", day: "Wed", exercise: "Bench Press", liftKey: "bench_press", sets: 7, reps: "5", percent: 75, addKg: 5, addLb: 10, notes: "+5 kg / +10 lb" },
          { id: "sm-w3-3", day: "Fri", exercise: "Bench Press", liftKey: "bench_press", sets: 8, reps: "4", percent: 80, addKg: 5, addLb: 10, notes: "+5 kg / +10 lb" },
          { id: "sm-w3-4", day: "Sat", exercise: "Bench Press", liftKey: "bench_press", sets: 10, reps: "3", percent: 85, addKg: 5, addLb: 10, notes: "+5 kg / +10 lb" },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 4,
        label: "Taper & 1RM Test",
        phase: "peak",
        rows: [
          { id: "sm-p1-1", day: "Mon", exercise: "Bench Press (Flush)", liftKey: "bench_press", sets: 3, reps: "2", percent: 65 },
          { id: "sm-p1-2", day: "Fri", exercise: "Bench Press (1RM Test)", liftKey: "bench_press", sets: 1, reps: "1", percent: 103, notes: "Test new Bench 1RM" },
        ],
      },
    ],
  },
  {
    slug: "531-deadlift-4w",
    name: "5/3/1 Deadlift Cycle",
    discipline: "powerlifting",
    category: "Deadlift",
    methodTag: "5/3/1",
    primaryLifts: ["deadlift"],
    durationWeeks: 4,
    daysPerWeek: 1,
    defaultTmPercent: 90,
    styleTag: "1×/wk · 90% Training Max",
    description:
      "Classic 4-week 5/3/1 wave (5s, 3s, 5/3/1, Deload) calculated from a 90% Training Max with posterior-chain accessories.",
    weeks: [
      {
        week: 1,
        label: "5s Week",
        phase: "hypertrophy",
        rows: [
          { id: "dl-w1-1", day: "Thu", exercise: "Deadlift (Set 1)", liftKey: "deadlift", sets: 1, reps: "5", percent: 65 },
          { id: "dl-w1-2", day: "Thu", exercise: "Deadlift (Set 2)", liftKey: "deadlift", sets: 1, reps: "5", percent: 75 },
          { id: "dl-w1-3", day: "Thu", exercise: "Deadlift (AMRAP)", liftKey: "deadlift", sets: 1, reps: "5+", percent: 85, notes: "Leave 1-2 reps in reserve" },
          { id: "dl-w1-4", day: "Thu", exercise: "RDL + Hanging Leg Raises", isAccessory: true, sets: 3, reps: "10-12", rpe: "RPE 8" },
        ],
      },
      {
        week: 2,
        label: "3s Week",
        phase: "strength",
        rows: [
          { id: "dl-w2-1", day: "Thu", exercise: "Deadlift (Set 1)", liftKey: "deadlift", sets: 1, reps: "3", percent: 70 },
          { id: "dl-w2-2", day: "Thu", exercise: "Deadlift (Set 2)", liftKey: "deadlift", sets: 1, reps: "3", percent: 80 },
          { id: "dl-w2-3", day: "Thu", exercise: "Deadlift (AMRAP)", liftKey: "deadlift", sets: 1, reps: "3+", percent: 90, notes: "Leave 1-2 reps in reserve" },
          { id: "dl-w2-4", day: "Thu", exercise: "Back Extensions", isAccessory: true, sets: 2, reps: "12", rpe: "RPE 8" },
        ],
      },
      {
        week: 3,
        label: "5/3/1 Week",
        phase: "strength",
        rows: [
          { id: "dl-w3-1", day: "Thu", exercise: "Deadlift (Set 1)", liftKey: "deadlift", sets: 1, reps: "5", percent: 75 },
          { id: "dl-w3-2", day: "Thu", exercise: "Deadlift (Set 2)", liftKey: "deadlift", sets: 1, reps: "3", percent: 85 },
          { id: "dl-w3-3", day: "Thu", exercise: "Deadlift (AMRAP)", liftKey: "deadlift", sets: 1, reps: "1+", percent: 95, notes: "Top set PR attempt" },
        ],
      },
      {
        week: 4,
        label: "Deload",
        phase: "deload",
        rows: [
          { id: "dl-w4-1", day: "Thu", exercise: "Deadlift (Deload 1)", liftKey: "deadlift", sets: 1, reps: "5", percent: 40 },
          { id: "dl-w4-2", day: "Thu", exercise: "Deadlift (Deload 2)", liftKey: "deadlift", sets: 1, reps: "5", percent: 50 },
          { id: "dl-w4-3", day: "Thu", exercise: "Deadlift (Deload 3)", liftKey: "deadlift", sets: 1, reps: "5", percent: 60 },
        ],
      },
    ],
    peakWeeks: [
      {
        week: 5,
        label: "1RM Peak Test",
        phase: "peak",
        rows: [
          { id: "dl-p1-1", day: "Thu", exercise: "Deadlift (1RM Test)", liftKey: "deadlift", sets: 1, reps: "1", percent: 105, notes: "Work up to true 1RM" },
        ],
      },
    ],
  },
]
