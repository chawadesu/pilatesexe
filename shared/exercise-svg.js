// Original SVG line-art for every exercise in the encyclopedia.
// Pose primitives + per-exercise mapping. No external assets, no copyrighted material.
// Exposes window.ExerciseDiagram = { svg(id), pose(id) }

(function() {
  // ─── Shared SVG fragments ──────────────────────────────────────────
  // All poses use viewBox "0 0 240 160".

  // Reformer apparatus base — frame, carriage, footbar, springs, shoulder rests, headrest
  const REFORMER = `
    <rect x="6" y="98" width="228" height="22" class="r-frame"/>
    <rect x="6" y="120" width="228" height="6" class="r-frame-base"/>
    <rect x="60" y="92" width="120" height="14" class="r-carriage"/>
    <line x1="60" y1="106" x2="180" y2="106" class="r-rail"/>
    <circle cx="68" cy="108" r="2" class="r-wheel"/>
    <circle cx="172" cy="108" r="2" class="r-wheel"/>
    <line x1="14" y1="98" x2="14" y2="60" class="r-post"/>
    <line x1="22" y1="98" x2="22" y2="60" class="r-post"/>
    <line x1="14" y1="60" x2="22" y2="60" class="r-bar"/>
    <line x1="22" y1="80" x2="58" y2="92" class="r-spring" stroke-dasharray="2,2"/>
    <line x1="22" y1="86" x2="58" y2="96" class="r-spring" stroke-dasharray="2,2"/>
    <rect x="178" y="86" width="4" height="14" class="r-shoulder"/>
    <rect x="184" y="86" width="4" height="14" class="r-shoulder"/>
    <rect x="156" y="86" width="22" height="6" class="r-headrest"/>
  `;

  const BOX = `
    <rect x="80" y="76" width="80" height="40" class="r-box"/>
    <line x1="80" y1="116" x2="160" y2="116" class="r-box-line"/>
  `;

  // Helper to wrap a pose in the standard SVG container
  function svg(content) {
    return `<svg viewBox="0 0 240 160" class="ex-svg" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  }

  // ─── BASIC POSES ─────────────────────────────────────────────────────

  const POSES = {
    // Supine, knees bent, arms by sides
    supine_basic: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="50" cy="100" rx="8" ry="10" class="head"/>
      <line x1="58" y1="105" x2="160" y2="108" class="body"/>
      <line x1="60" y1="115" x2="160" y2="115" class="arm"/>
      <line x1="160" y1="108" x2="180" y2="92" class="leg"/>
      <line x1="160" y1="108" x2="180" y2="124" class="leg-back"/>
      <line x1="180" y1="92" x2="195" y2="115" class="leg"/>
      <line x1="180" y1="124" x2="195" y2="115" class="leg-back"/>
    `,
    // Supine, legs extended, arms long
    supine_extended: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="40" cy="100" rx="8" ry="10" class="head"/>
      <line x1="48" y1="105" x2="200" y2="115" class="body"/>
      <line x1="50" y1="113" x2="170" y2="118" class="arm"/>
    `,
    // Supine, head/chest off mat (Hundred curl)
    supine_curl: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="56" cy="86" rx="8" ry="10" class="head"/>
      <line x1="60" y1="94" x2="170" y2="110" class="body"/>
      <line x1="62" y1="100" x2="180" y2="116" class="arm"/>
      <path d="M170,110 L170,86 L195,86 L195,110" fill="none" class="leg"/>
    `,
    // Supine, tabletop legs (90/90)
    supine_tabletop: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="50" cy="100" rx="8" ry="10" class="head"/>
      <line x1="58" y1="105" x2="160" y2="108" class="body"/>
      <line x1="60" y1="115" x2="160" y2="115" class="arm"/>
      <line x1="160" y1="108" x2="160" y2="74" class="leg"/>
      <line x1="160" y1="74" x2="190" y2="74" class="leg-back"/>
    `,
    // Supine, legs extended at 45 degrees up
    supine_legs_45: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="50" cy="100" rx="8" ry="10" class="head"/>
      <line x1="58" y1="105" x2="160" y2="108" class="body"/>
      <line x1="60" y1="115" x2="150" y2="115" class="arm"/>
      <line x1="160" y1="108" x2="220" y2="56" class="leg"/>
    `,
    // Supine, arms overhead reaching
    supine_arms_overhead: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="80" cy="100" rx="8" ry="10" class="head"/>
      <line x1="88" y1="105" x2="200" y2="108" class="body"/>
      <line x1="80" y1="98" x2="20" y2="98" class="arm"/>
      <line x1="200" y1="108" x2="220" y2="92" class="leg"/>
    `,
    // Prone, arms by sides (basic)
    prone_basic: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="50" cy="115" rx="8" ry="6" class="head"/>
      <line x1="58" y1="115" x2="200" y2="115" class="body"/>
      <line x1="60" y1="120" x2="160" y2="120" class="arm"/>
    `,
    // Prone, chest lifted (breast stroke prep)
    prone_extension: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="56" cy="92" rx="8" ry="7" class="head"/>
      <path d="M62,98 C90,108 130,116 200,118" fill="none" class="body"/>
      <line x1="62" y1="100" x2="50" y2="120" class="arm"/>
      <line x1="68" y1="106" x2="56" y2="120" class="arm"/>
    `,
    // Side-lying with top leg lifted
    side_lying: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="56" cy="100" rx="8" ry="10" class="head"/>
      <line x1="64" y1="106" x2="170" y2="118" class="body"/>
      <line x1="170" y1="118" x2="220" y2="100" class="leg"/>
      <line x1="170" y1="120" x2="220" y2="118" class="leg-back"/>
    `,
    // Sitting upright, legs long
    sitting_long: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="40" cy="50" rx="8" ry="10" class="head"/>
      <line x1="40" y1="60" x2="40" y2="116" class="body"/>
      <line x1="44" y1="78" x2="100" y2="116" class="arm"/>
      <line x1="40" y1="116" x2="220" y2="116" class="leg"/>
    `,
    // Sitting in deep forward fold
    sitting_forward_fold: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="80" cy="98" rx="8" ry="10" class="head"/>
      <path d="M88,104 C100,84 60,80 50,116" class="body" fill="none"/>
      <line x1="50" y1="116" x2="220" y2="116" class="leg"/>
      <line x1="80" y1="106" x2="180" y2="116" class="arm"/>
    `,
    // Sitting, C-curve (round back)
    sitting_curl: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="60" cy="68" rx="8" ry="10" class="head"/>
      <path d="M60,78 C46,90 42,108 60,116" class="body" fill="none"/>
      <line x1="60" y1="116" x2="220" y2="116" class="leg"/>
      <line x1="56" y1="86" x2="140" y2="116" class="arm"/>
    `,
    // Kneeling upright
    kneeling: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="120" cy="50" rx="8" ry="10" class="head"/>
      <line x1="120" y1="60" x2="120" y2="98" class="body"/>
      <line x1="120" y1="98" x2="100" y2="120" class="leg"/>
      <line x1="120" y1="98" x2="140" y2="120" class="leg-back"/>
      <line x1="124" y1="78" x2="160" y2="98" class="arm"/>
    `,
    // Quadruped (all fours)
    kneeling_quad: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="60" cy="86" rx="8" ry="7" class="head"/>
      <line x1="68" y1="92" x2="170" y2="92" class="body"/>
      <line x1="70" y1="94" x2="60" y2="120" class="arm"/>
      <line x1="170" y1="92" x2="180" y2="120" class="leg"/>
      <line x1="170" y1="94" x2="160" y2="120" class="leg-back"/>
    `,
    // Standing upright
    standing: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="120" cy="36" rx="8" ry="10" class="head"/>
      <line x1="120" y1="46" x2="120" y2="92" class="body"/>
      <line x1="120" y1="92" x2="108" y2="120" class="leg"/>
      <line x1="120" y1="92" x2="132" y2="120" class="leg-back"/>
      <line x1="118" y1="60" x2="100" y2="86" class="arm"/>
      <line x1="122" y1="60" x2="140" y2="86" class="arm"/>
    `,
    // Standing with one leg lifted
    standing_one_leg: () => `
      <line x1="20" y1="120" x2="220" y2="120" class="floor"/>
      <ellipse cx="120" cy="36" rx="8" ry="10" class="head"/>
      <line x1="120" y1="46" x2="120" y2="92" class="body"/>
      <line x1="120" y1="92" x2="120" y2="120" class="leg"/>
      <line x1="120" y1="92" x2="160" y2="86" class="leg-back"/>
      <line x1="118" y1="60" x2="100" y2="86" class="arm"/>
      <line x1="122" y1="60" x2="140" y2="86" class="arm"/>
    `,

    // ─── REFORMER POSES (with apparatus) ────────────────────────────

    // Reformer footwork — supine, feet on bar
    reformer_footwork: () => REFORMER + `
      <ellipse cx="170" cy="86" rx="8" ry="9" class="head"/>
      <line x1="162" y1="92" x2="60" y2="92" class="body"/>
      <line x1="60" y1="92" x2="34" y2="74" class="leg"/>
      <line x1="160" y1="92" x2="90" y2="92" class="arm"/>
    `,
    // Reformer footwork — knees bent (start position)
    reformer_footwork_bent: () => REFORMER + `
      <ellipse cx="170" cy="86" rx="8" ry="9" class="head"/>
      <line x1="162" y1="92" x2="100" y2="92" class="body"/>
      <line x1="100" y1="92" x2="70" y2="76" class="leg"/>
      <line x1="70" y1="76" x2="34" y2="74" class="leg-back"/>
    `,
    // Reformer with feet in straps — legs extended
    reformer_straps: () => REFORMER + `
      <ellipse cx="170" cy="86" rx="8" ry="9" class="head"/>
      <line x1="162" y1="92" x2="60" y2="92" class="body"/>
      <line x1="60" y1="92" x2="22" y2="76" class="leg"/>
      <line x1="22" y1="80" x2="60" y2="92" class="r-spring" stroke-dasharray="2,2"/>
      <line x1="160" y1="92" x2="100" y2="92" class="arm"/>
    `,
    // Reformer feet in straps — legs vertical (lift & lower)
    reformer_straps_vertical: () => REFORMER + `
      <ellipse cx="170" cy="86" rx="8" ry="9" class="head"/>
      <line x1="162" y1="92" x2="80" y2="92" class="body"/>
      <line x1="80" y1="92" x2="60" y2="40" class="leg"/>
      <line x1="22" y1="80" x2="60" y2="40" class="r-spring" stroke-dasharray="2,2"/>
    `,
    // Reformer Hundred — supine curl with legs in straps
    reformer_hundred: () => REFORMER + `
      <ellipse cx="170" cy="74" rx="8" ry="9" class="head"/>
      <line x1="162" y1="80" x2="80" y2="92" class="body"/>
      <line x1="80" y1="92" x2="22" y2="76" class="leg"/>
      <line x1="160" y1="80" x2="100" y2="98" class="arm"/>
    `,
    // Sitting facing pulleys (back rowing)
    reformer_facing_pulleys: () => REFORMER + `
      <ellipse cx="120" cy="48" rx="8" ry="9" class="head"/>
      <line x1="120" y1="56" x2="120" y2="92" class="body"/>
      <line x1="118" y1="68" x2="40" y2="68" class="arm"/>
      <line x1="122" y1="68" x2="40" y2="68" class="arm"/>
      <line x1="120" y1="92" x2="180" y2="92" class="leg"/>
    `,
    // Sitting facing footbar (front rowing)
    reformer_facing_footbar: () => REFORMER + `
      <ellipse cx="80" cy="48" rx="8" ry="9" class="head"/>
      <line x1="80" y1="56" x2="80" y2="92" class="body"/>
      <line x1="84" y1="68" x2="160" y2="68" class="arm"/>
      <line x1="80" y1="92" x2="40" y2="92" class="leg"/>
    `,
    // Sitting sideways to pulleys (side arm)
    reformer_side_arm: () => REFORMER + `
      <ellipse cx="120" cy="50" rx="8" ry="9" class="head"/>
      <line x1="120" y1="60" x2="120" y2="92" class="body"/>
      <line x1="116" y1="70" x2="80" y2="70" class="arm"/>
      <line x1="80" y1="70" x2="40" y2="68" class="r-spring" stroke-dasharray="2,2"/>
      <line x1="120" y1="92" x2="170" y2="92" class="leg"/>
    `,
    // Kneeling on reformer holding bar (knee stretches)
    reformer_kneeling_bar: () => REFORMER + `
      <ellipse cx="120" cy="58" rx="8" ry="9" class="head"/>
      <line x1="120" y1="66" x2="120" y2="92" class="body"/>
      <line x1="116" y1="76" x2="22" y2="68" class="arm"/>
      <line x1="120" y1="92" x2="160" y2="92" class="leg"/>
    `,
    // Kneeling reformer — round back C-curve
    reformer_kneeling_round: () => REFORMER + `
      <ellipse cx="120" cy="68" rx="8" ry="9" class="head"/>
      <path d="M120,76 C100,82 96,90 120,92" class="body" fill="none"/>
      <line x1="110" y1="82" x2="22" y2="68" class="arm"/>
      <line x1="120" y1="92" x2="160" y2="92" class="leg"/>
    `,
    // Elephant — standing on carriage, hinged forward
    reformer_elephant: () => REFORMER + `
      <ellipse cx="100" cy="62" rx="8" ry="9" class="head"/>
      <path d="M108,68 C130,72 150,80 160,90" class="body" fill="none"/>
      <line x1="108" y1="68" x2="22" y2="68" class="arm"/>
      <line x1="160" y1="90" x2="170" y2="92" class="leg"/>
      <line x1="160" y1="90" x2="150" y2="92" class="leg-back"/>
    `,
    // Box — sitting upright
    reformer_box_sitting: () => REFORMER + BOX + `
      <ellipse cx="120" cy="50" rx="8" ry="9" class="head"/>
      <line x1="120" y1="58" x2="120" y2="86" class="body"/>
      <line x1="116" y1="68" x2="80" y2="68" class="arm"/>
      <line x1="124" y1="68" x2="160" y2="68" class="arm"/>
      <line x1="120" y1="86" x2="100" y2="116" class="leg"/>
      <line x1="120" y1="86" x2="140" y2="116" class="leg-back"/>
    `,
    // Box — sitting C-curve
    reformer_box_round: () => REFORMER + BOX + `
      <ellipse cx="100" cy="62" rx="8" ry="9" class="head"/>
      <path d="M100,70 C92,80 96,86 120,86" class="body" fill="none"/>
      <line x1="120" y1="86" x2="100" y2="116" class="leg"/>
      <line x1="120" y1="86" x2="140" y2="116" class="leg-back"/>
    `,
    // Box — prone (arms pulling straps)
    reformer_box_prone: () => REFORMER + BOX + `
      <ellipse cx="60" cy="78" rx="8" ry="6" class="head"/>
      <line x1="68" y1="80" x2="160" y2="80" class="body"/>
      <line x1="60" y1="78" x2="22" y2="68" class="arm"/>
    `,
    // Lunge on carriage (single thigh stretch)
    reformer_lunge: () => REFORMER + `
      <ellipse cx="120" cy="50" rx="8" ry="9" class="head"/>
      <line x1="120" y1="58" x2="120" y2="84" class="body"/>
      <line x1="116" y1="70" x2="22" y2="68" class="arm"/>
      <line x1="120" y1="84" x2="160" y2="92" class="leg"/>
      <line x1="120" y1="84" x2="80" y2="92" class="leg-back"/>
    `,
    // Stomach Massage — sitting on carriage feet on bar
    reformer_stomach_massage: () => REFORMER + `
      <ellipse cx="120" cy="56" rx="8" ry="9" class="head"/>
      <path d="M120,64 C108,76 110,84 120,90" class="body" fill="none"/>
      <line x1="120" y1="90" x2="22" y2="64" class="leg"/>
      <line x1="124" y1="74" x2="160" y2="92" class="arm"/>
    `,
    // Side splits — standing straddled across reformer
    reformer_split_standing: () => REFORMER + `
      <ellipse cx="120" cy="36" rx="8" ry="10" class="head"/>
      <line x1="120" y1="46" x2="120" y2="92" class="body"/>
      <line x1="120" y1="92" x2="60" y2="98" class="leg"/>
      <line x1="120" y1="92" x2="180" y2="98" class="leg-back"/>
      <line x1="118" y1="60" x2="100" y2="86" class="arm"/>
      <line x1="122" y1="60" x2="140" y2="86" class="arm"/>
    `,
    // Mermaid — sitting sideways on carriage, side bend
    reformer_mermaid: () => REFORMER + `
      <ellipse cx="100" cy="60" rx="8" ry="9" class="head"/>
      <path d="M104,68 C120,76 130,82 130,92" class="body" fill="none"/>
      <line x1="104" y1="68" x2="40" y2="68" class="arm"/>
      <line x1="130" y1="92" x2="170" y2="92" class="leg"/>
    `,
  };

  // ─── EXERCISE → POSE MAPPING ────────────────────────────────────────
  // Maps each exercise ID to a pose key. Missing → falls back to apparatus default.

  const MAP = {
    // ── 18 STOTT Foundations
    "B.01": "supine_basic", "B.02": "sitting_forward_fold", "B.03": "supine_basic",
    "B.04": "sitting_long", "B.05": "supine_basic", "B.06": "supine_basic",
    "B.07": "supine_basic", "B.08": "supine_basic", "B.09": "supine_basic",
    "B.10": "supine_tabletop", "B.11": "supine_arms_overhead",
    "B.12": "supine_arms_overhead", "B.13": "supine_basic", "B.14": "supine_arms_overhead",
    "B.15": "supine_arms_overhead", "B.16": "supine_basic", "B.17": "supine_curl",
    "B.18": "prone_extension",

    // ── 66 STOTT Reformer
    "SR.01": "reformer_footwork", "SR.02": "reformer_footwork", "SR.03": "reformer_footwork",
    "SR.04": "reformer_footwork", "SR.05": "reformer_footwork", "SR.06": "reformer_footwork",
    "SR.07": "reformer_footwork", "SR.08": "reformer_footwork", "SR.09": "reformer_footwork",
    "SR.10": "reformer_footwork", "SR.11": "reformer_footwork",
    "SR.12": "reformer_hundred", "SR.13": "reformer_straps", "SR.14": "reformer_straps",
    "SR.15": "reformer_straps", "SR.16": "reformer_straps_vertical", "SR.17": "reformer_straps_vertical",
    "SR.18": "reformer_straps",
    "SR.19": "reformer_straps_vertical", "SR.20": "reformer_straps_vertical",
    "SR.21": "reformer_straps", "SR.22": "reformer_straps", "SR.23": "reformer_straps",
    "SR.24": "reformer_straps", "SR.25": "reformer_straps",
    "SR.26": "reformer_facing_pulleys", "SR.27": "reformer_facing_pulleys",
    "SR.28": "reformer_facing_pulleys", "SR.29": "reformer_facing_pulleys",
    "SR.30": "reformer_facing_pulleys", "SR.31": "reformer_facing_pulleys",
    "SR.32": "reformer_facing_pulleys", "SR.33": "reformer_facing_pulleys",
    "SR.34": "reformer_side_arm", "SR.35": "reformer_side_arm",
    "SR.36": "reformer_side_arm", "SR.37": "reformer_side_arm", "SR.38": "reformer_side_arm",
    "SR.39": "reformer_facing_footbar", "SR.40": "reformer_facing_footbar",
    "SR.41": "reformer_facing_footbar",
    "SR.42": "reformer_stomach_massage", "SR.43": "reformer_stomach_massage",
    "SR.44": "reformer_stomach_massage",
    "SR.45": "reformer_box_prone", "SR.46": "reformer_box_prone", "SR.47": "reformer_box_prone",
    "SR.48": "reformer_box_round", "SR.49": "reformer_box_sitting",
    "SR.50": "reformer_box_sitting", "SR.51": "reformer_box_sitting",
    "SR.52": "reformer_elephant", "SR.53": "reformer_elephant",
    "SR.54": "reformer_mermaid",
    "SR.55": "reformer_straps_vertical", "SR.56": "reformer_straps_vertical",
    "SR.57": "reformer_straps_vertical",
    "SR.58": "reformer_kneeling_round", "SR.59": "reformer_kneeling_round",
    "SR.60": "reformer_kneeling_bar",
    "SR.61": "reformer_footwork", "SR.62": "reformer_footwork", "SR.63": "reformer_footwork",
    "SR.64": "reformer_lunge",
    "SR.65": "reformer_split_standing", "SR.66": "reformer_split_standing",

    // ── 40 Classical Mat (all supine variations or prone)
    "M.01": "supine_curl", "M.02": "supine_arms_overhead", "M.03": "supine_legs_45",
    "M.04": "supine_legs_45", "M.05": "sitting_curl", "M.06": "supine_curl",
    "M.07": "supine_curl", "M.08": "supine_curl", "M.09": "supine_legs_45",
    "M.10": "supine_curl", "M.11": "sitting_long", "M.12": "supine_legs_45",
    "M.13": "supine_legs_45", "M.14": "sitting_curl", "M.15": "sitting_long",
    "M.16": "sitting_long", "M.17": "supine_basic", "M.18": "sitting_long",
    "M.19": "supine_extended", "M.20": "supine_basic", "M.21": "supine_basic",
    "M.22": "side_lying", "M.23": "side_lying", "M.24": "side_lying",
    "M.25": "side_lying", "M.26": "side_lying", "M.27": "side_lying",
    "M.28": "side_lying", "M.29": "prone_basic", "M.30": "prone_extension",
    "M.31": "prone_basic", "M.32": "prone_basic", "M.33": "kneeling_quad",
    "M.34": "kneeling_quad", "M.35": "kneeling_quad", "M.36": "supine_basic",
    "M.37": "sitting_long", "M.38": "kneeling", "M.39": "supine_legs_45",
    "M.40": "supine_extended",

    // ── 54 Classical Reformer (default to footwork/straps based on grouping)
    // All R.* default to reformer_footwork unless mapped here later
  };

  function poseFor(id) {
    if (MAP[id]) return MAP[id];
    // Apparatus-based fallback
    const ex = window.PilatesAnatomy?.EXERCISES?.find(e => e.id === id);
    if (!ex) return "supine_basic";
    if (ex.apparatus === "Reformer") return "reformer_footwork";
    if (ex.apparatus === "Reformer · STOTT") return "reformer_footwork";
    if (ex.apparatus === "Wunda Chair") return "sitting_long";
    if (ex.apparatus === "Cadillac") return "supine_extended";
    if (ex.apparatus === "Foundations") return "supine_basic";
    return "supine_basic";
  }

  function svgFor(id) {
    const pose = poseFor(id);
    const fn = POSES[pose] || POSES.supine_basic;
    return svg(fn());
  }

  // ─── IMAGE MANIFEST ─────────────────────────────────────────────────
  // Loaded async from images/exercises/manifest.json — a list of exercise IDs
  // that have an accompanying photo. Components listen for `ex-images-loaded`
  // and re-render once the manifest arrives.
  const IMAGES = new Set();
  function imgFor(id, alt) {
    const src = `images/exercises/${id}.jpg`;
    // Fallback chain: jpg → png → webp via onerror swap
    return `<img src="${src}" loading="lazy" decoding="async" alt="${alt || id}" class="ex-img" onerror="if(!this.dataset.f){this.dataset.f='1';this.src='images/exercises/${id}.png'}else if(this.dataset.f==='1'){this.dataset.f='2';this.src='images/exercises/${id}.webp'}else{this.outerHTML=window.ExerciseDiagram.svgFor('${id}')}" />`;
  }

  // YouTube-thumbnail visual (priority 2 — when no local image but a YouTube
  // URL exists in the override map). Includes a small play-badge overlay so
  // users see it's a video reference. Falls back through quality tiers
  // (max → sd → hq) if a quality isn't available for that video.
  function ytThumbFor(id, videoId) {
    return (
      `<img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" ` +
      `loading="lazy" decoding="async" alt="${id}" ` +
      `class="ex-img ex-yt-thumb" />` +
      `<span class="ex-yt-badge" aria-hidden="true">▶</span>`
    );
  }

  function visualFor(id) {
    // Priority 1 — local image curated in manifest.json
    if (IMAGES.has(id)) return imgFor(id);
    // Priority 2 — YouTube thumbnail when a video URL is registered in
    //              shared/exercise-videos.js VIDEO_OVERRIDES map
    if (window.ExerciseVideos) {
      const ytId = window.ExerciseVideos.getYouTubeId(id);
      if (ytId) return ytThumbFor(id, ytId);
    }
    // Otherwise: nothing. Empty container collapses cleanly via CSS `:empty`.
    // The SVG line-art is still available via window.ExerciseDiagram.svgFor(id)
    // if you ever want it back for individual exercises.
    return "";
  }

  // Boot: fetch manifest.json. Any error = silent fall-through to SVG-only.
  fetch("images/exercises/manifest.json", { cache: "no-store" })
    .then(r => r.ok ? r.json() : [])
    .then(list => {
      if (Array.isArray(list)) {
        list.forEach(id => IMAGES.add(typeof id === "string" ? id : id?.id));
      }
      window.dispatchEvent(new CustomEvent("ex-images-loaded", { detail: { count: IMAGES.size } }));
    })
    .catch(() => {});

  window.ExerciseDiagram = {
    svg: visualFor,    // image-first; falls back to SVG line-art
    svgFor: svgFor,    // SVG only (used by image onerror fallback)
    pose: poseFor,
    POSES,
    hasImage: id => IMAGES.has(id),
  };
})();
