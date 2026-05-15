# BOX:ON — Design System

**BOX:ON** is a boxing training mobile app that pairs with smart boxing equipment (sensored gloves / bag) to capture every punch in real time, then turns the data into coaching, feedback, and customized training programs.

The app is the athlete's corner: cold numbers when you need them, sharp feedback while you're moving, and a clear next program when you're done.

---

## Index

| File / Folder | Purpose |
|---|---|
| `README.md` | This file — brand context, content + visual foundations, iconography |
| `SKILL.md` | Cross-compatible Agent Skill manifest |
| `colors_and_type.css` | Tokens — colors, gradients, type scale, radii, spacing, shadows, motion |
| `fonts/` | Font files (currently Google CDN @imported — see *Caveats*) |
| `assets/` | Logos, icons, brand marks |
| `preview/` | Design system preview cards (rendered in the Design System tab) |
| `ui_kits/boxon-mobile/` | iOS app UI kit — 3 screens, JSX components |

---

## Product context

**One product**, three core screens (per the brief):

1. **Training** — Real-time numeric readout while training: punch count, left/right straight power, intensity score, speed. The athlete glances at this between combos.
2. **Coaching & Feedback** — A human silhouette is the focus; AI overlays form notes and action-level coaching tied to the most recent round.
3. **Programs** — Personalized recommended training programs (intervals, drills, conditioning), generated from the athlete's data.

**Interaction model:** tap + horizontal swipe between primary surfaces. Vertical scroll inside each.

**Frame:** iOS (iPhone-class device).

**Sources provided to build this system:** the user supplied a prose brief (Korean) with color (`#EE0018`), font (Bebas Neue Pro), visual style (white surface, rounded boxes, outer→inner gradients), and the three screen list. *Reference images were mentioned in the brief but not attached* — call this out when iterating.

---

## Content fundamentals

The voice is a **trainer in your corner**: short, direct, declarative. We don't pad.

- **Tone:** Coachly. Confident. Earned, not preachy. Calls out what *you* did.
- **Person:** Second person ("YOU") for coaching prompts. First person plural ("WE") for the program/system speaking. Avoid "I."
- **Casing:** Display copy is **ALL CAPS** (Bebas Neue is built for it). UI body, lists, and long-form coaching notes are sentence case. Numerals are always tabular.
- **Length:** Display headers ≤ 4 words. Coaching tips ≤ 12 words. Lists prefer 3–5 items.
- **Numbers > adjectives.** "37 PUNCHES" beats "Lots of punches." "+12% POWER" beats "Stronger today."
- **No emoji.** Iconography only. (One concession — the app may render `🥊` once on first-run welcome only; otherwise none.)
- **No exclamation marks** in stat copy. Exclamations dilute. Coaching tips may use one when celebrating a PR.

### Tone examples

| Don't | Do |
|---|---|
| "Great session today! You crushed it 💪" | "37 PUNCHES. NEW PERSONAL BEST." |
| "Try to keep your guard up next round, okay?" | "GUARD DROPPED 6× — KEEP HANDS HIGH." |
| "Here are some recommendations for you to try" | "NEXT: 4 ROUNDS, FOCUS ON SPEED." |
| "Awesome power numbers!" | "AVG POWER: 412 LBS." |

Section labels in the UI: **STATS**, **FORM**, **NEXT UP**, **THIS WEEK**, **NEW PB**, **COMBO**, **STREAK**.

---

## Visual foundations

### Colors

- **Primary accent:** `#EE0018` (BOX:ON red). Used for the impact color in hero stat cards, primary buttons, the active dot in pagers, and any "right now" indicator (live pulse, recording state).
- **Deep red:** `#A8000F` for pressed states and as the *outer* color of impact gradients (the gradient gets darker as it moves out — like the bruise around a strike).
- **Glow red:** `#FF3344` for the inner bloom of impact gradients and the live-pulse halo.
- **Wash red:** `#FFE5E8` for highlighted-but-not-active stat tiles, soft chips, and toast backgrounds.
- **Neutrals:** Cool, near-pure whites and graphite blacks. No warm-tinted grays — this is a clean clinical surface for sharp red to land on.
- **No additional accent colors** except semantic: success green, warning amber, danger = BOX:ON red. Charts use red + grayscale only.

### Type

- **Display:** Bebas Neue (substitute for Bebas Neue Pro — see *Caveats*). All caps, tight letter spacing, used for every numeral and every page title.
- **UI body:** Inter, sentence case, for everything Bebas would be too rigid for — coaching paragraphs, list items, descriptions, captions.
- **Mono:** JetBrains Mono for timecodes and any technical readout.
- Numerals are tabular by default so they don't dance during a live training session.

### The gradient motif (load-bearing)

Per the brief — "박스 외곽에서 안으로 갈수록 그라데이션" — every signature card carries a gradient where the **outer rim sits at the brand color (its main hex code) and brightens toward the center**. The gradient also follows the **box shape**, not a circle — it's a soft inner "dome" of light that traces the rounded rectangle's outline. There is **no outer halo / glow bleed** behind the box; the gradient lives entirely inside the card.

Mechanically, this is implemented as a flat fill (the rim color) plus a soft `inset box-shadow` that brightens the center. Because `box-shadow` is shaped by the box itself, the bright region follows the corner radius naturally.

Token pairs (use them together):
- **`--bg-impact` + `--rim-impact`** — `#EE0018` rim → near-white pink core. The "punch landed" treatment. Reserved for the marquee number on any screen and for live-state cards.
- **`--bg-night` + `--rim-night`** — `#0A0A0B` rim → lifted dark-gray core. Default dark/data card.
- **`--bg-wash` + `--rim-wash`** — softer pink rim → near-white core. Highlighted-not-active state.
- **`--bg-card-soft` + `--rim-card-soft`** — almost-pure white with a barely-there center lift. The utility neutral card.

