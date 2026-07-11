/**
 * Left Knee Trust — ACL recovery training plan (self-contained)
 * Personal details come from ../profile.js (see ../profile.example.js).
 */

const STORAGE_KEY = "left-knee-trust-v1";
const P = window.PROFILE;
function parseYmd(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
const ACL_DATE = parseYmd(P.surgeryDate);
const PLAN_START = parseYmd(P.planStart);
const PLAN_END = parseYmd(P.planEnd);

const PROFILE = {
  surgeryDate: P.surgeryDate,
  graft: P.graft,
  weeksPostOp: weeksBetween(ACL_DATE, PLAN_START),
  cleared: P.clearance,
  restrictions: P.restrictions,
  goals: P.goal,
};

/** Base exercise library — doses can be scaled by adaptation */
const EX = {
  // Quad / NM activation
  quadSet: {
    name: "Quad sets (left bias)",
    dose: "3 × 12 · 5s hold",
    cue: "Press knee into towel; feel VMO fire. Left gets an extra set if laggy.",
    tags: ["quad", "activation"],
  },
  tke: {
    name: "Terminal knee extension (band)",
    dose: "3 × 15 / side",
    cue: "Lock out gently without hyperextending. Prioritize left quality over speed.",
    tags: ["quad", "activation"],
  },
  saq: {
    name: "Straight-leg raise (L emphasis)",
    dose: "3 × 10 / side · pause at top",
    cue: "No lag: quads locked before the leg leaves the floor.",
    tags: ["quad", "activation"],
  },
  spanishSquat: {
    name: "Spanish squat / wall sit (band or wall)",
    dose: "3 × 30–40s",
    cue: "Sit into angle where quads burn without knee pain. Equal weight L/R.",
    tags: ["quad", "strength"],
  },
  // Unilateral strength
  splitSquat: {
    name: "Rear-foot elevated split squat",
    dose: "3 × 8 / side",
    cue: "Start left first. Vertical shin, light torso lean. Stop if sharp pain.",
    tags: ["strength", "unilateral"],
  },
  stepUp: {
    name: "Step-ups (box ~knee height or lower)",
    dose: "3 × 8 / side",
    cue: "Drive through whole foot; don’t push off trailing leg. Left first.",
    tags: ["strength", "unilateral", "quad"],
  },
  lateralStepDown: {
    name: "Lateral step-downs",
    dose: "3 × 8 / side",
    cue: "Slow eccentric (3s). Knee tracks over 2nd toe. Low box if confidence low.",
    tags: ["strength", "stability", "unilateral"],
  },
  rdl: {
    name: "Single-leg RDL (bodyweight or light DB)",
    dose: "3 × 8 / side",
    cue: "Hinge, soft knee, hips square. Builds posterior chain + balance.",
    tags: ["strength", "unilateral", "stability"],
  },
  bridge: {
    name: "Single-leg glute bridge",
    dose: "3 × 10 / side",
    cue: "Pelvis level. Left should match right height and control.",
    tags: ["strength", "unilateral"],
  },
  calfRaise: {
    name: "Single-leg calf raise",
    dose: "3 × 12 / side",
    cue: "Full ROM; hold 1s at top. Often sidelined post-ACL — restore it.",
    tags: ["strength", "unilateral"],
  },
  // Bilateral strength (lighter / accessory)
  squat: {
    name: "Goblet squat",
    dose: "3 × 10",
    cue: "Even foot pressure. Film once/week if you can — watch for left shift.",
    tags: ["strength"],
  },
  hipThrust: {
    name: "Hip thrust / glute bridge (bilateral)",
    dose: "3 × 12",
    cue: "Posterior chain for knee-friendly power. Soft landings later.",
    tags: ["strength"],
  },
  // Stability
  slBalance: {
    name: "Single-leg balance (eyes open → soft close)",
    dose: "3 × 30–45s / side",
    cue: "Slight knee bend. Progress: head turns, then soft surface.",
    tags: ["stability"],
  },
  yBalance: {
    name: "Y-balance / star reach (controlled)",
    dose: "2 × 5 reaches / direction / side",
    cue: "No pivoting plant foot. Compare reach quality L vs R.",
    tags: ["stability"],
  },
  sidePlank: {
    name: "Side plank (hips stacked)",
    dose: "3 × 25–35s / side",
    cue: "Lateral hip strength supports knee tracking.",
    tags: ["stability"],
  },
  clams: {
    name: "Side-lying clamshells / monster walks",
    dose: "3 × 12 / side or 2 × 20 steps",
    cue: "Band above knees; keep pelvis quiet.",
    tags: ["stability"],
  },
  // Mobility
  hipFlexor: {
    name: "Half-kneeling hip flexor stretch",
    dose: "2 × 45s / side",
    cue: "Posterior pelvic tilt — don’t crank the lumbar spine.",
    tags: ["mobility"],
  },
  calfMob: {
    name: "Knee-to-wall ankle mobility",
    dose: "2 × 10 / side",
    cue: "Heel stays down. Ankle DF frees the knee.",
    tags: ["mobility"],
  },
  hamstring: {
    name: "Hamstring floss / gentle stretch",
    dose: "2 × 45s / side",
    cue: "Breathing room, not aggressive yanking.",
    tags: ["mobility"],
  },
  quadStretch: {
    name: "Prone or standing quad stretch",
    dose: "2 × 40s / side",
    cue: "Gentle — the anterior knee can be grumpy.",
    tags: ["mobility"],
  },
  catCow: {
    name: "Cat-cow + thoracic openers",
    dose: "2 × 8",
    cue: "Borrowed from your old yoga habit — keep the spine moving.",
    tags: ["mobility"],
  },
  figure4: {
    name: "Figure-4 / pigeon variation",
    dose: "2 × 45s / side",
    cue: "Hip ER for squat comfort and bike posture.",
    tags: ["mobility"],
  },
  // Cardio templates
  easyRide: {
    name: "Easy / aerobic spin (flat–rolling)",
    dose: "45–75 min · RPE 4–5",
    cue: "Cadence you can talk through. This is recovery fuel, not a hammer.",
    tags: ["cardio"],
  },
  enduranceRide: {
    name: "Endurance ride (your usual ‘bork’)",
    dose: "90–120 min · RPE 5–6 · ~30–50 km",
    cue: "Matches your post-ACL average. No race efforts; smooth pedaling.",
    tags: ["cardio"],
  },
  longRide: {
    name: "Longer weekend ride",
    dose: "2–3 hr · RPE 5–6 · ~50–70 km",
    cue: "Within your proven volume. Fuel well; stop if swelling or odd pain.",
    tags: ["cardio"],
  },
  swim: {
    name: "Swim or pool session",
    dose: "30–45 min easy",
    cue: "Low load on the graft; great confidence day.",
    tags: ["cardio", "recovery"],
  },
  sup: {
    name: "Stand-up paddle (easy)",
    dose: "40–60 min",
    cue: "Soft knees, micro-balance work. Soft water > choppy if confidence is low.",
    tags: ["cardio", "stability"],
  },
  hike: {
    name: "Hiking (no scramble / no steep loose descent)",
    dose: "60–120 min",
    cue: "Controlled downs — use poles if needed. No cutting terrain.",
    tags: ["cardio"],
  },
  walk: {
    name: "Easy walk + mobility snack",
    dose: "20–40 min",
    cue: "Blood flow day. Add ankle/hip mobility at home after.",
    tags: ["recovery"],
  },
};

/** Session templates — exercises are refs into EX, optionally overridden */
const SESSION_TEMPLATES = {
  strengthA: {
    title: "Strength A — Quad & unilateral",
    focus: "Rebuild left quad drive and single-leg strength without cutting/pivoting.",
    kind: "strength",
    tags: ["strength", "quad"],
    exercises: ["quadSet", "tke", "stepUp", "splitSquat", "bridge", "calfRaise", "slBalance"],
  },
  strengthB: {
    title: "Strength B — Posterior + control",
    focus: "Hinge strength, lateral control, and L/R symmetry under fatigue.",
    kind: "strength",
    tags: ["strength", "stability"],
    exercises: ["saq", "spanishSquat", "rdl", "lateralStepDown", "hipThrust", "clams", "sidePlank"],
  },
  strengthLight: {
    title: "Strength (deload) — Activation + light load",
    focus: "Protect the joint while keeping neuromuscular signal on the left quad.",
    kind: "strength",
    tags: ["strength", "quad", "adapted"],
    exercises: ["quadSet", "tke", "saq", "bridge", "clams", "slBalance"],
  },
  stability: {
    title: "Stability & proprioception",
    focus: "Teach the left knee it can own the space under you — slowly.",
    kind: "stability",
    tags: ["stability"],
    exercises: ["slBalance", "yBalance", "lateralStepDown", "clams", "sidePlank", "calfRaise"],
  },
  mobility: {
    title: "Mobility flow (yoga-ish)",
    focus: "Reclaim your pre-injury mobility habit with knee-friendly ranges.",
    kind: "mobility",
    tags: ["mobility"],
    exercises: ["catCow", "hipFlexor", "calfMob", "hamstring", "quadStretch", "figure4", "slBalance"],
  },
  rideEasy: {
    title: "Easy ride",
    focus: "Aerobic base you already own — keep it easy so strength days can land.",
    kind: "cardio",
    tags: ["cardio"],
    exercises: ["easyRide", "hipFlexor", "calfMob"],
  },
  rideEndurance: {
    title: "Endurance ride",
    focus: "Match your typical mid-week ‘bork’ without stealing recovery from strength.",
    kind: "cardio",
    tags: ["cardio"],
    exercises: ["enduranceRide", "quadStretch", "hipFlexor"],
  },
  rideLong: {
    title: "Long ride",
    focus: "Weekend volume in your proven range (50–70 km class).",
    kind: "cardio",
    tags: ["cardio"],
    exercises: ["longRide", "hipFlexor", "hamstring", "quadStretch"],
  },
  activeRecovery: {
    title: "Active recovery — SUP / swim / walk",
    focus: "Low-impact confidence. Pick water if available; otherwise walk + mobility.",
    kind: "recovery",
    tags: ["cardio", "recovery"],
    exercises: ["sup", "swim", "walk", "calfMob", "figure4"],
  },
  hikeDay: {
    title: "Confidence hike",
    focus: "Terrain you already do well — controlled descents, no scrambling.",
    kind: "cardio",
    tags: ["cardio"],
    exercises: ["hike", "calfMob", "hipFlexor"],
  },
  rest: {
    title: "Rest / full recovery",
    focus: "Sleep, protein, optional 10-min ankle/hip mobility if restless.",
    kind: "rest",
    tags: ["rest"],
    exercises: [],
  },
};

/** Base weekly rhythm — indexed by day of week (0=Sun … 6=Sat) */
const BASE_WEEK = {
  0: "rideLong", // Sun
  1: "strengthA", // Mon
  2: "rideEasy", // Tue
  3: "stability", // Wed
  4: "rideEndurance", // Thu
  5: "strengthB", // Fri
  6: "activeRecovery", // Sat
};

/** Adaptation state modifiers applied on top of base plan */
const DEFAULT_ADAPT = {
  volumeScale: 1, // multiply strength sets conceptually via dose notes
  preferDeloadStrength: false,
  extraQuadActivation: false,
  extraStability: false,
  extraMobility: false,
  reduceCardio: false,
  swapLongRideForEasy: false,
  addSymmetryCue: false,
  messages: [],
};

// ——— helpers ———

function weeksBetween(a, b) {
  return Math.round((b - a) / (7 * 24 * 60 * 60 * 1000));
}

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseISO(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatNice(d) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function eachPlanDay(fn) {
  const days = [];
  for (let d = new Date(PLAN_START); d <= PLAN_END; d.setDate(d.getDate() + 1)) {
    days.push(fn(new Date(d)));
  }
  return days;
}

function resolveExercises(templateKey, adapt) {
  const tpl = SESSION_TEMPLATES[templateKey];
  if (!tpl) return [];
  let keys = [...tpl.exercises];

  if (adapt.extraQuadActivation && tpl.kind === "strength") {
    if (!keys.includes("quadSet")) keys.unshift("quadSet");
    if (!keys.includes("tke")) keys.splice(1, 0, "tke");
  }
  if (adapt.extraStability && (tpl.kind === "strength" || tpl.kind === "stability")) {
    if (!keys.includes("slBalance")) keys.push("slBalance");
    if (!keys.includes("yBalance") && tpl.kind === "stability") keys.push("yBalance");
  }
  if (adapt.extraMobility && tpl.kind !== "rest") {
    if (!keys.includes("calfMob")) keys.push("calfMob");
    if (!keys.includes("hipFlexor")) keys.push("hipFlexor");
  }

  return keys.map((k) => {
    const base = EX[k];
    if (!base) return null;
    let dose = base.dose;
    if (adapt.volumeScale < 0.85 && base.tags.includes("strength")) {
      dose = dose.replace(/3 ×/g, "2 ×").replace(/3×/g, "2×");
    } else if (adapt.volumeScale > 1.1 && base.tags.includes("strength")) {
      dose = dose.replace(/3 ×/g, "4 ×").replace(/3×/g, "4×");
    }
    if (adapt.addSymmetryCue && base.tags.includes("unilateral")) {
      return {
        ...base,
        dose,
        cue: `${base.cue} Do left first; match right reps only if left quality holds.`,
      };
    }
    return { ...base, dose };
  }).filter(Boolean);
}

function pickTemplateForDate(date, adapt) {
  const dow = date.getDay();
  let key = BASE_WEEK[dow];

  // Special calendar beats, relative to plan start
  const week = Math.floor(Math.round((date - PLAN_START) / 86400000) / 7);
  if (dow === 3) key = week === 0 ? "hikeDay" : "mobility"; // midweek confidence terrain, then yoga-ish resets

  // Adaptations
  if (adapt.preferDeloadStrength && (key === "strengthA" || key === "strengthB")) {
    key = "strengthLight";
  }
  if (adapt.swapLongRideForEasy && key === "rideLong") {
    key = "rideEasy";
  }
  if (adapt.reduceCardio && (key === "rideEndurance" || key === "rideLong")) {
    key = "rideEasy";
  }
  if (adapt.extraMobility && key === "activeRecovery") {
    key = "mobility";
  }
  if (adapt.extraStability && key === "rideEasy" && dow === 2) {
    // keep ride but we already inject stability extras into resolve
  }

  // One full rest day every other week on a light Saturday pattern
  if (dow === 0 && week >= 1) {
    key = "rest";
  }

  return key;
}

function buildPlan(adapt) {
  return eachPlanDay((date) => {
    const templateKey = pickTemplateForDate(date, adapt);
    const tpl = SESSION_TEMPLATES[templateKey];
    const isBaselineOnly =
      adapt.messages.length === 1 && adapt.messages[0].title === "Baseline plan";
    return {
      date: isoDate(date),
      templateKey,
      title: tpl.title,
      focus: tpl.focus,
      kind: tpl.kind,
      tags: [...tpl.tags],
      exercises: resolveExercises(templateKey, adapt),
      adapted: adapt.messages.length > 0 && !isBaselineOnly,
    };
  });
}

/**
 * Core adaptation engine — reads recent logs and returns modifiers + explanations.
 */
function computeAdaptation(logs) {
  const adapt = deepClone(DEFAULT_ADAPT);
  const entries = Object.values(logs).filter((l) => !l.skipped);
  const recent = entries
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5);

  if (recent.length === 0) {
    adapt.messages = [
      {
        title: "Baseline plan",
        body: `No logs yet. Plan starts from your ~${PROFILE.weeksPostOp}-week post-op stage, clearance, and training history: keep cycling volume, add 2×/week unilateral strength, plus stability and mobility.`,
      },
    ];
    return adapt;
  }

  const avg = (key) =>
    recent.reduce((s, l) => s + Number(l[key] || 0), 0) / recent.length;

  const pain = avg("pain");
  const confidence = avg("confidence");
  const quad = avg("quad");
  const difficulty = avg("difficulty");
  const stability = avg("stability");
  const symmetry = avg("symmetry");
  const anySwelling = recent.some((l) => l.swelling);
  const anyGivingWay = recent.some((l) => l.givingWay);
  const skippedCount = Object.values(logs).filter((l) => l.skipped).length;

  const msgs = [];

  if (anyGivingWay || pain >= 5) {
    adapt.preferDeloadStrength = true;
    adapt.volumeScale = 0.7;
    adapt.reduceCardio = true;
    adapt.extraMobility = true;
    msgs.push({
      title: "Protective deload",
      body: `Recent pain avg ${pain.toFixed(1)}/10${anyGivingWay ? " and instability flagged" : ""}. Strength shifts to activation/light load, long rides shorten, mobility increases. Sharp pain or giving-way → clear with your clinician before progressing.`,
    });
  } else if (anySwelling || pain >= 3) {
    adapt.volumeScale = 0.85;
    adapt.swapLongRideForEasy = true;
    adapt.extraMobility = true;
    msgs.push({
      title: "Manage irritation",
      body: `Mild pain/swelling signal (pain avg ${pain.toFixed(1)}). Cut strength volume ~15%, swap the long ride for an easy spin, and add mobility so the joint can settle while you keep training.`,
    });
  }

  if (quad <= 4 && !adapt.preferDeloadStrength) {
    adapt.extraQuadActivation = true;
    msgs.push({
      title: "Quad activation priority",
      body: `Left quad activation averaging ${quad.toFixed(1)}/10. Extra quad sets + terminal knee extensions bookend strength days. Quality of lockout before load — don’t chase heavy split squats if the VMO isn’t online.`,
    });
  }

  if (confidence <= 4 || stability <= 4) {
    adapt.extraStability = true;
    msgs.push({
      title: "Confidence & stability block",
      body: `Confidence ${confidence.toFixed(1)} / stability ${stability.toFixed(1)}. More single-leg balance and Y-reaches. Trust is a skill — short, frequent exposures beat one scary session.`,
    });
  }

  if (symmetry <= 4) {
    adapt.addSymmetryCue = true;
    adapt.extraQuadActivation = true;
    msgs.push({
      title: "Close the L/R gap",
      body: `Symmetry avg ${symmetry.toFixed(1)}/10 (1 = left far behind). Unilateral work always starts on the left; right side only matches what left can do with clean form. Extra left-bias activation.`,
    });
  }

  if (
    !adapt.preferDeloadStrength &&
    pain <= 2 &&
    confidence >= 7 &&
    quad >= 7 &&
    symmetry >= 6 &&
    difficulty <= 7 &&
    recent.length >= 3
  ) {
    adapt.volumeScale = 1.15;
    msgs.push({
      title: "Progression unlocked",
      body: "Logs look solid (low pain, strong confidence/quad/symmetry). Strength volume nudges up (~4 sets on main lifts). Still no cutting/pivoting — progress is load and control, not sport-specific risk.",
    });
  }

  if (difficulty >= 8 && pain <= 2 && !adapt.preferDeloadStrength) {
    msgs.push({
      title: "Hard but healthy",
      body: `Difficulty avg ${difficulty.toFixed(1)} with low pain — effort is fine. Watch recovery: if the next day feels wrecked, we’ll auto-trim volume.`,
    });
  }

  if (skippedCount >= 2) {
    adapt.volumeScale = Math.min(adapt.volumeScale, 0.9);
    msgs.push({
      title: "Schedule friction",
      body: "Multiple skips logged. Plan stays, but volume eases slightly so returning doesn’t feel like punishment. Prefer shorter strength A sessions over missing both.",
    });
  }

  if (msgs.length === 0) {
    msgs.push({
      title: "Holding steady",
      body: `Recent averages look workable (pain ${pain.toFixed(1)}, confidence ${confidence.toFixed(1)}, quad ${quad.toFixed(1)}, symmetry ${symmetry.toFixed(1)}). Keeping the baseline: 2 strength, stability, mobility, and your usual ride rhythm.`,
    });
  }

  adapt.messages = msgs;
  return adapt;
}

function createInitialState() {
  const adapt = computeAdaptation({});
  return {
    logs: {},
    adapt,
    plan: buildPlan(adapt),
    updatedAt: new Date().toISOString(),
  };
}

function recompute(state) {
  const adapt = computeAdaptation(state.logs);
  state.adapt = adapt;
  state.plan = buildPlan(adapt);
  state.updatedAt = new Date().toISOString();
  saveState(state);
  return state;
}

// ——— UI ———

let state = loadState() || createInitialState();
let activeDate = null;

const $ = (sel) => document.querySelector(sel);

function renderProfile() {
  const facts = [
    ["Surgery", PROFILE.surgeryDate],
    ["Graft", PROFILE.graft],
    ["Weeks post-op", `~${PROFILE.weeksPostOp}`],
    ["Clearance", PROFILE.cleared],
    ["Restrictions", PROFILE.restrictions],
    ["Goal", PROFILE.goals],
  ];
  $("#profile-facts").innerHTML = facts
    .map(
      ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`
    )
    .join("");

  $("#strava-insights").innerHTML = P.historyInsights
    .map((t) => `<li>${t}</li>`)
    .join("");

  const weeks = PROFILE.weeksPostOp;
  $("#header-meta").innerHTML = `<strong>~${weeks} weeks post-op</strong>Plan: ${isoDate(PLAN_START)} → ${isoDate(PLAN_END)}`;
  $("#plan-title").textContent = `${PLAN_START.toLocaleString("en-US", { month: "long" })} training plan`;
  $("#plan-lede").textContent =
    "Built for the mid-rehab strength phase: keep your bike engine, install missing strength (especially left quad & single-leg control), restore yoga-style mobility, and stay clear of cutting/pivoting sports.";
}

function renderMetrics() {
  const logs = Object.values(state.logs).filter((l) => !l.skipped);
  const grid = $("#metric-grid");
  if (!logs.length) {
    grid.innerHTML = `<p class="empty-hint">Log workouts to see trends.</p>`;
    return;
  }
  const keys = [
    ["confidence", "Knee confidence"],
    ["pain", "Pain"],
    ["quad", "Quad activation"],
    ["stability", "Stability"],
    ["symmetry", "L/R symmetry"],
    ["difficulty", "Difficulty"],
  ];
  const avg = (k) =>
    (logs.reduce((s, l) => s + Number(l[k] || 0), 0) / logs.length).toFixed(1);
  grid.innerHTML = keys
    .map(
      ([k, label]) =>
        `<div class="metric"><span>${label}</span><strong>${avg(k)}</strong></div>`
    )
    .join("") +
    `<div class="metric"><span>Sessions logged</span><strong>${logs.length}</strong></div>`;
}

function renderAdaptations() {
  const panel = $("#adaptations-panel");
  const list = $("#adapt-list");
  const msgs = state.adapt.messages || [];
  if (!msgs.length) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  list.innerHTML = msgs
    .map((m) => `<li><strong>${m.title}</strong>${m.body}</li>`)
    .join("");
}

function statusForDay(day) {
  const log = state.logs[day.date];
  if (!log) return { text: "Open", cls: "" };
  if (log.skipped) return { text: "Skipped", cls: "warn" };
  return { text: "Logged", cls: "done" };
}

function renderCalendar() {
  const today = isoDate(PLAN_START); // fallback highlight when real today is outside the plan
  // Prefer real today if within range
  const realToday = isoDate(new Date());
  const highlight =
    realToday >= isoDate(PLAN_START) && realToday <= isoDate(PLAN_END)
      ? realToday
      : today;

  const cal = $("#calendar");
  cal.innerHTML = "";
  state.plan.forEach((day, i) => {
    const st = statusForDay(day);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `day-card${day.date === highlight ? " is-today" : ""}${
      state.logs[day.date] && !state.logs[day.date].skipped ? " is-logged" : ""
    }${day.kind === "rest" ? " is-rest" : ""}`;
    btn.style.animationDelay = `${Math.min(i, 12) * 0.03}s`;
    btn.innerHTML = `
      <div class="day-date">${formatNice(parseISO(day.date)).split(",")[0]}<strong>${parseISO(day.date).getDate()}</strong></div>
      <div>
        <p class="day-title">${day.title}</p>
        <p class="day-meta">${day.focus}</p>
        <div class="day-tags">${day.tags
          .map((t) => `<span class="tag tag-${t}">${t}</span>`)
          .join("")}${day.adapted && state.adapt.messages.length ? `<span class="tag tag-adapted">adapted</span>` : ""}</div>
      </div>
      <div class="day-status ${st.cls}">${st.text}</div>
    `;
    btn.addEventListener("click", () => openWorkout(day.date));
    cal.appendChild(btn);
  });
}

function bindSliders(root) {
  root.querySelectorAll('input[type="range"]').forEach((input) => {
    const labelId = `v-${input.name}`;
    const em = root.querySelector(`#${labelId}`);
    const sync = () => {
      if (em) em.textContent = input.value;
    };
    input.addEventListener("input", sync);
    sync();
  });
}

