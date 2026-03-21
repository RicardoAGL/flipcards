# Feature Roadmap — Flipcards
## Pivot: Spanish-Speaking Adult → 5-Year-Old Dutch Learner

**Document Version:** 1.0
**Date:** 2026-03-19
**Status:** Draft for Review
**Author:** Business Requirements Analyst

---

## Context: Where We Are Today

This roadmap is grounded in the actual production state of the codebase as of 2026-03-19. The
following is confirmed technical reality, not aspirational:

| Metric | Confirmed State |
|--------|----------------|
| Sounds covered | 12 (aa, ee, oo, uu, oe, ie, ei, ij, ou, au, eu, ui) |
| Lessons | 24 (BEG + ADV per sound) |
| Words | 260 with Spanish/English translations |
| Tests | 559 across 17 test files (Vitest) |
| Components | 9 (FlipCard, Quiz, QuizResults, LessonMenu, BadgeGallery, StarIndicator, SplashScreen, SoundIntro, Tutorial) |
| Architecture | Vanilla JS, factory-function components, JSDoc-typed |
| Storage | localStorage only (7 keys) |
| Deployment | GitHub Pages, static SPA, CI/CD via GitHub Actions |
| PWA | Yes (vite-plugin-pwa, offline caching, service worker) |
| Backend | None |

**Original target user:** Spanish-speaking adult learning Dutch.
**New target user:** 5-year-old girl learning Dutch at school, whose parent (Ricardo) is the builder.

The pivot changes almost every interaction assumption — session length, reading ability, navigation
metaphors, choice complexity, and the role of images and audio — without discarding any of the
phonics content. All 24 lessons and 260 words remain directly usable.

---

## Prioritization Criteria

Every feature is scored against five criteria. Each criterion is scored 1-3. The total drives phase
placement, not an absolute rank.

| Criterion | What it measures |
|-----------|-----------------|
| **Pedagogical impact** | Does this help a 5-year-old learn Dutch phonics more effectively? |
| **User delight** | Will it make her want to open the app again tomorrow? |
| **Parent confidence** | Does it show Ricardo that learning is actually happening? |
| **Technical foundation** | Does it unblock multiple future features? |
| **Effort** | How much of Ricardo's spare-time capacity does it consume? (3 = low effort) |

---

## Assumptions Log

The following assumptions are made explicitly. Each one is flagged for validation with Ricardo
before implementation begins on its associated phase.

| ID | Assumption | Status | Impact if Wrong |
|----|-----------|--------|----------------|
| ASM-01 | The child cannot yet read Dutch independently; she recognizes letters but not full words | PENDING | Determines whether text-only navigation is viable at all |
| ASM-02 | Sessions will happen with a parent present, not unsupervised | PENDING | Changes safety and navigation requirements for parent features |
| ASM-03 | The primary device is a phone or tablet (touch), not desktop | PENDING | Affects minimum touch target sizing and layout breakpoints |
| ASM-04 | The child's school uses standard Dutch alphabet instruction (letters by phoneme, not name) | PENDING | Aligns or misaligns A1 content with what she hears in class |
| ASM-05 | Ricardo can source or generate simple vector images (e.g., via free tools) at no cost | PENDING | Determines whether C1 (images for vocabulary) is feasible |
| ASM-06 | Web Speech API TTS quality is acceptable for a child's ear; pre-recorded audio is not required for Phase A | PENDING | Drives C2 (pre-recorded phonemes) priority |
| ASM-07 | The existing gamification (points, badges, stars) motivates the child or can be adapted | PENDING | Determines whether F1-F4 replace or extend existing system |
| ASM-08 | Ricardo has approximately 4-8 hours per weekend to work on this | PENDING | All effort estimates are calibrated to this assumption |
| ASM-09 | The app must remain in Dutch (not Spanish UI) for the child, while Ricardo uses the existing bilingual toggle | PENDING | Changes i18n approach significantly |
| ASM-10 | Microphone/speech recognition (B5) is explicitly deferred and not in scope for any near-term phase | PENDING | Prevents premature investment in browser API research |

---

## Confirmed Requirements

The following are confirmed by the existing codebase and backlog documentation. They constrain all
phases.

**CR-01:** All phases must maintain backward compatibility with the 24 existing lesson JSON files
and the `P[phase]-[SOUND]-[LEVEL]` ID format defined in `src/data/schema.js`.

**CR-02:** All phases must maintain or improve the 559-test suite. No new component ships without
tests. CI/CD must remain green on every merge.

**CR-03:** GitHub Pages static deployment is the only hosting target. No server, no paid backend,
no database beyond localStorage.

**CR-04:** No paid third-party services. All tooling must be free or open-source.

**CR-05:** The existing factory-function component pattern (`{destroy, mount, getState}`) is the
established architecture. New components follow this pattern.

