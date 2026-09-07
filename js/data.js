// ============================================================
// TriTrack — program definitions
// Colors: gym = reds, content = blues, jump = greens
// Task info cards: desc (what it is) + cues (how to do it well)
// img: filename slug — drop <slug>.gif/.png/.jpg/.webp into images/exercises/
// ============================================================

export const PROGRAM_COLORS = {
  gym: '#dc2626',
  content: '#2563eb',
  jump: '#16a34a',
  daily: '#7c3aed',
  overall: '#111111',
};

// ---------- GYM (reds) ----------
const GYM_LEGS_TASKS = [
  { id: 'quarter-squat', label: 'x2 Quarter Squat', img: 'quarter-squat',
    desc: 'Heavy barbell squat to only ~1/4 depth. Overloads the exact knee/hip angles used in a jump.',
    cues: ['Go heavier than your full squat — the short range allows it', 'Brace hard, big breath in at the top, hold it through the rep', 'Descend controlled to a quarter depth, then drive up EXPLOSIVELY', 'Keep heels planted, knees tracking over toes'] },
  { id: 'fullrom-squat', label: 'x2 Full Range of Motion Squat', optional: true, img: 'full-squat',
    desc: 'Standard barbell back squat to at least parallel. Builds full-range leg strength and hip mobility.',
    cues: ['Inhale + brace at the top, exhale through the sticking point on the way up', 'Hips below parallel, chest tall', 'Control the descent 2–3s, drive up with intent', 'Lighter than quarter squat — quality depth over load'] },
  { id: 'leg-extension', label: 'x2 Leg Extension', img: 'leg-extension',
    desc: 'Machine quad isolation. Bulletproofs the knee and builds the VMO for jumping and landing.',
    cues: ['Full lockout at the top, squeeze quads 1s', 'Lower slowly (3s eccentric) — the slow negative is where the tendon benefit is', 'Don’t swing or use momentum', 'Exhale up, inhale down'] },
  { id: 'hamstring-curl', label: 'x2 Hamstring Curl', img: 'hamstring-curl',
    desc: 'Machine hamstring isolation. Hamstrings protect the knee and power hip extension in sprints/jumps.',
    cues: ['Point toes toward shins (dorsiflex) to bias hamstrings', 'Squeeze fully at the bottom of the curl', 'Slow 2–3s return — don’t let the stack slam', 'Keep hips pinned down, no arching'] },
  { id: 'leg-press', label: 'x2 Leg Press', img: 'leg-press',
    desc: 'Machine compound press. Safe way to load the legs heavy after squats.',
    cues: ['Feet shoulder-width, mid-platform', 'Lower until knees ~90°, don’t let lower back round off the pad', 'Press through whole foot, don’t slam the lockout', 'Exhale as you press'] },
  { id: 'hip-abduction', label: 'x2 Hip Abduction', img: 'hip-abduction',
    desc: 'Machine — push knees apart. Glute med strength = knee stability on one-leg jumps and landings.',
    cues: ['Sit tall, lean slightly forward to bias glutes', 'Pause 1s at the widest point', 'Control the return — resist the pads coming back', 'Steady breathing, no breath holding'] },
  { id: 'hip-adduction', label: 'x2 Hip Adduction', img: 'hip-adduction',
    desc: 'Machine — squeeze knees together. Strong adductors prevent groin strains from sprinting and bounding.',
    cues: ['Start at a comfortable stretch, don’t force range', 'Squeeze together smoothly, pause 1s', 'Slow 2s return', 'Keep torso still — no rocking'] },
  { id: 'deadlift', label: 'x2 Romanian Deadlift OR Normal Deadlift', img: 'deadlift',
    desc: 'Pick one: RDL (slight knee bend, hips back, hamstring stretch) or conventional deadlift from the floor. Posterior chain = jump power.',
    cues: ['RDL: soft knees, push hips BACK, bar slides down thighs, stop when hamstrings scream', 'Deadlift: bar over midfoot, flat back, push the floor away', 'Brace before every rep — big breath into the belly', 'Never round the lower back to get extra range'] },
  { id: 'ab-crunch', label: 'x2 Ab Crunch', optional: true, img: 'ab-crunch',
    desc: 'Weighted or bodyweight crunch. Trunk strength transfers force from legs to upper body mid-air.',
    cues: ['Curl ribs toward hips — it’s a short movement', 'Exhale hard as you crunch', 'Don’t yank your neck', 'Slow lower, keep tension'] },
  { id: 'plank-legraise', label: 'x2 Plank / Leg Raises', optional: true, img: 'plank',
    desc: 'Anti-extension core work. Pick plank holds or hanging/lying leg raises.',
    cues: ['Plank: squeeze glutes, tuck pelvis, straight line head-to-heels', 'Leg raise: lower legs slowly, don’t arch the low back', 'Breathe steadily — never hold your breath in a plank', 'Quality over time/reps'] },
];

