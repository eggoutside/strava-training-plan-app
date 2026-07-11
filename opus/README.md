# 🦵 ACL Comeback — Adaptive Training Plan

A self-contained web app that builds a personalized, **adaptive** ACL-recovery training plan
for the rest of the month, lets you log how each workout felt, and adjusts the remaining plan
based on your feedback — explaining every change.

Personal details (surgery date, graft, restrictions, goal, plan window, history insights)
live in `../profile.js`, which is gitignored. Copy `../profile.example.js` to get started.

## Run it

It's a single file (plus the shared profile) with no dependencies or build step.

**Option A — double-click:** open `index.html` in any modern browser.

**Option B — local server** (nicer for reloads):

```bash
cd opus
python3 -m http.server 8791
# then open http://localhost:8791/index.html
```

Your logs are saved in the browser (`localStorage`) — nothing leaves your machine.
Use **Export data (JSON)** to back up, **Reset all logs** to start over.

## What it does

1. **Generates a plan** for the plan window set in your profile. A weekly rhythm layers
   3 strength sessions onto the cycling you already do, plus stability, mobility, and rest:
   - **Strength A** — Quad & single-leg (quad sets, TKEs, Bulgarian splits, leg press, VMO extension…)
   - **Strength B** — Posterior chain & hips (RDL, hip thrust, step-ups, single-leg RDL, band walks…)
   - **Stability/Mobility C** — Spanish squats, wall sits, single-leg balance, step-downs, ROM work
   - Aerobic rides, SUP/swim active recovery, long weekend ride/hike, rest days
   - Every leg exercise is **unilateral or logged per-side** to measure and close the L/R gap.

2. **Logs how each workout felt** with structured inputs: RPE/difficulty, knee confidence,
   pain during, pain after/next-day, swelling, **quad activation quality**, **left-vs-right
   symmetry**, range of motion, and free-text notes.

3. **Adapts the remaining plan** and shows the reasoning:
   - Clean, easy, pain-free sessions → **progress** loads (more reps/sets).
   - Elevated pain or swelling → **deload** the next strength day (isometrics + mobility) and
     back off the load level.
   - Weak quad activation → adds **extra activation volume** until the left fires reliably.
   - "Left feels weaker" → gives the **left an extra set and puts it first**; the right matches
     the left's quality. Two even sessions → emphasis is removed (gap closing).
   - Low confidence → leans into **balance/tempo** work; high confidence is celebrated.
   - Trends are charted (confidence, pain, quad activation, symmetry).

## Customizing

Everything else lives in `index.html`. Key knobs near the top of the `<script>`:

- `../profile.js` — surgery date, plan window, graft type, history insights.
- `EX` — the exercise library (names, sets/reps, cues, categories).
- `SESSIONS` / `WEEK_PATTERN` — session contents and the weekly schedule.
- `computeModifiers()` / `doseFor()` / `generateReasoning()` — the adaptive engine and its rules.

## Not medical advice

This is a training aid built from your own data, not a substitute for your surgeon or PT.
Stop and check in with them for sharp pain, giving-way, locking, or persistent swelling.
