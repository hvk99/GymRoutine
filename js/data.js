/**
 * data.js
 * All gym routine data — programs, days, muscle targets, and exercises.
 * Each exercise includes: name, sets, color (dot), target muscle, and desc (form cue).
 * Edit this file to add, remove, or modify any program or exercise.
 */

window.ROUTINES = [

  // ─── PPL + Upper / Lower Hybrid Split ─────────────────────────
  {
    id:          'ppl-ul-hybrid',
    icon:        '🌀',
    title:       'PPL + Upper / Lower Hybrid',
    accent:      'cyan',
    daysPerWeek: 5,
    level:       'Intermediate',
    dayPills:    ['Push', 'Pull', 'Legs (Quad)', 'Upper', 'Legs (Hams)'],
    days: [
      {
        dayNum: 'Day 1 — Monday',
        name:   'Push — Chest, Shoulders, Triceps',
        muscles: [
          { name: 'Chest',     type: 'primary'  },
          { name: 'Shoulders', type: 'primary'  },
          { name: 'Triceps',   type: 'tertiary' },
        ],
        exercises: [
          { name: 'Incline Dumbbell Press',     sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Upper Chest',    desc: 'Set bench to 30°. Starting with incline prioritises the clavicular head of the pec for a full upper chest.' },
          { name: 'Flat Barbell Bench Press',   sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Mid Chest',      desc: 'Lower bar to mid-chest with a 2-second negative, then press explosively to lockout. The core horizontal push movement.' },
          { name: 'Overhead Dumbbell Press',    sets: '3 sets × 8–10 reps',  color: '#67e8f9', target: 'Shoulders',      desc: 'Press dumbbells from ear height to full lockout overhead. Allows a natural arc that reduces shoulder impingement.' },
          { name: 'Lateral Raises',             sets: '3 sets × 12–15 reps', color: '#67e8f9', target: 'Side Delts',     desc: 'Raise dumbbells to shoulder height with a slight elbow bend. The primary movement for building shoulder width.' },
          { name: 'Triceps Pushdown',           sets: '3 sets × 10–12 reps', color: '#94a3b8', target: 'Triceps',        desc: 'Keep elbows pinned at your sides and push the bar or rope to full extension. Pure lateral head isolation.' },
          { name: 'Overhead Triceps Extension', sets: '2 sets × 12–15 reps', color: '#94a3b8', target: 'Triceps (Long)', desc: 'Stretches the long head of the tricep under load — the part most important for overall arm size.' },
        ],
      },
      {
        dayNum: 'Day 2 — Tuesday',
        name:   'Pull — Back, Biceps, Rear Delts',
        muscles: [
          { name: 'Lats',       type: 'primary'   },
          { name: 'Back',       type: 'primary'   },
          { name: 'Rear Delts', type: 'secondary' },
          { name: 'Biceps',     type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Lat Pulldowns / Pull-Ups',       sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Lats',      desc: 'Vertical pull for lat width. Go from a full dead-hang stretch to a strong contracted position at the bottom.' },
          { name: 'Barbell Row / Seated Cable Row', sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Mid Back',   desc: 'Horizontal pull for back thickness. Drive your elbows straight back past your torso and retract scapulae at the top.' },
          { name: 'Face Pulls',                     sets: '3 sets × 12–15 reps', color: '#67e8f9', target: 'Rear Delts', desc: 'Pull rope to forehead with elbows flared high. Critical for rear delt development and long-term shoulder health.' },
          { name: 'Barbell Bicep Curls',            sets: '3 sets × 10–12 reps', color: '#67e8f9', target: 'Biceps',     desc: 'Shoulder-width grip, full range of motion from a dead hang to peak contraction. Resist swinging the weight.' },
          { name: 'Hammer Curls',                   sets: '3 sets × 10–12 reps', color: '#94a3b8', target: 'Brachialis', desc: 'Neutral (thumbs-up) grip shifts emphasis to the brachialis underneath the bicep, adding arm thickness from the side.' },
        ],
      },
      {
        dayNum: 'Day 3 — Wednesday',
        name:   'Legs 1 — Quad Focus + Abs',
        muscles: [
          { name: 'Quads',  type: 'primary'   },
          { name: 'Calves', type: 'secondary' },
          { name: 'Core',   type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Hack Squats',             sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Quads',          desc: 'Machine removes lower-back stabilisation, letting you safely push the quads to near failure. Go deep for full range.' },
          { name: 'Leg Press',               sets: '3 sets × 10–12 reps', color: '#06b6d4', target: 'Quads / Glutes', desc: 'Place feet low and narrow for quad emphasis. A great way to add volume without fatiguing the lower back.' },
          { name: 'Leg Extensions',          sets: '3 sets × 12–15 reps', color: '#67e8f9', target: 'Quads',          desc: 'Seated isolation for the quads — particularly the rectus femoris. Squeeze hard at the top for 1 second.' },
          { name: 'Seated Calf Raises',      sets: '4 sets × 12–15 reps', color: '#67e8f9', target: 'Soleus',         desc: 'Bent knee targets the deeper soleus. Use a full range of motion and pause at the bottom stretch.' },
          { name: 'Standing Cable Crunches', sets: '3 sets × 12–15 reps', color: '#94a3b8', target: 'Abs',            desc: 'Kneel facing a cable stack and crunch down driving your elbows to your knees. Constant tension for the rectus abdominis.' },
          { name: 'Hanging Leg Raises',      sets: '3 sets × to failure', color: '#94a3b8', target: 'Lower Abs',      desc: 'Hang from a bar and raise legs to 90°+ with control. Do not swing; use a slow, deliberate tempo.' },
        ],
      },
      {
        dayNum: 'Day 4 — Thursday',
        name:   'Upper Body + Cardio',
        muscles: [
          { name: 'Chest',     type: 'primary'   },
          { name: 'Back',      type: 'primary'   },
          { name: 'Shoulders', type: 'secondary' },
          { name: 'Arms',      type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Chest Press Machine',                   sets: '3 sets × 10–12 reps', color: '#06b6d4', target: 'Chest',          desc: 'Machine pressing allows precise control and is easier on the shoulders than free weights on a high-frequency schedule.' },
          { name: 'T-Bar Row / Single-Arm DB Row',         sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Mid Back',       desc: 'Allows heavy loading for back thickness. Use a long range of motion and think of the arm as a hook, not a crane.' },
          { name: 'Lateral Raises',                        sets: '3 sets × 12–15 reps', color: '#67e8f9', target: 'Side Delts',     desc: 'Second weekly lateral delt stimulus. Keep the volume moderate here as you already trained them on Monday.' },
          { name: 'Cable Curls',                           sets: '3 sets × 10–12 reps', color: '#67e8f9', target: 'Biceps',         desc: 'Cable provides constant tension, especially at the bottom where dumbbells go slack. Great for the bicep peak.' },
          { name: 'Triceps Dips / Skullcrushers',          sets: '3 sets × 10–12 reps', color: '#94a3b8', target: 'Triceps',        desc: 'Compound (dips) or isolation (skullcrushers) finisher before cardio. Keep volume modest as legs come next day.' },
          { name: '🏃 Cardio (stair climber / incline walk)', sets: '15–20 min moderate', color: '#64748b', target: 'Cardiovascular', desc: 'Moderate-intensity cardio post-weights. Stair climber adds extra glute stimulus; incline walk is lower impact.' },
        ],
      },
      {
        dayNum: 'Day 5 — Friday',
        name:   'Legs 2 — Hamstring & Glute Focus + Abs',
        muscles: [
          { name: 'Hamstrings', type: 'primary'   },
          { name: 'Glutes',     type: 'primary'   },
          { name: 'Calves',     type: 'secondary' },
          { name: 'Core',       type: 'tertiary'  },
        ],
        exercises: [
          { name: 'Romanian Deadlifts (RDLs)', sets: '3 sets × 8–10 reps',  color: '#06b6d4', target: 'Hamstrings',    desc: 'The premier hamstring mass-builder. Maintain a neutral spine and feel a deep stretch at the bottom before driving up.' },
          { name: 'Lying Leg Curls',           sets: '3 sets × 10–12 reps', color: '#06b6d4', target: 'Hamstrings',    desc: 'Prone position isolates the hamstrings through full flexion. Squeeze at the top and use a slow 3-second negative.' },
          { name: 'Walking Lunges',            sets: '3 sets × 10–12/leg',  color: '#67e8f9', target: 'Quads / Glutes', desc: 'Dynamic unilateral movement that builds balance, coordination and single-leg strength alongside the big compound lifts.' },
          { name: 'Standing Calf Raises',      sets: '4 sets × 12–15 reps', color: '#67e8f9', target: 'Gastrocnemius', desc: 'Straight-leg position targets the gastrocnemius. Pause for 1 second at the peak contraction and at the bottom stretch.' },
          { name: 'Planks',                    sets: '3 sets × 60 seconds', color: '#94a3b8', target: 'Core',          desc: 'End the week with core stability work. Squeeze glutes and brace your abs hard — do not let the hips sag.' },
        ],
      },
    ],
  },

  // ─── 4-Day Upper / Lower Split ─────────────────────────────────
  {
    id:          'upper-lower',
    icon:        '💪',
    title:       '4-Day Upper / Lower Split',
    accent:      'indigo',
    daysPerWeek: 4,
    level:       'Intermediate',
    dayPills:    ['Upper A', 'Lower A', 'Upper B', 'Lower B'],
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
          { name: 'Barbell Bench Press',     sets: '4 sets × 5 reps',  color: '#6366f1', target: 'Chest',     desc: 'Grip slightly wider than shoulder-width. Lower the bar under control to mid-chest, then press powerfully to lockout.' },
          { name: 'Barbell Bent-Over Row',   sets: '4 sets × 5 reps',  color: '#6366f1', target: 'Back',      desc: 'Hinge to ~45° with a flat back and row the bar to your lower chest. The primary horizontal pull for back thickness.' },
          { name: 'Overhead Press',          sets: '3 sets × 8 reps',  color: '#a5b4fc', target: 'Shoulders', desc: 'Press the bar from clavicle height to full lockout overhead. Brace the core hard to protect the lower back.' },
          { name: 'Pull-Ups / Lat Pulldown', sets: '3 sets × 8 reps',  color: '#a5b4fc', target: 'Lats',      desc: 'Pull from a full stretch at the top to a strong contraction with the bar at your chest. Builds lat width.' },
          { name: 'EZ-Bar Curl',             sets: '3 sets × 10 reps', color: '#94a3b8', target: 'Biceps',    desc: 'The angled grip reduces wrist strain compared to a straight bar while targeting the biceps through a full ROM.' },
          { name: 'Tricep Pushdown',         sets: '3 sets × 10 reps', color: '#94a3b8', target: 'Triceps',   desc: 'Keep your elbows pinned to your sides and extend to full lockout. Do not let the elbows flare as weight increases.' },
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
          { name: 'Barbell Back Squat',  sets: '4 sets × 5 reps',  color: '#6366f1', target: 'Quads / Glutes', desc: 'Bar rests on the upper traps. Brace your core, push knees out, and squat below parallel before driving up.' },
          { name: 'Romanian Deadlift',   sets: '3 sets × 8 reps',  color: '#6366f1', target: 'Hamstrings',     desc: 'Hip-hinge with a soft knee bend. Lower the bar along your legs until you feel a strong hamstring stretch, then drive up.' },
          { name: 'Leg Press',           sets: '3 sets × 10 reps', color: '#a5b4fc', target: 'Quads',          desc: 'Foot placement shifts emphasis: low and narrow for quads, high and wide for glutes. Great for adding safe volume.' },
          { name: 'Lying Leg Curl',      sets: '3 sets × 12 reps', color: '#a5b4fc', target: 'Hamstrings',     desc: 'Prone leg curl isolates the hamstrings. Use a slow 3-second negative and squeeze at the top of every rep.' },
          { name: 'Standing Calf Raise', sets: '4 sets × 15 reps', color: '#94a3b8', target: 'Gastrocnemius',  desc: 'Calves are slow-twitch dominant — use high reps and pause 1 second at the top and bottom for full ROM.' },
          { name: 'Plank',               sets: '3 sets × 60 sec',  color: '#94a3b8', target: 'Core',           desc: 'Hold a rigid straight-body position on forearms and toes. Squeeze glutes and abs hard throughout.' },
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
          { name: 'Incline Dumbbell Press',   sets: '4 sets × 10 reps', color: '#6366f1', target: 'Upper Chest', desc: 'Set bench to 30°. The incline angle shifts emphasis to the clavicular (upper) head of the pectoralis major.' },
          { name: 'Cable Row (Neutral Grip)', sets: '4 sets × 10 reps', color: '#6366f1', target: 'Mid Back',    desc: 'Neutral grip activates rhomboids and mid-traps effectively. Retract your shoulder blades fully at the end of each rep.' },
          { name: 'Dumbbell Lateral Raise',   sets: '4 sets × 12 reps', color: '#a5b4fc', target: 'Side Delts',  desc: 'Raise dumbbells out to shoulder height with a slight forward lean. The most direct exercise for shoulder width.' },
          { name: 'Face Pulls',               sets: '3 sets × 15 reps', color: '#a5b4fc', target: 'Rear Delts',  desc: 'Pull a cable rope to face level with elbows flared high. Vital for rear delt health and balanced shoulder development.' },
          { name: 'Dumbbell Hammer Curl',     sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Brachialis',  desc: 'Neutral grip targets the brachialis beneath the bicep, adding arm thickness visible from the front and back.' },
          { name: 'Skull Crushers',           sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Triceps',     desc: 'Lower an EZ-bar toward your forehead by bending only at the elbows, then press to full extension.' },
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
          { name: 'Front Squat / Hack Squat', sets: '4 sets × 8 reps',  color: '#6366f1', target: 'Quads',          desc: 'Front loading shifts the centre of mass forward, dramatically increasing quad activation over a standard back squat.' },
          { name: 'Bulgarian Split Squat',    sets: '3 sets × 10/side', color: '#6366f1', target: 'Quads / Glutes', desc: 'Rear foot elevated on a bench. Lower back knee toward the floor — best unilateral leg exercise for muscle growth.' },
          { name: 'Leg Extension',            sets: '3 sets × 15 reps', color: '#a5b4fc', target: 'Quads',          desc: 'Seated isolation for the rectus femoris. Lock out fully and hold 1 second — do not let the weight drop quickly.' },
          { name: 'Nordic Curl / Leg Curl',   sets: '3 sets × 12 reps', color: '#a5b4fc', target: 'Hamstrings',     desc: 'Nordic curls are elite for eccentric hamstring strength; leg curls provide controlled volume with less CNS cost.' },
          { name: 'Hip Thrust',               sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Glutes',         desc: 'Upper back on bench, barbell across hips. Drive hips to full extension and squeeze glutes hard at the top.' },
          { name: 'Seated Calf Raise',        sets: '4 sets × 15 reps', color: '#94a3b8', target: 'Soleus',         desc: 'The bent-knee position shifts work from the gastrocnemius to the deeper soleus. Go slow and use full ROM.' },
        ],
      },
    ],
  },

  // ─── Push Pull Legs ────────────────────────────────────────────
  {
    id:          'ppl',
    icon:        '🔥',
    title:       'Push Pull Legs (PPL)',
    accent:      'pink',
    daysPerWeek: 6,
    level:       'Intermediate – Advanced',
    dayPills:    ['Push A', 'Pull A', 'Legs A', 'Push B', 'Pull B', 'Legs B'],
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
          { name: 'Flat Barbell Bench Press',       sets: '4 sets × 5 reps',  color: '#ec4899', target: 'Chest',          desc: 'The primary chest strength builder. Lower with control, touch mid-chest, and press explosively to lockout.' },
          { name: 'Overhead Press',                 sets: '3 sets × 8 reps',  color: '#ec4899', target: 'Shoulders',      desc: 'Standing barbell press from clavicle to full arm extension. Engages deltoids, triceps, and upper traps.' },
          { name: 'Incline DB Press',               sets: '3 sets × 10 reps', color: '#f9a8d4', target: 'Upper Chest',    desc: '30° incline angle targets the clavicular pec head for a full, developed-looking chest.' },
          { name: 'Cable Lateral Raise',            sets: '4 sets × 15 reps', color: '#f9a8d4', target: 'Side Delts',     desc: 'Cable maintains constant tension throughout the movement, making it superior to dumbbells for lateral delt volume.' },
          { name: 'Tricep Dips / Close-Grip Bench', sets: '3 sets × 10 reps', color: '#94a3b8', target: 'Triceps',        desc: 'Compound tricep overload. Lean slightly forward on dips; use a shoulder-width grip on close-grip bench.' },
          { name: 'Overhead Tricep Extension',      sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Triceps (Long)', desc: 'Overhead position stretches the long head under load — the most important position for maximum tricep growth.' },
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
          { name: 'Deadlift',            sets: '4 sets × 5 reps',   color: '#ec4899', target: 'Posterior Chain', desc: 'The most comprehensive back and hamstring builder. Maintain a neutral spine and drive through the floor.' },
          { name: 'Pull-Ups (weighted)', sets: '4 sets × 6–8 reps', color: '#ec4899', target: 'Lats',            desc: 'Add load via belt or vest. Wide grip for maximum lat stretch; pull to chin level with elbows driving down.' },
          { name: 'Barbell Row',         sets: '3 sets × 8 reps',   color: '#f9a8d4', target: 'Upper Back',      desc: 'Hinge at the hips with a flat back and row the bar to your lower chest, driving elbows behind the body.' },
          { name: 'Cable Pullovers',     sets: '3 sets × 12 reps',  color: '#f9a8d4', target: 'Lats',            desc: 'Keep arms straight and pull from overhead to your hips. Directly loads the lat in its stretched position.' },
          { name: 'Incline DB Curl',     sets: '3 sets × 12 reps',  color: '#94a3b8', target: 'Biceps (Long)',   desc: 'The inclined position stretches the long head of the bicep, creating greater peak contraction and bicep fullness.' },
          { name: 'Face Pulls',          sets: '4 sets × 15 reps',  color: '#94a3b8', target: 'Rear Delts',      desc: 'Pull the rope to forehead level with elbows flared high. Non-negotiable for shoulder health on a high-frequency program.' },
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
          { name: 'Back Squat',          sets: '4 sets × 5 reps',  color: '#ec4899', target: 'Quads / Glutes', desc: 'Foundational lower body movement. Descend below parallel and drive through your heels with your chest up.' },
          { name: 'Leg Press',           sets: '3 sets × 10 reps', color: '#ec4899', target: 'Quads',          desc: 'Great for high quad volume without spinal loading. Low, narrow foot placement maximises quad activation.' },
          { name: 'Hack Squat',          sets: '3 sets × 12 reps', color: '#f9a8d4', target: 'Quads',          desc: 'Machine squat with no lower back stabilisation needed. Lets you safely push the quads close to failure.' },
          { name: 'Leg Extension',       sets: '3 sets × 15 reps', color: '#f9a8d4', target: 'Quads',          desc: 'Isolation finisher for the quads. Lock out fully and use a controlled 2-second negative for maximum stimulus.' },
          { name: 'Lying Leg Curl',      sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Hamstrings',     desc: 'Prone position isolates the hamstrings. Go through full range — from straight to fully curled.' },
          { name: 'Standing Calf Raise', sets: '5 sets × 15 reps', color: '#94a3b8', target: 'Gastrocnemius',  desc: 'High rep calf work with a full stretch at the bottom and a 1-second hold at the top contraction.' },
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
          { name: 'DB Shoulder Press',             sets: '4 sets × 10 reps', color: '#ec4899', target: 'Shoulders',      desc: 'Seated dumbbell pressing allows a greater range of motion and a more natural arc than the barbell version.' },
          { name: 'Incline Barbell Press',         sets: '4 sets × 8 reps',  color: '#ec4899', target: 'Upper Chest',    desc: 'Barbell allows heavier loading than dumbbells on incline. Key for progressive overload on the upper chest.' },
          { name: 'Cable Fly',                     sets: '3 sets × 15 reps', color: '#f9a8d4', target: 'Chest',          desc: 'Cable maintains constant tension, including at peak contraction where dumbbells lose tension. Squeeze hard.' },
          { name: 'Lateral Raise Drop Set',        sets: '3 sets × 12+8+6',  color: '#f9a8d4', target: 'Side Delts',     desc: 'Perform reps to near-failure, immediately reduce the weight and continue. Maximises lateral delt volume.' },
          { name: 'Rope Pushdown',                 sets: '4 sets × 15 reps', color: '#94a3b8', target: 'Triceps',        desc: 'The rope lets your hands spread at the bottom, maximising the lateral head contraction. Keep elbows fixed.' },
          { name: 'Single-Arm Overhead Extension', sets: '3 sets × 12/side', color: '#94a3b8', target: 'Triceps (Long)', desc: 'Unilateral version allows a greater ROM and identifies any left-right strength imbalances in the triceps.' },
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
          { name: 'Lat Pulldown (wide grip)', sets: '4 sets × 10 reps', color: '#ec4899', target: 'Lats',     desc: 'Wide grip emphasises the outer lats for a wider back appearance. Pull to your upper chest and hold briefly.' },
          { name: 'Chest-Supported Row',      sets: '4 sets × 10 reps', color: '#ec4899', target: 'Mid Back', desc: 'Chest pad eliminates lower back fatigue, letting you focus purely on driving the elbows back with max load.' },
          { name: 'Straight-Arm Pulldown',    sets: '3 sets × 15 reps', color: '#f9a8d4', target: 'Lats',     desc: 'Keep arms mostly straight and pull from overhead to your hips. Isolates the lats without bicep assistance.' },
          { name: 'Seated Cable Row',         sets: '3 sets × 12 reps', color: '#f9a8d4', target: 'Mid Back', desc: 'Neutral grip mid-back builder. Drive elbows straight back and hold the retracted position for 1 second.' },
          { name: 'Preacher Curl',            sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Biceps',   desc: 'Preacher pad locks the upper arm in place, completely eliminating momentum. Full isolation of the bicep.' },
          { name: 'Hammer Curl',              sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Forearms', desc: 'Builds the brachialis and brachioradialis for arm thickness visible from every angle, not just the front.' },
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
          { name: 'Romanian Deadlift',       sets: '4 sets × 6 reps',  color: '#ec4899', target: 'Hamstrings',    desc: 'The best hamstring builder. Maintain a slight knee bend and feel a deep stretch before driving the hips forward.' },
          { name: 'Hip Thrust (Barbell)',    sets: '4 sets × 10 reps', color: '#ec4899', target: 'Glutes',        desc: 'Upper back on bench, barbell across the lap. Drive hips to lockout and squeeze the glutes hard at the top.' },
          { name: 'Bulgarian Split Squat',   sets: '3 sets × 10/side', color: '#f9a8d4', target: 'Quads / Glutes', desc: 'Rear foot elevated for deep single-leg training. Best unilateral leg exercise for building muscle and balance.' },
          { name: 'Lying / Seated Leg Curl', sets: '4 sets × 12 reps', color: '#f9a8d4', target: 'Hamstrings',   desc: 'Direct hamstring isolation. Lying version emphasises the upper hamstring near the glute tie-in. Go slow.' },
          { name: 'Adductor Machine',        sets: '3 sets × 15 reps', color: '#94a3b8', target: 'Inner Thigh',  desc: 'Targets the adductors, often neglected in standard leg programmes. Important for knee stability and leg symmetry.' },
          { name: 'Seated Calf Raise',       sets: '4 sets × 15 reps', color: '#94a3b8', target: 'Soleus',       desc: 'Bent knee shifts focus to the deep soleus muscle. Use slow reps and a full stretch to maximise the stimulus.' },
        ],
      },
    ],
  },

  // ─── Full Body 3×/Week ─────────────────────────────────────────
  {
    id:          'fullbody',
    icon:        '⚡',
    title:       'Full Body 3×/Week',
    accent:      'emerald',
    daysPerWeek: 3,
    level:       'Beginner – Intermediate',
    dayPills:    ['Day 1', 'Day 2', 'Day 3'],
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
          { name: 'Back Squat',     sets: '4 sets × 6 reps', color: '#10b981', target: 'Quads / Glutes', desc: 'The foundational strength movement. Brace hard, push knees out, and squat below parallel for full glute activation.' },
          { name: 'Bench Press',    sets: '4 sets × 6 reps', color: '#10b981', target: 'Chest',          desc: 'The primary horizontal push. Build strength here before adding accessory chest work to the programme.' },
          { name: 'Bent-Over Row',  sets: '3 sets × 8 reps', color: '#6ee7b7', target: 'Upper Back',     desc: 'Hinge at the hips and row the bar to your lower chest for comprehensive back development and postural balance.' },
          { name: 'Overhead Press', sets: '3 sets × 8 reps', color: '#6ee7b7', target: 'Shoulders',      desc: 'Standing strict press builds shoulder strength and trains the core as a stabiliser. Do not lean back excessively.' },
          { name: 'Plank',          sets: '3 sets × 45 sec', color: '#94a3b8', target: 'Core',           desc: 'Anti-extension core exercise. Keep hips level and glutes squeezed; breathe steadily throughout the hold.' },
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
          { name: 'Conventional Deadlift', sets: '4 sets × 5 reps',   color: '#10b981', target: 'Posterior Chain', desc: 'Total body strength builder. Keep the bar close to your legs, brace your lats, and drive the hips forward.' },
          { name: 'Pull-Ups',              sets: '4 sets × max reps', color: '#10b981', target: 'Lats / Biceps',   desc: 'Bodyweight vertical pull. Use full range — dead hang to chin over bar. Add weight once sets of 10+ are easy.' },
          { name: 'DB Lunges',             sets: '3 sets × 10/side',  color: '#6ee7b7', target: 'Quads / Glutes', desc: 'Unilateral movement that also challenges balance and coordination. Step wide enough to keep the shin vertical.' },
          { name: 'DB Shoulder Press',     sets: '3 sets × 10 reps',  color: '#6ee7b7', target: 'Shoulders',      desc: 'Dumbbell presses allow natural wrist rotation and help correct left-right strength imbalances over time.' },
          { name: 'DB Curl',               sets: '3 sets × 12 reps',  color: '#94a3b8', target: 'Biceps',         desc: 'Classic isolation curl. Supinate your wrist as the dumbbell rises to achieve a full biceps contraction at the top.' },
          { name: 'Ab Wheel Rollout',      sets: '3 sets × 10 reps',  color: '#94a3b8', target: 'Core',           desc: 'Roll to full extension and use your core to pull back — one of the most demanding anti-extension core exercises.' },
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
          { name: 'Front Squat / Goblet Squat',      sets: '3 sets × 10 reps', color: '#10b981', target: 'Quads',      desc: 'Front-loaded squats increase quad activation and improve thoracic posture compared to back squats.' },
          { name: 'Romanian Deadlift',               sets: '3 sets × 10 reps', color: '#10b981', target: 'Hamstrings', desc: 'Hip hinge with a controlled eccentric. Always pair squat days with an RDL for balanced leg development.' },
          { name: 'DB Incline Press',                sets: '3 sets × 12 reps', color: '#6ee7b7', target: 'Upper Chest', desc: 'Accessory chest pressing at a higher rep range for hypertrophy. Focus on the stretch and squeeze.' },
          { name: 'Cable Row',                       sets: '3 sets × 12 reps', color: '#6ee7b7', target: 'Mid Back',   desc: 'Seated cable row for mid-back thickness. Retract scapulae fully at the end of every rep.' },
          { name: 'Tricep Pushdown + Curl Superset', sets: '3 sets × 12 each', color: '#94a3b8', target: 'Arms',       desc: 'Perform pushdown and immediately follow with a curl. Paired sets for efficient, high-fatigue arm training.' },
          { name: 'Hanging Leg Raise',               sets: '3 sets × 12 reps', color: '#94a3b8', target: 'Lower Abs',  desc: 'Hang from a bar and raise your legs to 90°. Avoid swinging — use a slow, deliberate tempo for maximum ab work.' },
        ],
      },
    ],
  },

  // ─── Classic Bro Split ─────────────────────────────────────────
  {
    id:          'bro',
    icon:        '🏆',
    title:       'Classic Bro Split',
    accent:      'amber',
    daysPerWeek: 5,
    level:       'All Levels',
    dayPills:    ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs'],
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
          { name: 'Flat Barbell Bench Press', sets: '4 sets × 6–8 reps', color: '#f59e0b', target: 'Mid Chest',    desc: 'The primary chest mass builder. Develop strength here first before adding isolation work to the session.' },
          { name: 'Incline DB Press',         sets: '4 sets × 10 reps',  color: '#f59e0b', target: 'Upper Chest',  desc: 'Essential for a full-looking chest. The 30° incline angle is optimal for upper pec emphasis without shoulder strain.' },
          { name: 'Cable Fly (Low-to-High)',  sets: '3 sets × 15 reps',  color: '#fcd34d', target: 'Lower Chest',  desc: 'Low cable angle targets the sternal (lower) head of the pec. Great stretch at the bottom of every rep.' },
          { name: 'Pec Deck Machine',         sets: '3 sets × 15 reps',  color: '#fcd34d', target: 'Chest',        desc: 'Fixed path makes chest isolation simple and consistent. Squeeze the pecs together hard at peak contraction.' },
          { name: 'Dips (chest variation)',   sets: '3 sets × 10 reps',  color: '#94a3b8', target: 'Lower Chest',  desc: 'Lean torso forward ~30° to shift emphasis from triceps to the lower chest. Control the eccentric carefully.' },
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
          { name: 'Deadlift',           sets: '4 sets × 5 reps',   color: '#f59e0b', target: 'Posterior Chain', desc: 'The most comprehensive back and hamstring builder. Engages the entire posterior chain from the floor to the traps.' },
          { name: 'Wide-Grip Pull-Ups', sets: '4 sets × max reps', color: '#f59e0b', target: 'Lats',            desc: 'Wider grip creates a longer moment arm on the lats, emphasising the outer back for a wider V-taper.' },
          { name: 'T-Bar Row',          sets: '3 sets × 8 reps',   color: '#fcd34d', target: 'Mid Back',        desc: 'Allows very heavy loading for back thickness. Keep your chest on the pad and drive elbows straight back.' },
          { name: 'Seated Cable Row',   sets: '3 sets × 12 reps',  color: '#fcd34d', target: 'Rhomboids',       desc: 'Controlled mid-back builder. Retract your shoulder blades fully at the end of each rep and hold 1 second.' },
          { name: 'Single-Arm DB Row',  sets: '3 sets × 12/side',  color: '#94a3b8', target: 'Lats / Mid Back', desc: 'Support on a bench for a long ROM. Think of pulling your elbow to the ceiling, not lifting the dumbbell.' },
          { name: 'Shrugs',             sets: '3 sets × 15 reps',  color: '#94a3b8', target: 'Trapezius',       desc: 'Elevate shoulders straight up — resist rolling them. Pause at the top to fully contract the upper traps.' },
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
          { name: 'Barbell Overhead Press',   sets: '4 sets × 6–8 reps', color: '#f59e0b', target: 'Anterior Delts',    desc: 'Barbell OHP allows the heaviest shoulder loading. Brace your core and avoid excessive lumbar extension.' },
          { name: 'DB Lateral Raise',         sets: '4 sets × 15 reps',  color: '#f59e0b', target: 'Lateral Delts',     desc: 'The key exercise for shoulder width. Lead with your elbows, not your wrists, and raise to ear height.' },
          { name: 'Seated DB Shoulder Press', sets: '3 sets × 10 reps',  color: '#fcd34d', target: 'Full Delts',        desc: 'Seated position removes leg drive, forcing strict deltoid work. Allows heavier loading than standing.' },
          { name: 'Cable Rear Delt Fly',      sets: '3 sets × 15 reps',  color: '#fcd34d', target: 'Rear Delts',        desc: 'Cross-body cable fly at shoulder height. Key for posterior delt development and shoulder joint balance.' },
          { name: 'Upright Row',              sets: '3 sets × 12 reps',  color: '#94a3b8', target: 'Traps / Side Delts', desc: 'Pull the bar up along your torso to chin height with elbows flared wide. Targets traps and lateral delts.' },
          { name: 'Face Pulls',               sets: '4 sets × 20 reps',  color: '#94a3b8', target: 'Rear Delts',        desc: 'Critical for shoulder health and posture. Pull the rope to your forehead with elbows high and wide.' },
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
          { name: 'Barbell Curl',              sets: '4 sets × 8–10 reps', color: '#f59e0b', target: 'Biceps',          desc: 'The classic bicep mass builder. Use shoulder-width grip and full range — dead hang to full contraction.' },
          { name: 'Close-Grip Bench Press',    sets: '4 sets × 8–10 reps', color: '#f59e0b', target: 'Triceps',         desc: 'Compound tricep movement. Grip just inside shoulder-width and keep elbows tucked tight to the torso.' },
          { name: 'Preacher Curl',             sets: '3 sets × 12 reps',   color: '#fcd34d', target: 'Biceps',          desc: 'Preacher pad locks the upper arm in place, completely eliminating cheat for pure bicep isolation.' },
          { name: 'Skull Crushers',            sets: '3 sets × 12 reps',   color: '#fcd34d', target: 'Triceps (Long)',   desc: 'Lower an EZ-bar to your forehead via elbow flexion only. Trains the long head through a long range of motion.' },
          { name: 'Hammer Curl',               sets: '3 sets × 12 reps',   color: '#94a3b8', target: 'Brachialis',      desc: 'Neutral grip targets the brachialis and forearm extensors, adding arm thickness visible from every angle.' },
          { name: 'Rope Pushdown',             sets: '3 sets × 15 reps',   color: '#94a3b8', target: 'Triceps',         desc: 'Spread the rope handles apart at the bottom for a stronger lateral head contraction. Keep elbows fixed.' },
          { name: 'Wrist Curl / Reverse Curl', sets: '2 sets × 15 reps',   color: '#64748b', target: 'Forearms',        desc: 'Direct forearm work for grip strength and balanced arm development. Often the missing link in arm training.' },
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
          { name: 'Barbell Squat',       sets: '4 sets × 6–8 reps', color: '#f59e0b', target: 'Quads / Glutes', desc: 'Full leg developer. Feet shoulder-width, squat below parallel, and drive through your whole foot on the way up.' },
          { name: 'Romanian Deadlift',   sets: '4 sets × 8 reps',   color: '#f59e0b', target: 'Hamstrings',     desc: 'Always pair squats with RDLs for balanced leg development. Strengthens the often-neglected posterior chain.' },
          { name: 'Leg Press',           sets: '3 sets × 12 reps',  color: '#fcd34d', target: 'Quads',          desc: 'Finish quad work after squats with machine pressing. A safe way to add high volume without lower back fatigue.' },
          { name: 'Leg Extension',       sets: '3 sets × 15 reps',  color: '#fcd34d', target: 'Rectus Femoris', desc: 'Terminal quad isolation. Focus on the squeeze at full extension — do not let the weight crash down.' },
          { name: 'Seated Leg Curl',     sets: '3 sets × 12 reps',  color: '#94a3b8', target: 'Hamstrings',     desc: 'Seated position places hamstrings on stretch, emphasising the upper portion near the glute tie-in.' },
          { name: 'Standing Calf Raise', sets: '5 sets × 15 reps',  color: '#94a3b8', target: 'Gastrocnemius',  desc: 'High-rep calf work is key since calves are slow-twitch dominant. Pause and stretch at the bottom each rep.' },
        ],
      },
    ],
  },

];
