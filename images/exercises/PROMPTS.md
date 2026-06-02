# STOTT Exercise Image Prompts — pilates.exe

84 prompts, one per exercise. Run each through your image generator of choice
(Midjourney / DALL·E 3 / Imagen / Flux / SDXL), then save the result into this
folder as `{ID}.jpg` (e.g. `SR.01.jpg`). After dropping files in, add the IDs
to `manifest.json` and reload — the site picks them up automatically and falls
back to the original SVG line-art for any ID not in the manifest.

────────────────────────────────────────────────────────────────────────────

## ⚑ Production Strategy — read this before generating anything

This is an 84-image set. Consistency across the set matters more than any
single image being perfect. Follow this order:

### 1. Generate TWO hero references first

Don't generate prompts one by one. Generate two hero images and iterate
*just those two* until they're exactly right:

- **Foundations hero — `B.06 Breath Pattern Supine`** — locks in: black yoga
  mat texture, floor color, body type, wardrobe, lighting direction. Used
  as visual reference for the other 17 Foundation shots (B.01–B.05, B.07–B.18).
- **Reformer hero — `SR.01 Toes Apart Heels Together`** — locks in: the
  Reformer apparatus shape (frame, headrest, footbar, springs, shoulder
  rests), body framing on the carriage, camera angle. Used as visual
  reference for the other 65 Reformer shots.

Spend extra effort on these two. Generate 8–12 variants each. Iterate the
prompts until the apparatus, body, lighting, and background are all exactly
how you want them across the whole set. Save the winners.

### 2. Lock the heroes as style references

- **Midjourney** — get the public URL of each hero from your gallery, then
  append `--sref <URL>` on every subsequent prompt in the same group.
  Optional: add `--sw 100` (style weight) for stronger lock. Use `--cref`
  + `--cw 0` if you want subject *pose* to vary but keep style/wardrobe.
- **Flux / SDXL** — use image-to-image with low denoise (~0.5–0.7), or
  IP-Adapter / Style-Aligned with the hero as the style image.
- **DALL·E 3** — has no built-in image reference. Either describe the hero
  in extreme detail in every prompt, OR upload the hero in the chat and
  ask for "the same person, same studio, same Reformer apparatus, but in
  the following pose: …"

### 3. Batch by apparatus group · don't jump back and forth

Do all 18 Foundations in one session (same mat, same floor). Then do all 66
Reformer in another session (same apparatus). The generator's short-term
context drifts if you mix groups — and so does your own eye.

### 4. 4 variants per prompt · keep the best · expect ~30% rejection

Generate 4 candidates per prompt. Pick the cleanest. Some prompts (especially
asymmetric or motion-frozen ones like SR.10 Bicycle, SR.20 Short Spine,
SR.33 Roll-Down with Obliques) may need 2–3 re-rolls before a clean result.
Budget ~30% rejection on the first pass.

### 5. Save · register · reload

Save as `{ID}.jpg` in this folder. Append the ID to `manifest.json`. Reload
the site. Repeat for the next exercise. The pipeline handles partial coverage
gracefully — anything not in `manifest.json` keeps the original SVG line-art,
so you can ship images in waves.

────────────────────────────────────────────────────────────────────────────

## ★ HERO PROMPT 1 — Foundations (use this first)

This is the hero. Generate 8–12 variants. Iterate the wording until you
have a clean reference. The other 17 Foundation prompts inherit its mat,
floor, body, and lighting via style reference.

```
A single subject lying supine on a black yoga mat placed on a warm
off-white seamless studio floor (color #f4f1ea). Knees bent at 90°,
feet flat on the mat hip-width apart, arms long by sides palms down.
Eyes open, gaze toward the ceiling, calm neutral expression.

Subject: athletic adult, medium-toned skin, hair pulled back, NO visible
jewelry or watch. Wearing plain matte-charcoal fitted athletic wear —
tank top and full-length leggings, NO logos, NO patterns, NO mesh panels.

Lighting: single soft key light from camera-left at 45° elevation,
overall low-contrast, NO harsh shadows on the body, only a soft floor
shadow under the mat. Color palette warm and muted.

Camera: side-profile angle, camera at 90° to the body axis, camera height
~30cm above the mat. Whole body visible head-to-toe. Subject occupies ~70%
of the frame, generous negative space above and below.

Style: editorial reference photograph, sharp focus front to back, 50mm
equivalent lens, slight cinematic warmth. Photographic, NOT illustration.
3:2 horizontal aspect ratio.

Negative: text, watermark, logo, brand name, studio name, manufacturer
text, multiple people, mirror reflections, illustration, painting,
drawing, cartoon, anime, 3D render, distorted anatomy, extra limbs,
weird hands, smiling, eye contact with camera, fitness influencer
aesthetic, lululemon-style activewear, gym backdrop, equipment in
background.
```