const GYM_UPPER_TASKS = [
  { id: 'bench', label: 'x2 Bench Press OR Incline Bench', img: 'bench-press',
    desc: 'Barbell or dumbbell press, flat or incline. Main horizontal push for chest, shoulders, triceps.',
    cues: ['Shoulder blades pinched back and down, slight arch', 'Bar to mid-chest, elbows ~45° from torso', 'Inhale down, exhale as you press', 'Feet planted — drive through the floor'] },
  { id: 'chest-fly', label: 'x2 Chest Fly', img: 'chest-fly',
    desc: 'Cable or machine fly. Isolates the chest through a long stretch.',
    cues: ['Slight bend in elbows, keep it constant', 'Feel a deep stretch at the back — don’t bounce out of it', 'Squeeze hands together like hugging a barrel', 'Slow 2s return'] },
  { id: 'rear-delt', label: 'x2 Rear Delt Machine', img: 'rear-delt-fly',
    desc: 'Reverse fly machine. Rear delts balance all the pressing and keep shoulders healthy.',
    cues: ['Light weight, strict form — rear delts are small', 'Lead with your pinkies, arms wide', 'Pause 1s at full spread', 'Don’t shrug — keep traps quiet'] },
  { id: 'lateral-raise', label: 'x2 Cable Lateral Raises', img: 'lateral-raise',
    desc: 'Cable raise out to the side. Builds shoulder width and deltoid strength.',
    cues: ['Lead with the elbow, slight bend in the arm', 'Raise to shoulder height, no higher', 'Control the negative — 2s down', 'No swinging or leaning into it'] },
  { id: 'shoulder-press', label: 'x2 Shoulder Press', img: 'shoulder-press',
    desc: 'Dumbbell or machine overhead press. Overhead strength helps you reach high at the rim.',
    cues: ['Brace core, ribs down — don’t arch the back', 'Press up and slightly back, biceps by ears at top', 'Exhale as you press', 'Lower to ear level, controlled'] },
  { id: 'pull-up', label: 'x2 Pull Up', img: 'pull-up',
    desc: 'Bodyweight (or assisted/weighted) vertical pull. The king of back exercises.',
    cues: ['Dead hang start, pull shoulder blades down first', 'Chin over bar, chest toward the bar', 'Lower slowly — 2–3s negative builds the most strength', 'Use assistance band if needed rather than half reps'] },
  { id: 'chest-dips', label: 'x2 Chest Dips', optional: true, img: 'chest-dips',
    desc: 'Bodyweight dips leaning forward to bias chest.',
    cues: ['Lean torso forward ~30°, elbows flare slightly', 'Descend until shoulders reach elbow height — stop if shoulder pinches', 'Press up and squeeze chest', 'Slow and controlled, no bouncing at the bottom'] },
  { id: 'lat-pulldown', label: 'x2 Lat Pulldown', img: 'lat-pulldown',
    desc: 'Cable vertical pull. Builds lats — width and pulling strength.',
    cues: ['Grip slightly wider than shoulders', 'Pull the bar to upper chest, elbows down and back', 'Squeeze lats 1s, slow return with a full stretch', 'Don’t lean way back and heave'] },
  { id: 'seated-row', label: 'x2 Seated Row', img: 'seated-row',
    desc: 'Cable horizontal pull. Mid-back thickness, posture, pulling balance.',
    cues: ['Chest tall, slight forward reach at the start for a stretch', 'Pull handle to belly button, elbows tight', 'Squeeze shoulder blades together 1s', 'Don’t rock the torso for momentum'] },
  { id: 'preacher-curl', label: 'x2 Preacher Curl', img: 'preacher-curl',
    desc: 'Bicep curl with arms fixed on the preacher pad — no cheating possible.',
    cues: ['Armpits snug on the pad', 'Curl up without lifting elbows off the pad', 'Lower SLOW — 3s, stop just before full lockout', 'Wrists neutral, don’t curl them'] },
  { id: 'hammer-curl', label: 'x2 Hammer Curl', img: 'hammer-curl',
    desc: 'Dumbbell curl with palms facing each other. Hits brachialis + forearms.',
    cues: ['Palms face inward the whole rep', 'Elbows pinned to your sides', 'No swinging — strict up, slow down', 'Squeeze at the top'] },
  { id: 'tricep-pushdown', label: 'x2 Tricep Cable Pushdown', img: 'tricep-pushdown',
    desc: 'Cable pushdown with bar or rope. Tricep mass and lockout strength.',
    cues: ['Elbows glued to your sides', 'Push to full lockout, squeeze triceps 1s', 'Let it come up slowly to elbows at 90°', 'Chest tall, don’t hunch over the cable'] },
  { id: 'tricep-overhead', label: 'x2 Cable Tricep Overhead Extension', img: 'tricep-overhead',
    desc: 'Overhead cable extension. Trains the long head of the tricep through a deep stretch.',
    cues: ['Face away from the cable, arms overhead', 'Let hands drop behind your head for the stretch', 'Extend to lockout, keep elbows narrow', 'Slow eccentric — the stretch is the point'] },
  { id: 'neck-curl', label: 'x2 Neck Curl', optional: true, img: 'neck-curl',
    desc: 'Lying neck flexion (plate on forehead or bodyweight). Builds neck strength safely.',
    cues: ['Start LIGHT — the neck adapts slowly', 'Chin to chest, slow and smooth', 'Full control both directions, never jerk', 'Stop if anything feels sharp'] },
  { id: 'shrugs', label: 'x2 Shrugs', optional: true, img: 'shrugs',
    desc: 'Dumbbell or barbell shrugs for the traps.',
    cues: ['Straight up toward the ears — don’t roll the shoulders', 'Pause 1s at the top', 'Slow 2s down and get a stretch at the bottom', 'No bending the elbows to cheat'] },
  { id: 'ab-crunch-u', label: 'x2 Ab Crunch', optional: true, img: 'ab-crunch',
    desc: 'Weighted or bodyweight crunch. Trunk strength transfers force from legs to upper body mid-air.',
    cues: ['Curl ribs toward hips — short movement', 'Exhale hard as you crunch', 'Don’t yank your neck', 'Slow lower, keep tension'] },
  { id: 'plank-legraise-u', label: 'x2 Plank / Leg Raise', optional: true, img: 'plank',
    desc: 'Anti-extension core work. Pick plank holds or hanging/lying leg raises.',
    cues: ['Plank: squeeze glutes, tuck pelvis, straight line', 'Leg raise: lower slowly, don’t arch the low back', 'Breathe steadily — never hold your breath', 'Quality over time/reps'] },
];