**CR-06:** The existing `src/data/schema.js` validator (`validateLesson`, `validateWord`) must
continue to pass for all lesson files. Schema extensions must be additive and backward-compatible.

---

## CLARIFYING QUESTIONS

All questions answered on 2026-03-21. Decisions below unblock Phase A and subsequent phases.

### Blockers (answered -- all unblocked)

**Q1 (blocks Phase A entirely):** What is your daughter's current reading level in Dutch?
> **ANSWER:** Pre-reader in groep 2, learning individual letters only, cannot sound out words yet. Spanish is mother tongue, Dutch is the struggle. Goal: build vocabulary + letter recognition before groep 3. **Decision: images-first approach.** Text-based flip cards are too advanced for child mode.

**Q2 (blocks D1, D4, D5):** What device does she use?
> **ANSWER:** Primary device: iPad. Wife uses iPhone. Both iOS/Safari. **Decision: 56px touch targets confirmed (already implemented in PR #13). Optimize for WebKit.**

**Q3 (blocks A1 and how it connects to existing content):** School reading method?
> **ANSWER:** Montessori school, possibly using Logo 3000 (vocabulary method, image-focused). Regional public schools use VLL. **Decision: use VLL kern order for phonics progression (already implemented in PR #16), Logo 3000-style image-first for vocabulary. Stay consistent -- do not mix systems.**

**Q4 (blocks E1-E3):** PIN-protected parent area?
> **ANSWER: No PIN.** Parent area is open. Wife is also a user, parent always present during child use.

### High Impact (answered)

**Q5 (affects C1, B1, B4):** Images for vocabulary words?
> **ANSWER:** Has Adobe GenAI account + local Stability/ComfyUI for generation. Ricardo will curate and approve each image for quality. **Decision: no emoji. Generate proper illustrations, hand-pick for quality. Image pipeline is a manual curation step in content workflow.**

**Q6 (affects F1, F2, D2):** Theme?
> **ANSWER:** Daughter loves animals: Gabby's Dollhouse (cats), My Little Pony, Paw Patrol, Hello Kitty, Disney Princesses. **Decision: animal character world with sticker collection rewards. Create 3-5 original mascot characters (cat, pony, puppy etc.) -- cannot use copyrighted characters. Sticker collection replaces current badge system for child mode.**

**Q7 (affects D3):** Session length?
> **ANSWER: No timer, no enforced limits.** Let her play as long as she's engaged. Multiple short sessions per day. Parent decides when to stop.

**Q8 (affects D4):** Quiz option count?
> **ANSWER: Start with 2 options** for child, scale up based on performance. **New requirement: profile selection at app start** so wife gets adult exercises (4 options) and daughter gets child exercises (2 options).

### Nice-to-Have (answered)

**Q9:** Mascot?
> **ANSWER:** Rarity from My Little Pony is her current favorite. **Decision: create original unicorn mascot inspired by Rarity's energy** (elegant, sparkly). Guides exercises, gives encouragement, celebrates achievements.

**Q10:** Voice instructions?
> **ANSWER: Inactivity-triggered voice hints.** If child doesn't act within X seconds, app speaks instruction aloud (not immediate). Progressive: idle 3s visual hint, idle 6s TTS instruction (timing tunable). **Also wants background music loops** -- tooling TBD (AI generation with Suno/MusicGen, or royalty-free loops). Music is a separate workstream.

---

## ADR TRIGGERS

The following decisions will set architectural precedent and require a formal Architecture Decision
Record before implementation:

**ADR REQUIRED: Image Asset Strategy** — Whether to use emoji, an open-licensed SVG library, or
a curated illustration set affects the CSP (`img-src` directive), bundle size, offline caching
strategy, and every future exercise type that depends on images (B1, B4). This decision cannot be
undone without a content migration.

**ADR REQUIRED: Exercise Type Framework (G2)** — Introducing pluggable exercise components (Listen
& Repeat, Phoneme Recognition, Letter Hunt, Image-Sound Association) requires a design decision on
whether to extend the existing Quiz component architecture or introduce a parallel exercise
registry. This sets the pattern for all future exercise types.

**ADR REQUIRED: Child vs. Adult UI Mode** — Whether to maintain a single codebase with a
child-mode flag, or to create a separate entry point/theme for the child, affects routing, CSS
architecture, and how the bilingual adult toggle co-exists with a child-facing interface.

**ADR REQUIRED: Alphabet Data Structure (G1)** — Introducing individual letter phonemes (A1) as a
first-class content type (not just lesson words) requires deciding whether letters live in the
existing lesson JSON schema (as Phase 0 lessons) or in a new parallel data structure. This affects
the lesson loader, schema validator, and menu rendering.

---

## Phase Overview

```
Phase 0  Phase A  Phase B  Phase C  Phase D
  Now   ──────── ──────── ──────── ────────
  [0]     [1-4]   [5-8]   [9-12]  [13-16]
          weeks   weeks   weeks    weeks

Phase 0: UX Foundation (child-safe baseline)
Phase A: Alphabet & Letter Sounds
Phase B: New Exercise Types
Phase C: Visual & Audio Assets
Phase D: Parent Features & Advanced Gamification
```

---

## Dependency Diagram

```
G1 (Alphabet data)
  └── A1 (Letter sounds content)
        └── A2 (CVC blending)
              └── A3 (Simple sentences)

D5 (Larger touch targets) ──────────────────────────┐
D4 (2-3 choice quiz)                                 │
D1 (Visual navigation) ─── requires ── C1 (Images)  │
D2 (Garden metaphor)   ─── requires ── C4 (Mascot)  │
D3 (Session timer)                                   │
  └── All above = Phase 0 prerequisite ─────────────┘

G2 (Exercise framework)
  ├── B1 (Listen & Repeat)  ─── requires ── C1 (Images) + C2 (Audio)
  ├── B2 (Phoneme Recognition)
  ├── B3 (Letter Hunt)      ─── requires ── A1 (Alphabet data)
  └── B4 (Image-Sound Assoc.) ─ requires ── C1 (Images)

C2 (Pre-recorded phonemes) ─── requires ── A1 (Alphabet data)
C3 (Sound effects)         ─── no hard dependencies
C4 (Mascot)                ─── no hard dependencies

E1 (Parent dashboard)
  └── E2 (Daily goals)
        └── E3 (PIN protection)

F1 (Progress garden)    ─── requires ── C4 (Mascot) or D2 (metaphor decision)
F2 (Collectible stickers) ─ requires ── C1 (Images)
F3 (Daily streaks)      ─── no hard dependencies
F4 (Character rewards)  ─── requires ── C4 (Mascot)

A4 (Consonant sounds)   ─── requires ── A1 complete, A2 partially done
```

---

## Phase 0: Child-Safe Baseline

**Theme:** Make the existing app safe and usable for a 5-year-old before adding anything new.

**Rationale:** The current app was designed for a reading, self-directed adult. Before any new
feature is built, the existing interface must not frustrate or confuse a child who cannot navigate
text menus or handle 4-option quizzes. This phase has no new learning content — it is purely UX
adaptation of what already exists.

**Duration estimate:** 2-4 weekend sessions (8-16 hours)
**Risk:** LOW — no new data structures, no new components, only configuration and CSS changes.

### Features Included

| ID | Feature | Effort | Pedagogical | Delight | Parent Confidence | Foundation | Score |
|----|---------|--------|------------|---------|------------------|------------|-------|
| D5 | Larger touch targets (min 56x56px for child) | S | 1 | 2 | 1 | 2 | 6 |
| D4 | Reduce quiz options from 4 to 2-3 choices | S | 3 | 2 | 2 | 1 | 8 |
| D3 | Session timer with gentle stop suggestion | S | 3 | 2 | 3 | 1 | 9 |
| C3 | Basic sound effects (correct answer chime, celebration) | S | 1 | 3 | 1 | 1 | 6 |

### Dependencies

- D4 requires confirming answer: 2 choices or 3? (Q8 above)
- D3 requires confirming target session length (Q7 above)
- C3 requires confirming audio file strategy: bundled static files in `public/audio/`, lazy-loaded
  via the existing PWA cache

### Acceptance Criteria

- Quiz renders with 2 or 3 options (configurable via lesson JSON `quiz.optionCount`, defaulting to
  existing 4 for adult content, overridable to 2 or 3 for child sessions)
- All interactive elements have a minimum 56x56px touch target on mobile
- A session timer appears after a configurable threshold (default: 8 minutes) with a friendly
  message suggesting a break, but does not force exit
- At least one audio feedback sound plays on correct quiz answer without requiring additional user
  interaction beyond the answer tap

### Risks

- D4 (fewer quiz options) changes quiz difficulty and will affect existing scoring benchmarks.
  Distractor pool logic in `src/lib/quizHelpers.js` must be verified to handle `optionCount < 4`.
- C3 (sound effects) requires confirming that the existing CSP (`img-src 'self' data:`) permits
  `audio-src 'self'` — the current CSP meta tag in `index.html` does not include an `audio-src`
  directive, so it will need updating.

---

## Phase A: Alphabet Foundation

**Theme:** Teach individual Dutch letter sounds (phonemes) as the first reading building block.

**Rationale:** A 5-year-old learning to read Dutch in school starts with individual letter-sound
correspondences, not vowel combinations. The existing content (12 vowel sounds, 260 words) is
correct for Phase 2 of a child's reading journey but skips Phase 1. This phase fills that gap so
the app matches what she experiences in the classroom.

**Duration estimate:** 4-8 weekend sessions (16-32 hours), split across content creation and
technical work. Content creation (writing 26+ phoneme descriptions and finding example words) is
the dominant cost, not coding.

**Risk:** MEDIUM — G1 (new alphabet data structure) requires an ADR decision before any lesson
files are written. Getting this wrong means migrating content.

### Features Included

| ID | Feature | Effort | Pedagogical | Delight | Parent Confidence | Foundation | Score |
|----|---------|--------|------------|---------|------------------|------------|-------|
| G1 | Alphabet data structure (26 letters + digraphs) | M | 1 | 1 | 1 | 3 | 6 |
| A1 | Individual letter sounds (phonemes, not names) | M | 3 | 2 | 3 | 3 | 11 |
| A2 | CVC word blending (consonant-vowel-consonant) | M | 3 | 2 | 3 | 2 | 10 |
| A4 | Consonant sounds: g, ch, sch, r | M | 3 | 1 | 2 | 2 | 8 |

### Dependencies

- G1 must be completed and its ADR approved before A1, A2, or A4 begin
- A1 must be partially complete (at least vowels a, e, i, o, u) before A2 can provide meaningful
  CVC words
- A4 depends on A1 being complete (consonant phonemes are taught after vowels in most Dutch
  reading programs)
- A2 requires confirmation of school phonics sequence (Q3) to ensure CVC words align with what
  she is learning in class

### Content Specification for A1

Each letter entry requires:
- The letter (e.g., "a")
- Its Dutch phoneme sound (e.g., [ɑ] short, [aː] long)
- One example word per phoneme, with prefix/suffix breakdown compatible with the existing FlipCard
  component
- A child-friendly description in Dutch (e.g., "de 'a' van appel")
- TTS spoken via the existing `src/lib/tts.js` wrapper — no new audio infrastructure required

**Schema impact:** A new `phase: 0` or `type: 'alphabet'` field is needed. The existing
`LESSON_ID_PATTERN` regex (`/^P(\d+)-([A-Z]{2,3})-([A-Z]{3})$/`) must either be extended to
support single-letter IDs (e.g., `P0-A-PHO`) or a parallel letter schema must be created. This is
the core question for ADR: Alphabet Data Structure.

### Content Specification for A2

CVC blending introduces three-letter words where the child taps:
- Left card: initial consonant
- Center card: vowel (already covered in existing lessons)
- Right card: final consonant

This is a reuse of the existing FlipCard mechanic with shorter, simpler words than the current
content. Word list must be sourced from the child's school word lists if available (Q3).

Example CVC words per vowel:
- a: kat, bad, tas, map, van
- e: bel, pen, net, bed, mes
- i: bil, pit, lip, kin, mis
- o: bok, pot, rok, los, kom
- u: bus, rug, put, dun, sul

### Acceptance Criteria

- Alphabet lessons are visible in the lesson menu as a new "Alfabet" section (Phase 0), preceding
  the existing Phase 1 and Phase 2 content
- Each letter lesson loads in the existing FlipCard component without modification to the component
  itself
- CVC lessons use the existing QuizConfig with `optionCount: 2` to reduce cognitive load
- The existing `validateLesson()` function passes validation for all new lesson files
- All new lesson files have corresponding schema test coverage in `tests/schema.test.js`

### Risks

- **Content alignment risk:** If the school uses a different phonics sequence than the one Ricardo
  assumes, the lesson order will conflict with classroom learning. Mitigation: obtain the actual
  school materials before writing content (Q3).
- **Scope creep risk:** 26 letters plus common digraphs (ch, sch, ng, nk) is 30+ lesson files.
  At ~2 lesson files per session, this is 15 sessions of content work alone. Consider starting
  with only the 5 vowels (a, e, i, o, u) and the most common consonants (m, n, p, t, k, b, d, s)
  to limit Phase A to 13 letters initially.

---

## Phase B: New Exercise Types

**Theme:** Introduce exercise formats designed for a child who learns by hearing and seeing, not
just reading.

**Rationale:** The existing flip-card and multiple-choice quiz mechanics are well-suited to an
adult reader. A 5-year-old benefits from listening-first exercises (hear it, then identify it) and
image-sound association (see a picture, hear a word). This phase introduces the exercise framework
and the first two child-first exercise types.

**Duration estimate:** 6-10 weekend sessions (24-40 hours). G2 (exercise framework) is the
largest single item; it determines the architecture for B1-B4.

**Risk:** HIGH — G2 is a significant architectural addition. If designed incorrectly, it will
require refactoring for every subsequent exercise type. The ADR for G2 must be written and
approved before any B-series feature is implemented.

### Features Included

| ID | Feature | Effort | Pedagogical | Delight | Parent Confidence | Foundation | Score |
|----|---------|--------|------------|---------|------------------|------------|-------|
| G2 | Exercise type framework (pluggable components) | L | 1 | 1 | 1 | 3 | 6 |
| B2 | Phoneme Recognition (which words have this sound?) | M | 3 | 2 | 2 | 1 | 8 |
| B3 | Letter Hunt (find the letter in these words) | M | 3 | 3 | 2 | 1 | 9 |
| B1 | Listen & Repeat (image + audio, child repeats aloud) | L | 3 | 3 | 2 | 1 | 9 |
| B4 | Image-Sound Association (see picture, pick word) | L | 3 | 3 | 2 | 1 | 9 |

**Note on B5 (Microphone/Speech Recognition):** B5 is explicitly out of scope for all near-term
phases. Web Speech API recognition quality for a child's voice is unreliable, the UX for
microphone permission on iOS is disruptive, and there is no viable free alternative. B5 is
documented here only to confirm the boundary.

### Dependencies

- G2 must be complete before B1, B2, B3, or B4
- B1 requires C1 (images) — without a picture, "Listen & Repeat" has no visual anchor
- B1 requires C2 (pre-recorded phoneme audio) or confirmation that TTS quality is acceptable
  (Q6). If TTS is acceptable, B1 can proceed without C2.
- B3 requires A1 (alphabet data) — the child must know individual letters to hunt for them
- B4 requires C1 (images) — the exercise is defined by seeing a picture and choosing a word

### Specification for G2

The exercise framework must satisfy:
1. Each exercise type is a factory function returning `{mount, destroy, getState}` — consistent
   with the existing component pattern (CR-05)
2. An exercise type is registered by ID (e.g., `'listen-repeat'`, `'letter-hunt'`) and resolved
   at runtime from lesson JSON
3. Lesson JSON gains an optional `exercises` array specifying which types are available for that
   lesson
4. The existing Quiz component is not replaced — it becomes one registered exercise type
5. Progress tracking (points, completion) flows through the existing `progressStorage.js`
   interface without modification to its localStorage keys

This preserves backward compatibility (CR-01, CR-02) while enabling extensibility.

### Specification for B2 (Phoneme Recognition)

Format: The app plays or displays a target sound (e.g., "aa"). The child sees 3 words. She taps
the ones that contain the "aa" sound. Words are displayed with large text, and TTS reads each word
when tapped.

Correct answers earn a chime (C3). Wrong answers give a gentle audio cue without point penalty.

### Specification for B3 (Letter Hunt)

Format: A target letter is shown large in the center (e.g., "a"). Below it, 4 words are displayed
in large text. The child taps every word that contains the letter "a". Multiple correct answers
are possible.

This exercise is entirely achievable with the existing TTS and text rendering — no images required.
It is the lowest-dependency exercise in B-series and should be implemented first within Phase B.

### Acceptance Criteria

- G2 provides a documented exercise registry that new exercise types can join without modifying
  existing components
- B3 (Letter Hunt) is playable using only existing text and TTS infrastructure
- B2 (Phoneme Recognition) is playable using existing lesson word lists
- B1 and B4 are gated behind C1 (images) in the lesson JSON — if a lesson has no images, those
  exercise types are not offered
- All new exercise components have test coverage matching the existing pattern (see
  `tests/quiz.test.js` as the reference)

### Risks

- **Framework over-engineering risk:** Designing G2 to be infinitely extensible will consume
  more of Ricardo's time than the exercises themselves. Recommend starting with a minimal registry
  (a plain object mapping exercise type ID to a factory function) rather than a full plugin system.
- **B1 TTS quality risk:** If TTS pronunciation is not clear enough for a child's ear on a
  specific device, B1 degrades to a text-only exercise. Pre-recorded audio (C2) is the mitigation,
  but it is a separate phase.

---

## Phase C: Visual and Audio Assets

**Theme:** Replace text-only content with the images and audio that make learning legible and
delightful for a pre-reader.

**Rationale:** A child who cannot yet read fluently navigates by pictures. The current app is
entirely text-driven. Images unlock both better comprehension (C1) and two exercise types from
Phase B (B1, B4). Pre-recorded audio (C2) is the quality floor for listening exercises. Sound
effects (C3) are already partially addressed in Phase 0. A mascot (C4) is the emotional anchor
that makes the app feel like hers.

**Duration estimate:** 8-14 weekend sessions (32-56 hours). This is the highest-effort phase
because asset creation is non-coding work that cannot be parallelized with development. C1 and C4
are content tasks, not engineering tasks.

**Risk:** HIGH — Asset sourcing and curation are outside the normal software development workflow.
If Ricardo cannot find suitable free images for the 260 existing words, C1 becomes a
multi-month content project. Scope must be bounded aggressively.

### Features Included

| ID | Feature | Effort | Pedagogical | Delight | Parent Confidence | Foundation | Score |
|----|---------|--------|------------|---------|------------------|------------|-------|
| C4 | Character/mascot design | M | 1 | 3 | 1 | 3 | 8 |
| C3 | Sound effects and celebration audio | S | 1 | 3 | 1 | 2 | 7 |
| C2 | Pre-recorded phoneme audio (individual sounds) | L | 3 | 2 | 2 | 3 | 10 |
| C1 | Images for vocabulary words | XL | 3 | 3 | 2 | 3 | 11 |

### Content Scope Recommendation for C1

260 words is too large a starting scope for image sourcing. Recommended bounded scope:

- **Phase C initial:** Images for all 10 CVC words per vowel introduced in A2 (50 images) plus the
  most common 5 words per existing Phase 1 lesson (40 images) = 90 images total
- **Phase C extended:** Remaining Phase 1 words (170 images) — deferred to a later sprint
- Phase 2 lesson images: deferred indefinitely until Phase C initial is validated with the child

Free image sources that satisfy the no-budget constraint (CR-04):
- OpenMoji (SVG, CC BY-SA 4.0)
- Twemoji (SVG, CC BY 4.0)
- Noun Project free tier (PNG, limited downloads per month)
- SVG illustrations from Undraw, Icons8 free tier

**Image pipeline (G3):** Images must be stored in `public/images/`, referenced by word ID in the
lesson JSON, and lazy-loaded. The existing PWA service worker (via `vite-plugin-pwa`) must be
configured to cache image assets. This is the G3 technical task.

### Content Scope for C2

Pre-recording 12 vowel sound phonemes (aa, ee, oo, uu, oe, ie, ei, ij, ou, au, eu, ui) is the
minimum viable set. 26 alphabet letters for A1 content is the next priority. Tools:
- Audacity (free, open-source) for recording and editing
- A native Dutch speaker recording the phonemes — Ricardo or a willing contact
- Output format: MP3 at 128kbps or OGG as fallback, stored in `public/audio/phonemes/`

The existing `src/lib/tts.js` must be extended to prefer a pre-recorded file over TTS synthesis
when a matching file exists for the requested sound. TTS remains the fallback.

### Dependencies

- C4 (mascot) must be decided before F1 (progress garden) and F4 (character rewards) in Phase D
- C1 (images) unblocks B1 and B4 from Phase B
- C2 (pre-recorded audio) improves B1 but does not block it if TTS is acceptable (Q6)
- G3 (image asset pipeline) is a prerequisite for any word having a visible image

### Acceptance Criteria

- A word with an associated image displays it in the FlipCard component above or alongside the
  text cards, without modifying the existing card flip mechanic
- Words without images degrade gracefully (text-only, no broken image placeholder)
- All images load from `public/images/` and are included in the PWA offline cache
- Pre-recorded phoneme audio files play in preference to TTS when present, with automatic TTS
  fallback if the file fails to load
- The mascot character appears on the splash screen and lesson completion screens

### Risks

- **Asset licensing risk:** Free images must be verified for license compatibility with
  redistribution via GitHub Pages. OpenMoji and Twemoji are the lowest-risk choices.
- **Bundle size risk:** 90 images at ~50KB each = ~4.5MB. This approaches the recommended PWA
  cache budget. Images must be served as WebP with SVG fallback, and the PWA cache strategy
  must be reviewed (cache-first vs. network-first for image assets).
- **Quality risk for C2:** A non-professional recording of phonemes may sound worse than the Web
  Speech API TTS on some devices. Test on the actual device before committing to this approach.

---

## Phase D: Parent Features and Advanced Gamification

**Theme:** Give Ricardo visibility into his daughter's learning while making the app feel like a
world she wants to return to every day.

**Rationale:** Without parent visibility, Ricardo cannot know whether the app is helping. Without
compelling gamification redesigned for a child (not an adult language learner), daily habit
formation is unlikely. This phase is last because it builds on all prior phases — a progress
garden requires a mascot (C4), daily streaks require a habit to track, and the parent dashboard
requires data that only becomes meaningful after the child has completed multiple sessions.

**Duration estimate:** 6-10 weekend sessions (24-40 hours).
**Risk:** MEDIUM — Parent features (E1-E3) are technically straightforward. Advanced gamification
(F1-F4) risks scope creep if the visual metaphor is overly ambitious.

### Features Included

| ID | Feature | Effort | Pedagogical | Delight | Parent Confidence | Foundation | Score |
|----|---------|--------|------------|---------|------------------|------------|-------|
| F3 | Daily streaks with visual indicator | S | 2 | 3 | 2 | 1 | 8 |
| E1 | Parent dashboard (progress, accuracy, time) | M | 1 | 1 | 3 | 1 | 6 |
| E2 | Daily goal setting | S | 2 | 2 | 3 | 1 | 8 |
| E3 | PIN-protected parent area | S | 1 | 1 | 2 | 1 | 5 |
| F2 | Collectible stickers/items | M | 1 | 3 | 2 | 1 | 7 |
| F1 | Progress garden/world that grows | L | 2 | 3 | 2 | 2 | 9 |
| D2 | Learning path/garden metaphor for navigation | L | 2 | 3 | 1 | 1 | 7 |
| D1 | Visual navigation (image-based menus) | L | 2 | 3 | 1 | 2 | 8 |
| F4 | Character customization rewards | M | 1 | 3 | 1 | 1 | 6 |
| A3 | Simple Dutch sentences | L | 3 | 1 | 3 | 1 | 8 |

### Specification for E1 (Parent Dashboard)

The dashboard reads from the existing localStorage data structure (7 keys: `completed_lessons`,
`total_points`, `earned_badges`, `quiz_history`, `language`, `lesson_review_dates`,
`tutorial_completed`). No new storage keys are required for an initial dashboard.

Minimum viable dashboard surfaces:
- Lessons completed (count and list)
- Total points and current star tier
- Average quiz accuracy across all attempts
- Last session date and approximate duration (derived from quiz timestamp history)
- Badges earned

This requires no backend, no server, and no schema changes. It is purely a new read-only view
component over existing data.

### Specification for F3 (Daily Streaks)

A streak tracks consecutive calendar days on which at least one quiz was completed. The streak
counter is stored in a new localStorage key (`flipcards_streak`) with `{currentStreak, longestStreak,
lastActivityDate}`. The streak is displayed as a simple visual indicator on the splash screen or
lesson menu (e.g., a flame icon with a number).

**Design constraint:** The streak must not punish a missed day with a reset to zero for a 5-year-old.
Consider a "grace period" of one missed day before the streak resets, or frame it as "days this
week" rather than a consecutive chain. Streaks with loss aversion are an adult dark pattern that
is explicitly avoided in the existing gamification philosophy (confirmed by the backlog: "daily
review tracking (NOT streaks with loss aversion)").

### Specification for D1 (Visual Navigation)

The existing LessonMenu renders lesson buttons with text labels (e.g., "aa — Principiante").
Visual navigation replaces or supplements these with a lesson icon or image thumbnail (the mascot
in different states, or a letter illustration from C1/C4 assets). This feature depends on C4
(mascot) being complete.

The existing LessonMenu component (`src/components/LessonMenu.js`, 12.0K) is the modification
target. The factory-function pattern makes this a localized change.

### Specification for A3 (Simple Dutch Sentences)

Simple sentences are the final content layer, appropriate only after the child has mastered
individual letters (A1), CVC words (A2), and the existing vowel combination lessons. Each sentence
uses only words from the completed lessons. Format: the sentence is displayed one word at a time,
with TTS reading each word on tap. This is a new exercise type (registered via G2 from Phase B).

### Dependencies

- E1, E2, E3 depend on Phase 0 data being present (at least a few completed sessions)
- E3 (PIN) depends on E1 (the parent area must exist before it can be protected)
- F1, D2, D1 depend on C4 (mascot) being designed
- F2 depends on C1 (images) for sticker artwork
- F4 depends on C4 (mascot)
- A3 depends on A1 and A2 being complete and on G2 (exercise framework) from Phase B

### Acceptance Criteria

- Parent dashboard accessible from a dedicated button on the lesson menu (not hidden in a submenu)
- Dashboard renders correctly with zero sessions completed (empty state with encouraging message)
- Daily streak persists across browser sessions and updates correctly on the first quiz completion
  of a new calendar day
- PIN entry for parent area requires exactly 4 digits and is stored as a hash (not plaintext) in
  localStorage
- Progress garden or visual navigation renders without images if C4 assets are not yet available
  (graceful degradation to text or emoji placeholder)

### Risks

- **F1 scope risk:** A "progress garden that grows" can range from a simple CSS progress bar with
  a plant emoji to a fully illustrated interactive world. Scope must be agreed before design begins.
  Recommend starting with the simplest version (emoji + CSS animation) and iterating.
- **D2 complexity risk:** Replacing the text lesson menu with a spatial navigation metaphor
  (garden paths, world map) is a significant UX redesign. If the mascot and visual assets are
  not ready, this feature has nothing to display. Consider deferring D2 until C4 is complete and
  validated with the child.

---

## Visual Phase Timeline

```
WEEKS ──────────────────────────────────────────────────────────────────────────
        1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16
       ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ─── ───

PHASE 0: UX Foundation (prerequisites for child use)
  D5  [===]
  D4      [===]
  D3          [===]
  C3          [===]

PHASE A: Alphabet & Letter Sounds
  G1              [===]     <- ADR required before start
  A1                  [=======]
  A2                          [=======]
  A4                                  [===]

PHASE B: New Exercise Types
  G2          [=======]     <- ADR required before start, can run in parallel with A1
  B3                  [=======]
  B2                          [===]
  B1                              [=======]  <- gated on C1
  B4                                      [=======]  <- gated on C1

PHASE C: Visual & Audio Assets  (content work, runs alongside coding)
  C4  [===================]   <- design/decide early, unblocks D and F phases
  C3  [===]
  C2              [=======]
  G3          [===]
  C1          [===============================]   <- longest content task

PHASE D: Parent Features & Advanced Gamification
  F3                                      [===]
  E1                                          [=======]
  E2                                                  [===]
  E3                                                      [===]
  F2                                              [=======]
  F1                                                  [=======]  <- gated on C4
  D1                                                          [=======]  <- gated on C4
  D2                                                              [===]  <- gated on C4
  F4                                                                  [===]
  A3                                                              [=======]

LEGEND:  [===] = one weekend session (~4-8 hours)
         All estimates assume 4-8 hours of spare-time work per session.
         Phases B and C overlap intentionally (content and coding are parallel workstreams).
```

---

## Deferred / Out of Scope

The following features from the original scope expansion list are explicitly deferred. They are
not abandoned — they are documented here so they do not re-enter scope without a deliberate
decision.

| Feature | Reason for Deferral |
|---------|---------------------|
| B5 — Microphone/Speech Recognition | Web Speech API recognition quality is insufficient for a child's voice on iOS; no free alternative exists; revisit when browser support matures |
| BL-008 — Cross-device score persistence | Requires a backend; GitHub Pages static deployment (CR-03) makes this impossible without a paid service |
| BL-009 — Login/Registration | Depends on BL-008 |
| BL-012 — Example Sentences | Low priority for a 5-year-old who is not yet reading sentences; revisit after A3 is validated |
| BL-013 — TTS Voice Selection | Adult feature; not relevant to a child who cannot evaluate voices critically |
| US-504 — Cloud Sync | Requires backend; out of scope (CR-03) |
| US-702 — Word Search | Adult feature; pre-reader cannot type queries |

---

## Backlog Items That Remain Open

The following items from the existing backlog (`docs/BACKLOG.md`) were not completed and are not
addressed by the child pivot roadmap. They remain valid for a future adult-user iteration:

| ID | Item | Notes |
|----|------|-------|
| BL-022 | Confusion tracking | Valuable for adult learners; lower priority for child use |
| BL-008 | Cross-device persistence | Requires backend; deferred |
| BL-009 | Login/Registration | Deferred |
| BL-012 | Example sentences | Deferred for child pivot |
| BL-013 | TTS voice selection | Deferred for child pivot |

---

## Success Metrics Per Phase

### Phase 0
- The child can complete one full lesson (practice + quiz) without asking for help navigating
- No reported frustration with touch targets or choice overload during a supervised session

### Phase A
- The child can identify the sounds of the 5 Dutch vowels (a, e, i, o, u) when shown the letter
- The child can blend a 3-letter CVC word she has practiced (e.g., sees "k-a-t", says "kat")
- Ricardo can confirm the lesson sequence matches what she is learning at school

### Phase B
- The child spontaneously requests the Letter Hunt or Phoneme Recognition exercise by name or
  gesture (indicates intrinsic engagement)
- Accuracy on B2/B3 exercises exceeds 70% after 3 sessions with the same content

### Phase C
- The child recognizes the mascot character and refers to it by a name she chooses
- Session duration increases by at least 2 minutes on average after images are introduced (child
  engagement proxy)

### Phase D
- Ricardo uses the parent dashboard at least once per week without prompting
- The child mentions a streak or collectible sticker unprompted (indicates gamification is working)
- Average quiz accuracy across all lessons is above 75% after 4 weeks of Phase D use

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-03-19 | Business Requirements Analyst | Initial roadmap for child pivot, grounded in Sprint 8 production state |

**Related Documents:**
- `/docs/requirements/business-requirements.md` — Original adult-user requirements (v1.2)
- `/docs/requirements/lesson-taxonomy.md` — Lesson content structure
- `/docs/requirements/user-stories.md` — Original user stories
- `/docs/BACKLOG.md` — Completed sprint history and remaining open items
- `/docs/phase-1.5-enhancements-plan.md` — Phase 1.5 implementation reference