→ Save the winner as `B.06.jpg`. Use as `--sref` / IP-Adapter for B.01–B.18.

## ★ HERO PROMPT 2 — Reformer (use this second)

This is the Reformer hero. Generate 8–12 variants. The apparatus rendered
here will appear in all 66 Reformer prompts via style reference — so make
sure the Reformer looks right BEFORE moving on.

```
A single subject lying supine on a classical Pilates Reformer apparatus.
Head resting flat on the headrest. Hands holding the shoulder rests above
the head. Heels together touching the footbar, toes apart in a small V,
knees out in lateral rotation. Legs extended about three-quarters out
from the bar, mid-stroke.

The Reformer: walnut-and-black wooden frame, low to the ground, padded
black carriage with two black shoulder rests at the spring end, a flat
black headrest, a horizontal silver footbar at the opposite end, four
visible springs running from the spring-end of the frame to the carriage,
two strap loops with handles hanging from the spring-end pulleys.
NO brand text, NO equipment label, NO manufacturer logo anywhere visible
on the apparatus.

Background: warm off-white seamless studio cyclorama (color #f4f1ea),
NO gym, NO mirrors, NO other equipment, NO people in background.

Subject: athletic adult, medium-toned skin, hair pulled back. Wearing
plain matte-charcoal fitted athletic wear — tank top and full-length
leggings, NO logos, NO patterns.

Lighting: single soft key light from camera-left at 45° elevation,
low-contrast, NO harsh shadows, only a soft floor shadow under the
Reformer frame.

Camera: strict side-profile angle, camera at 90° to the long axis of the
Reformer, camera height ~50cm. ENTIRE Reformer visible in frame (from
the spring end to the footbar end). Subject + apparatus occupy ~85% of
the frame.

Style: editorial reference photograph, sharp focus front to back, 50mm
equivalent lens, slight cinematic warmth. Photographic, NOT illustration.
3:2 horizontal aspect ratio.

Negative: text, watermark, logo, brand name, studio name, manufacturer
text, multiple people, mirror reflections, illustration, painting,
drawing, cartoon, anime, 3D render, distorted anatomy, extra limbs,
weird hands, smiling, eye contact with camera, fitness influencer
aesthetic, gym backdrop, other apparatus in background, more than one
Reformer visible.
```

→ Save the winner as `SR.01.jpg`. Use as `--sref` / IP-Adapter for SR.01–SR.66.

────────────────────────────────────────────────────────────────────────────

## Universal style block

Paste at the **end** of every prompt (or set it as a global style in your tool).
Keep these exact words to maintain visual consistency across the 84-image set.

```
Style: editorial reference photograph, single subject in plain dark fitted athletic
wear (charcoal/black, no logos), neutral skin-tone, neutral expression. Seamless
warm off-white studio background (#f4f1ea). Soft even key light from camera-left,
no harsh shadows on subject, gentle floor shadow only. Sharp focus front to back.
Photographic, NOT illustration. 3:2 aspect ratio, horizontal. Subject occupies
~70% of frame, generous negative space.

Negative: text, watermark, logo, brand name, studio name, manufacturer text,
multiple people, mirror reflections, illustration, painting, drawing, cartoon,
anime, 3D render, distorted anatomy, extra limbs, weird hands, fitness influencer
aesthetic, lululemon-style activewear, smiling, eye contact with camera.
```

## File naming

```
SR.01.jpg   ← STOTT Reformer #1
B.05.jpg    ← Foundations #5
```

After saving the file, append the ID to `manifest.json`:

```json
["SR.01", "SR.02", "B.05"]
```

────────────────────────────────────────────────────────────────────────────