const GYM_REST_TASKS = [
  { id: 'rest-day', label: 'Rest day — recover on purpose', img: 'rest-day',
    desc: 'Rest IS training. Muscles and tendons rebuild today so you jump higher tomorrow.',
    cues: ['Sleep 8+ hours tonight — that’s where growth happens', 'Eat enough protein (~1.6–2.2g per kg bodyweight)', 'Light walking is great; hard training is not', 'Hydrate and let the legs feel fresh again'] },
];

// ---------- JUMPING (greens) ----------
const PLYO1_TASKS = [
  { id: 'depth-jumps', label: '4x3 Depth Jumps', img: 'depth-jump',
    desc: 'Step off a box (~40–60cm), land, and instantly explode into a max vertical jump. The premier reactive-strength drill.',
    cues: ['STEP off, don’t jump off the box', 'Ground contact as SHORT as possible — think "hot floor"', 'Jump for max height every rep, arms swing hard', 'Full rest between sets (2–3 min) — this is quality work, not cardio'] },
  { id: 'max-vert-jumps', label: '5x2 Max Vert Jumps', optional: true, img: 'max-vert-jump',
    desc: 'Standing counter-movement jumps at 100% intent. Pure expression of power.',
    cues: ['Every single rep at MAX effort — no lazy jumps', 'Big arm swing down then violently up', 'Quick dip, don’t sink slowly', 'Stick the landing softly, reset fully between reps'] },
  { id: 'broad-jumps', label: '4x3 Broad Jumps', img: 'broad-jump',
    desc: 'Standing two-foot jump for max horizontal distance. Builds hip extension power.',
    cues: ['Swing arms back, hinge hips, then launch forward-and-up (~45°)', 'Full hip extension in the air — body straightens like a spring', 'Land soft in a quarter squat, stick it', 'Measure occasionally — distance should climb over weeks'] },
  { id: 'tuck-jumps', label: '3x5 Tuck Jumps', img: 'tuck-jump',
    desc: 'Jump vertically and drive both knees to your chest, land, repeat. Fast hip flexors + reactive bounce.',
    cues: ['Knees UP to chest, not chest down to knees', 'Minimal ground time between reps', 'Land on the balls of the feet, stay tall', 'Stay springy — if you get slow and heavy, stop the set'] },
  { id: 'pogo-jumps-1', label: '3x20 Pogo Jumps', img: 'pogo-jump',
    desc: 'Straight-leg ankle bounces. Trains the calves and achilles like stiff springs.',
    cues: ['Knees nearly locked — all the bounce comes from the ankles', 'Ground contact as short as possible', 'Stay tall, bounce off the balls of the feet', 'Think "stiff spring", not "soft squat"'] },
  { id: 'sprints', label: '4x20m Sprints', optional: true, img: 'sprint',
    desc: 'Max-effort 20 metre sprints. Speed is the engine of a running jump.',
    cues: ['Full warm-up first — build up with 2 easy strides', 'Drive hard for the first 10m, low body angle', 'Run tall through the finish, relax the face and hands', 'Walk back fully rested between reps (90s+)'] },
  { id: 'hill-sprints-1', label: '6x10m Hill Sprints', optional: true, img: 'hill-sprint',
    desc: 'Short uphill sprints. The incline forces powerful knee drive with less impact.',
    cues: ['Punch the knees up and forward', 'Powerful arm drive — cheek to cheek pocket', 'Stay on the balls of your feet', 'Walk down = your rest, don’t rush the next rep'] },
];