Text contrast on impact cards: because the *center* is the bright zone, body and big numerals use **dark text** (`--ink` / `--jab-red-deep`) — not white. White text only appears on solid red surfaces like primary buttons.

### Backgrounds

- Page background is **pure white** (`#FFFFFF`). No textures, no patterns, no full-bleed photography in chrome.
- The only "imagery" in the system is the **athlete silhouette** on the coaching screen — a single high-contrast vector silhouette, centered, used as a canvas for form overlays.
- Inside detail views, a card may take a full-bleed `--grad-impact` background to dramatize a single stat.

### Borders, radii, cards

- Cards have **large rounding** (`--r-lg`/`--r-xl`, 24–32px). The brief calls for "rounded, box-utilized style."
- Borders are mostly invisible — a 1px hairline (`--hairline`) is used only inside lists and for divider rules. Cards do not get visible borders; the radial gradient defines them.
- An optional `--inset-rim` (1px inset, 4% black) sits inside white cards for crispness against the white page — barely visible, just enough to prevent the card from disappearing on bright displays.

### Shadows + elevation

Two-tier system. Both are soft and *vertical* (gravity, not glow):
- `--shadow-card` — default resting card.
- `--shadow-card-lg` — lifted / focused / hero card.
- `--shadow-impact` — colored red glow under primary CTAs only. Never under content cards.

### Motion

- Easing: `--ease-out` (cubic-bezier(.22,1,.36,1)) for entries; `--ease-snap` for impact / counter-tick / tap rebound.
- Durations: 140 / 240 / 420 ms.
- **Tap state:** scale `0.97` + briefly darken to `--accent-pressed` (red CTAs) or `--surface-2` (neutral). Spring back via `--ease-snap`.
- **Hover state:** Not designed for — touch-first. On web demos, hover lifts shadow from `--shadow-card` → `--shadow-card-lg`.
- **Swipe:** Horizontal swipe between the 3 primary screens. Pager dots at the bottom (small red dot = active, gray = inactive).
- **Live data:** Numeric counters animate by *ticking* (snap easing per digit change), not by sliding. Power bars *pulse* on a hit.

### Layout rules

- Mobile canvas: **375 × 812** (iPhone X-class), safe-area aware.
- Outer padding `--s-5` (20px). Inter-card gap `--s-4` (16px).
- The pager dot bar and the bottom tab are **fixed** at the bottom; everything else scrolls beneath them.
- Stats are top-left aligned within their card; numerals are oversized (often `--t-hero` 96px) to dominate.
- Asymmetric grids are encouraged — one hero card spanning full width, then a 2-column grid of supporting stat tiles.

### Transparency + blur

- The top status bar overlay uses 80% white + 12px backdrop blur when content scrolls under it.
- Modals (e.g. "End session?") use a 40% black scrim, no blur — fast and decisive.
- Inside red gradient cards, secondary chips use white at 18% opacity with 1px inset white at 30%.

### Imagery

- The system commits to **one piece of imagery**: a stylized boxer silhouette (vector, near-black `--ink` on white). No photography. No illustrated mascots. No stock.
- If illustrative spot art is ever needed, it should match the silhouette: single-color, vector, high contrast, no gradients on the artwork itself (gradients live in the *frames* around content, not in the imagery).

---

## Iconography

**System:** [Lucide](https://lucide.dev) icons via CDN, 24px stroke 2.

Lucide is loaded from CDN to keep the system light. Icons are rendered as inline SVG with `stroke: currentColor`, `stroke-width: 2`, square caps. We chose Lucide because its geometric, even-stroke style sits cleanly next to Bebas's tall caps without competing.

**Color rules:**
- Default icon color: `var(--fg-2)`.
- Active / live state: `var(--accent)` (BOX:ON red).
- On red surfaces: `var(--white)`.

**No emoji.** Unicode glyphs are not used as icons. The one exception is the boxing-glove silhouette logo mark (custom vector, in `assets/`).

**Custom marks:** The BOX:ON logotype and the boxer silhouette are the only bespoke pieces. Both ship as inline SVG so they take `currentColor`.

If a CDN icon doesn't exist for a concept (e.g. "uppercut," "jab," "combo"), we either combine two Lucide icons in a small frame, or fall back to a 1-letter Bebas glyph in a circle. We **do not** draw new icons by hand.

---

## Caveats / open questions for the user

1. **Reference images** were initially only described in the brief; one supporting screenshot was shared mid-iteration and informed the final gradient mechanic (outer rim = brand color, center = brighter tint, no outer halo, gradient follows the box shape). If you have a fuller set of references, send them — the live preview screens are easy to reshape against them.
2. **Bebas Neue Pro** is a paid Adobe font. The system currently `@import`s the free **Bebas Neue** (Google Fonts), which covers Regular only. Drop the Bebas Neue Pro `.woff2` files into `fonts/` and I'll swap the `@font-face`.
3. **Brand name BOX:ON, symbol, and wordmark** were supplied by the user as JPGs (`uploads/symbol logo.jpg`, `uploads/type logo.jpg`). They have been processed into transparent-bg PNGs at `assets/boxon-symbol.png` and `assets/boxon-wordmark.png`, plus white/red recolors for use on dark/colored surfaces.
4. The athlete silhouette on the Coach screen is currently a placeholder SVG. Drop in a real licensed silhouette asset and I'll wire it through.
5. Numbers and units (e.g. "375 LBS") use Bebas — the unit can visually crowd the trailing digit. Already mitigated with explicit `marginLeft` on units, but worth a careful pass against real strings.