# § 18 FOUNDATIONS · Mat / Floor

Background: black yoga mat on the warm off-white floor unless noted.

## B.01 — Notice Natural Breath
> Subject lying supine on a black yoga mat. Knees bent, feet flat on the mat hip-width apart, arms long by sides palms down. Eyes closed, face relaxed. Side-profile camera angle, full body in frame. Restful, observational posture.

## B.02 — Breathing Flexed Forward
> Subject seated on the mat on sit-bones, legs extended forward and parallel. Trunk gently flexed forward over the legs, hands resting on the shins. Spine in a long C-curve, chest soft. Side-profile angle.

## B.03 — Lateral Rib Cage Breathing
> Subject lying supine on a black yoga mat, knees bent, feet flat. Both hands placed on the lateral ribcage (one hand each side, fingers spread). Eyes closed. Slight high-three-quarter camera angle to show hand placement on the ribs.

## B.04 — Pelvic Floor Engagement
> Subject seated upright on a plain wooden bench or low stool, neutral pelvis, feet flat on the floor hip-width. Hands resting palms-up on the thighs. Tall, alert spine. Three-quarter camera angle from the front-left.

## B.05 — Transversus Engagement
> Subject lying supine on a black yoga mat, knees bent. Both index fingers placed gently on the ASIS (the points of the front hip bones), one inch inside and below. Belly soft. Slight high-three-quarter camera angle showing finger placement.

## B.06 — Breath Pattern Supine
> Subject lying supine on a black yoga mat, knees bent, feet flat hip-width, arms long by sides palms down. Eyes open, attentive. Side-profile angle, full body in frame.

## B.07 — Rocking Pelvis
> Subject lying supine on a black yoga mat, knees bent, feet flat. Hands lightly placed on the ASIS to monitor pelvic motion. Mid-motion showing slight anterior pelvic tilt — small natural lumbar curve visible. Side-profile angle, lower body emphasized.

## B.08 — Neutral to Imprint
> Subject lying supine on a black yoga mat, knees bent. Lower back gently imprinted toward the mat (slight posterior pelvic tilt — but NOT a glute squeeze). Hands long by sides. Low side-profile angle, ground-level perspective.

## B.09 — Leg Slides
> Subject lying supine on a black yoga mat. One knee bent with foot flat; the other leg slid long along the mat with the heel sliding along the floor. Pelvis level. Side-profile angle.

## B.10 — Leg Lifts
> Subject lying supine on a black yoga mat. One leg lifted to tabletop position (hip 90°, knee 90°); the opposite knee bent with foot flat on the mat. Hands long by sides. Side-profile angle.

## B.11 — Arm Raises
> Subject lying supine on a black yoga mat, knees bent. Arms reaching straight up toward the ceiling, palms facing each other. Mid-motion as the arms travel overhead — frozen at ~60° from vertical. Side-profile angle, ribs anchored.

## B.12 — Scapular Protraction & Retraction
> Subject lying supine on a black yoga mat, knees bent. Arms reaching straight up toward the ceiling. Scapulae lifting forward off the mat (protraction). Slight high-three-quarter angle to show the shoulder blades clearly.

## B.13 — Scapular Elevation & Depression
> Subject lying supine on a black yoga mat, knees bent, arms long by sides. Shoulders gliding down toward the feet (depression) — long neck visible. Overhead camera angle from above the head, looking down the body.

## B.14 — Arm Scissors
> Subject lying supine on a black yoga mat, knees bent. One arm reaching overhead toward the floor behind the head; the other arm reaching long toward the hip. Mid-motion, ribs anchored, scapulae stable. Side-profile angle.

## B.15 — Arm Circles
> Subject lying supine on a black yoga mat, knees bent. Right arm tracing a wide circle overhead, captured at the top of the arc (arm directly overhead, palm facing inward). Left arm long by side. Side-profile angle.

## B.16 — Head Nods
> Subject lying supine on a black yoga mat, knees bent. Gentle cranio-vertebral flexion — chin tucking softly toward the throat, back of the neck lengthening. Close-up camera angle on head, neck, and upper chest. Side-profile.

## B.17 — Modified Ab Prep
> Subject lying supine on a black yoga mat, knees bent. Hands cradling the back of the head, elbows wide. Head, neck, and tops of shoulders lifted off the mat in thoracic flexion. Gaze down toward the navel. Side-profile angle.