const PLYO2_TASKS = [
  { id: 'bound-jumps', label: '3x20m Bound Jumps', img: 'bound-jump',
    desc: 'Exaggerated running strides — leap from one leg to the other, covering max distance each bound.',
    cues: ['Big knee drive on the swing leg, hang in the air', 'Push the ground away behind you with the stance leg', 'Land mid-foot and flow straight into the next bound', 'Smooth rhythm over frantic speed'] },
  { id: 'single-leg-hops', label: '3x5 Single Leg Hops (each leg)', img: 'single-leg-hop',
    desc: 'Consecutive max hops on one leg. Directly builds single-leg (off-1) jump power.',
    cues: ['Arms swing hard on every hop', 'Land where you can bounce again — control > distance at first', 'Keep the knee tracking straight, don’t let it cave in', 'Do both legs — weak side gets the same work'] },
  { id: 'lateral-bounds', label: '3x5 Lateral Bound Jumps (each way)', img: 'lateral-bound',
    desc: 'Sideways single-leg bounds (skater jumps). Builds the glute med and lateral stability jumping needs.',
    cues: ['Push off the outside leg, land on the opposite leg', 'Stick each landing 1s before the next bound', 'Stay low and athletic, chest up', 'Knee stays over the foot on landing — no collapse inward'] },
  { id: 'depth-drops', label: '3x5 Depth Drops', img: 'depth-drop',
    desc: 'Step off a box and STICK the landing (no jump). Teaches the legs to absorb big forces safely.',
    cues: ['Step off, land in a quarter squat and freeze', 'Silent landings — noise means poor absorption', 'Knees over toes, chest up, no wobble for 2s', 'This earns you higher boxes for depth jumps later'] },
  { id: 'pogo-jumps-2', label: '3x20 Pogo Jumps', img: 'pogo-jump',
    desc: 'Straight-leg ankle bounces. Trains the calves and achilles like stiff springs.',
    cues: ['Knees nearly locked — bounce from the ankles', 'Ground contact as short as possible', 'Stay tall, on the balls of the feet', 'Think "stiff spring", not "soft squat"'] },
  { id: 'hill-sprints-2', label: '4x15m Hill Sprints', optional: true, img: 'hill-sprint',
    desc: 'Short uphill sprints. The incline forces powerful knee drive with less impact.',
    cues: ['Punch the knees up and forward', 'Powerful arm drive — cheek to cheek pocket', 'Stay on the balls of your feet', 'Walk down = your rest'] },
];

const ISO_TASKS = [
  { id: 'split-squat-iso', label: '3x30s Split Squat Iso', img: 'split-squat-iso',
    desc: 'Hold the bottom of a split squat (lunge) position. Builds tendon strength at the exact angles you jump from.',
    cues: ['Back knee hovers 2–5cm off the floor', 'Front shin vertical, 90° at the front knee', 'Embrace the slow burn — that’s the tendon adapting', 'Breathe slow and controlled, don’t hold your breath'] },
  { id: 'spanish-squat-iso', label: '3x45s Spanish Squat Iso', img: 'spanish-squat-iso',
    desc: 'Squat hold with a band looped behind the knees anchored in front of you. Lets you sit deep with a vertical shin — maximum quad/patellar-tendon load, minimal knee stress.',
    cues: ['Lean back INTO the band — trust it', 'Sit to ~90° at the knees, torso upright', 'Slow burn in the quads is the goal — hold through it', 'Breathing slow and controlled the entire 45s'] },
  { id: 'straight-calf-iso', label: '3x30s Straight Leg Calf Raise Iso', img: 'straight-calf-iso',
    desc: 'Hold the top of a calf raise with straight knees. Loads the gastrocnemius and achilles isometrically.',
    cues: ['Rise to the very top of your tiptoes and HOLD there', 'Knees fully straight — this targets the upper calf', 'Don’t let the heels creep down as you fatigue', 'Steady breathing, weight over big toes'] },
  { id: 'bent-calf-iso', label: '3x30s Bent Knee Calf Iso', img: 'bent-calf-iso',
    desc: 'Calf raise hold with knees bent ~30–45°. Shifts the load to the soleus — the deep calf muscle that handles landings.',
    cues: ['Bend the knees and keep them bent the whole hold', 'Up on the balls of the feet, hold the top', 'The burn sits deeper/lower in the calf — that’s correct', 'Slow controlled breathing'] },
  { id: 'ham-bridge-hold', label: '3x30s Hamstring Bridge Hold', img: 'hamstring-bridge',
    desc: 'Glute bridge with feet far out so the hamstrings do the holding.',
    cues: ['Heels far from your butt, knees ~120°', 'Drive hips up, squeeze hamstrings and glutes', 'Hips stay level and high the whole 30s', 'If a hamstring cramps, walk feet slightly closer'] },
  { id: 'copenhagen-plank', label: '3x20s Copenhagen Plank (each side)', img: 'copenhagen-plank',
    desc: 'Side plank with top foot on a bench, bottom leg free. Elite groin/adductor strength — injury armor for bounding.',
    cues: ['Top leg on the bench, body in a straight line', 'Lift the hips by squeezing the top inner thigh', 'Start with knee on the bench (easier) if 20s is too hard', 'Both sides — steady breathing, no sagging'] },
  { id: 'tib-raises', label: '3x20 Tibialis Raises', img: 'tibialis-raise',
    desc: 'Lean back on a wall, lift the toes toward the shins. Shin muscle strength = shin-splint prevention + landing control.',
    cues: ['Heels ~30cm from the wall, lean back on it', 'Pull toes UP as high as they go, squeeze 1s', 'Lower slow, full range every rep', 'The burn on the shin is exactly the point'] },
];

