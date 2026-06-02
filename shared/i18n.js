// Lightweight i18n for pilates.exe — supports English (en) and Thai (th).
// Exposes window.PilatesI18n with: getLang, setLang, t, subscribe.
// Auto-applies translations to any element with [data-i18n="key"] (text)
// or [data-i18n-attr="attr:key"] (attribute, e.g. placeholder).

(function() {
  const STORAGE_KEY = "pilates-lang";
  const DEFAULT_LANG = "en";
  const LANGS = ["en", "th"];

  // ─── TRANSLATIONS ────────────────────────────────────────────────────
  const T = {
    en: {
      // Navigation
      "nav.method": "Method",
      "nav.anatomy": "Anatomy",
      "nav.posture": "Posture",
      "nav.encyclopedia": "Encyclopedia",
      "nav.scoliosis": "Scoliosis",
      "nav.quiz": "Quiz",
      "nav.program": "Program",
      "nav.about": "About",
      "nav.membership": "Membership",
      "nav.signin": "Sign in",
      "nav.cta": "Create account →",

      // Hero
      "hero.eyebrow.issue": "Issue I · The Cylinder",
      "hero.eyebrow.live": "Live · open beta",
      "hero.title.line1": "A",
      "hero.title.line2": "study",
      "hero.title.line3": "of the",
      "hero.title.line4": "moving",
      "hero.title.line5": "body.",
      "hero.lede": "pilates.exe is a knowledge platform for Pilates instructors and practitioners — every session reasoned from biomechanics, motor-unit recruitment and posture analysis. 43 muscle groups. 112 classical exercises, fully indexed — drag them into your own programs.",
      "hero.cta.primary": "Open the anatomy →",
      "hero.cta.secondary": "Browse exercises",
      "hero.side.issue": "· Issue I · May 2026",
      "hero.side.exercises": "exercises",
      "hero.side.exercises_sub": "classical canon · mat + reformer",
      "hero.side.muscles": "muscle groups",
      "hero.side.muscles_sub": "interactive · click to learn",
      "hero.side.sessions": "progressive sessions",
      "hero.side.sessions_sub": "weekly · live & on-demand",

      // Method section
      "method.num": "§ 01",
      "method.title.a": "A working",
      "method.title.b": "doctrine",
      "method.meta": "Six principles · all sessions descend from these",

      // Anatomy section
      "anatomy.num": "§ 02 · The plate",
      "anatomy.title.a": "The",
      "anatomy.title.b": "anatomy",
      "anatomy.title.c": "module",
      "anatomy.meta": "interactive · hover · click",
      "anatomy.lede": "A live anatomical reference. Hover any group to identify; click to open its prescription — function, clinical pattern, and the classical Pilates exercises that recruit it. Toggle the layer to surface the deep stabilisers — the multifidi — most platforms hide.",

      // Posture section
      "posture.num": "§ 03 · Assessment",
      "posture.title.a": "Posture",
      "posture.title.b": "& movement",
      "posture.meta": "postural typology · leg alignment · standing tests",
      "posture.lede": "Before prescribing exercise, read the body. Four postural archetypes, three leg-alignment patterns, six standing tests — an instructor's eye for what's tight, what's weak, and what's compensating.",
      "posture.tab.types": "Posture Types",
      "posture.tab.types.count": "4 + 2 syndromes",
      "posture.tab.legs": "Leg Alignment",
      "posture.tab.legs.count": "4 patterns",
      "posture.tab.feet": "Foot & Ankle",
      "posture.tab.feet.count": "2 patterns",
      "posture.tab.movement": "Movement Assessment",
      "posture.tab.movement.count": "6 tests",
      "posture.col.strengthen": "// strengthen",
      "posture.col.stretch": "// stretch · mobilize",
      "posture.col.protocol": "// pilates protocol",
      "posture.col.cue": "// movement cue",
      "posture.col.exercises": "// recommended exercises",
      "posture.related": "Related to",

      // Encyclopedia section
      "enc.num": "§ 04",
      "enc.title.a": "Exercise",
      "enc.title.b": "encyclopedia",
      "enc.meta": "classical canon · 4 apparatus",
      "enc.search.placeholder": "search by name or focus",
      "enc.filter.apparatus": "Apparatus",
      "enc.filter.level": "Level",
      "enc.filter.muscle": "Muscle",
      "enc.filter.all": "All",
      "enc.count.label": "of {total} exercises",
      "enc.jump.label": "// jump to",
      "enc.empty": "· no exercises match · ",
      "enc.empty.reset": "reset →",

      // Scoliosis section
      "scoli.num": "§ 05 · Special Case",
      "scoli.title.a": "Scoliosis",
      "scoli.title.b": "protocol",
      "scoli.meta": "Lehnert-Schroth · 3C / 4C · 5-phase Schroth-informed sequence",

      // Quiz section
      "quiz.num": "§ 07 · Examination",
      "quiz.title.a": "Interactive",
      "quiz.title.b": "quiz",
      "quiz.meta": "20 questions · 8 topics · sourced from the curriculum",

      "modal.setup": "Setup",
      "modal.breath": "Breath",
      "modal.execution": "Execution",
      "modal.avoid": "Common errors · avoid",
      "modal.modifications": "Modifications",
      "modal.prescription": "Prescription",
      "modal.sequence": "Sequence position",
      "modal.muscles": "Primary muscles",
      "modal.video.heading": "Video reference",
      "modal.video.youtube": "Watch on YouTube",
      "modal.video.pilatesology": "Watch on Pilatesology",
      "modal.video.search": "search",
      "modal.video.direct": "direct link",

      // Program section
      "program.num": "§ 06 · Studio",
      "program.title.a": "Build a",
      "program.title.b": "program",
      "program.meta": "drag · sequence · save",
      "program.lede": "Assemble your own session. Drag exercises from the classical canon into a sequence, name it, and save it to your account — your programs are always one click away from your name.",

      // Membership section
      "membership.num": "§ 08 · Member",
      "membership.title.a": "Sign up.",
      "membership.title.b": "Unlock",
      "membership.title.c": "exclusive",
      "membership.title.d": "modules.",
      "coffee.head": "Buy me a coffee",
      "coffee.body": "pilates.exe is free, and always will be. If it has helped your practice or your teaching, a coffee keeps the late-night updates coming. Thank you — truly.",
      "coffee.meta": "PromptPay · Thai QR · scan with any banking app",
      "membership.intro": "Sign up to unlock the members-only area — dive into the exercise encyclopedia with detailed cues, modifications and reference videos for every move; follow the scoliosis protocol; and use the program builder to drag-drop exercises into your own sequence and save it to your profile. Free forever — no credit card, no commitment.",
      "membership.feature.encyclopedia": "Exercise encyclopedia · cues, modifications & reference video for 112 exercises",
      "membership.feature.scoliosis": "Scoliosis protocol · 5 phases · Schroth-informed sequence",
      "membership.feature.program": "Build a program · drag & drop · save to your profile",
      "membership.feature.anatomy": "Full anatomy module · 43 muscle groups · 2 layers",
      "membership.feature.posture": "Posture & movement assessment · 4 archetypes",
      "membership.feature.cancel": "Free account · no credit card · no commitment",
      "membership.cta": "Create free account →",

      // Member menu
      "member.modules": "Your modules",
      "member.programs": "Your programs",
      "member.account": "Manage account",
      "member.signout": "Sign out",

      // Newsletter
      "news.eyebrow": "· The newsletter · weekly",
      "news.title.a": "Subscribe to",
      "news.title.b": "the practice.",
      "news.body": "One issue per week. A new session, an annotated exercise, a clinical case. Written for instructors and practitioners.",
      "news.email.placeholder": "your@email",
      "news.cta": "Subscribe",
      "news.check.weekly": "· Weekly session",
      "news.check.case": "· Clinical case",
      "news.check.workshops": "· Member workshops",
      "news.confirm": "[OK] subscribed. expect your first issue tuesday 08:00.",
      "news.legal": "By subscribing you agree to receive editorial. Unsubscribe in one click.",

      // Footer
      "footer.tagline": "Made by pilates lover in Bangkok, Thailand.",
      "footer.col.practice": "Practice",
      "footer.col.study": "Study",
      "footer.col.account": "Account",
      "footer.link.program": "Build a program",
      "footer.link.anatomy": "Anatomy module",
      "footer.link.encyclopedia": "Encyclopedia",
      "footer.link.posture": "Posture & movement",
      "footer.link.method": "The method",
      "footer.link.scoliosis": "Scoliosis protocol",
      "footer.link.quiz": "Interactive quiz",
      "footer.link.about": "About",
      "footer.link.newsletter": "Newsletter",
      "footer.link.membership": "Membership",
      "footer.link.signin": "Sign in",
      "footer.link.support": "Support · FAQ",
      "footer.colophon.set": "For instructors & practitioners",

      // Hero side stats
      "hero.stat.exercises": "exercises",
      "hero.stat.exercises.k": "classical canon · mat + reformer",
      "hero.stat.groups": "groups",
      "hero.stat.groups.k": "muscle groups · anterior + posterior",
      "hero.stat.sessions": "sessions",
      "hero.stat.sessions.k": "progressive · ~250 min",
      "hero.stat.updates": "updates",
      "hero.stat.updates.k": "new sessions · weekly",
      "hero.scroll": "scroll",

      // Ticker
      "ticker.terms": "· biomechanics · motor-unit recruitment · intra-abdominal pressure · segmental stability · closed kinetic chain · upper crossed syndrome · lower crossed syndrome · sliding filament theory · eccentric control · lateral breathing ·",

      // Anatomy lede
      "anatomy.lede.full": "A live anatomical reference — 43 muscles on the interactive plate. Hover any group to identify; click to open its prescription — function, clinical pattern, and the classical Pilates exercises that recruit it. Toggle the layer to surface the deep core — transversus abdominis, the diaphragm and the multifidi — that most platforms hide. The complete muscle atlas follows below.",

      // Muscle atlas
      "mratlas.appendix": "§ 02 · Appendix",
      "mratlas.title": "The complete muscle atlas",
      "mratlas.intro": "Every muscle of the human movement system, grouped by region — the full reference behind the interactive plate above. Names marked on the plate are explorable; the rest are catalogued here for completeness.",
      "mratlas.g1": "Head & Neck",
      "mratlas.g2": "Back & Spine",
      "mratlas.g3": "Respiration",
      "mratlas.g4": "Abdominals",
      "mratlas.g5": "Shoulder & Chest",
      "mratlas.g6": "Arm, Forearm & Hand",
      "mratlas.g7": "Hip & Pelvis",
      "mratlas.g8": "Thigh",
      "mratlas.g9": "Lower Leg & Foot",
      "mratlas.s.superficial": "Superficial",
      "mratlas.s.erector": "Deep · erector spinae",
      "mratlas.s.deepest": "Deepest layer",
      "mratlas.s.scapular": "Scapular movers",
      "mratlas.s.humeral": "Humeral movers",
      "mratlas.s.cuff": "Rotator cuff",
      "mratlas.s.upperarm": "Upper arm",
      "mratlas.s.forearmrot": "Forearm · rotation",
      "mratlas.s.forearmflex": "Forearm · flexors",
      "mratlas.s.forearmext": "Forearm · extensors",
      "mratlas.s.thenar": "Hand · thenar",
      "mratlas.s.handinter": "Hand · intermediate",
      "mratlas.s.hypothenar": "Hand · hypothenar",
      "mratlas.s.pelvicfloor": "Pelvic floor",
      "mratlas.s.gluteals": "Gluteals",
      "mratlas.s.deeprotators": "Deep lateral rotators",
      "mratlas.s.hip": "Hip",
      "mratlas.s.quads": "Anterior · quadriceps femoris",
      "mratlas.s.antother": "Anterior · other",
      "mratlas.s.adductors": "Medial · adductors",
      "mratlas.s.hamstrings": "Posterior · hamstrings",
      "mratlas.s.antleg": "Anterior leg",
      "mratlas.s.latleg": "Lateral leg",
      "mratlas.s.postlegsup": "Posterior leg · superficial",
      "mratlas.s.postlegdeep": "Posterior leg · deep",
      "mratlas.s.footdorsal": "Foot · dorsal",
      "mratlas.s.footplantar": "Foot · plantar",
      "mratlas.d.platysma": "depresses the jaw & lower lip",
      "mratlas.d.scm": "flexes & rotates the head",
      "mratlas.d.levscap": "elevates the scapula",
      "mratlas.d.longuscolli": "flexes & side-bends the neck",
      "mratlas.d.splenius": "rotates & extends the head",
      "mratlas.d.semispinalis": "extends the head & neck",
      "mratlas.d.diaphragm": "primary muscle of inhalation",
      "mratlas.d.extintercostals": "elevate the ribs · inhalation",
      "mratlas.d.intintercostals": "depress the ribs · exhalation",
      "mratlas.d.transthoracis": "accessory expiration",
      "mratlas.d.scalenes": "accessory inspiration",
      "mratlas.d.rectusabd": "trunk flexion",
      "mratlas.d.oblique": "rotation & lateral flexion",
      "mratlas.d.tva": "the deep core corset",
      "mratlas.d.pyramidalis": "tenses the linea alba",
      "mratlas.d.psoas": "flexes the trunk & thigh",
      "mratlas.d.tfl": "hip flexion & abduction",

      // Member gate
      "lock.eyebrow": "Members only",
      "lock.reserved": "is reserved for members",
      "lock.text": "Create a free account or sign in to unlock this module.",
      "lock.create": "Create account →",
      "lock.unlocking": "Unlocking…",
      "lock.error": "Couldn't load",
      "lock.errortext": "Something went wrong unlocking this module.",
      "lock.retry": "Retry",
      "lock.title.encyclopedia": "The exercise encyclopedia",
      "lock.title.scoliosis": "The scoliosis protocol",

      // About page
      "about.eyebrow": "About · The instructor",
      "about.role.line1": "Tech girl. Gym girl.",
      "about.role.line2a": "Certified Yoga Teacher · ",
      "about.role.line2b": "Yoga Therapy",
      "about.role.line3a": "Pilates Instructor ",
      "about.role.line3b": "(in training)",
      "about.chip.location": "location",
      "about.chip.city": "Bangkok, Thailand",
      "about.chip.email": "email",
      "about.s1.titleA": "Where Algorithmic",
      "about.s1.titleB": "Precision",
      "about.s1.titleC": "Meets Mindful Movement",
      "about.s1.p1": "Hi everyone! My name is Chao. I am currently training to become a Pilates instructor. My life revolves around two worlds that might seem polar opposite:",
      "about.s1.p2": "One is the world of Data Science, which I'm currently upgrading toward AI Engineering. The other is the physical world where I push my limits as a Yoga Instructor and HYROX athlete. However, the perfect bridge I've discovered between these two worlds is Pilates.",
      "about.s1.p3": "For me, Pilates isn't just exercise; it is the science of 'Contrology'—a practice filled with fascinating logic:",
      "about.s1.logic.input.k": "Input:",
      "about.s1.logic.input.v": "Every breath, calculated and intentional.",
      "about.s1.logic.proc.k": "Processing:",
      "about.s1.logic.proc.v": "The alignment of structure and the activation of the core.",
      "about.s1.logic.out.k": "Output:",
      "about.s1.logic.out.v": "Every movement executed with maximum efficiency.",
      "about.s1.p4": "It's exactly like optimizing an AI model to achieve peak precision.",
      "about.s1.p5": "I've created this space to share a different perspective. I want to be a Pilates instructor who helps you understand your body deeply — just as I understand data mechanisms — so that every movement you make is defined by control, precision, purpose, and your absolute maximum potential. ^^",
      "about.vb.hyrox": "HYROX · the floor",
      "about.vb.studio": "The studio · reformer & sound",
      "about.vb.teaching": "Teaching · Bangkok",
      "about.vb.yoga": "Yoga practice",
      "about.vb.india": "Yoga Vidya Gurukul · India",
      "about.s2.title": "Education",
      "about.edu.msc.degree": "Master of Science in Computer Science",
      "about.edu.msc.org": "Thammasat University",
      "about.edu.msc.pub": "Published",
      "about.edu.bba.degree": "Bachelor of International Business Management in Accounting and Finance",
      "about.edu.bba.org": "Ritsumeikan Asia Pacific University, Japan",
      "about.edu.bba.li1": "Full Tuition Reduction Scholarship.",
      "about.edu.bba.li2": "International Exchange Program (Year 3) at University of Hertfordshire, UK.",
      "about.s3.titleA": "Languages",
      "about.s3.titleB": "& credentials",
      "about.s3.langHead": "Languages",
      "about.lang.thai": "Thai",
      "about.lang.fluent": "Fluent",
      "about.lang.english": "English",
      "about.lang.bilingual": "Bilingual",
      "about.lang.japanese": "Japanese",
      "about.lang.intermediate": "Intermediate",
      "about.lang.chinese": "Chinese",
      "about.s3.certHead": "Certifications & Achievements",
      "about.cert.c1.t": "HYROX Bangkok Solo Finisher",
      "about.cert.c1.d": "Finished within 1:54 hours.",
      "about.cert.c2.t": "International Yoga Conference",
      "about.cert.c2.d": "Participant · Yoga Vidya Gurukul (India).",
      "about.cert.c3.t": "Scoliosis Intervention Training",
      "about.cert.c3.d": "16-Hour Training — Optimizing Outcomes from Assessments to Exercise Progression · Synergy Pilates Studio.",
      "about.cert.c4.t": "Sound Healing Training",
      "about.cert.c4.d": "Crystal bowls and Tibetan bowls.",
      "about.cert.c5.t": "75-Hour Yoga Therapy & Ayurveda",
      "about.cert.c5.d": "Certified by Yoga Vidya Gurukul · Bangkok Yoga.",
      "about.cert.c6.t": "200-Hour Certified Yoga Teacher",
      "about.cert.c6.d": "Certified by Bangkok Yoga, Yoga Vidya Gurukul (India), Yoga Alliance (RYT-200), and the Ministry of Education (Thailand).",
      "about.footer.back": "← Back to pilates.exe",

      // Program builder
      "pg.posture.type": "Posture type",
      "pg.posture.legs": "Leg alignment",
      "pg.posture.feet": "Foot & ankle",
      "pg.posture.kypholordosis": "Kypho-Lordosis",
      "pg.posture.flatback": "Flat Back",
      "pg.posture.swayback": "Sway Back",
      "pg.posture.varum": "Bow-Leg",
      "pg.posture.valgum": "Knock-Knee",
      "pg.posture.recurvatum": "Hyperextended Knees",
      "pg.posture.supination": "Supination / Toe-in",
      "pg.posture.pronation": "Pronation / Toe-out",
      "pg.name.placeholder": "Name this program…",
      "pg.new": "New",
      "pg.newprogram": "＋ New program",
      "pg.delete": "Delete",
      "pg.saving": "Saving…",
      "pg.update": "Update",
      "pg.save": "Save program",
      "pg.untitled": "Untitled program",
      "pg.msg.loaded": "Loaded “{name}”",
      "pg.msg.signin": "Sign in to save your program",
      "pg.msg.addone": "Add at least one exercise first",
      "pg.msg.saved": "Saved “{name}” to your account",
      "pg.msg.savefail": "Couldn't save — please try again",
      "pg.msg.deleted": "Program deleted",
      "pg.msg.deletefail": "Couldn't delete — please try again",
      "pg.signin.note.a": "Build your sequence freely below. To ",
      "pg.signin.note.save": "save",
      "pg.signin.note.b": " it and reopen it anytime from your name menu, ",
      "pg.signin.note.link": "create a free account or sign in",
      "pg.library": "Exercise library",
      "pg.search.placeholder": "Search exercises…",
      "pg.filter.allapp": "All apparatus",
      "pg.filter.allmuscle": "All muscle groups",
      "pg.filter.allposture": "All posture focus",
      "pg.title.cues": "View cues & video",
      "pg.title.add": "Add to program",
      "pg.empty.nomatch": "No exercises match",
      "pg.yourprogram": "Your program",
      "pg.drop.here": "Drag exercises here",
      "pg.drop.sub": "or press + on any exercise · click a card for cues & video",
      "pg.title.remove": "Remove",
      "pg.summary.exercises": "exercises",
      "pg.summary.min": "min",

      // Section index card descriptions (index.html)
      "index.card.method.desc": "Six biomechanics principles all sessions descend from — breath, cylinder, lever, motor recruitment, contraction, filament.",
      "index.card.anatomy.desc": "An interactive plate of 43 muscle groups. Hover to identify, click to open the prescription — and toggle the layer for the deep core.",
      "index.card.posture.desc": "Four postural archetypes, three leg-alignment patterns, six standing tests — an instructor's eye for what's tight and what's weak.",
      "index.card.enc.desc": "112 classical exercises across mat, reformer, Cadillac and chair — cues, modifications, reference video.",
      "index.card.scoli.desc": "A Schroth-informed five-phase sequence for the Lehnert-Schroth 3C and 4C curve patterns.",
      "index.card.program.desc": "Drag exercises from the canon into a sequence. Name it, save it. Your programs are always one click away from your name.",
      "index.card.quiz.desc": "Twenty questions across eight topics — sourced directly from the pilates.exe curriculum.",
      "index.card.foot.open": "open",
      "index.card.foot.member": "member",

      // Language toggle
      "lang.label": "Language",
    },
    th: {
      // Navigation
      "nav.method": "หลักการ",
      "nav.anatomy": "กายวิภาค",
      "nav.posture": "ท่าทาง",
      "nav.encyclopedia": "คลังท่าฝึก",
      "nav.scoliosis": "หลังคด",
      "nav.quiz": "ทดสอบความรู้",
      "nav.program": "จัดคลาส",
      "nav.about": "เกี่ยวกับเรา",
      "nav.membership": "สมาชิก",
      "nav.signin": "เข้าสู่ระบบ",
      "nav.cta": "สมัครเลย →",

      // Hero
      "hero.eyebrow.issue": "Issue I · The Cylinder",
      "hero.eyebrow.live": "Live · open beta",
      "hero.title.line1": "มา",
      "hero.title.line2": "เจาะลึก",
      "hero.title.line3": "การ",
      "hero.title.line4": "เคลื่อนไหว",
      "hero.title.line5": "ของร่างกาย!",
      "hero.lede": "pilates.exe คือแหล่งรวมความรู้สำหรับครูพิลาทิสและคนที่รักพิลาทิสทุกคนเลย — เราสรุปมาให้แล้วตามหลักสรีรศาสตร์ ทั้งเรื่องกล้ามเนื้อและการจัดท่าทางให้เป๊ะที่สุดนะ จัดเต็มกล้ามเนื้อ 43 กลุ่ม กับท่าออกกำลังกายมาตรฐานอีก 112 ท่า ค้นหาง่ายสุดๆ เลือกท่าที่สนใจแล้ว drag & drop จัดโปรแกรมส่วนตัวได้เลย!",
      "hero.cta.primary": "เปิดดู Anatomy เลย →",
      "hero.cta.secondary": "ดูท่าออกกำลังกาย",
      "hero.side.issue": "· Issue I · พฤษภาคม 2026",
      "hero.side.exercises": "ท่าฝึก",
      "hero.side.exercises_sub": "ท่ามาตรฐาน · เสื่อ + รีฟอร์มเมอร์",
      "hero.side.muscles": "กลุ่มกล้ามเนื้อ",
      "hero.side.muscles_sub": "กดเล่นได้ · คลิกเพื่อเรียนรู้",
      "hero.side.sessions": "คลาสไล่ระดับ",
      "hero.side.sessions_sub": "รายสัปดาห์ · สด & ดูย้อนหลัง",

      // Method section
      "method.num": "§ 01",
      "method.title.a": "หัวใจสำคัญของ",
      "method.title.b": "การขยับร่างกาย",
      "method.meta": "6 หลักการ · ทุกคลาสยึดหลักนี้เป็นฐาน",

      // Anatomy section
      "anatomy.num": "§ 02 · แผ่น Anatomy",
      "anatomy.title.a": "",
      "anatomy.title.b": "Anatomy",
      "anatomy.title.c": "Module",
      "anatomy.meta": "เล่นได้ · เอาเม้าส์ไปวาง · คลิกดูข้อมูล",
      "anatomy.lede": "แหล่งรวมข้อมูล anatomy แบบสดๆ แค่เอาเม้าส์ไปวางก็รู้เลยว่าเป็นกล้ามเนื้อส่วนไหนนะ คลิกเพื่อดูการ์ดวิธีการฝึก — หน้าที่ ปัญหาที่มักพบ และท่าพิลาทิสคลาสสิกที่กระตุ้นกล้ามเนื้อมัดนั้น สลับชั้นเพื่อดูกล้ามเนื้อชั้นลึกอย่าง multifidi ที่ไม่ค่อยได้ยินคนพูดถึงด้วยล่ะ",

      // Posture section
      "posture.num": "§ 03 · การประเมิน",
      "posture.title.a": "ท่าทาง",
      "posture.title.b": "& การเคลื่อนไหว",
      "posture.meta": "ประเภทท่าทาง · แนวขา · ท่าเช็คขณะยืน",
      "posture.lede": "ก่อนจะเริ่มฝึก ต้องหัด \"มองร่างกาย\" ให้ขาดก่อนนะ มี 6 ท่าเช็คขณะยืน 4 รูปแบบท่าทาง 3 แนวขา และเท้า ข้อเท้า — มาดูให้ออกว่าตรงไหนตึง ตรงไหนอ่อนแรง หรือตรงไหนที่ทำงานหนักเกินไป",
      "posture.tab.types": "ประเภทท่าทาง",
      "posture.tab.types.count": "4 ประเภท + 2 ซินโดรม",
      "posture.tab.legs": "แนวขา",
      "posture.tab.legs.count": "4 รูปแบบ",
      "posture.tab.feet": "เท้า & ข้อเท้า",
      "posture.tab.feet.count": "2 รูปแบบ",
      "posture.tab.movement": "เช็คการเคลื่อนไหว",
      "posture.tab.movement.count": "6 ท่าทดสอบ",
      "posture.col.strengthen": "// เสริมความแข็งแรง",
      "posture.col.stretch": "// ยืด · คลายให้ลื่น",
      "posture.col.protocol": "// โปรแกรมพิลาทิส",
      "posture.col.cue": "// คำสั่งเวลาขยับ",
      "posture.col.exercises": "// ท่าที่แนะนำ",
      "posture.related": "เกี่ยวข้องกับ",

      // Encyclopedia section
      "enc.num": "§ 04",
      "enc.title.a": "คลังท่าฝึก",
      "enc.title.b": "ฉบับสมบูรณ์",
      "enc.meta": "ท่ามาตรฐาน Classical · 4 อุปกรณ์",
      "enc.search.placeholder": "ค้นด้วยชื่อท่าหรือกล้ามเนื้อที่อยากเล่น",
      "enc.filter.apparatus": "อุปกรณ์",
      "enc.filter.level": "ระดับ",
      "enc.filter.muscle": "กล้ามเนื้อ",
      "enc.filter.all": "ทั้งหมด",
      "enc.count.label": "จาก {total} ท่าฝึก",
      "enc.jump.label": "// ข้ามไปที่",
      "enc.empty": "· ไม่เจอท่าที่ตรงเลยล่ะ · ",
      "enc.empty.reset": "รีเซ็ต →",

      // Scoliosis section
      "scoli.num": "§ 05 · กรณีพิเศษ",
      "scoli.title.a": "โปรแกรมดูแล",
      "scoli.title.b": "กระดูกสันหลังคด",
      "scoli.meta": "Lehnert-Schroth · 3C / 4C · ลำดับ 5 ขั้นตามแนวทาง Schroth",

      // Quiz section
      "quiz.num": "§ 07 · ลองวิชา",
      "quiz.title.a": "แบบทดสอบ",
      "quiz.title.b": "ลองวิชา",
      "quiz.meta": "20 ข้อ · 8 หัวข้อ · คัดมาจากหลักสูตร",

      "modal.setup": "ท่าเตรียม",
      "modal.breath": "การหายใจ",
      "modal.execution": "วิธีทำ",
      "modal.avoid": "สิ่งที่ต้องเลี่ยง",
      "modal.modifications": "ปรับท่าได้แบบนี้",
      "modal.prescription": "ฝึกกี่ครั้งดี",
      "modal.sequence": "ลำดับในชุดท่า",
      "modal.muscles": "กล้ามเนื้อหลักที่ใช้",
      "modal.video.heading": "วิดีโออ้างอิง",
      "modal.video.youtube": "ดูบน YouTube",
      "modal.video.pilatesology": "ดูบน Pilatesology",
      "modal.video.search": "ค้นหา",
      "modal.video.direct": "ลิงก์ตรง",

      // Program section
      "program.num": "§ 06 · Studio",
      "program.title.a": "ออกแบบ",
      "program.title.b": "คลาสของตัวเอง",
      "program.meta": "ลาก · จัดลำดับ · บันทึก",
      "program.lede": "ออกแบบคลาสเองได้เลย อยากฝึกท่าไหนก็ลากจากการ์ดฝั่งซ้ายมือ (กดเข้าไปดูรายละเอียดของท่าได้เลยนะ) มาวางจัดลำดับเองได้ ตั้งชื่อ แล้วบันทึกเข้าโปรไฟล์ — กดคลิกเดียวก็เริ่มฝึกได้ทันทีเลยล่ะ",

      // Membership section
      "membership.num": "§ 08 · สมาชิก",
      "membership.title.a": "สมัครเลย",
      "membership.title.b": "ปลดล็อก",
      "membership.title.c": "ทุกโมดูล",
      "membership.title.d": "พิเศษ!",
      "coffee.head": "แวะเลี้ยงกาแฟกันได้นะ",
      "coffee.body": "pilates.exe ใช้ฟรีได้ตลอด ไม่มีกั๊กแน่นอนค่ะ ถ้าใครใช้แล้วรู้สึกว่าช่วยให้ฝึกหรือสอนได้ดีขึ้น สนับสนุนค่ากาแฟสักนิด จะได้มีแรงมาอัปเดตระบบให้บ่อย ๆ นะคะ ขอบคุณมาก ๆ เลยค่ะ",
      "coffee.meta": "พร้อมเพย์ · Thai QR · สแกนด้วยแอปธนาคารไหนก็ได้",
      "membership.intro": "สมัครเพื่อปลดล็อกพื้นที่เฉพาะสมาชิกกันนะ — เข้าไปดูคลังท่าฝึกแบบเต็มๆ ทุกท่ามีคำแนะนำ การปรับท่า และวิดีโออ้างอิงให้ดูประกอบ, ลองโปรแกรมดูแลกระดูกสันหลังคด, แล้วก็ใช้ Program Builder ลากท่าที่ชอบมาจัดคลาสของตัวเองแล้วเซฟเข้าโปรไฟล์ได้เลยล่ะ ฟรีตลอดไปนะ ไม่ต้องใช้บัตรเครดิตเลยค่ะ",
      "membership.feature.encyclopedia": "คลังท่าฝึก · คำแนะนำ การปรับท่า & วิดีโออ้างอิงครบ 112 ท่า",
      "membership.feature.scoliosis": "โปรแกรมหลังคด · 5 ขั้นตอนตามแนวทาง Schroth",
      "membership.feature.program": "จัดคลาสเอง · ลาก & วาง · บันทึกเข้าโปรไฟล์",
      "membership.feature.anatomy": "Anatomy module ครบเครื่อง · กล้ามเนื้อ 43 กลุ่ม · 2 ชั้น",
      "membership.feature.posture": "ประเมินท่าทาง & การเคลื่อนไหว · 4 รูปแบบ",
      "membership.feature.cancel": "บัญชีฟรี · ไม่ต้องใช้บัตรเครดิต · ไม่มีข้อผูกมัด",
      "membership.cta": "สมัครฟรีเลย →",

      // Member menu
      "member.modules": "โมดูลของคุณ",
      "member.programs": "คลาสของคุณ",
      "member.account": "จัดการบัญชี",
      "member.signout": "ออกจากระบบ",

      // Newsletter
      "news.eyebrow": "· จดหมายข่าว · รายสัปดาห์",
      "news.title.a": "สมัครรับ",
      "news.title.b": "ข่าวการฝึก",
      "news.body": "ส่งให้สัปดาห์ละฉบับ มีคลาสใหม่ ท่าฝึกพร้อมคำอธิบาย และเคสคลินิก เขียนให้ครูและคนที่ฝึกพิลาทิสโดยเฉพาะนะ",
      "news.email.placeholder": "your@email",
      "news.cta": "สมัครเลย",
      "news.check.weekly": "· คลาสใหม่รายสัปดาห์",
      "news.check.case": "· เคสคลินิก",
      "news.check.workshops": "· เวิร์กช็อปสมาชิก",
      "news.confirm": "[OK] สมัครเรียบร้อยแล้วค่ะ ฉบับแรกจะถึงวันอังคาร 08:00 นะ",
      "news.legal": "การสมัครหมายถึงคุณยอมรับการรับเนื้อหา ยกเลิกได้คลิกเดียวเลย",

      // Footer
      "footer.tagline": "ทำโดยคนรักพิลาทิสในกรุงเทพฯ ประเทศไทย",
      "footer.col.practice": "ฝึก",
      "footer.col.study": "เรียนรู้",
      "footer.col.account": "บัญชี",
      "footer.link.program": "จัดคลาสเอง",
      "footer.link.anatomy": "Anatomy Module",
      "footer.link.encyclopedia": "คลังท่าฝึก",
      "footer.link.posture": "ท่าทาง & การเคลื่อนไหว",
      "footer.link.method": "หลักการ",
      "footer.link.scoliosis": "โปรแกรมหลังคด",
      "footer.link.quiz": "แบบทดสอบลองวิชา",
      "footer.link.about": "เกี่ยวกับเรา",
      "footer.link.newsletter": "จดหมายข่าว",
      "footer.link.membership": "สมาชิก",
      "footer.link.signin": "เข้าสู่ระบบ",
      "footer.link.support": "ช่วยเหลือ · คำถามที่พบบ่อย",
      "footer.colophon.set": "สำหรับครูและคนที่รักการฝึกพิลาทิส",

      // Hero side stats
      "hero.stat.exercises": "ท่าฝึก",
      "hero.stat.exercises.k": "ท่ามาตรฐาน · mat + reformer",
      "hero.stat.groups": "กลุ่ม",
      "hero.stat.groups.k": "กลุ่มกล้ามเนื้อ · ด้านหน้า + ด้านหลัง",
      "hero.stat.sessions": "คลาส",
      "hero.stat.sessions.k": "ไล่ระดับ · ~250 นาที",
      "hero.stat.updates": "อัปเดต",
      "hero.stat.updates.k": "คลาสใหม่ · ทุกสัปดาห์",
      "hero.scroll": "เลื่อนลง",

      // Ticker
      "ticker.terms": "· biomechanics · motor-unit recruitment · intra-abdominal pressure · segmental stability · closed kinetic chain · upper crossed syndrome · lower crossed syndrome · sliding filament theory · eccentric control · lateral breathing ·",

      // Anatomy lede
      "anatomy.lede.full": "แผนที่กายวิภาคแบบ interactive — กล้ามเนื้อ 43 มัดบนแผ่นภาพที่กดเล่นได้ แค่เอาเม้าส์ไปวางก็รู้ชื่อกล้ามเนื้อทันทีเลยนะ คลิกเพื่อเปิด \"การ์ดวิธีการฝึก\" ของกล้ามมัดนั้น — ทั้งหน้าที่การทำงาน ปัญหาที่มักพบ และท่าพิลาทิส classical ที่กระตุ้นกล้ามเนื้อมัดนั้นโดยตรงเลย กดสลับ layer เพื่อเห็น Deep Core — Transversus abdominis กะบังลม (Diaphragm) และ Multifidi — กล้ามเนื้อชั้นลึกที่ไม่ค่อยได้ยินคนพูดถึง แผนที่กล้ามเนื้อแบบเต็มๆ อยู่ด้านล่างนะ",

      // Muscle atlas
      "mratlas.appendix": "§ 02 · ภาคผนวก",
      "mratlas.title": "แผนที่กล้ามเนื้อฉบับเต็ม",
      "mratlas.intro": "รวบรวมกล้ามเนื้อทุกมัดที่ใช้ในการเคลื่อนไหวมาให้แล้ว จัดกลุ่มตามบริเวณร่างกาย — ครบถ้วนแบบไม่มีตกหล่นเลยล่ะ ชื่อที่มีเครื่องหมายบนแผ่นด้านบนสามารถคลิกสำรวจได้ ส่วนที่เหลือก็รวบรวมไว้ที่นี่ให้ครบเลยนะ",
      "mratlas.g1": "ศีรษะ & คอ",
      "mratlas.g2": "หลัง & กระดูกสันหลัง",
      "mratlas.g3": "การหายใจ",
      "mratlas.g4": "หน้าท้อง",
      "mratlas.g5": "ไหล่ & หน้าอก",
      "mratlas.g6": "แขนต้น, แขนปลาย & มือ",
      "mratlas.g7": "สะโพก & เชิงกราน",
      "mratlas.g8": "ต้นขา",
      "mratlas.g9": "ขาส่วนล่าง & เท้า",
      "mratlas.s.superficial": "ชั้นตื้น",
      "mratlas.s.erector": "ชั้นลึก · Erector spinae",
      "mratlas.s.deepest": "ชั้นลึกที่สุด",
      "mratlas.s.scapular": "กล้ามเนื้อขยับกระดูกสะบัก",
      "mratlas.s.humeral": "กล้ามเนื้อขยับกระดูกต้นแขน",
      "mratlas.s.cuff": "Rotator cuff (กลุ่มกล้ามเนื้อหมุนไหล่)",
      "mratlas.s.upperarm": "แขนต้น",
      "mratlas.s.forearmrot": "แขนปลาย · การหมุน",
      "mratlas.s.forearmflex": "แขนปลาย · กล้ามเนื้องอ",
      "mratlas.s.forearmext": "แขนปลาย · กล้ามเนื้อเหยียด",
      "mratlas.s.thenar": "มือ · กลุ่ม Thenar (โคนนิ้วหัวแม่มือ)",
      "mratlas.s.handinter": "มือ · กลุ่มกลาง",
      "mratlas.s.hypothenar": "มือ · กลุ่ม Hypothenar (โคนนิ้วก้อย)",
      "mratlas.s.pelvicfloor": "พื้นเชิงกราน (Pelvic floor)",
      "mratlas.s.gluteals": "กลุ่มกล้ามเนื้อก้น",
      "mratlas.s.deeprotators": "กล้ามเนื้อหมุนด้านข้างชั้นลึก",
      "mratlas.s.hip": "สะโพก",
      "mratlas.s.quads": "ด้านหน้า · Quadriceps femoris (กล้ามเนื้อต้นขาหน้า)",
      "mratlas.s.antother": "ด้านหน้า · อื่นๆ",
      "mratlas.s.adductors": "ด้านใน · กล้ามเนื้อหนีบขา (Adductors)",
      "mratlas.s.hamstrings": "ด้านหลัง · Hamstrings (กล้ามเนื้อต้นขาหลัง)",
      "mratlas.s.antleg": "หน้าแข้ง",
      "mratlas.s.latleg": "ด้านข้างขา",
      "mratlas.s.postlegsup": "ด้านหลังขา · ชั้นตื้น",
      "mratlas.s.postlegdeep": "ด้านหลังขา · ชั้นลึก",
      "mratlas.s.footdorsal": "เท้า · ด้านบน",
      "mratlas.s.footplantar": "เท้า · ฝ่าเท้า",
      "mratlas.d.platysma": "กดขากรรไกรและริมฝีปากล่าง",
      "mratlas.d.scm": "ช่วยก้มและหมุนหัว",
      "mratlas.d.levscap": "ยกกระดูกสะบัก",
      "mratlas.d.longuscolli": "ก้มและเอียงคอ",
      "mratlas.d.splenius": "หมุนและเงยศีรษะ",
      "mratlas.d.semispinalis": "เงยศีรษะและคอ",
      "mratlas.d.diaphragm": "กล้ามเนื้อหลักของการหายใจเข้า",
      "mratlas.d.extintercostals": "ยกซี่โครงตอนหายใจเข้า",
      "mratlas.d.intintercostals": "กดซี่โครงตอนหายใจออก",
      "mratlas.d.transthoracis": "ช่วยการหายใจออก",
      "mratlas.d.scalenes": "ช่วยการหายใจเข้า",
      "mratlas.d.rectusabd": "ช่วยก้มลำตัว",
      "mratlas.d.oblique": "บิดและเอียงลำตัว",
      "mratlas.d.tva": "เหมือนคอร์เซ็ตชั้นลึกของแกนกลาง",
      "mratlas.d.pyramidalis": "ดึงตึง Linea alba",
      "mratlas.d.psoas": "ช่วยงอลำตัวและต้นขา",
      "mratlas.d.tfl": "ช่วยงอและกางสะโพก",

      // Member gate
      "lock.eyebrow": "เฉพาะสมาชิก",
      "lock.reserved": "เปิดให้เฉพาะสมาชิกนะ",
      "lock.text": "สมัครฟรีหรือเข้าสู่ระบบเพื่อปลดล็อกโมดูลนี้ได้เลย",
      "lock.create": "สมัครฟรี →",
      "lock.unlocking": "กำลังปลดล็อก…",
      "lock.error": "โหลดไม่สำเร็จ",
      "lock.errortext": "เกิดข้อผิดพลาดในการปลดล็อกโมดูลนี้นะ",
      "lock.retry": "ลองใหม่",
      "lock.title.encyclopedia": "คลังท่าฝึก",
      "lock.title.scoliosis": "โปรแกรมหลังคด",

      // About page
      "about.eyebrow": "เกี่ยวกับ · ผู้สอน",
      "about.role.line1": "สาวสายเทค สาวสายยิม",
      "about.role.line2a": "ครูโยคะที่ได้รับการรับรอง · ",
      "about.role.line2b": "โยคะบำบัด",
      "about.role.line3a": "ครูสอนพิลาทิส ",
      "about.role.line3b": "(กำลังฝึกอบรม)",
      "about.chip.location": "ที่อยู่",
      "about.chip.city": "กรุงเทพฯ ประเทศไทย",
      "about.chip.email": "อีเมล",
      "about.s1.titleA": "เมื่อโลกแห่ง",
      "about.s1.titleB": "อัลกอริทึม",
      "about.s1.titleC": "มาบรรจบกับการเคลื่อนไหวที่มีสติ",
      "about.s1.p1": "สวัสดีค่ะ เราชื่อ \"เช้า\" นะ กำลังจะฝึกฝนเพื่อจะเป็นครูพิลาทิสที่ดีค่ะ ชีวิตของเช้าหมุนรอบโลกสองใบที่ดูเหมือนจะต่างกันสุดขั้ว",
      "about.s1.p2": "ใบหนึ่งคือโลกของ Data Science ที่กำลังอัปเกรดสู่ AI Engineering และอีกใบคือโลกของร่างกายที่สมบุกสมบันในฐานะครูสอนโยคะ และสาว HYROX แต่จุดเชื่อมโยงที่สมบูรณ์แบบที่สุดที่เช้าค้นพบ คือ \"พิลาทิส\" ค่ะ",
      "about.s1.p3": "สำหรับเช้า พิลาทิสไม่ใช่แค่การออกกำลังกาย แต่มันคือศาสตร์แห่ง Contrology ที่เต็มไปด้วยตรรกะที่น่าหลงใหล:",
      "about.s1.logic.input.k": "Input:",
      "about.s1.logic.input.v": "คือทุกลมหายใจที่ผ่านการคำนวณและตั้งใจ",
      "about.s1.logic.proc.k": "Processing:",
      "about.s1.logic.proc.v": "คือการจัดระเบียบโครงสร้างและการทำงานของแกนกลางลำตัว",
      "about.s1.logic.out.k": "Output:",
      "about.s1.logic.out.v": "คือทุกท่วงท่าที่เคลื่อนไหวออกมาอย่างมีประสิทธิภาพสูงสุด",
      "about.s1.p4": "มันเหมือนกับการที่เราพยายาม Optimize โมเดล AI ให้ทำงานได้แม่นยำที่สุดนั่นแหละค่ะ",
      "about.s1.p5": "เช้าเลยตั้งใจสร้างพื้นที่นี้ขึ้นมาเพื่อแชร์มุมมองที่ต่างออกไป อยากจะเป็นครูพิลาทิสที่สอนให้ทุกคนเข้าใจร่างกายตัวเองอย่างลึกซึ้ง เหมือนที่เช้าเข้าใจกลไกของข้อมูล เพื่อให้ทุกการเคลื่อนไหวของทุกคนมีการควบคุมและแม่นยำ (control & precision) มีเป้าหมาย และทำงานได้อย่างเต็มศักยภาพที่สุดนะคะ ^^",
      "about.vb.hyrox": "HYROX · สนามแข่ง",
      "about.vb.studio": "สตูดิโอ · รีฟอร์มเมอร์และเสียงบำบัด",
      "about.vb.teaching": "การสอน · กรุงเทพฯ",
      "about.vb.yoga": "ฝึกโยคะ",
      "about.vb.india": "Yoga Vidya Gurukul · อินเดีย",
      "about.s2.title": "Education",
      "about.edu.msc.degree": "Master of Science in Computer Science",
      "about.edu.msc.org": "Thammasat University",
      "about.edu.msc.pub": "Published",
      "about.edu.bba.degree": "Bachelor of International Business Management in Accounting and Finance",
      "about.edu.bba.org": "Ritsumeikan Asia Pacific University, Japan",
      "about.edu.bba.li1": "Full Tuition Reduction Scholarship.",
      "about.edu.bba.li2": "International Exchange Program (Year 3) at University of Hertfordshire, UK.",
      "about.s3.titleA": "ภาษา",
      "about.s3.titleB": "และคุณวุฒิ",
      "about.s3.langHead": "ภาษา",
      "about.lang.thai": "ไทย",
      "about.lang.fluent": "คล่องเลย",
      "about.lang.english": "อังกฤษ",
      "about.lang.bilingual": "สองภาษา",
      "about.lang.japanese": "ญี่ปุ่น",
      "about.lang.intermediate": "พอใช้ได้",
      "about.lang.chinese": "จีน",
      "about.s3.certHead": "Certifications & Achievements",
      "about.cert.c1.t": "HYROX Bangkok Solo Finisher",
      "about.cert.c1.d": "Finished within 1:54 hours.",
      "about.cert.c2.t": "International Yoga Conference",
      "about.cert.c2.d": "Participant · Yoga Vidya Gurukul (India).",
      "about.cert.c3.t": "Scoliosis Intervention Training",
      "about.cert.c3.d": "16-Hour Training — Optimizing Outcomes from Assessments to Exercise Progression · Synergy Pilates Studio.",
      "about.cert.c4.t": "Sound Healing Training",
      "about.cert.c4.d": "Crystal bowls and Tibetan bowls.",
      "about.cert.c5.t": "75-Hour Yoga Therapy & Ayurveda",
      "about.cert.c5.d": "Certified by Yoga Vidya Gurukul · Bangkok Yoga.",
      "about.cert.c6.t": "200-Hour Certified Yoga Teacher",
      "about.cert.c6.d": "Certified by Bangkok Yoga, Yoga Vidya Gurukul (India), Yoga Alliance (RYT-200), and the Ministry of Education (Thailand).",
      "about.footer.back": "← กลับไป pilates.exe",

      // Program builder
      "pg.posture.type": "ประเภทท่าทาง",
      "pg.posture.legs": "แนวขา",
      "pg.posture.feet": "เท้า & ข้อเท้า",
      "pg.posture.kypholordosis": "หลังค่อม-หลังแอ่น",
      "pg.posture.flatback": "หลังแบน",
      "pg.posture.swayback": "หลังเอนแอ่น",
      "pg.posture.varum": "ขาโก่ง",
      "pg.posture.valgum": "ขาฉิ่ง",
      "pg.posture.recurvatum": "เข่าแอ่น",
      "pg.posture.supination": "เท้าบิดเข้า / ปลายเท้าเข้า",
      "pg.posture.pronation": "เท้าบิดออก / ปลายเท้าออก",
      "pg.name.placeholder": "ตั้งชื่อคลาสนี้…",
      "pg.new": "ใหม่",
      "pg.newprogram": "＋ คลาสใหม่",
      "pg.delete": "ลบ",
      "pg.saving": "กำลังบันทึก…",
      "pg.update": "อัปเดต",
      "pg.save": "บันทึกคลาส",
      "pg.untitled": "คลาสที่ยังไม่ตั้งชื่อ",
      "pg.msg.loaded": "โหลด “{name}” แล้วนะ",
      "pg.msg.signin": "เข้าสู่ระบบเพื่อบันทึกคลาสไว้ใช้ต่อนะ",
      "pg.msg.addone": "เพิ่มท่าฝึกอย่างน้อยหนึ่งท่าก่อนนะ",
      "pg.msg.saved": "บันทึก “{name}” ลงบัญชีเรียบร้อย!",
      "pg.msg.savefail": "บันทึกไม่สำเร็จ — ลองอีกทีนะ",
      "pg.msg.deleted": "ลบคลาสแล้วล่ะ",
      "pg.msg.deletefail": "ลบไม่สำเร็จ — ลองอีกทีนะ",
      "pg.signin.note.a": "ลองจัดลำดับท่าฝึกเล่นๆ ด้านล่างได้เลยนะ ถ้าอยาก",
      "pg.signin.note.save": "บันทึก",
      "pg.signin.note.b": " ไว้เปิดดูใหม่ได้ทุกเมื่อจากเมนูชื่อของคุณ ก็ ",
      "pg.signin.note.link": "สมัครฟรีหรือเข้าสู่ระบบเลย",
      "pg.library": "คลังท่าฝึก",
      "pg.search.placeholder": "ค้นหาท่าฝึก…",
      "pg.filter.allapp": "อุปกรณ์ทั้งหมด",
      "pg.filter.allmuscle": "กล้ามเนื้อทั้งหมด",
      "pg.filter.allposture": "ท่าทางทั้งหมด",
      "pg.title.cues": "ดูคำแนะนำและวิดีโอ",
      "pg.title.add": "เพิ่มเข้าคลาส",
      "pg.empty.nomatch": "ไม่เจอท่าที่ตรงเลยล่ะ",
      "pg.yourprogram": "คลาสของคุณ",
      "pg.drop.here": "ลากท่าฝึกมาวางที่นี่เลย",
      "pg.drop.sub": "หรือกด + ที่ท่าไหนก็ได้ · คลิกการ์ดเพื่อดูคำแนะนำและวิดีโอ",
      "pg.title.remove": "นำออก",
      "pg.summary.exercises": "ท่าฝึก",
      "pg.summary.min": "นาที",

      // Section index card descriptions (index.html)
      "index.card.method.desc": "6 หลักการชีวกลศาสตร์ที่ทุกคลาสยึดเป็นฐาน — ลมหายใจ, ทรงกระบอก, คาน, การสั่งกล้ามเนื้อ, การหดตัว และ sliding filament",
      "index.card.anatomy.desc": "อนาโตมี่แบบกดเล่นได้ กล้ามเนื้อ 43 กลุ่ม เอาเม้าส์ไปวางก็รู้ว่าส่วนไหนเลย คลิกเปิดการ์ดวิธีฝึก — แล้วสลับ layer ไปดูกล้ามเนื้อแกนกลางชั้นลึกได้ด้วยนะ",
      "index.card.posture.desc": "4 รูปแบบท่าทาง 3 แนวขา 6 ท่าเช็คขณะยืน — ฝึกตาให้มองออกว่าตรงไหนตึงและตรงไหนอ่อนแรง",
      "index.card.enc.desc": "ท่าฝึก Classical 112 ท่า ครบทั้ง mat, reformer, Cadillac และ chair — มีคำแนะนำ การปรับท่า และวิดีโออ้างอิงครบเลยล่ะ",
      "index.card.scoli.desc": "ลำดับฝึก 5 ขั้นตามแนวทาง Schroth สำหรับกระดูกสันหลังคดแบบ Lehnert-Schroth 3C และ 4C นะ",
      "index.card.program.desc": "ลากท่าจากคลังมาจัดลำดับเอง ตั้งชื่อ บันทึกเลย โปรแกรมจะถูกเก็บในโปรไฟล์ อย่าลืมสมัครสมาชิกด้วยนะ!",
      "index.card.quiz.desc": "20 ข้อ 8 หัวข้อ — คัดมาแล้ว",
      "index.card.foot.open": "เปิด",
      "index.card.foot.member": "สมาชิก",

      // Language toggle
      "lang.label": "ภาษา",
    },
  };

  // ─── STATE ────────────────────────────────────────────────────────────
  let currentLang = (() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && LANGS.includes(stored)) return stored;
    } catch (e) {}
    return DEFAULT_LANG;
  })();

  const listeners = new Set();

  function getLang() { return currentLang; }

  function t(key, vars) {
    const dict = T[currentLang] || T[DEFAULT_LANG];
    let str = dict[key];
    if (str === undefined) str = T[DEFAULT_LANG][key] || key;
    if (vars && typeof vars === "object") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), v);
      }
    }
    return str;
  }

  function setLang(lang) {
    if (!LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
    applyToDOM();
    listeners.forEach(fn => { try { fn(lang); } catch (e) {} });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // Apply translations to all [data-i18n] / [data-i18n-attr] elements in DOM
  function applyToDOM() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      // Format: "attr:key" or "attr1:key1;attr2:key2"
      spec.split(";").forEach(pair => {
        const [attr, key] = pair.split(":").map(s => s && s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    // Toggle language pill states
    document.querySelectorAll("[data-lang-btn]").forEach(btn => {
      btn.setAttribute("data-active", btn.getAttribute("data-lang-btn") === currentLang);
    });
  }

  // Initialize on DOM ready
  function init() {
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("data-lang", currentLang);
    applyToDOM();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Re-apply when DOM mutates (for late-rendered content). Simple debounced observer.
  let scheduled = false;
  const obs = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; applyToDOM(); });
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () =>
      obs.observe(document.body, { childList: true, subtree: true })
    );
  }

  window.PilatesI18n = { getLang, setLang, t, subscribe, LANGS, T };
})();