## B.18 — Modified Breast Stroke Prep
> Subject lying prone on a black yoga mat, forehead resting on a small towel pad. Hands placed beside shoulders, elbows tucked. Chest lifted into gentle thoracic extension — sternum off the mat. Gaze still pointing down at the mat (cervical spine neutral). Side-profile angle, full body in frame.

────────────────────────────────────────────────────────────────────────────

# § 66 STOTT REFORMER

For ALL Reformer prompts, the apparatus description is:
> "Classical Pilates Reformer apparatus: black-and-walnut frame, padded carriage,
> flat headrest, two shoulder rests, horizontal footbar at the spring end,
> visible springs (4–5) and two strap loops with handles. NO brand text or
> equipment labels visible."

Camera default: **side profile, full Reformer and subject in frame** unless noted.

## SR.01 — Toes Apart Heels Together (Footwork)
> Subject lying supine on the Reformer carriage, head on the flat headrest, hands holding the shoulder rests above the head. Heels together touching the footbar, toes apart in a small V, knees out in lateral rotation. Legs extended about three-quarters out from the bar. Side-profile angle.

## SR.02 — Wrap Toes on Bar (Footwork)
> Subject supine on Reformer carriage, head on headrest, hands on shoulder rests. Toes wrapped around the top of the footbar, legs parallel and together. Legs extended about three-quarters. Side-profile angle.

## SR.03 — Heels on Bar (Footwork)
> Subject supine on Reformer carriage, head on headrest, hands on shoulder rests. Heels on top of the footbar with feet flexed (toes pointing up), legs parallel and together, extended three-quarters. Side-profile angle.

## SR.04 — High Half Toe (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. Balls of the feet on the footbar with heels lifted in high relevé, legs parallel and together, extended three-quarters. Side-profile angle.

## SR.05 — Lower & Lift (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. Balls of the feet on the footbar; legs fully extended. One heel pressed downward below the bar line, the other lifted into plantarflexion — captured mid-motion. Side-profile angle.

## SR.06 — Second Position Parallel (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. Heels on the footbar, hip-width apart, feet parallel and pointed forward, legs extended three-quarters. Side-profile angle, framing wide enough to show the parallel stance.

## SR.07 — Second Position Laterally Rotated (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. Heels at the wide outer corners of the footbar, legs externally rotated from the hip (toes point outward), legs extended three-quarters. Side-profile angle.

## SR.08 — Second Position Medially Rotated (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. Heels on the footbar with knees and toes turned in (medial rotation), legs extended three-quarters. Side-profile angle.

## SR.09 — One Leg Bent (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. One foot on the footbar with that leg three-quarters extended; the other leg in tabletop position (hip and knee at 90°). Side-profile angle.

## SR.10 — Bicycle (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. One leg extended pressing the footbar; the other leg lifted and bent in a cycling motion mid-air, captured mid-rotation. Side-profile angle.

## SR.11 — Single Heel (Footwork)
> Subject supine on Reformer carriage, hands on shoulder rests. One heel on the footbar with that leg extended; the other leg extended and lifted, hovering above the bar line. Side-profile angle.

## SR.12 — Hundred (Reformer)
> Subject supine on Reformer carriage, head and shoulders curled off the headrest in thoracic flexion. Legs extended in tabletop or low diagonal. Hands gripping the carriage straps, arms reaching long by the sides hovering above the carriage, captured mid pump. Side-profile angle.

## SR.13 — Bend & Stretch Parallel
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs parallel, extended diagonally upward at ~45°. Side-profile angle.

## SR.14 — Bend & Stretch Laterally Rotated
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, heels touching with legs in lateral rotation (small V), extended diagonally upward at ~45°. Side-profile angle.

## SR.15 — Bend & Stretch Medially Rotated
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs in medial rotation with knees and feet close together, extended diagonally upward at ~45°. Side-profile angle.

## SR.16 — Lift & Lower Parallel
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs parallel and fully vertical (toward the ceiling). Captured at the top of the lift. Side-profile angle.

## SR.17 — Lift & Lower Laterally Rotated
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs vertical in lateral rotation (heels together, toes apart). Side-profile angle.