const JUMP_SESSION_TASKS = [
  { id: 'off1-max', label: 'Off 1 Foot — Max Approach (L+R, 1-2 jumps)', img: 'off1-max-approach',
    desc: 'Full-speed approach, plant one foot and jump AS HIGH AS POSSIBLE — no ball. Drive the free knee up hard and reach one arm as high as you can.',
    cues: ['Accelerate through the approach — speed converts to height', 'Penultimate step long and low, plant foot pointing at the target', 'Punch the free knee UP violently', 'Reach the arm to max height — try to touch as high on the board/rim as possible', 'Do BOTH takeoff legs, 1–2 max-effort jumps each'] },
  { id: 'off1-dunk', label: 'Off 1 Foot — Dunk (L+R, 1-2 jumps)', img: 'off1-dunk',
    desc: 'Same as the max approach but now with a ball — attack the rim and dunk (or attempt) off one foot.',
    cues: ['Same approach speed as the no-ball jump — don’t slow down for the ball', 'Ball secure in one or both hands through takeoff', 'Knee drive still comes first — the dunk follows the jump', 'Both sides, 1–2 attempts each, full rest between'] },
  { id: 'off2-max', label: 'Off 2 Feet — Max Approach (1-2 jumps)', img: 'off2-max-approach',
    desc: 'Run at full speed, plant both feet, and jump for max height — no ball. Goal: get your arm as high as possible, e.g. try to get your ELBOW to the rim.',
    cues: ['Full-speed run-up — last two steps go quick-quick (plant-plant)', 'Sink into both legs briefly, arms swing back then explode up', 'Convert forward speed into vertical — jump UP, not forward', 'Reach max height with the arm — elbow-to-rim is the benchmark'] },
  { id: 'off2-dunk', label: 'Off 2 Feet — Dunk (1-2 jumps)', img: 'off2-dunk',
    desc: 'Same two-foot max approach but finishing with a dunk.',
    cues: ['Identical run-up and double plant as the max approach', 'Ball in both hands as you load the jump', 'Explode up and throw it down', '1–2 max attempts, rest fully — quality over volume'] },
  { id: 'off2-onestep', label: 'Off 2 Feet — 1 Step Approach (1-2 jumps)', img: 'off2-one-step',
    desc: 'From a standing position with knees bent ~45°, take ONE step and jump as high as possible. With or without ball. Builds jump power with minimal momentum.',
    cues: ['Start standing, knees pre-bent ~45°', 'One aggressive step, plant both feet', 'Massive arm swing — down then up hard', 'Max height every rep, 1–2 jumps'] },
  { id: 'baseline-reverse', label: 'Baseline Reverse Off 2 Feet (1-2 jumps)', img: 'baseline-reverse',
    desc: 'Sprint along the baseline at full speed, plant off two feet, convert the forward force upward while rotating ~90° — from facing the rim to facing AWAY — and grab the rim (or dunk reverse). With or without ball.',
    cues: ['Run the baseline as fast as possible', 'Driving leg converts forward force UPWARD', 'Rotate 90° in the air — takeoff facing the rim, finish facing away', 'Grab the rim / finish reverse — commit to the rotation', '1–2 attempts, full recovery between'] },
];