function openWorkout(dateStr) {
  activeDate = dateStr;
  const day = state.plan.find((d) => d.date === dateStr);
  if (!day) return;

  const modal = $("#workout-modal");
  $("#modal-date").textContent = formatNice(parseISO(dateStr));
  $("#modal-title").textContent = day.title;
  $("#modal-focus").textContent = day.focus;

  const list = $("#exercise-list");
  if (!day.exercises.length) {
    list.innerHTML = `<li><div><p class="ex-name">Full rest</p><p class="ex-cue">Optional: 5–10 min easy ankle circles and hip openers if you feel stiff.</p></div></li>`;
  } else {
    list.innerHTML = day.exercises
      .map(
        (ex) => `<li><div>
          <p class="ex-name">${ex.name}</p>
          <p class="ex-dose">${ex.dose}</p>
          <p class="ex-cue">${ex.cue}</p>
        </div></li>`
      )
      .join("");
  }

  const log = state.logs[dateStr];
  const form = $("#workout-form");
  const setVal = (name, val, checked) => {
    const el = form.elements[name];
    if (!el) return;
    if (el.type === "checkbox") el.checked = !!checked;
    else el.value = val;
  };

  if (log) {
    setVal("difficulty", log.difficulty ?? 5);
    setVal("confidence", log.confidence ?? 5);
    setVal("pain", log.pain ?? 1);
    setVal("quad", log.quad ?? 5);
    setVal("stability", log.stability ?? 5);
    setVal("symmetry", log.symmetry ?? 5);
    setVal("swelling", null, log.swelling);
    setVal("givingWay", null, log.givingWay);
    setVal("skipped", null, log.skipped);
    setVal("notes", log.notes || "");
    const box = $("#existing-log");
    box.hidden = false;
    box.innerHTML = `<strong>Saved log</strong><br/>
      Diff ${log.difficulty} · Confidence ${log.confidence} · Pain ${log.pain} · Quad ${log.quad} · Stability ${log.stability} · Symmetry ${log.symmetry}
      ${log.swelling ? " · swelling" : ""}${log.givingWay ? " · instability" : ""}${log.skipped ? " · skipped" : ""}
      ${log.notes ? `<br/>“${escapeHtml(log.notes)}”` : ""}`;
  } else {
    setVal("difficulty", 5);
    setVal("confidence", 5);
    setVal("pain", 1);
    setVal("quad", 5);
    setVal("stability", 5);
    setVal("symmetry", 5);
    setVal("swelling", null, false);
    setVal("givingWay", null, false);
    setVal("skipped", null, false);
    setVal("notes", "");
    $("#existing-log").hidden = true;
  }

  bindSliders(form);
  // Rest days still allow logging how the body feels
  modal.showModal();
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readLogFromForm() {
  const form = $("#workout-form");
  return {
    date: activeDate,
    difficulty: Number(form.elements.difficulty.value),
    confidence: Number(form.elements.confidence.value),
    pain: Number(form.elements.pain.value),
    quad: Number(form.elements.quad.value),
    stability: Number(form.elements.stability.value),
    symmetry: Number(form.elements.symmetry.value),
    swelling: form.elements.swelling.checked,
    givingWay: form.elements.givingWay.checked,
    skipped: form.elements.skipped.checked,
    notes: form.elements.notes.value.trim(),
    savedAt: new Date().toISOString(),
  };
}

function renderAll() {
  renderProfile();
  renderMetrics();
  renderAdaptations();
  renderCalendar();
}

function init() {
  // Ensure plan exists / migrate
  if (!state.plan || !state.adapt) {
    state = createInitialState();
    saveState(state);
  } else {
    // Rebuild plan from current adapt so exercise library updates apply
    state.plan = buildPlan(state.adapt);
  }

  renderAll();

  $("#btn-adapt").addEventListener("click", () => {
    state = recompute(state);
    renderAll();
    $("#adaptations-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#btn-reset").addEventListener("click", () => {
    if (!confirm("Clear all logs and regenerate the baseline July plan?")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = createInitialState();
    saveState(state);
    renderAll();
  });

  $("#btn-save-log").addEventListener("click", () => {
    if (!activeDate) return;
    const log = readLogFromForm();
    state.logs[activeDate] = log;
    state = recompute(state);
    renderAll();
    $("#workout-modal").close();
    // Brief highlight of adaptation reasoning
    $("#adaptations-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#btn-clear-log").addEventListener("click", () => {
    if (!activeDate || !state.logs[activeDate]) return;
    delete state.logs[activeDate];
    state = recompute(state);
    renderAll();
    openWorkout(activeDate);
  });
}

init();