## SR.18 — Adductor Stretch
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs vertical and abducted (open) into a wide V. Captured at the widest point of the opening. Side-profile angle.

## SR.19 — Short Spine Prep
> Subject supine on Reformer carriage, head on headrest. Both feet in the strap loops, legs vertical and parallel. Pelvis just beginning to lift off the carriage (small posterior tilt). Side-profile angle.

## SR.20 — Short Spine
> Subject supine on Reformer carriage. Both feet in the strap loops, knees folded toward the shoulders, pelvis articulated up off the carriage — spine peeled vertebra by vertebra, hips above the chest. Side-profile angle. Mid-articulation.

## SR.21 — Triceps Press (Midback)
> Subject supine on Reformer carriage, knees bent and feet on the footbar, head on headrest. Hands holding the carriage straps; elbows resting on the mat near the ribs, forearms vertical. Captured at the bottom of the press (arms extended down by sides). Side-profile angle.

## SR.22 — Straight Down (Midback)
> Subject supine on Reformer carriage, head on headrest, knees bent feet on footbar. Hands holding straps, arms reaching straight toward the ceiling, then pressing straight down toward the carriage by the sides. Captured at the bottom of the press. Side-profile.

## SR.23 — Forty Five Degrees (Midback)
> Subject supine on Reformer carriage, head on headrest, knees bent feet on footbar. Hands holding straps, arms reaching diagonally at 45° from the body. Captured mid-press toward the hips. Side-profile.

## SR.24 — Side (Midback)
> Subject supine on Reformer carriage, head on headrest, knees bent feet on footbar. Hands holding straps, arms open out wide to the sides at shoulder height. Captured at the midpoint of an adduction sweep across the body. Overhead-three-quarter angle to show the arm arc.

## SR.25 — Circles (Midback)
> Subject supine on Reformer carriage, head on headrest, knees bent feet on footbar. Hands holding straps, arms tracing a wide circle — captured at the top of the arc, arms reaching toward the ceiling. Side-profile angle.

## SR.26 — Plow (Back Rowing)
> Subject seated facing the pulleys at the strap end of the Reformer, legs extended long on the carriage in front. Holding the straps with arms reaching forward at shoulder height — captured as the arms pull back along the sides of the body. Side-profile angle.

## SR.27 — Open Elbows (Back Rowing)
> Subject seated facing the pulleys, legs extended. Elbows lifted at shoulder height, arms parallel to the floor — captured as the elbows pull out wide to the sides. Side-profile angle, slight three-quarter.

## SR.28 — Airplane (Back Rowing)
> Subject seated facing the pulleys, legs extended. Arms angled out at 45° from the body — captured mid pull as the arms sweep back into a wide diagonal behind the body. Three-quarter back angle to show wing-like arms.

## SR.29 — Biceps Curls (Sitting)
> Subject seated facing the pulleys, legs extended, tall spine. Arms reaching forward at shoulder height, elbows bending to draw the hands toward the ears — upper arms motionless. Side-profile angle.

## SR.30 — Triceps (Sitting)
> Subject seated facing the pulleys, legs extended. Elbows bent and pinned at the sides of the body, forearms reaching back behind the torso. Captured at full extension. Side-profile angle.

## SR.31 — Roll-Down (Back Rowing)
> Subject sitting facing the pulleys, legs extended forward. Holding the straps, arms extended forward. Spine rolled into a deep C-curve, pelvis tipped back, hands drawing toward the chest. Side-profile angle.

## SR.32 — Roll-Down with Biceps Curls
> Subject holding the deep C-curve from SR.31 — pelvis tipped back, spine rounded. Captured mid-bicep curl (elbows pulled in toward the body). Side-profile angle.

## SR.33 — Roll-Down with Obliques
> Subject in the deep C-curve from SR.31 — but rotated to one side, one arm reaching long across the body. Captured at the peak of the rotation. Side-profile-to-three-quarter angle.

## SR.34 — Internal Rotation (Side Arm)
> Subject sitting sideways on the Reformer carriage with the strap end of the apparatus on the near side. Legs crossed comfortably. Near-side hand holding the strap, elbow at 90° pinned at the waist. Captured mid-rotation, forearm rotated across the body. Side-profile from the pulley side.