const STRETCH_TASKS = [
  { id: 'easy-walk', label: '5–10min Easy Walk', img: 'easy-walk',
    desc: 'Gentle walk to raise blood flow before stretching.',
    cues: ['Truly easy pace — this is a warm-up, not a workout', 'Relaxed breathing through the nose', 'Swing the arms naturally'] },
  { id: 'ankle-rocks', label: '2x10 Knee-to-Wall Ankle Rocks', img: 'ankle-rocks',
    desc: 'Half-kneel facing a wall, rock the front knee over the toes to touch the wall. Ankle mobility = deeper, safer jump loading.',
    cues: ['Heel stays DOWN — that’s the whole exercise', 'Knee travels straight over the middle toes', 'Rock in and out smoothly, 10 per side', 'Inch the foot back over weeks as it improves'] },
  { id: 'calf-stretch-wall', label: '2x30s Calf Stretch (wall)', img: 'calf-stretch-wall',
    desc: 'Straight-knee calf stretch against a wall — targets the gastrocnemius.',
    cues: ['Back leg straight, heel pressed into the floor', 'Lean into the wall until you feel the upper calf', 'Relax into it — exhale long and slow', 'No bouncing'] },
  { id: 'soleus-stretch', label: '2x30s Bent-Knee Soleus Stretch', img: 'soleus-stretch',
    desc: 'Same wall position but back knee bent — shifts the stretch to the deep soleus.',
    cues: ['Bend the back knee while keeping the heel down', 'Stretch moves lower/deeper in the calf — correct', 'Slow breathing, sink a little more each exhale'] },
  { id: 'couch-stretch', label: '2x45s Couch Stretch', img: 'couch-stretch',
    desc: 'Rear foot up on a couch/wall, front foot forward — deep hip flexor + quad stretch.',
    cues: ['Squeeze the glute of the back leg — this protects the low back', 'Stay tall, don’t arch the lower back', 'It’s intense — breathe slow, exhale into it', '45s each side'] },
  { id: 'hip-9090', label: '2x8 90/90 Hip Switch', img: 'ninety-ninety',
    desc: 'Seated with both knees at 90°, rotate them side to side. Internal + external hip rotation.',
    cues: ['Sit tall through the switch, chest up', 'Move slow — no flopping', 'Keep feet on the floor as knees swivel', '8 controlled switches per set'] },
  { id: 'pigeon-hold', label: '2x20s Pigeon Hold', img: 'pigeon-pose',
    desc: 'Front shin on the ground across your body, back leg extended. Deep glute stretch.',
    cues: ['Square the hips — don’t collapse to one side', 'Fold forward over the front shin to deepen', 'Long slow exhales, let the glute release', 'Both sides'] },
  { id: 'deep-squat-hold', label: '2x45s Deep Squat Hold', img: 'deep-squat-hold',
    desc: 'Sit in the deepest squat you can, heels down. Restores full squat mobility.',
    cues: ['Heels flat — hold something for balance if needed', 'Push knees out with the elbows, chest tall', 'Relax at the bottom, breathe into the belly', 'Shift gently side to side if you like'] },
  { id: 'supine-hamstring', label: '2x30s Supine Hamstring Stretch', img: 'supine-hamstring',
    desc: 'Lying on your back, one leg up, pull it toward you (hands or strap).',
    cues: ['Keep the down leg flat on the floor', 'Leg straight-ish — a soft knee is fine', 'Pull to a strong stretch, not pain', 'Exhale and let it lengthen'] },
  { id: 'leg-swings', label: '2x10 Active Leg Swings', img: 'leg-swings',
    desc: 'Standing dynamic swings, forward/back per leg. Active mobility for the hips.',
    cues: ['Hold a wall, swing the leg like a pendulum', 'Height comes from momentum, not forcing', 'Keep the torso tall and still', '10 swings each leg'] },
  { id: 'frog-stretch', label: '2x45s Frog Stretch', img: 'frog-stretch',
    desc: 'On all fours, knees wide, rock back. Deep adductor/groin stretch.',
    cues: ['Knees wide, ankles in line with knees', 'Rock the hips back slowly toward the heels', 'Stop at a strong stretch and breathe there', 'Never force this one — ease in'] },
  { id: 'side-lunges', label: '2x6 Side Lunging', img: 'side-lunge',
    desc: 'Lunge side to side, sitting into one hip while the other leg stays straight.',
    cues: ['Straight leg’s toes point up or forward', 'Sit back into the hip, chest up', 'Move between sides slow and controlled', '6 per side'] },
  { id: 'figure4', label: '2x30s Figure-4 Stretch', img: 'figure-four',
    desc: 'On your back, ankle over the opposite knee, pull the legs in. Glute/piriformis stretch.',
    cues: ['Ankle (not foot) across the opposite thigh', 'Pull the bottom thigh toward your chest', 'Push the crossed knee gently away to deepen', 'Head relaxed on the floor, slow breaths'] },
  { id: 'childs-pose', label: '2x60s Child’s Pose', img: 'childs-pose',
    desc: 'Kneel, sit back on the heels, arms stretched forward. Full-body decompression to finish.',
    cues: ['Knees wide, big toes together', 'Reach the fingertips far forward', 'Melt the chest toward the floor', 'Slowest breathing of the whole session — downshift'] },
  { id: 'jump-rope', label: '180s Light Jump Rope', optional: true, img: 'jump-rope',
    desc: 'Easy skipping for ankle stiffness and coordination.',
    cues: ['Low bounces off the balls of the feet', 'Relaxed shoulders, wrists do the work', 'Light and springy — conversational effort'] },
];

