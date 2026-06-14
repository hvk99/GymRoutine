/**
 * data.js
 * All gym routine data — programs, days, muscle targets, and exercises.
 * Edit this file to add, remove, or modify any program or exercise.
 */

window.ROUTINES = [

  // ─── 4-Day Upper / Lower Split ─────────────────────────────────
  {
    id:      'upper-lower',
    icon:    '💪',
    title:   '4-Day Upper / Lower Split',
    accent:  'indigo',
    daysPerWeek: 4,
    level:   'Intermediate',
    dayPills: ['Upper A', 'Lower A', 'Upper B', 'Lower B'],
    days: [
      {
        dayNum: 'Day 1',
        name:   'Upper Body — Strength Focus',
        muscles: [
          { name: 'Chest',     type: 'primary'   },
          { name: 'Back',      type: 'primary'   },
          { name: 'Shoulders', type: 'secondary' },
          { name: 'Triceps',   type: 'tertiary'  },
          { name: 'Biceps',    type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Barbell Bench Press',     sets: '4 sets × 5 reps',  color: '#6366f1' },
          { name: 'Barbell Bent-Over Row',   sets: '4 sets × 5 reps',  color: '#6366f1' },
          { name: 'Overhead Press',          sets: '3 sets × 8 reps',  color: '#a5b4fc' },
          { name: 'Pull-Ups / Lat Pulldown', sets: '3 sets × 8 reps',  color: '#a5b4fc' },
          { name: 'EZ-Bar Curl',             sets: '3 sets × 10 reps', color: '#94a3b8' },
          { name: 'Tricep Pushdown',         sets: '3 sets × 10 reps', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 2',
        name:   'Lower Body — Strength Focus',
        muscles: [
          { name: 'Quads',      type: 'primary'   },
          { name: 'Hamstrings', type: 'primary'   },
          { name: 'Glutes',     type: 'secondary' },
          { name: 'Calves',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Barbell Back Squat',  sets: '4 sets × 5 reps',  color: '#6366f1' },
          { name: 'Romanian Deadlift',   sets: '3 sets × 8 reps',  color: '#6366f1' },
          { name: 'Leg Press',           sets: '3 sets × 10 reps', color: '#a5b4fc' },
          { name: 'Lying Leg Curl',      sets: '3 sets × 12 reps', color: '#a5b4fc' },
          { name: 'Standing Calf Raise', sets: '4 sets × 15 reps', color: '#94a3b8' },
          { name: 'Plank',               sets: '3 sets × 60 sec',  color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 3',
        name:   'Upper Body — Hypertrophy Focus',
        muscles: [
          { name: 'Chest',     type: 'primary'   },
          { name: 'Back',      type: 'primary'   },
          { name: 'Shoulders', type: 'secondary' },
          { name: 'Arms',      type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Incline Dumbbell Press',     sets: '4 sets × 10 reps', color: '#6366f1' },
          { name: 'Cable Row (Neutral Grip)',    sets: '4 sets × 10 reps', color: '#6366f1' },
          { name: 'Dumbbell Lateral Raise',     sets: '4 sets × 12 reps', color: '#a5b4fc' },
          { name: 'Face Pulls',                 sets: '3 sets × 15 reps', color: '#a5b4fc' },
          { name: 'Dumbbell Hammer Curl',       sets: '3 sets × 12 reps', color: '#94a3b8' },
          { name: 'Skull Crushers',             sets: '3 sets × 12 reps', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 4',
        name:   'Lower Body — Hypertrophy Focus',
        muscles: [
          { name: 'Quads',      type: 'primary'   },
          { name: 'Glutes',     type: 'primary'   },
          { name: 'Hamstrings', type: 'secondary' },
          { name: 'Calves',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Front Squat / Hack Squat',  sets: '4 sets × 8 reps',    color: '#6366f1' },
          { name: 'Bulgarian Split Squat',     sets: '3 sets × 10/side',   color: '#6366f1' },
          { name: 'Leg Extension',             sets: '3 sets × 15 reps',   color: '#a5b4fc' },
          { name: 'Nordic Curl / Leg Curl',    sets: '3 sets × 12 reps',   color: '#a5b4fc' },
          { name: 'Hip Thrust',                sets: '3 sets × 12 reps',   color: '#94a3b8' },
          { name: 'Seated Calf Raise',         sets: '4 sets × 15 reps',   color: '#94a3b8' },
        ],
      },
    ],
  },

  // ─── Push Pull Legs ────────────────────────────────────────────
  {
    id:      'ppl',
    icon:    '🔥',
    title:   'Push Pull Legs (PPL)',
    accent:  'pink',
    daysPerWeek: 6,
    level:   'Intermediate – Advanced',
    dayPills: ['Push A', 'Pull A', 'Legs A', 'Push B', 'Pull B', 'Legs B'],
    days: [
      {
        dayNum: 'Day 1',
        name:   'Push A — Chest, Shoulders, Triceps',
        muscles: [
          { name: 'Chest',     type: 'primary'   },
          { name: 'Shoulders', type: 'secondary' },
          { name: 'Triceps',   type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Flat Barbell Bench Press',        sets: '4 sets × 5 reps',  color: '#ec4899' },
          { name: 'Overhead Press',                  sets: '3 sets × 8 reps',  color: '#ec4899' },
          { name: 'Incline DB Press',                sets: '3 sets × 10 reps', color: '#f9a8d4' },
          { name: 'Cable Lateral Raise',             sets: '4 sets × 15 reps', color: '#f9a8d4' },
          { name: 'Tricep Dips / Close-Grip Bench',  sets: '3 sets × 10 reps', color: '#94a3b8' },
          { name: 'Overhead Tricep Extension',       sets: '3 sets × 12 reps', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 2',
        name:   'Pull A — Back, Biceps, Rear Delts',
        muscles: [
          { name: 'Lats',       type: 'primary'   },
          { name: 'Traps',      type: 'primary'   },
          { name: 'Rear Delts', type: 'secondary' },
          { name: 'Biceps',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Deadlift',              sets: '4 sets × 5 reps',    color: '#ec4899' },
          { name: 'Pull-Ups (weighted)',   sets: '4 sets × 6–8 reps',  color: '#ec4899' },
          { name: 'Barbell Row',           sets: '3 sets × 8 reps',    color: '#f9a8d4' },
          { name: 'Cable Pullovers',       sets: '3 sets × 12 reps',   color: '#f9a8d4' },
          { name: 'Incline DB Curl',       sets: '3 sets × 12 reps',   color: '#94a3b8' },
          { name: 'Face Pulls',            sets: '4 sets × 15 reps',   color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 3',
        name:   'Legs A — Quad Dominant',
        muscles: [
          { name: 'Quads',      type: 'primary'   },
          { name: 'Hamstrings', type: 'secondary' },
          { name: 'Glutes',     type: 'secondary' },
          { name: 'Calves',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Back Squat',           sets: '4 sets × 5 reps',  color: '#ec4899' },
          { name: 'Leg Press',            sets: '3 sets × 10 reps', color: '#ec4899' },
          { name: 'Hack Squat',           sets: '3 sets × 12 reps', color: '#f9a8d4' },
          { name: 'Leg Extension',        sets: '3 sets × 15 reps', color: '#f9a8d4' },
          { name: 'Lying Leg Curl',       sets: '3 sets × 12 reps', color: '#94a3b8' },
          { name: 'Standing Calf Raise',  sets: '5 sets × 15 reps', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 4',
        name:   'Push B — Shoulder & Chest Hypertrophy',
        muscles: [
          { name: 'Shoulders', type: 'primary'  },
          { name: 'Chest',     type: 'primary'  },
          { name: 'Triceps',   type: 'tertiary' },
        ],
        exercises: [
          { name: 'DB Shoulder Press',              sets: '4 sets × 10 reps',   color: '#ec4899' },
          { name: 'Incline Barbell Press',          sets: '4 sets × 8 reps',    color: '#ec4899' },
          { name: 'Cable Fly',                      sets: '3 sets × 15 reps',   color: '#f9a8d4' },
          { name: 'Lateral Raise Drop Set',         sets: '3 sets × 12+8+6',    color: '#f9a8d4' },
          { name: 'Rope Pushdown',                  sets: '4 sets × 15 reps',   color: '#94a3b8' },
          { name: 'Single-Arm Overhead Extension',  sets: '3 sets × 12/side',   color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 5',
        name:   'Pull B — Back Width & Bicep Peak',
        muscles: [
          { name: 'Lats',      type: 'primary'   },
          { name: 'Rhomboids', type: 'secondary' },
          { name: 'Biceps',    type: 'tertiary'  },
          { name: 'Forearms',  type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Lat Pulldown (wide grip)',  sets: '4 sets × 10 reps', color: '#ec4899' },
          { name: 'Chest-Supported Row',       sets: '4 sets × 10 reps', color: '#ec4899' },
          { name: 'Straight-Arm Pulldown',     sets: '3 sets × 15 reps', color: '#f9a8d4' },
          { name: 'Seated Cable Row',          sets: '3 sets × 12 reps', color: '#f9a8d4' },
          { name: 'Preacher Curl',             sets: '3 sets × 12 reps', color: '#94a3b8' },
          { name: 'Hammer Curl',               sets: '3 sets × 12 reps', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 6',
        name:   'Legs B — Posterior Chain Dominant',
        muscles: [
          { name: 'Hamstrings', type: 'primary'   },
          { name: 'Glutes',     type: 'primary'   },
          { name: 'Quads',      type: 'secondary' },
          { name: 'Calves',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Romanian Deadlift',         sets: '4 sets × 6 reps',    color: '#ec4899' },
          { name: 'Hip Thrust (Barbell)',       sets: '4 sets × 10 reps',   color: '#ec4899' },
          { name: 'Bulgarian Split Squat',     sets: '3 sets × 10/side',   color: '#f9a8d4' },
          { name: 'Lying / Seated Leg Curl',   sets: '4 sets × 12 reps',   color: '#f9a8d4' },
          { name: 'Adductor Machine',          sets: '3 sets × 15 reps',   color: '#94a3b8' },
          { name: 'Seated Calf Raise',         sets: '4 sets × 15 reps',   color: '#94a3b8' },
        ],
      },
    ],
  },

  // ─── Full Body 3×/Week ─────────────────────────────────────────
  {
    id:      'fullbody',
    icon:    '⚡',
    title:   'Full Body 3×/Week',
    accent:  'emerald',
    daysPerWeek: 3,
    level:   'Beginner – Intermediate',
    dayPills: ['Day 1', 'Day 2', 'Day 3'],
    days: [
      {
        dayNum: 'Day 1 — Monday',
        name:   'Squat Pattern Focus',
        muscles: [
          { name: 'Quads',     type: 'primary'   },
          { name: 'Chest',     type: 'primary'   },
          { name: 'Back',      type: 'secondary' },
          { name: 'Shoulders', type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Back Squat',        sets: '4 sets × 6 reps', color: '#10b981' },
          { name: 'Bench Press',       sets: '4 sets × 6 reps', color: '#10b981' },
          { name: 'Bent-Over Row',     sets: '3 sets × 8 reps', color: '#6ee7b7' },
          { name: 'Overhead Press',    sets: '3 sets × 8 reps', color: '#6ee7b7' },
          { name: 'Plank',             sets: '3 sets × 45 sec', color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 2 — Wednesday',
        name:   'Hinge Pattern Focus',
        muscles: [
          { name: 'Hamstrings', type: 'primary'   },
          { name: 'Back',       type: 'primary'   },
          { name: 'Glutes',     type: 'secondary' },
          { name: 'Biceps',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Conventional Deadlift',  sets: '4 sets × 5 reps',    color: '#10b981' },
          { name: 'Pull-Ups',               sets: '4 sets × max reps',  color: '#10b981' },
          { name: 'DB Lunges',              sets: '3 sets × 10/side',   color: '#6ee7b7' },
          { name: 'DB Shoulder Press',      sets: '3 sets × 10 reps',   color: '#6ee7b7' },
          { name: 'DB Curl',                sets: '3 sets × 12 reps',   color: '#94a3b8' },
          { name: 'Ab Wheel Rollout',       sets: '3 sets × 10 reps',   color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 3 — Friday',
        name:   'Volume & Accessory Day',
        muscles: [
          { name: 'Full Body', type: 'primary'   },
          { name: 'Core',      type: 'secondary' },
          { name: 'Arms',      type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Front Squat / Goblet Squat',        sets: '3 sets × 10 reps', color: '#10b981' },
          { name: 'Romanian Deadlift',                 sets: '3 sets × 10 reps', color: '#10b981' },
          { name: 'DB Incline Press',                  sets: '3 sets × 12 reps', color: '#6ee7b7' },
          { name: 'Cable Row',                         sets: '3 sets × 12 reps', color: '#6ee7b7' },
          { name: 'Tricep Pushdown + Curl Superset',   sets: '3 sets × 12 each', color: '#94a3b8' },
          { name: 'Hanging Leg Raise',                 sets: '3 sets × 12 reps', color: '#94a3b8' },
        ],
      },
    ],
  },

  // ─── Classic Bro Split ─────────────────────────────────────────
  {
    id:      'bro',
    icon:    '🏆',
    title:   'Classic Bro Split',
    accent:  'amber',
    daysPerWeek: 5,
    level:   'All Levels',
    dayPills: ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs'],
    days: [
      {
        dayNum: 'Day 1 — Monday',
        name:   'Chest Day',
        muscles: [
          { name: 'Upper Chest', type: 'primary'  },
          { name: 'Mid Chest',   type: 'primary'  },
          { name: 'Triceps',     type: 'tertiary' },
        ],
        exercises: [
          { name: 'Flat Barbell Bench Press',  sets: '4 sets × 6–8 reps', color: '#f59e0b' },
          { name: 'Incline DB Press',          sets: '4 sets × 10 reps',  color: '#f59e0b' },
          { name: 'Cable Fly (Low-to-High)',   sets: '3 sets × 15 reps',  color: '#fcd34d' },
          { name: 'Pec Deck Machine',          sets: '3 sets × 15 reps',  color: '#fcd34d' },
          { name: 'Dips (chest variation)',    sets: '3 sets × 10 reps',  color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 2 — Tuesday',
        name:   'Back Day',
        muscles: [
          { name: 'Lats',      type: 'primary'   },
          { name: 'Traps',     type: 'primary'   },
          { name: 'Rhomboids', type: 'secondary' },
          { name: 'Biceps',    type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Deadlift',               sets: '4 sets × 5 reps',    color: '#f59e0b' },
          { name: 'Wide-Grip Pull-Ups',     sets: '4 sets × max reps',  color: '#f59e0b' },
          { name: 'T-Bar Row',              sets: '3 sets × 8 reps',    color: '#fcd34d' },
          { name: 'Seated Cable Row',       sets: '3 sets × 12 reps',   color: '#fcd34d' },
          { name: 'Single-Arm DB Row',      sets: '3 sets × 12/side',   color: '#94a3b8' },
          { name: 'Shrugs',                 sets: '3 sets × 15 reps',   color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 3 — Wednesday',
        name:   'Shoulders Day',
        muscles: [
          { name: 'Front Delts', type: 'primary'   },
          { name: 'Side Delts',  type: 'primary'   },
          { name: 'Rear Delts',  type: 'secondary' },
          { name: 'Traps',       type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Barbell Overhead Press',  sets: '4 sets × 6–8 reps', color: '#f59e0b' },
          { name: 'DB Lateral Raise',        sets: '4 sets × 15 reps',  color: '#f59e0b' },
          { name: 'Seated DB Shoulder Press',sets: '3 sets × 10 reps',  color: '#fcd34d' },
          { name: 'Cable Rear Delt Fly',     sets: '3 sets × 15 reps',  color: '#fcd34d' },
          { name: 'Upright Row',             sets: '3 sets × 12 reps',  color: '#94a3b8' },
          { name: 'Face Pulls',              sets: '4 sets × 20 reps',  color: '#94a3b8' },
        ],
      },
      {
        dayNum: 'Day 4 — Thursday',
        name:   'Arms Day',
        muscles: [
          { name: 'Biceps',   type: 'primary'  },
          { name: 'Triceps',  type: 'primary'  },
          { name: 'Forearms', type: 'tertiary' },
        ],
        exercises: [
          { name: 'Barbell Curl',              sets: '4 sets × 8–10 reps', color: '#f59e0b' },
          { name: 'Close-Grip Bench Press',    sets: '4 sets × 8–10 reps', color: '#f59e0b' },
          { name: 'Preacher Curl',             sets: '3 sets × 12 reps',   color: '#fcd34d' },
          { name: 'Skull Crushers',            sets: '3 sets × 12 reps',   color: '#fcd34d' },
          { name: 'Hammer Curl',               sets: '3 sets × 12 reps',   color: '#94a3b8' },
          { name: 'Rope Pushdown',             sets: '3 sets × 15 reps',   color: '#94a3b8' },
          { name: 'Wrist Curl / Reverse Curl', sets: '2 sets × 15 reps',   color: '#64748b' },
        ],
      },
      {
        dayNum: 'Day 5 — Friday',
        name:   'Legs Day',
        muscles: [
          { name: 'Quads',      type: 'primary'   },
          { name: 'Hamstrings', type: 'primary'   },
          { name: 'Glutes',     type: 'secondary' },
          { name: 'Calves',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Barbell Squat',       sets: '4 sets × 6–8 reps', color: '#f59e0b' },
          { name: 'Romanian Deadlift',   sets: '4 sets × 8 reps',   color: '#f59e0b' },
          { name: 'Leg Press',           sets: '3 sets × 12 reps',  color: '#fcd34d' },
          { name: 'Leg Extension',       sets: '3 sets × 15 reps',  color: '#fcd34d' },
          { name: 'Seated Leg Curl',     sets: '3 sets × 12 reps',  color: '#94a3b8' },
          { name: 'Standing Calf Raise', sets: '5 sets × 15 reps',  color: '#94a3b8' },
        ],
      },
    ],
  },

];