## SR.35 — External Rotation (Side Arm)
> Subject sitting sideways on the Reformer carriage with the pulley on the far side. Far-side hand holding the strap, elbow at 90° pinned at the waist. Captured mid-rotation, forearm rotated outward away from the body. Side-profile.

## SR.36 — Adduction (Side Arm)
> Subject sitting sideways, near-side hand holding the strap, arm abducted out at shoulder height. Captured mid-pull as the arm comes down across the body toward the midline. Side-profile.

## SR.37 — Abduction (Side Arm)
> Subject sitting sideways, far-side hand holding the strap, arm starting crossed over the body. Captured mid-pull as the arm sweeps out wide away from the body to shoulder height. Side-profile.

## SR.38 — Side Twist
> Subject sitting sideways on the Reformer carriage, both hands gripping a single strap. Trunk rotated away from the pulley end, captured at the peak of the rotation — pelvis still anchored on the carriage. Three-quarter back angle.

## SR.39 — Straight Forward (Front Rowing)
> Subject sitting facing the footbar, legs extended along the carriage. Hands holding the straps at the hips, arms straightening forward and lifting to shoulder height. Captured at the top of the press. Side-profile angle.

## SR.40 — Second Position (Front Rowing)
> Subject sitting facing the footbar. Arms held in a wide round shape in front (like hugging a tree). Captured mid-pull as the hands draw together at the chest center. Side-profile.

## SR.41 — Offering (Front Rowing)
> Subject sitting facing the footbar. Elbows bent at the sides of the body, palms up. Captured mid-sweep — arms reaching out and forward in a flowing offering gesture. Side-profile.

## SR.42 — Stomach Massage Prep
> Subject seated on the carriage in a soft C-curve, knees bent with both feet on the footbar (heels together, toes apart). Hands gripping the bar from above. Captured at the start position. Side-profile angle.

## SR.43 — Stomach Massage Round Back
> Subject seated on the carriage in a deep C-curve, feet on the footbar (heels together, toes apart), hands resting on the carriage beside the hips. Captured as the legs press the carriage outward. Side-profile.

## SR.44 — Stomach Massage Straight Back
> Subject seated on the carriage in a tall, flat-back posture (NOT rounded), feet on the footbar, hands gripping the shoulder rests behind the back. Legs pressing the carriage outward. Side-profile.

## SR.45 — Plow (Arms Pulling Straps, on Box)
> Subject lying prone on a Pilates Box positioned on the Reformer carriage, head pointed toward the pulleys. Hands holding the straps, arms extended straight down to the floor. Captured as the chest lifts into thoracic extension and the arms draw back along the sides of the body. Side-profile angle.

## SR.46 — Airplane (Arms Pulling Straps, on Box)
> Subject lying prone on a Pilates Box on the Reformer, head toward the pulleys. Arms started in a wide T-shape out to the sides. Captured as the chest lifts and the arms sweep from out wide down toward the hips. Side-profile.

## SR.47 — Triceps (on Box)
> Subject lying prone on a Pilates Box on the Reformer, head toward the pulleys, torso parallel to the floor. Elbows bent and pinned by the sides. Captured as the arms extend straight back behind the body. Side-profile.

## SR.48 — Short Box Round Back
> Subject seated cross-legged or with feet hooked under the Reformer footstrap, on top of a Short Box centered on the carriage. Hands wrapped around the waist. Captured mid-roll: pelvis tipped back, spine in a deep C-curve. Side-profile angle.

## SR.49 — Short Box Straight Back
> Subject seated on the Short Box, feet under the footstrap. Holding a wooden pole horizontally above the head with arms straight. Captured mid-hinge: entire spine angled backward in one long straight line (NOT curved). Side-profile.

## SR.50 — Short Box Twist
> Subject seated on the Short Box, feet under the footstrap. Holding a pole across the shoulders with arms open wide. Captured at the peak of a spinal rotation — torso turned to one side, height through the crown. Three-quarter angle from the front.

## SR.51 — Short Box Tree
> Subject seated on the Short Box, one leg extended toward the ceiling held in the hands. Captured as the spine articulates backward over the box — hands walking down the leg. Side-profile.