// ---------- CONTENT (blues) — weekly production quotas ----------
const mkContentTask = (id, label, target, desc, cues) => [
  { id, label, type: 'count', target, img: id, desc, cues },
];

// ---------- DAILY (purples) — every-day habits ----------
const DAILY_TASKS = [
  { id: 'calorie-tracking', label: 'Calorie Tracking', img: 'calorie-tracking',
    desc: 'Log everything you eat today. What gets measured gets managed — this is how the gym and jump work actually shows up.',
    cues: ['Log meals AS you eat them, not from memory at night', 'Hit your protein target first, calories second', 'Estimate honestly when eating out — a rough log beats no log', 'Check the day’s total before your last meal so you can adjust'] },
  { id: 'sr', label: 'SR', img: 'retention',
    desc: 'Daily retention discipline. Check it off each night you held the line — the streak is the win.',
    cues: ['Urges come in waves and pass in 10–15 minutes — walk, shower, or train through them', 'Redirect the energy: it’s fuel for workouts, jumps, and content', 'Phone out of the bed, sleep at a set time — late-night scrolling is the main trigger', 'A slip is one day, not the end — reset and continue the next morning'] },
  { id: 'cold-30s', label: '30s Cold Shower', img: 'cold-shower',
    desc: 'Finish your shower with 30 seconds fully cold. Daily rep of doing the hard thing on purpose.',
    cues: ['Turn it all the way cold — shoulders and head under, no easing in', 'Slow long exhales; don’t gasp or hyperventilate', 'Count the 30 seconds out loud or in your head', 'The dread before is the exercise — the water is the easy part'] },
  { id: 'mc-face', label: 'M&C Face', img: 'face-care',
    desc: 'Moisturize and clean face — daily skincare basics.',
    cues: ['Cleanse first, then moisturize while skin is still slightly damp', 'Lukewarm water, not hot — hot strips the skin', 'Gentle pressure; don’t scrub', 'Consistency beats fancy products'] },
  { id: 'sdrm-face', label: 'S+DRM', img: 'dermaroll',
    desc: 'Shave face + dermaroll and minoxidil for hair.',
    cues: ['Shave with the grain on clean, warm skin', 'Disinfect the dermaroller with alcohol before AND after every use', 'Never roll over irritated or broken skin — skip a day if it’s red', 'Apply minoxidil to a dry scalp and wash hands after'] },
  { id: 'supps', label: 'Supps', img: 'supplements',
    desc: 'Daily supplements: Ashwagandha, Creatine, Omega-3s.',
    cues: ['Creatine: 5g every day, timing doesn’t matter — consistency does', 'Omega-3s with a meal containing fat for absorption', 'Ashwagandha is commonly taken in the evening', 'Pair with an existing habit (same time as a meal) so you never forget'] },
  { id: 'water-3', label: '3 Glasses Water (AM)', img: 'water',
    desc: 'Drink 3 glasses of water in the morning, before anything else.',
    cues: ['Fill a bottle/glasses the night before so it’s zero-effort', 'First glass immediately on waking', 'All 3 down before your first coffee or food', 'You’re rehydrating from 8 hours of nothing — this is the easiest win of the day'] },
  { id: 'lmtrain', label: 'LMTrain', img: 'jawline-training',
    desc: 'Eye and jawline training: chin tucks, neck curls, UUDD, eyebrow pull squint, masseter chewing.',
    cues: ['Chin tucks: pull the chin straight back, hold 3s each', 'Neck curls: slow and controlled, no jerking', 'UUDD + eyebrow pull squint: deliberate reps, feel the muscles work', 'Masseter chewing: even reps on BOTH sides to stay symmetrical', 'Stop anything that causes jaw pain or clicking'] },
  { id: 'read-5', label: 'Read 5 Pages', img: 'reading',
    desc: 'Read a minimum of 5 pages at night — the floor is low on purpose.',
    cues: ['Physical book or e-reader in bed instead of the phone', '5 pages is the minimum, not the target — momentum usually carries you further', 'Same time each night so it glues to your sleep routine', 'Keep the book on your pillow so you can’t skip it'] },
];

