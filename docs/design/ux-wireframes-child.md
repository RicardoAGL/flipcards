# UX Wireframes — Child-First Redesign
## Flipcards: Dutch Pronunciation for Young Learners

**Document Version:** 1.0
**Date:** 2026-03-19
**Status:** Design Specification
**Target User:** 5-year-old girl, iPad/tablet (PWA), parent as secondary user
**Operating Mode:** MVP

---

## Design Principles for This Redesign

This document supersedes the adult-oriented wireframes in `wireframes.md` for the child-first experience. The core rules that govern every screen:

1. **No reading required** — every action is driven by icons, images, audio, and color, not text labels.
2. **64px minimum touch targets** — 5-year-olds have imprecise motor control; default interactive elements are 80–96px.
3. **One primary action per screen** — never give a child two equally-weighted things to tap simultaneously.
4. **Audio confirms everything** — every tap gets an audio response (voice, chime, or character sound) within 150ms.
5. **Celebration is disproportionate** — positive feedback is always bigger and louder than the action that triggered it.
6. **No dead ends** — every screen has a clear, obvious "what to do next" path, even if the child ignores it.
7. **Parent access is invisible to the child** — the parent entry point blends into the background chrome; it does not interrupt the child experience.

---

## Color Palette (Child-Optimized)

The existing design system tokens are extended here with child-specific guidance.

```
PRIMARY WARM PALETTE — used for interactive elements the child taps
  Sunshine Yellow   #FFD60A   -- primary action buttons, letters being learned
  Coral Orange      #FF6B35   -- secondary actions, lesson path nodes (existing primary-500 alias)
  Sky Blue          #4FC3F7   -- audio/listen buttons (universal "tap to hear" color)
  Grass Green       #66BB6A   -- correct answer, completion states (existing success-500 alias)

BACKGROUND PALETTE — soft, non-fatiguing
  Warm Cream        #FFFBF0   -- main app background (not pure white)
  Soft Lavender     #EDE7F6   -- garden/reward screen backgrounds
  Pale Mint         #E8F5E9   -- lesson practice background

SEMANTIC COLORS (existing tokens, reused)
  Correct Green     #22C55E   (success-500)
  Soft Error Peach  #FFAB76   -- wrong answer (NOT harsh red for a child; warm, gentle)
  Parent Neutral    #78909C   -- parent dashboard chrome, low-prominence

AVOID for child-facing screens:
  - Pure red (#EF4444) for errors — too alarming for a 5-year-old
  - High-contrast dark text on white — use cream backgrounds
  - More than 3 saturated colors on screen at once
```

---

## Typography for This Redesign

```
Child-facing text:
  Primary font:   Rounded sans-serif (Nunito, Fredoka One, or system-ui with letter-spacing)
  Letter display: 160–200px, bold, with subtle drop shadow for phoneme practice
  Word display:   80–120px, bold
  Instruction:    Never rendered as text for the child — always replaced with icons or audio

Parent-facing text:
  Body:           16–18px, regular weight, existing design system tokens
  Labels:         14px, medium weight
  Data:           20–24px, bold for key metrics
```

---

## Mascot: "Pip the Tulip Bird"

Every screen references Pip — a small, round bird character that lives inside a tulip. Pip:
- Points, waves, celebrates, and sleeps (idle state)
- Speaks the encouraging audio phrases ("Goed gedaan!" / "Bien hecho!")
- Appears on locked content looking sleepy/curious (not sad — never negative)
- Is implemented as an animated SVG sprite with 6 states: idle, point, celebrate, sleep, curious, think

Pip is the primary navigation guide for the child. When in doubt, the child looks at Pip.

---

## Screen 1: Home Screen (Garden Path View)

**Replaces:** SplashScreen + LessonMenu

### Purpose
The home screen is the world map. The child sees their learning journey as a garden path. Each completed lesson blooms a new flower. The next lesson to do is always glowing and pulsing. Nothing else competes for attention.

### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  STATUS BAR (iPad safe area)                                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  [parent icon 44px]                    [streak 🔥 flame + "3"]     │
│  top-left, low contrast                top-right, warm orange       │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│    ════════════════════════════════════════════════════════         │
│    GARDEN PATH — full-bleed illustrated background                  │
│    Sky gradient top (#87CEEB → #E0F4FF), ground bottom (#90EE90)   │
│    Animated: clouds drift slowly left, butterflies idle             │
│    ════════════════════════════════════════════════════════         │
│                                                                     │
│                          [Pip waving]                               │
│                          character: 120px                           │
│                          center-top of path area                    │
│                                                                     │
│  PATH NODES (left-to-right zigzag, like Duolingo):                 │
│                                                                     │
│  ●────────●────────●────────●────────●────────●────────●────────●  │
│  aa-BEG  aa-ADV  ee-BEG  ee-ADV  oo-BEG  oo-ADV  uu-BEG  uu-ADV  │
│                                                                     │
│  Each node = 96px circle                                           │
│  COMPLETED: full color + star + flower blooming behind             │
│  CURRENT:   golden glow + bounce animation (2s loop) + Pip nearby  │
│  LOCKED:    grayscale + small lock icon (padlock, not X)            │
│             Pip appears asleep on locked nodes                      │
│                                                                     │
│  NODE LABEL: Large letter graphic (the sound) inside the circle    │
│  No text label — the sound IS the visual identifier                │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  BOTTOM DOCK                                                        │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  [Garden icon]      [Star/Badge icon]      [Big PLAY button] │  │
│  │   80px, Garden       80px, Trophies         96px, primary    │  │
│  │   (this screen)      (reward garden)        (start lesson)   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Interactive Elements

| Element | Size | Behavior |
|---------|------|----------|
| Lesson node (unlocked) | 96px circle | Tap: Pip hops to it, screen transitions to lesson intro |
| Lesson node (locked) | 96px circle | Tap: Pip shrugs, gentle "not yet" chime, sleeping Pip wiggles |
| Streak flame | 64px | Tap: Pip explains streak with animated 1-2-3 count (audio only) |
| Play button (bottom dock) | 96px | Shortcut to current/next lesson |
| Badges button | 80px | Goes to Reward Garden screen |
| Parent icon | 44px | Goes to PIN entry (small, top-left, blends with chrome) |

### Locked vs Unlocked Visual States

```
COMPLETED NODE:
  ┌──────────────┐
  │  🌸  (bloom) │   Full color circle (Sunshine Yellow)
  │              │   Star badge bottom-right (14px)
  │   aa         │   Connecting path to next node is lit (colored)
  └──────────────┘

CURRENT NODE (next to do):
  ┌──────────────┐
  │   [Pip →]   │   Golden glow, pulse animation
  │  ✨✨✨✨    │   Sparkle particles
  │   ee         │
  └──────────────┘   Connecting path ahead is unlit (gray, dashed)

LOCKED NODE:
  ┌──────────────┐
  │  😴 Pip     │   Desaturated circle, 60% opacity
  │  [padlock]  │   Small padlock bottom-right
  │   oo         │
  └──────────────┘
```

### State Transitions

- **App launch (first visit):** Garden path animates in from bottom, nodes pop in sequentially (200ms stagger), Pip flies in and lands on first node, audio: "Hallo! Ik ben Pip!" / "Hola! Soy Pip!"
- **App launch (returning):** Garden fades in (300ms), Pip is already on current node waving, streak flame pulses once
- **Loading:** Full-screen warm cream with Pip spinning in center, no text
- **All lessons complete:** Confetti fills screen, garden fills with flowers, special celebration audio

### Accessibility

- All nodes have `aria-label` with the sound name and completion state (e.g., "Lesson: aa, completed" / "Lesson: ee, next lesson")
- Streak element: `aria-label="3 day streak"`
- Path background is decorative (`aria-hidden="true"`)
- All tappable nodes respond to keyboard Enter/Space
- Pip animations respect `prefers-reduced-motion`: character is static, nodes still glow but without bounce

---

## Screen 2: Lesson Screen (Phoneme Practice)

**Replaces:** SoundIntro + FlipCard (merged and simplified for child)

### Purpose
The child sees one large letter, taps to hear it, and sees a picture of a word containing that sound. The flip card mechanic of the original app is retained but made purely audio-driven — no reading of IPA or descriptions.

### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  [back arrow 64px]                          [progress dots right]   │
│  back = Home (with confirm: Pip asks if sure, audio only)           │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   CARD AREA                                 │   │
│  │                                                             │   │
│  │            ┌───────────────────────────┐                   │   │
│  │            │                           │                   │   │
│  │            │                           │                   │   │
│  │            │   WORD ILLUSTRATION       │                   │   │
│  │            │   (full-bleed image)      │                   │   │
│  │            │   e.g. cheese = 🧀 photo  │                   │   │
│  │            │                           │                   │   │
│  │            │   280×280px minimum       │                   │   │
│  │            │   rounded corners 24px    │                   │   │
│  │            └───────────────────────────┘                   │   │
│  │                                                             │   │
│  │   k   ──   [AA]   ──   s                                   │   │
│  │   prefix    SOUND   suffix                                  │   │
│  │   64px    120px bold  64px                                  │   │
│  │   gray     Sunshine    gray                                 │   │
│  │                                                             │   │
│  │   Word below all sections, large: "kaas"                   │   │
│  │   100px, centered, Coral Orange                             │   │
│  │                                                             │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  ACTION ZONE                                                │   │
│  │                                                             │   │
│  │  [  🔊  LISTEN  ]          [  👍  ]   [  🔁  ]            │   │
│  │   96px × 80px                80px       80px               │   │
│  │   Sky Blue bg                Got it!    Again              │   │
│  │   PRIMARY ACTION             Green      Orange             │   │
│  │                                                             │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  PROGRESS ROW: filled dots = seen, empty = remaining                │
│  ● ● ● ● ○ ○ ○ ○    (8 dots, 40px each, 8px gap)                  │
│  Pip sits on the current dot                                        │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Behaviors

- **Auto-play on card load:** Word audio plays automatically 600ms after card appears (no tap needed for first play)
- **Listen button:** Re-plays the word pronunciation. Button scales to 90% on press, plays immediately.
- **Sound highlight:** When audio plays, the highlighted "AA" letters pulse with a warm glow (scale 1.0 → 1.15 → 1.0, 400ms)
- **Thumbs up ("Got it"):** Pip celebrates, sparkles burst from the card, next card slides in from right
- **Repeat ("Again"):** Same card replays audio, Pip nods encouragingly
- **Swipe right:** Advance to next card (same as "Got it" tap)
- **Swipe left:** Go back to previous card
- **Progress dot fills:** When a card is seen once (audio played or thumbs-up), its dot fills in

### Word Illustration Specification

Each word must have an associated illustration:
- **Format:** High-contrast, simple, friendly illustration (not photo-realistic)
- **Style:** Flat design, warm colors, no scary or abstract content
- **Minimum size:** 280×280px (actual asset: 560×560px @2x)
- **Alt text:** The Dutch word (e.g., `alt="kaas"`) — screen reader reads the word

### State Transitions

```
Card Entry:    New card slides in from right (300ms ease-out)
               Illustration fades in (200ms, 100ms delay)
               Word audio auto-plays at 600ms
               Letter segments animate in: prefix (0ms) → AA (150ms) → suffix (300ms)

Card "Got it": AA letters flash Sunshine Yellow
               Sparkle burst (CSS, not canvas) radiates from card center
               Pip does celebrate pose (150ms)
               Card slides out to left (250ms), next slides in from right

All cards done: Progress bar fills completely
                Pip does full celebration (800ms)
                Transition to Exercise screen (1200ms pause, then auto-advance)
```

### Empty State

If lesson data fails to load: Pip looks confused, tapping Pip plays a gentle "uh-oh" sound and triggers retry. No text error shown to child.

### Accessibility

- Image `alt` = Dutch word (always)
- Letter sections: `aria-label="k-AA-s, kaas, cheese"` on the full card
- Listen button: `aria-label="Listen to kaas"`, always visible (not disabled)
- Progress dots: `aria-label="4 of 8 words seen"` as a group

---

## Screen 3: Exercise — Listen and Choose

**Replaces:** Quiz (simplified to 2–3 options, image-driven)

### Purpose
An image appears at the top. Audio plays. The child selects which big picture button matches what they heard. This replaces the text-based multiple choice of the original quiz.

### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  [back 64px]                 QUESTION 1/5              [Pip idle]   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  PROMPT ZONE                                                │   │
│  │                                                             │   │
│  │  [ 🔊 AUTO-PLAYS ]    (repeats every 4s if no answer)      │   │
│  │  Sky Blue pill button, 80px tall, centered                  │   │
│  │  "Tap what you hear" shown as Pip pointing at ear icon      │   │
│  │                                                             │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ANSWER BUTTONS (2 choices for beginner, 3 for advanced)           │
│                                                                     │
│  ┌──────────────────────────┐  ┌──────────────────────────┐        │
│  │                          │  │                          │        │
│  │    [ILLUSTRATION A]      │  │    [ILLUSTRATION B]      │        │
│  │    240×200px             │  │    240×200px             │        │
│  │                          │  │                          │        │
│  │    "kaas"                │  │    "naam"                │        │
│  │    80px, bold, centered  │  │    80px, bold, centered  │        │
│  │                          │  │                          │        │
│  └──────────────────────────┘  └──────────────────────────┘        │
│  Entire card is the tap target — minimum 260×240px touch area       │
│                                                                     │
│  (3-option layout: same cards in 3-column grid, 160×180px each)    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Correct Answer Flow

```
Child taps correct card:
  1. Card flashes Grass Green border (4px, 200ms flash → solid)
  2. Large checkmark overlays card center (80px, 300ms scale-in)
  3. Pip erupts: full celebrate pose, confetti burst
  4. Celebratory chime plays (< 500ms from tap)
  5. "+1 star" floats up from card (animated, 600ms)
  6. 1200ms pause (child to enjoy the moment)
  7. Next question slides in automatically

States: idle → correct-flash → checkmark-visible → celebrate → advance
```

### Wrong Answer Flow

```
Child taps wrong card:
  1. Card shakes gently left-right (3px × 3 cycles, 300ms) — NOT red flash
  2. Wrong card returns to idle immediately (no lingering shame)
  3. Correct card develops a gentle golden pulse (inviting re-tap)
  4. Pip tilts head — "curious" pose, NOT disappointed
  5. Audio hint: the correct word plays again (auto, 400ms after shake)
  6. Child can tap the now-glowing correct card to continue
  7. No score penalty communicated visually — points system is invisible
     to child; accuracy tracked in background for parent dashboard

States: idle → wrong-shake → hint-glow-on-correct → waiting-for-correct-tap
```

### Auto-Repeat Audio

If no answer after 5 seconds, the audio prompt replays once. If still no answer after another 5 seconds, Pip points at the correct card with a subtle animated arrow (without making it obvious — gentle nudge). After 15 seconds total with no answer, the question auto-advances without penalty.

### Accessibility

- Answer cards: `role="radio"`, grouped as `role="radiogroup"` with `aria-label="Choose the word you heard"`
- Each card: `aria-label="kaas, a type of cheese"` (word + brief context)
- Correct answer audio cue: distinct "ding" chime vs. wrong "wobble" sound
- Focus ring: 4px Sky Blue, visible on keyboard navigation

---

## Screen 4: Exercise — Letter Hunt

**Replaces:** No equivalent in current app (new exercise type)

### Purpose
A word is shown with large colorful letters. The child taps the specific letter or pair of letters that makes the target sound. This builds letter recognition directly, without reading.

### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  [back 64px]                                             [Pip]      │
│                                                                     │
│  INSTRUCTION ZONE (audio-only, no text):                           │
│  Pip holds up a card showing just "AA" (the target sound)          │
│  Audio auto-plays: "Tik op de aa!" / "Tap the aa!"                 │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────┐     │
│  │  TARGET SOUND REMINDER (persistent top bar):              │     │
│  │                                                           │     │
│  │   Find:  [ AA ]  ← 64px, Sunshine Yellow, pulsing gently  │     │
│  │          [ 🔊 ]  ← replay instruction audio               │     │
│  │                                                           │     │
│  └───────────────────────────────────────────────────────────┘     │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  WORD DISPLAY:                                                      │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────┐     │
│  │                                                           │     │
│  │   [WORD ILLUSTRATION — 200×180px centered]               │     │
│  │                                                           │     │
│  │   k      [AA]      s                                      │     │
│  │   Letter segments as large individual tap targets         │     │
│  │                                                           │     │
│  │   Each letter/segment: 96×96px minimum                    │     │
│  │   Spaced 16px apart                                       │     │
│  │   Rounded squares, cream background                       │     │
│  │   Font: 72px bold                                         │     │
│  │                                                           │     │
│  │   Pip illustration below, pointing up at letters          │     │
│  │                                                           │     │
│  └───────────────────────────────────────────────────────────┘     │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  PROGRESS: word 1/4  (4 words per round)                           │
│  ● ○ ○ ○                                                           │
└─────────────────────────────────────────────────────────────────────┘
```

### Correct Letter Tap

```
Child taps the "AA" segment:
  1. Segment scales up 1.0 → 1.3 → 1.0 (spring animation, 400ms)
  2. Burst of sparkles radiates from the tapped segment
  3. Segment color fills to Sunshine Yellow with glow
  4. Word audio plays ("kaas!")
  5. Pip celebrates (200ms delay)
  6. After 1s, next word slides up from bottom

Segment state: idle (cream) → tapped-correct (yellow, glowing) → advance
```

### Wrong Letter Tap

```
Child taps "k" or "s" (not the target):
  1. Tapped segment wiggles (gentle, 200ms)
  2. Returns to idle state immediately — no lingering feedback
  3. Target segment pulses once with a golden shimmer (hint, not answer reveal)
  4. Audio: Pip makes a soft "hmm" sound

Segment state: idle → wrong-wiggle → idle (same frame)
               target: idle → hint-shimmer → idle
```

### Multi-Letter Targets

For sounds like "aa" that span 2 letters, both letters are grouped as a single tap target:

```
k   [a][a]   s
     └─┬─┘
     Single tap zone
     96×96px containing both letters side-by-side
     Visual border connects them: thin rounded bracket below
```

### Accessibility

- Each letter segment: `role="button"`, `aria-label="letter k"` / `aria-label="target sound aa"`
- After correct: `aria-live="polite"` announces "Correct! The aa sound in kaas"
- After wrong: No live region update (silent failure, preserves child confidence)

---

## Screen 5: Parent Dashboard

**Access:** Tap parent icon (top-left of Home) → 4-digit PIN entry

### PIN Entry Screen

```
┌─────────────────────────────────────────────────────────────────────┐
│  [X close 44px]                                                     │
│                                                                     │
│  CENTER:                                                            │
│  Small lock icon (48px, neutral gray)                               │
│  Four dots: ○ ○ ○ ○  (48px each, 12px gap)                         │
│  Fill left-to-right as digits entered                               │
│                                                                     │
│  Numpad:                                                            │
│  ┌─────┐  ┌─────┐  ┌─────┐                                         │
│  │  1  │  │  2  │  │  3  │   Each key: 80×80px                    │
│  └─────┘  └─────┘  └─────┘   Rounded, neutral palette              │
│  ┌─────┐  ┌─────┐  ┌─────┐   No biometric option (MVP)             │
│  │  4  │  │  5  │  │  6  │                                         │
│  └─────┘  └─────┘  └─────┘                                         │
│  ┌─────┐  ┌─────┐  ┌─────┐                                         │
│  │  7  │  │  8  │  │  9  │                                         │
│  └─────┘  └─────┘  └─────┘                                         │
│           ┌─────┐  ┌─────┐                                         │
│           │  0  │  │ ⌫  │                                         │
│           └─────┘  └─────┘                                         │
│                                                                     │
│  Wrong PIN: dots shake, clear, silent (no "wrong" text shown)      │
│  No PIN set yet: prompt shown to SET a PIN first                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Dashboard Screen

```
┌─────────────────────────────────────────────────────────────────────┐
│  [< back 44px]          Parent View              [settings gear]    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  CHILD NAME AREA (customizable):                                    │
│  "Sofia's Progress"   (18px, medium weight)                         │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  STATS ROW (4 tiles, scrollable row if narrow):                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │  3/8     │  │  82%     │  │  14 min  │  │  🔥 3    │           │
│  │ Lessons  │  │ Accuracy │  │ Today    │  │  Streak  │           │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘           │
│  Each tile: 140×100px, rounded, muted background                   │
│  Key number: 28px bold; label: 13px muted                          │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  PROGRESS BY SOUND (visual breakdown):                             │
│                                                                     │
│  aa  ████████████░░  Beginner done, Advanced in progress           │
│  ee  ████████████    Both levels complete                           │
│  oo  ░░░░░░░░░░░░    Not started                                    │
│  uu  ░░░░░░░░░░░░    Not started (locked)                           │
│                                                                     │
│  Each bar: full width, 24px height, 12px gap between rows          │
│  Sound label: 18px bold, 40px wide                                  │
│  Status text: 13px, muted, right-aligned                            │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ATTENTION AREAS:                                                   │
│  (Sounds where quiz accuracy < 70% — max 3 items shown)            │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │  💡 Needs more practice                                    │    │
│  │  "uu" — 60% accuracy on last quiz                          │    │
│  │  Tip: Try the "Listen" exercise before the quiz            │    │
│  └────────────────────────────────────────────────────────────┘    │
│  Card: soft amber background (#FFF8E1), 14px body text              │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  DAILY GOAL SETTING:                                               │
│                                                                     │
│  Today's goal:  [5 min]  [10 min]  [15 min]  ← pill toggle        │
│  Active pill: Coral Orange fill, white text                         │
│  Inactive: gray border, gray text                                   │
│  Each pill: 96×48px                                                 │
│                                                                     │
│  Goal progress bar shown on Home screen (visible to child as       │
│  Pip's "fullness" meter — a water can filling up)                  │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  SESSION HISTORY (last 7 days, simple):                            │
│  Mon  Tue  Wed  Thu  Fri  Sat  Sun                                  │
│   ●    ●    ○    ●    ●    ●    ○   (filled = session happened)    │
│  14m  9m   -   12m  14m  8m   -                                    │
│                                                                     │
│  Dots: 32px. Filled = primary green. Empty = light gray            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Parent Dashboard Data Source

All data is read from localStorage. No network calls. The dashboard reads:
- `flipcards:progress` — lesson completion states
- `flipcards:quizScores` — per-lesson quiz score history
- `flipcards:sessions` — array of `{date, durationMs}` session records
- `flipcards:streak` — `{count, lastDate}` streak object
- `flipcards:settings:dailyGoalMs` — parent-set goal

### Accessibility (Parent Dashboard)

- Standard WCAG 2.1 AA: all text at 4.5:1 contrast minimum
- Progress bars: `role="progressbar"`, `aria-valuenow`, `aria-valuemax`
- Toggle pills: `role="radio"` inside `role="radiogroup"`
- Session history: `role="list"` with `aria-label="session history past 7 days"`

---

## Screen 6: Reward Garden

**Replaces:** BadgeGallery (extended into a spatial, immersive view)

### Purpose
The garden is the child's trophy room. Every completed lesson permanently plants something new. The child can return to this screen any time to see their collection grow. It is a place of celebration and pride, never pressure.

### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  [< back 64px]                            [Pip celebrating, 80px]  │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  GARDEN SCENE (scrollable, no pagination):                         │
│  Full illustrated garden background, 2x viewport width (scrollable)│
│                                                                     │
│  PLANTED ITEMS (one per lesson completed):                         │
│                                                                     │
│       🌸         🌷         🌻         🌺                           │
│   aa-BEG       aa-ADV    ee-BEG    ee-ADV                          │
│   Tulip        Rose      Sunflower  Hibiscus                       │
│                                                                     │
│       🐛                 🦋          🐝                             │
│  (locked, gray)       oo-BEG      oo-ADV                           │
│  caterpillar form    (butterfly   (bee added                       │
│  (not yet bloomed)   unlocked)    on completion)                   │
│                                                                     │
│  Each planted item: 96×96px, tappable                              │
│  Locked slots show a seed/egg shape (gray, small, 48px)            │
│                                                                     │
│  IDLE ANIMATIONS:                                                   │
│  - Planted flowers sway gently (CSS, 3s loop, randomized phase)   │
│  - Butterflies and bees drift between plants                       │
│  - Pip wanders the garden idly                                      │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  COLLECTION COUNTER (bottom, persistent):                           │
│  "🌸 4 of 8 plants grown"                                          │
│  32px font, centered, Grass Green                                   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Tapping a Planted Item

When child taps a flower/animal in the garden:

```
1. Item scales up (1.0 → 1.4, 300ms spring)
2. Overlay panel slides up from bottom (60% screen height):
   ┌─────────────────────────────┐
   │  [Large illustration: 160px]│
   │  Sound name (large, 48px)   │
   │  Stars earned: ★ ★ ★       │ ← bronze/silver/gold from original
   │  [🔊 Play sound button]     │ ← re-hears the sound
   │  [ 🌸 ]  Tulip!             │
   │  Tap anywhere to close      │
   └─────────────────────────────┘
3. Pip bounces next to the overlay
4. Tap anywhere: overlay slides down, item returns to normal size
```

### New Plant Animation (on lesson completion)

```
Triggered when: child returns to garden after completing a lesson
  1. Garden scrolls/pans to the new empty slot
  2. Seed appears (small, 32px)
  3. Pip runs over, "waters" the seed (2s animation)
  4. Plant grows (scale 0 → 1, with bounce, 800ms)
  5. Sparkle burst
  6. Plant-specific audio ("A tulip grew!" in Dutch/Spanish)
  7. This animation only plays once — stored in localStorage
```

### Badge System (mapped to garden)

The existing badge system maps to garden milestones:

| Badge | Garden Event |
|-------|-------------|
| First Steps | First flower planted |
| aa Master | Full bouquet of 2 (aa-BEG + aa-ADV) |
| Vowel Explorer | Phase 1 half done (4/8) |
| Phase 1 Complete | Full garden row filled |
| Perfect Score | Golden butterfly appears |

Badges are shown inside the item overlay panel, not as a separate list. This keeps the metaphor consistent.

### Accessibility

- Each plant: `aria-label="Tulip, earned from aa Beginner lesson, 3 stars"`
- Locked slot: `aria-label="Seed, complete the oo Beginner lesson to grow this plant"`
- Collection counter: `aria-live="polite"` (updates when new plant is added)
- Garden background: `aria-hidden="true"` (decorative)

---

## Screen 7: Session Flow (End-to-End)

This section documents the complete child experience from app open to session end, including all transitions and time-aware states.

### Full Session Map

```
APP OPENS
    │
    ├── First ever launch ──→ Pip intro animation (4s, skippable) ──→ Home
    │
    └── Returning ──────────→ Home (garden, 300ms fade-in)
                                         │
                              Streak: if new day, flame pulses 3x
                                         │
                         Child taps glowing current lesson node
                                         │
                              LESSON INTRO ANIMATION (2s)
                              Pip opens a book/door, lesson sound
                              plays out loud ("aa! aa! aa!")
                                         │
                              PHONEME PRACTICE SCREEN
                              (all cards in lesson, with auto-audio)
                                         │
                              All cards seen ≥ 1x
                                         │
                              Pip does "quiz time" dance (1s)
                                         │
                              EXERCISE: LISTEN & CHOOSE
                              (5 questions)
                                         │
                              After question 5
                                         │
                         ┌───────────────┴───────────────┐
                    Score ≥ 80%                     Score < 80%
                         │                               │
                  CELEBRATION SCREEN             ENCOURAGEMENT SCREEN
                  (see below)                    (see below)
                         │                               │
                    Garden grows                  "Try again" or
                    new plant                     "Practice more"
                         │
                    Back to Home
```

### Celebration Screen (Pass)

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│   FULL-SCREEN CONFETTI RAIN                                         │
│   (CSS particles, 3s, then fades out)                               │
│                                                                     │
│   [Pip doing full celebrate pose, 160px, center]                   │
│                                                                     │
│   NEW PLANT PREVIEW:                                                │
│   🌸  ← grows in from center (2s animation)                        │
│   Large illustration (200px)                                        │
│                                                                     │
│   Session summary (IMAGES ONLY, no score text shown to child):     │
│   Row of small illustrations of the words practiced (40px each)    │
│   Pip points at them happily                                        │
│                                                                     │
│   [BIG CONTINUE BUTTON — 96×80px, Sunshine Yellow]                 │
│   Arrow icon only. No text.                                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
Duration: minimum 4s before continue button appears (child enjoys the moment)
```

### Encouragement Screen (Retry / Low Score)

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│   [Pip with "thinking" pose — NOT sad, NOT disappointed]           │
│   120px, center                                                     │
│                                                                     │
│   Soft warm background (Warm Cream)                                 │
│   NO red colors anywhere on this screen                             │
│                                                                     │
│   Audio plays: "Bijna! Nog een keer?" / "Almost! One more time?"   │
│   Pip holds up 1 finger while audio plays                           │
│                                                                     │
│   TWO CHOICE BUTTONS (equal weight):                               │
│                                                                     │
│   ┌──────────────────────┐   ┌──────────────────────┐             │
│   │   [practice cards]   │   │   [quiz again]       │             │
│   │   Pip with flashcard │   │   Pip with ?, dice   │             │
│   │   illustration       │   │   illustration       │             │
│   │   96×96px icons      │   │   96×96px icons      │             │
│   └──────────────────────┘   └──────────────────────┘             │
│   Tap practice → back to Phoneme Practice (current lesson)         │
│   Tap quiz again → new random 5 questions, same lesson             │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Session Timer (Break Nudge)

After 10 minutes of uninterrupted active use (audio playing, taps happening):

```
Break nudge — appears as gentle overlay, NOT full-screen interruption:
  Semi-transparent white panel slides in from bottom (30% screen height)
  Pip is yawning (new animation state)
  "Rest time?" as a small sun+moon icon (no text for child)

  Two buttons:
  [Continue — arrow icon, 80px]    [Pause — moon icon, 80px]

If Continue: panel slides away, 5-min timer resets
If Pause:    app dims to a "resting" state
             Pip sleeps on screen
             Tap anywhere to resume
             Session timer pauses
```

The parent dashboard receives a session record regardless of whether child takes a break, preserving accurate total time tracking.

### End-of-Session Summary (for parent, not child)

When the child navigates back to Home after a session, a small indicator appears on the parent icon (not the garden, not the path) — a small dot indicating new activity. This is only visible if the parent opens the dashboard. The child never sees a session summary screen.

---

## Component Specifications Summary

### Touch Target Reference

| Component | Minimum Size | Recommended |
|-----------|-------------|-------------|
| Lesson node (path) | 80×80px | 96×96px |
| Listen / audio button | 80×80px | 96×80px |
| Answer card (quiz) | 240×200px | 280×240px |
| Letter segment (hunt) | 80×80px | 96×96px |
| Navigation back | 56×56px | 64×64px |
| Bottom dock item | 72×72px | 80×80px |
| Parent icon | 44×44px | 44×44px (intentionally small) |
| PIN key | 72×72px | 80×80px |
| Progress dot | 32×32px | 40×40px |

### Animation Timing Reference

| Animation | Duration | Easing | Notes |
|-----------|----------|--------|-------|
| Card entry | 300ms | ease-out | Slide from right |
| Card exit | 250ms | ease-in | Slide to left |
| Correct celebration | 300ms | spring | Scale burst |
| Sparkle burst | 600ms | ease-out | CSS keyframes, no canvas |
| Pip celebrate | 800ms | spring | SVG sprite swap |
| Wrong card shake | 300ms | ease-in-out | 3 cycles, 3px |
| New plant grow | 800ms | spring | Scale 0 → 1 |
| Confetti rain | 3000ms | ease-out | CSS particles |
| Screen transition | 300ms | ease-out | Slide horizontal |
| Break nudge slide | 400ms | ease-out | Slide from bottom |
| `prefers-reduced-motion` | 0ms | instant | All animations disabled |

### Audio Behavior Reference

| Trigger | Audio Response | Delay |
|---------|---------------|-------|
| Card load | Word pronunciation | 600ms |
| Listen tap | Word pronunciation | 0ms (immediate) |
| Correct answer | Celebration chime | <150ms from tap |
| Wrong answer | Soft wobble sound | 100ms from tap |
| Lesson node tap (locked) | "Not yet" gentle chime | 100ms |
| Pip tap (anywhere) | Pip's voice line | 0ms |
| Garden plant tap | Sound pronunciation | 100ms |
| Session break nudge | Yawn sound | 0ms (on slide-in) |
| New plant grow | Plant-specific jingle | 400ms into animation |

All audio must:
- Be preloaded as part of PWA service worker cache
- Fall back gracefully if audio permission is denied
- Respect device mute/silent mode (no forced audio — if device is silent, no sound plays)
- Never auto-play audio on initial app load (user gesture required first to satisfy browser policy — the first Pip tap on Home Screen satisfies this)

---

## Responsive Behavior (iPad Sizes)

All wireframes above are designed for iPad (1024×768 landscape / 768×1024 portrait). Specific notes:

| iPad mode | Adjustment |
|-----------|-----------|
| Landscape 1024×768 | Default: path nodes in single horizontal row |
| Portrait 768×1024 | Path nodes stack into 2-column zigzag, garden scrolls vertically |
| iPad Mini (768×1024) | Same as portrait — no breakpoint change needed |
| Split view (50%) | App is not designed for split view — meta tag disables it |

Orientation preference: The app works in both, but the Home and Garden screens are optimized for landscape. The lesson and exercise screens are equally comfortable in portrait (large central card benefits from portrait height).

---

## Implementation Notes for Engineering

### Priority Order (MVP)

1. **Home Screen (Garden Path)** — blocks all other development; this is the entry point
2. **Lesson Screen (Phoneme Practice)** — core learning mechanic, needed for Day 1
3. **Exercise: Listen & Choose** — replaces current Quiz; needed for gamification loop
4. **Celebration Screen** — required for positive reinforcement loop
5. **Reward Garden** — motivation system; can ship with placeholder illustrations
6. **Parent Dashboard** — parent read-only; can ship after child-facing features
7. **Exercise: Letter Hunt** — new mechanic; Phase 2 priority
8. **Session Timer / Break Nudge** — quality-of-life; Phase 2

### localStorage Schema Additions

The child redesign requires these new keys alongside existing ones:

```
flipcards:sessions        → [{ date: ISO8601, durationMs: number }]
flipcards:lastActive      → ISO8601 timestamp (for streak calculation)
flipcards:streak          → { count: number, lastDate: "YYYY-MM-DD" }
flipcards:settings:pin    → string (4-digit, hashed with simple salt — not plaintext)
flipcards:settings:childName → string (optional, for parent dashboard label)
flipcards:settings:dailyGoalMs → number (default: 600000 = 10min)
flipcards:garden:newPlants → [lessonId] (plants not yet animated in garden view)
```

### Mascot Asset Requirements

Pip requires these SVG animation states as distinct SVG frames or CSS-animated sprite:
- `pip-idle` — breathing, slight sway
- `pip-point` — arm raised, pointing right
- `pip-celebrate` — arms up, bouncing
- `pip-sleep` — eyes closed, Zzz bubble
- `pip-curious` — head tilted, question pose
- `pip-think` — chin touch, eyes up-left

Each state: SVG, min 120×120px viewBox, exported also at 80px and 160px sizes.

### Pip Audio Lines Required

Minimum set for MVP (both ES and NL):
- Greeting: "Hola! / Hallo!"
- Encouragement: "Muy bien! / Goed zo!"
- Not yet (locked): soft sound, no words
- Wrong (gentle): "hmm" sound
- Break time: yawn audio
- Quiz intro: short jingle

---

## Related Documents

- `/docs/design/wireframes.md` — Original adult-oriented wireframes (reference, not replaced)
- `/docs/design/design-system.md` — Color tokens and component specs
- `/docs/design/interaction-patterns.md` — Animation and gesture detail
- `/docs/design/user-flows.md` — Navigation flow diagrams
- `/docs/requirements/lesson-taxonomy.md` — Lesson content structure (P1-AA-BEG etc.)
