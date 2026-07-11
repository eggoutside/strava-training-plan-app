// example profile — both apps load this, then ../profile.js if it exists.
// to use your own details: cp profile.example.js profile.js (profile.js is gitignored)
window.PROFILE = {
  surgeryDate: "2026-01-01", // yyyy-mm-dd
  graft: "autograft",
  clearance: "cleared for most activity",
  restrictions: "no cutting / pivoting sports",
  goal: "general strength · trust the left knee as much as the right",
  planStart: "2026-07-01",
  planEnd: "2026-07-31",
  // what your training history says. html allowed.
  historyInsights: [
    "<b>Aerobic base is solid.</b> Regular rides since surgery — keep them as low-impact conditioning.",
    "<b>Low-impact cross-training</b> (hikes, swims, paddling) fits well as active recovery.",
    "<b>The gap: structured strength.</b> Little or no single-leg / quad-isolation work logged post-op.",
    "<b>Mobility is sparse.</b> Bring it back as deliberate sessions, not leftover stretching.",
  ],
};