// ---------- SUBCLASSES ----------
export const PROGRAMS = {
  gym: {
    id: 'gym', name: 'Gym', color: PROGRAM_COLORS.gym,
    subclasses: {
      legs:  { id: 'legs',  name: 'Legs', short: 'Legs',       color: '#991b1b', tasks: GYM_LEGS_TASKS },
      upper: { id: 'upper', name: 'Upper Body', short: 'Upper',  color: '#ef4444', tasks: GYM_UPPER_TASKS },
      rest:  { id: 'rest',  name: 'Rest', short: 'Rest',        color: '#fca5a5', tasks: GYM_REST_TASKS },
    },
  },
  content: {
    id: 'content', name: 'Content', color: PROGRAM_COLORS.content,
    subclasses: {
      ideas:     { id: 'ideas',     name: 'Ideas', short: 'Ideas',     color: '#1e40af', tasks: mkContentTask('ideas', 'Create 10 new video ideas', 10,
        'Brainstorm session — 10 completely new video ideas, written down.',
        ['Quantity first, judge later — bad ideas lead to good ones', 'Steal formats, not content: what’s working in your niche this week?', 'Write each idea as a hook/title, not a vague topic', 'Tap + each time you lock in an idea']) },
      scripting: { id: 'scripting', name: 'Scripting', short: 'Script', color: '#1d4ed8', tasks: mkContentTask('scripting', 'Write 8 new scripts', 8,
        'Turn this week’s ideas into 8 shootable scripts.',
        ['First 2 seconds = the hook — write that line first', 'Write like you talk; read it out loud once', 'One idea per video — cut everything that isn’t it', 'Tap + for each finished script']) },
      filming:   { id: 'filming',   name: 'Filming', short: 'Film',   color: '#3b82f6', tasks: mkContentTask('filming', 'Film 8 videos', 8,
        'Batch-film all 8 scripted videos in one session.',
        ['Check the boring stuff first: framing, focus, mic, lighting', 'Multiple takes of the hook — it’s the highest-leverage line', 'Keep energy 20% higher than feels natural on camera', 'Tap + for each video fully filmed']) },
      editing:   { id: 'editing',   name: 'Editing', short: 'Edit',   color: '#2563eb', tasks: mkContentTask('editing', 'Edit 8 videos', 8,
        'Edit all 8 filmed videos to done.',
        ['Cut the first frame of dead air — start mid-motion', 'Trim every pause; pace wins on short-form', 'Captions + sound design before fancy effects', 'Tap + for each fully edited video']) },
      posting:   { id: 'posting',   name: 'Posting', short: 'Post',   color: '#60a5fa', tasks: mkContentTask('posting', '8 videos fully edited & ready to post', 8,
        'Final check: 8 completely new videos fully edited, exported, and queued/ready for posting.',
        ['Watch each once end-to-end as a viewer would', 'Title/caption/hashtags written and attached', 'Export settings correct for the platform', 'Tap + for each video that is 100% ready']) },
    },
  },
  daily: {
    id: 'daily', name: 'Daily', color: PROGRAM_COLORS.daily,
    subclasses: {
      habits: { id: 'habits', name: 'Daily Habits', short: 'Daily', color: '#7c3aed', tasks: DAILY_TASKS },
    },
  },
  jump: {
    id: 'jump', name: 'Jumping', color: PROGRAM_COLORS.jump,
    subclasses: {
      plyo1:   { id: 'plyo1',   name: 'Plyos Day 1', short: 'Plyo 1',  color: '#166534', tasks: PLYO1_TASKS },
      plyo2:   { id: 'plyo2',   name: 'Plyos Day 2', short: 'Plyo 2',  color: '#15803d', tasks: PLYO2_TASKS },
      iso:     { id: 'iso',     name: 'Isometrics', short: 'Isos',   color: '#16a34a', tasks: ISO_TASKS },
      session: { id: 'session', name: 'Jump Session', short: 'Jumps', color: '#059669', tasks: JUMP_SESSION_TASKS },
      stretch: { id: 'stretch', name: 'Stretching', short: 'Stretch',   color: '#4ade80', tasks: STRETCH_TASKS },
    },
  },
};

// ---------- WEEKLY SCHEDULE ----------
// day index: 0=Sunday ... 6=Saturday (JS Date.getDay())
export const SCHEDULE = {
  1: ['gym.legs',  'content.editing',   'jump.plyo1',   'daily.habits'], // Monday
  2: ['gym.upper', 'content.posting',   'jump.iso',     'daily.habits'], // Tuesday
  3: ['gym.rest',  'content.ideas',     'jump.session', 'daily.habits'], // Wednesday
  4: ['gym.legs',  'content.scripting', 'jump.plyo2',   'daily.habits'], // Thursday
  5: ['gym.upper', 'content.filming',   'daily.habits'],                 // Friday
  6: ['gym.rest',  'jump.stretch',      'daily.habits'],                 // Saturday
  0: ['gym.upper', 'daily.habits'],                                      // Sunday
};

export function getSubclass(ref) {
  const [prog, sub] = ref.split('.');
  return { program: PROGRAMS[prog], subclass: PROGRAMS[prog].subclasses[sub], ref };
}

export function scheduledFor(date) {
  return (SCHEDULE[date.getDay()] || []).map(getSubclass);
}
