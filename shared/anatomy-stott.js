// STOTT PILATES extension — 18 Foundations + 66 Reformer exercises
// Extends window.PilatesAnatomy.EXERCISES without overwriting.
// Apparatus: "Foundations" (basic principles) and "Reformer · STOTT" (66 reformer canon)

(function() {
  if (!window.PilatesAnatomy) return;
  const E = window.PilatesAnatomy.EXERCISES;
  const baseOrder = E.length;

  // ═══════════════════ 18 BASIC PRINCIPLES ═══════════════════
  const FOUNDATIONS = [
    // Breathing (6)
    { id: "B.01", name: "Notice Natural Breath",        section: "Breathing",        muscles: ["serratus","rectus_abdominis","diaphragm","intercostals"], focus: "Breath awareness", level: "Basic" },
    { id: "B.02", name: "Breathing Flexed Forward",     section: "Breathing",        muscles: ["serratus","rectus_abdominis","multifidus"], focus: "3D breath in flexion", level: "Basic" },
    { id: "B.03", name: "Lateral Rib Cage Breathing",   section: "Breathing",        muscles: ["serratus","intercostals","oblique","internal_oblique","diaphragm"], focus: "Lateral rib expansion", level: "Basic" },
    { id: "B.04", name: "Pelvic Floor Engagement",      section: "Breathing",        muscles: ["rectus_abdominis","multifidus","transversus_abdominis","diaphragm"], focus: "Pelvic floor + TVA", level: "Basic" },
    { id: "B.05", name: "Transversus Engagement",       section: "Breathing",        muscles: ["rectus_abdominis","oblique","transversus_abdominis","internal_oblique"], focus: "Deep abdominal recruit", level: "Basic" },
    { id: "B.06", name: "Breath Pattern Supine",        section: "Breathing",        muscles: ["serratus","rectus_abdominis","oblique"], focus: "Inner + outer unit timing", level: "Basic" },
    // Pelvic Placement (4)
    { id: "B.07", name: "Rocking Pelvis",               section: "Pelvic Placement", muscles: ["rectus_abdominis","erector","multifidus"], focus: "Pelvic ROM exploration", level: "Basic" },
    { id: "B.08", name: "Neutral to Imprint",           section: "Pelvic Placement", muscles: ["oblique","rectus_abdominis"], focus: "Pelvic position transitions", level: "Basic" },
    { id: "B.09", name: "Leg Slides",                   section: "Pelvic Placement", muscles: ["rectus_abdominis","oblique","quad"], focus: "Lumbo-pelvic stability", level: "Basic" },
    { id: "B.10", name: "Leg Lifts",                    section: "Pelvic Placement", muscles: ["rectus_abdominis","oblique","quad"], focus: "Open-chain stability", level: "Basic" },
    // Rib Cage (1)
    { id: "B.11", name: "Arm Raises",                   section: "Rib Cage",         muscles: ["rectus_abdominis","serratus","lat"], focus: "Thoracic + rib control", level: "Basic" },
    // Scapular (4)
    { id: "B.12", name: "Protraction & Retraction",     section: "Scapular",         muscles: ["serratus","trapezius","delt_back"], focus: "Scapular mobility", level: "Basic" },
    { id: "B.13", name: "Elevation & Depression",       section: "Scapular",         muscles: ["trapezius","serratus"], focus: "Upper trap release", level: "Basic" },
    { id: "B.14", name: "Arm Scissors",                 section: "Scapular",         muscles: ["serratus","trapezius","delt"], focus: "Scapular stability · sagittal", level: "Basic" },
    { id: "B.15", name: "Arm Circles",                  section: "Scapular",         muscles: ["delt","serratus","trapezius"], focus: "Glenohumeral ROM", level: "Basic" },
    // Head & Cervical (3)
    { id: "B.16", name: "Head Nods",                    section: "Head & Cervical",  muscles: ["trapezius"], focus: "Cranio-vertebral flexion", level: "Basic" },
    { id: "B.17", name: "Modified Ab Prep",             section: "Head & Cervical",  muscles: ["rectus_abdominis","oblique"], focus: "Thoracic curl without neck strain", level: "Basic" },
    { id: "B.18", name: "Modified Breast Stroke Prep",  section: "Head & Cervical",  muscles: ["erector","multifidus","trapezius"], focus: "Thoracic extension", level: "Basic" },
  ];

  // ═══════════════════ 66 REFORMER EXERCISES (STOTT) ═══════════════════
  const STOTT_REFORMER = [
    // 4.1 Footwork & Leg Work (11)
    { id: "SR.01", name: "Toes Apart Heels Together",    section: "Footwork",        muscles: ["quad","adductor","glute"], focus: "Footwork · vastus medialis", level: "Basic", spring: "3–4" },
    { id: "SR.02", name: "Wrap Toes on Bar",             section: "Footwork",        muscles: ["quad","calf","adductor"], focus: "Foot arch + inner thigh", level: "Basic", spring: "3–4" },
    { id: "SR.03", name: "Heels on Bar",                 section: "Footwork",        muscles: ["hamstring","quad","glute"], focus: "Heel drive · hamstring chain", level: "Basic", spring: "3–4" },
    { id: "SR.04", name: "High Half Toe",                section: "Footwork",        muscles: ["calf","tib","quad"], focus: "Ankle stability", level: "Basic", spring: "3–4" },
    { id: "SR.05", name: "Lower & Lift",                 section: "Footwork",        muscles: ["calf","tib"], focus: "Ankle mobility · gastrocnemius", level: "Basic", spring: "3–4" },
    { id: "SR.06", name: "Second Position · Parallel",   section: "Footwork",        muscles: ["quad","adductor","glute"], focus: "Wide-stance pelvic stability", level: "Basic", spring: "3–4" },
    { id: "SR.07", name: "Second Position · Lat. Rotated", section: "Footwork",      muscles: ["glute","glute_med","adductor"], focus: "Deep hip rotators", level: "Basic", spring: "3–4" },
    { id: "SR.08", name: "Second Position · Med. Rotated", section: "Footwork",      muscles: ["adductor","hamstring"], focus: "Medial hamstrings + TFL", level: "Basic", spring: "3–4" },
    { id: "SR.09", name: "One Leg Bent",                 section: "Footwork",        muscles: ["quad","glute_med"], focus: "Pelvic level · single leg", level: "Intermediate", spring: "2–3" },
    { id: "SR.10", name: "Bicycle",                      section: "Footwork",        muscles: ["quad","hamstring","rectus_abdominis"], focus: "Leg coordination", level: "Intermediate", spring: "2–3" },
    { id: "SR.11", name: "Single Heel",                  section: "Footwork",        muscles: ["quad","hamstring"], focus: "Unilateral quad strength", level: "Intermediate", spring: "2–3" },

    // 4.2 Core & Spinal Articulation (7)
    { id: "SR.12", name: "Hundred (Reformer)",           section: "Core",            muscles: ["rectus_abdominis","oblique","serratus"], focus: "Abdominal endurance · scapular stability", level: "Basic", spring: "2–3" },
    { id: "SR.13", name: "Bend & Stretch · Parallel",    section: "Core",            muscles: ["rectus_abdominis","quad","hamstring"], focus: "Inner unit vs strap pull", level: "Basic", spring: "2–3" },
    { id: "SR.14", name: "Bend & Stretch · Lat. Rotated", section: "Core",           muscles: ["adductor","glute"], focus: "Lateral rotation stability", level: "Intermediate", spring: "2–3" },
    { id: "SR.15", name: "Bend & Stretch · Med. Rotated", section: "Core",           muscles: ["adductor","hamstring"], focus: "Medial rotator control", level: "Intermediate", spring: "2–3" },
    { id: "SR.16", name: "Lift & Lower · Parallel",      section: "Core",            muscles: ["rectus_abdominis","hamstring"], focus: "Hamstring length + ab brace", level: "Intermediate", spring: "2–3" },
    { id: "SR.17", name: "Lift & Lower · Lat. Rotated",  section: "Core",            muscles: ["glute","adductor"], focus: "External rotators + glute", level: "Intermediate", spring: "2–3" },
    { id: "SR.18", name: "Adductor Stretch",             section: "Core",            muscles: ["adductor"], focus: "Eccentric inner-thigh control", level: "Intermediate", spring: "2–3" },

    // 4.3 Spinal Articulation & Hamstring (2)
    { id: "SR.19", name: "Short Spine Prep",             section: "Articulation",    muscles: ["rectus_abdominis","hamstring","multifidus"], focus: "Spinal articulation prep", level: "Intermediate", spring: "2" },
    { id: "SR.20", name: "Short Spine",                  section: "Articulation",    muscles: ["rectus_abdominis","multifidus","hamstring"], focus: "Vertebra-by-vertebra peel", level: "Intermediate", spring: "2" },

    // 4.4 Upper Body — Midback (5)
    { id: "SR.21", name: "Triceps Press",                section: "Upper Body",      muscles: ["tricep","serratus"], focus: "Triceps + scapular stability", level: "Basic", spring: "1–2" },
    { id: "SR.22", name: "Straight Down",                section: "Upper Body",      muscles: ["lat","delt_back"], focus: "Latissimus pull-down", level: "Basic", spring: "1–2" },
    { id: "SR.23", name: "Forty Five Degrees",           section: "Upper Body",      muscles: ["lat","oblique","rectus_abdominis"], focus: "Shoulder adduction · oblique brace", level: "Basic", spring: "1–2" },
    { id: "SR.24", name: "Side (Midback)",               section: "Upper Body",      muscles: ["pec","rectus_abdominis"], focus: "Pectoral adduction · core brace", level: "Basic", spring: "1–2" },
    { id: "SR.25", name: "Circles (Midback)",            section: "Upper Body",      muscles: ["delt","serratus","lat"], focus: "Shoulder mobility · controlled circles", level: "Intermediate", spring: "1–2" },

    // 4.4 Upper Body — Back Rowing (8)
    { id: "SR.26", name: "Plow",                         section: "Upper Body",      muscles: ["delt_back","trapezius","delt_back"], focus: "Shoulder retraction", level: "Basic", spring: "1–2" },
    { id: "SR.27", name: "Open Elbows",                  section: "Upper Body",      muscles: ["delt_back","trapezius"], focus: "Posterior deltoid + rhomboids", level: "Basic", spring: "1–2" },
    { id: "SR.28", name: "Airplane",                     section: "Upper Body",      muscles: ["delt_back","trapezius","lat"], focus: "Scapulo-thoracic stability", level: "Intermediate", spring: "1–2" },
    { id: "SR.29", name: "Biceps Curls",                 section: "Upper Body",      muscles: ["bicep","erector"], focus: "Biceps + upright posture", level: "Basic", spring: "1–2" },
    { id: "SR.30", name: "Triceps (Sitting)",            section: "Upper Body",      muscles: ["tricep","erector"], focus: "Triceps in sitting", level: "Basic", spring: "1–2" },
    { id: "SR.31", name: "Roll-Down",                    section: "Upper Body",      muscles: ["rectus_abdominis","multifidus"], focus: "Articulation + pelvic control", level: "Intermediate", spring: "1–2" },
    { id: "SR.32", name: "Roll-Down with Biceps Curls",  section: "Upper Body",      muscles: ["rectus_abdominis","bicep"], focus: "Abdominal endurance in C-curve", level: "Intermediate", spring: "1–2" },
    { id: "SR.33", name: "Roll-Down with Obliques",      section: "Upper Body",      muscles: ["oblique","rectus_abdominis"], focus: "Rotation under ab load", level: "Intermediate", spring: "1–2" },

    // 4.4 Upper Body — Side Arm (4)
    { id: "SR.34", name: "Internal Rotation",            section: "Upper Body",      muscles: ["pec","delt"], focus: "Subscapularis · rotator cuff", level: "Basic", spring: "1/2–1" },
    { id: "SR.35", name: "External Rotation",            section: "Upper Body",      muscles: ["delt_back","trapezius"], focus: "Infraspinatus · teres minor", level: "Basic", spring: "1/2–1" },
    { id: "SR.36", name: "Adduction (Side Arm)",         section: "Upper Body",      muscles: ["pec","lat"], focus: "Shoulder adduction", level: "Basic", spring: "1/2–1" },
    { id: "SR.37", name: "Abduction (Side Arm)",         section: "Upper Body",      muscles: ["delt","serratus"], focus: "Deltoid + serratus", level: "Intermediate", spring: "1/2–1" },

    // 4.4 Upper Body — Side Twist (1)
    { id: "SR.38", name: "Side Twist",                   section: "Upper Body",      muscles: ["oblique","rectus_abdominis"], focus: "Spinal spiral rotation", level: "Intermediate", spring: "1/2–1" },

    // 4.5 Integrated Mobility — Front Rowing (3)
    { id: "SR.39", name: "Straight Forward",             section: "Integration",     muscles: ["serratus","delt","erector"], focus: "Serratus + posture control", level: "Intermediate", spring: "1–2" },
    { id: "SR.40", name: "Second Position (Front Row)",  section: "Integration",     muscles: ["pec","serratus","rectus_abdominis"], focus: "Rib stability · horizontal adduction", level: "Intermediate", spring: "1–2" },
    { id: "SR.41", name: "Offering",                     section: "Integration",     muscles: ["delt","serratus","trapezius"], focus: "Flow continuity", level: "Intermediate", spring: "1–2" },

    // 4.5 Stomach Massage (3)
    { id: "SR.42", name: "Stomach Massage Prep",         section: "Integration",     muscles: ["rectus_abdominis","quad"], focus: "Deep abdominal initiation", level: "Basic", spring: "2–3" },
    { id: "SR.43", name: "Stomach Massage Round Back",   section: "Integration",     muscles: ["rectus_abdominis","calf","quad"], focus: "C-curve under spring load", level: "Intermediate", spring: "2–3" },
    { id: "SR.44", name: "Stomach Massage Straight Back", section: "Integration",    muscles: ["erector","rectus_abdominis","quad"], focus: "Upright trunk stability", level: "Intermediate", spring: "2–3" },

    // 4.5 Arms Pulling Straps (3)
    { id: "SR.45", name: "Plow (on Box)",                section: "Integration",     muscles: ["erector","trapezius","delt_back"], focus: "Thoracic extension on Box", level: "Intermediate", spring: "1/2–1" },
    { id: "SR.46", name: "Airplane (on Box)",            section: "Integration",     muscles: ["trapezius","delt_back","erector"], focus: "Mid/upper back integration", level: "Intermediate", spring: "1/2–1" },
    { id: "SR.47", name: "Triceps (on Box)",             section: "Integration",     muscles: ["tricep","erector","multifidus"], focus: "Prone stability + triceps", level: "Intermediate", spring: "1/2–1" },

    // 4.6 Short Box (4)
    { id: "SR.48", name: "Short Box · Round Back",       section: "Short Box",       muscles: ["rectus_abdominis","multifidus"], focus: "Articulation under load", level: "Intermediate", spring: "2" },
    { id: "SR.49", name: "Short Box · Straight Back",    section: "Short Box",       muscles: ["erector","rectus_abdominis"], focus: "Spinal extensor endurance", level: "Intermediate", spring: "2" },
    { id: "SR.50", name: "Short Box · Twist",            section: "Short Box",       muscles: ["oblique","erector"], focus: "Axial rotation in sitting", level: "Advanced", spring: "2" },
    { id: "SR.51", name: "Short Box · Tree",             section: "Short Box",       muscles: ["hamstring","rectus_abdominis"], focus: "Hamstring length + pelvic control", level: "Intermediate", spring: "2" },

    // 4.7 Full Body Integration & Stretch (15)
    { id: "SR.52", name: "Elephant · Round Back",        section: "Full Body",       muscles: ["rectus_abdominis","hamstring","glute"], focus: "Hip-spine dissociation", level: "Intermediate", spring: "1–2" },
    { id: "SR.53", name: "Elephant · Straight Back",     section: "Full Body",       muscles: ["rectus_abdominis","hamstring"], focus: "Flat-back hamstring stretch", level: "Intermediate", spring: "1–2" },
    { id: "SR.54", name: "Mermaid",                      section: "Full Body",       muscles: ["oblique","lat","serratus"], focus: "Coronal-plane mobility", level: "Intermediate", spring: "1" },
    { id: "SR.55", name: "Leg Circles · Parallel",       section: "Full Body",       muscles: ["adductor","glute","rectus_abdominis"], focus: "Hip circumduction", level: "Intermediate", spring: "2" },
    { id: "SR.56", name: "Leg Circles · Lat. Rotated",   section: "Full Body",       muscles: ["glute","glute_med","adductor"], focus: "Open-hip circumduction", level: "Intermediate", spring: "2" },
    { id: "SR.57", name: "Leg Circles · Med. Rotated",   section: "Full Body",       muscles: ["adductor","hamstring"], focus: "Medial rotation control", level: "Intermediate", spring: "2" },
    { id: "SR.58", name: "Knee Stretches Prep",          section: "Full Body",       muscles: ["rectus_abdominis","multifidus"], focus: "Lumbar articulation from kneeling", level: "Intermediate", spring: "2" },
    { id: "SR.59", name: "Knee Stretches · Round Back",  section: "Full Body",       muscles: ["rectus_abdominis","quad","glute"], focus: "C-curve under recoil", level: "Intermediate", spring: "2" },
    { id: "SR.60", name: "Knee Stretches · Straight Back", section: "Full Body",     muscles: ["quad","rectus_abdominis","erector"], focus: "Flat-back quad + ab work", level: "Intermediate", spring: "2" },
    { id: "SR.61", name: "Running",                      section: "Full Body",       muscles: ["calf","tib","quad"], focus: "Ankle mobility · leg coordination", level: "Basic", spring: "2–3" },
    { id: "SR.62", name: "Hip Lift (Pelvic Press)",      section: "Full Body",       muscles: ["glute","hamstring","multifidus"], focus: "Isometric hip + hamstrings", level: "Intermediate", spring: "2–3" },
    { id: "SR.63", name: "Hip Rolls",                    section: "Full Body",       muscles: ["multifidus","glute","hamstring"], focus: "Articulation + glute engagement", level: "Intermediate", spring: "2–3" },
    { id: "SR.64", name: "Single Thigh Stretch",         section: "Full Body",       muscles: ["quad","glute","rectus_abdominis"], focus: "Hip-flexor stretch + pelvic stability", level: "Intermediate", spring: "1–2" },
    { id: "SR.65", name: "Side Splits · Abduction",      section: "Full Body",       muscles: ["adductor","glute_med"], focus: "Eccentric inner thigh control", level: "Advanced", spring: "1–2" },
    { id: "SR.66", name: "Side Splits · Adduction",      section: "Full Body",       muscles: ["adductor"], focus: "Adductor strength against recoil", level: "Advanced", spring: "1/2–1" },
  ];

  // Append to EXERCISES with full structure
  FOUNDATIONS.forEach((ex, i) => {
    E.push({
      ...ex,
      apparatus: "Foundations",
      duration: "2m",
      order: baseOrder + i + 1,
      origin: "STOTT PILATES Basic Principles",
    });
  });
  STOTT_REFORMER.forEach((ex, i) => {
    E.push({
      ...ex,
      apparatus: "Reformer · STOTT",
      duration: "3m",
      order: baseOrder + FOUNDATIONS.length + i + 1,
      origin: "STOTT PILATES Reformer Manual",
    });
  });

  // Recompute each muscle's exercise list now that the STOTT exercises are registered
  const M = window.PilatesAnatomy.MUSCLES;
  const forMuscle = window.PilatesAnatomy.exercisesForMuscle;
  if (M && forMuscle) {
    Object.keys(M).forEach(id => { M[id].exercises = forMuscle(id); });
  }
})();