## SR.52 — Elephant Round Back
> Subject standing on the Reformer carriage, hands on the footbar in front. Spine rounded into a forward C-curve, hips behind the heels, looking like an upside-down L. Side-profile angle showing the full apparatus.

## SR.53 — Elephant Straight Back
> Subject standing on the Reformer carriage, hands on the footbar. Long flat back parallel to the floor, hips behind the heels — like a tabletop. Side-profile angle.

## SR.54 — Mermaid
> Subject seated sideways on the Reformer carriage, legs folded to one side (Z-sit). Near-side hand on the footbar. Captured mid side-bend: torso leaning toward the bar as the carriage extends outward. Three-quarter angle from the front of the bar.

## SR.55 — Leg Circles Parallel
> Subject supine on the Reformer carriage, head on headrest. Both feet in the strap loops, legs parallel and vertical. Captured mid-circle: legs at the side of the body, tracing the lower arc. Side-profile.

## SR.56 — Leg Circles Laterally Rotated
> Subject supine on Reformer carriage, feet in straps. Legs in lateral rotation, vertical. Captured mid-circle at the wide side opening (broader arc than parallel). Side-profile.

## SR.57 — Leg Circles Medially Rotated
> Subject supine on Reformer carriage, feet in straps. Legs in medial rotation, vertical. Captured mid-circle at a tight inner arc. Side-profile.

## SR.58 — Knee Stretches Prep
> Subject kneeling on the Reformer carriage (sit-bones on heels), hands on the footbar. Captured as the pelvis rolls into a soft C-curve. Side-profile.

## SR.59 — Knee Stretches Round Back
> Subject kneeling on Reformer carriage, hands on footbar, spine in a strong C-curve. Captured as the legs press the carriage outward (knees may be lifted or grounded). Side-profile.

## SR.60 — Knee Stretches Straight Back
> Subject kneeling on Reformer carriage, hands on footbar. Long flat back angled forward (NOT curved). Captured pressing the carriage out. Side-profile.

## SR.61 — Running
> Subject supine on Reformer carriage, head on headrest, hands on shoulder rests. Balls of the feet on the footbar, legs fully extended. Captured mid-run: one heel pressed below the bar line, the other lifted into relevé. Side-profile.

## SR.62 — Hip Lift (Pelvic Press)
> Subject supine on Reformer carriage with a FLAT headrest. Heels on the footbar, legs extended. Pelvis lifted into a long bridge — captured holding the bridge isometrically with the carriage extended out. Side-profile.

## SR.63 — Hip Rolls
> Subject supine on Reformer carriage, flat headrest. Heels on the footbar. Captured mid-articulation: spine peeled off the carriage one vertebra at a time into a bridge, the carriage simultaneously extending outward. Side-profile.

## SR.64 — Single Thigh Stretch
> Subject in a lunge position on the Reformer: one foot planted on the footbar, the other knee resting on the carriage with the shin trailing back. Captured as the carriage extends outward, stretching the hip flexor of the kneeling leg. Hands on the footbar or shoulder rests. Side-profile.

## SR.65 — Side Splits Abduction
> Subject standing straddled across the Reformer well — one foot on the stable platform near the footbar, the other foot on the carriage. Captured mid-press as the legs spread wide apart. Front-on camera angle to show the symmetry.

## SR.66 — Side Splits Adduction
> Subject standing straddled across the Reformer well, legs wide apart. Captured mid-pull as the legs draw back together against the spring resistance. Front-on camera angle.

────────────────────────────────────────────────────────────────────────────

# Workflow

1. **Generate** — paste a prompt + the universal style block into your generator. Iterate until you get a clean result (some prompts may take 2–3 tries).
2. **Save** as `images/exercises/{ID}.jpg` (e.g. `SR.09.jpg`). JPG, ~1024×683 (3:2), under 200KB ideally — use a converter or set "high quality" in the export.
3. **Register** — open `images/exercises/manifest.json` and append the ID to the array:
   ```json
   ["B.01", "B.05", "SR.09", "SR.12"]
   ```
4. **Reload** the site — the encyclopedia row thumbnail and exercise modal hero will swap to the new image automatically. Anything not in the manifest keeps the original SVG line-art.

You can ship 5 images this week and 5 more next week — partial coverage works fine. There's no all-or-nothing.
