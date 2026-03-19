# Pedagogy Plan v2 — Flipcards Dutch Learning App
## Redesigned for a 5-Year-Old Child Learning Dutch at School

**Author:** Learning Experience Reviewer
**Date:** 2026-03-19
**Replaces:** Original lesson-taxonomy.md (designed for Spanish-speaking adults)
**Status:** Proposed — requires parent review and school teacher consultation

---

## Executive Summary

The original Flipcards design was built for Spanish-speaking adults learning Dutch pronunciation. The pivot to a 5-year-old child learning Dutch at school requires a fundamental rethink — not just content adjustments, but a different pedagogical model, a different progression architecture, different session rhythms, and a different motivation system.

This plan is grounded in:
- The **Veilig Leren Lezen** (VLL) methodology used in Dutch groep 3, and the **fonemisch bewustzijn** (phonemic awareness) work done in groep 1-2
- The **Lijn 3** method (Malmberg) for initial reading instruction
- Cognitive and developmental science for ages 4-6
- Self-Determination Theory applied to young children
- Constructive alignment: what the school teaches must match what the app practices

The central principle of this plan is that **the app must mirror, not race ahead of, what the child is learning at school**. Its role is reinforcement and play — never instruction of content the teacher has not yet introduced.

---

## Part 1: Dutch School Methodology — What the Child Is Actually Learning

### 1.1 Groep 1 and 2 (Ages 4-6): Before Formal Reading

Dutch schools do not teach formal reading in groep 1-2. What they do teach is the cognitive and auditory foundation without which reading cannot happen. This is called **fonemisch bewustzijn** (phonemic awareness).

Key skills developed in groep 1-2:

**Rijmen (rhyming):** Recognizing that "maan" and "baan" share the same ending sound. This is the earliest phonological awareness skill and appears around age 4-5.

**Syllabe-segmentatie (syllable splitting):** Clapping or tapping out the beats in words. "Ma-ma" = 2 claps. Children learn that words have parts before they learn that parts have letters.

**Hakken (segmentation):** Breaking a word into its individual sounds. "M-aa-n" = 3 sounds. This is a prerequisite for spelling. Research cited by the Dutch onderwijskennis.nl knowledge base confirms that hakken in groep 1-2 directly predicts reading success in groep 3.

**Plakken (blending):** The reverse — hearing "m... aa... n" and synthesizing "maan." This is the prerequisite for reading. Children who can blend fluently in groep 2 read more easily in groep 3.

**Letter-sound correspondences (begin groep 2):** In the second half of groep 2, many teachers begin introducing individual letter-sound pairs informally and playfully. The letters introduced at this stage vary by school and methodology, but the VLL "Schatkist" pre-reading program (used in groep 1-2 by VLL schools) introduces a small set.

**Critical insight for Flipcards:** A 5-year-old in groep 1 is doing rhyming and syllable work. A 5-year-old in groep 2 is beginning hakken and plakken, and possibly seeing a handful of letters. The app must support this stage, not skip to long vowel combinations (aa, ee, oo) which are groep 3 content.

### 1.2 The VLL Kern Sequence — What School Introduces When

Veilig Leren Lezen (Zwijsen) is the most widely used initial reading methodology in the Netherlands. It is organized into **kernen** (cores), each lasting approximately 2 weeks, each centered on a theme, a story, and 3-5 new letters.

The kern sequence for VLL (kim-versie) is:

| Kern | Letters/Sounds Introduced | Approx. School Month |
|------|--------------------------|----------------------|
| Kern Start | i, k, m, s | September (Week 1-2) |
| Kern 1 | p, aa, r, e, v, n | October |
| Kern 2 | t, ee, b, oo | November |
| Kern 3 | d, oe, z, ij, h | December |
| Kern 4 | w, o, a, u, j, eu, ie | January-February |
| Kern 5 | l, ou, uu, g, au, ui | February-March |
| Kern 6 | f, ei | March-April |
| Kern 7-11 | Consolidation, clusters, exceptions | April-July |

Key observations:
- The very first sounds taught are **i, k, m, s** — not "aa" or any long vowel
- Long vowels like "aa" arrive in **Kern 1** (October), "ee" and "oo" in **Kern 2** (November)
- Complex sounds like "oe," "ij," "eu," "ie" arrive from **Kern 3 onward**
- "ou," "uu," "au," "ui" are not introduced until **Kern 5** (February-March)

**This directly contradicts the current Flipcards progression**, which starts with long vowels (aa, ee, oo, uu) and treats diphthongs (oe, ie, ei, ij, ou, au, eu, ui) as "Phase 2." In school, "oe" and "ij" arrive before "uu" and "ui."

### 1.3 The Lijn 3 Method (Malmberg)

Lijn 3 is the competing methodology to VLL. Its approach:
- Centers reading instruction on **individual letters** (not whole words or global reading)
- Integrates reading, writing, and spelling on the **same day** for each new letter
- Uses a narrative frame (a bus journey with 12 stops/themes) to contextualize each letter group
- Was the **first Dutch reading method** to prioritize explicit phonics over whole-word recognition

The Lijn 3 teacher manual (pages 91-94) contains the detailed letter sequence, which is coordinated with the companion writing method "Klinkers." While the exact sequence is proprietary, the principle is the same as VLL: consonants and short vowels first, long vowels and digraphs second, complex diphthongs last.

**What this means for Flipcards:** Whether the child's school uses VLL or Lijn 3, the sequence and timing of letter introduction follow the same logic. The app must align to that sequence.

### 1.4 The Didactic Approach: Klanken, Not Letter Names

A critical difference between Dutch phonics instruction and common adult intuitions about spelling: Dutch schools teach **klanken** (sounds), not **letter names**.

The letter "m" is taught as the sound /m/ (as in "mama"), not as "em." The letter "s" is /s/, not "es." Children learn to decode by sounds, not names, because letter names actively interfere with blending. A child who knows "m" as "em" will try to blend "em-aa-en" instead of "m-aa-n."

**Implication for Flipcards:** Every audio output from the app must play the **klank** (phoneme), not the letter name. When introducing a letter, TTS must say /m/ not "em." This is a technical requirement that must be verified against the Web Speech API output.

---

## Part 2: Proposed Learning Progression for Flipcards

The current Phase 1 / Phase 2 structure is replaced with five phases that mirror Dutch school readiness and progression.

### Phase 0: Fonemisch Bewustzijn (Pre-Reading Foundation)
**School alignment:** Groep 1, groep 2 (ages 4-5)
**Prerequisite:** None — this is the entry point
**Goal:** Build the auditory discrimination and phoneme awareness skills that formal reading requires

This phase contains no letters. It is purely auditory and visual (with pictures and sounds).

**Module 0.1 — Rijmen (Rhyming)**
- Listen to two words; are they rhyming partners?
- Examples: maan/baan (yes), kat/bus (no)
- Visual: two illustrated cards appear side by side; tap "same ending" or "different ending"
- Audio plays both words with the rhyming part highlighted in color

**Module 0.2 — Syllaben (Syllable Awareness)**
- Tap along with the syllables in a word
- Visual: a word appears with an image; each tap reveals one syllable block
- Examples: ma-ma (2 taps), a-na-nas (3 taps), boom (1 tap)

**Module 0.3 — Beginklank (Initial Sound)**
- What sound does this word start with?
- Visual: illustrated word card; child hears the word, then hears three sounds; taps the matching one
- Examples: "boom" starts with /b/

**Module 0.4 — Eindklank (Final Sound)**
- What sound does this word end with?
- Same format as beginklank but focused on the last phoneme

**Module 0.5 — Hakken (Segmentation)**
- A word plays; child taps once for each sound they hear
- Visual feedback: each tap fills one box in a row of boxes (one per phoneme)
- Start with 2-sound words (aa, ik), then 3-sound words (maan, kat, vis)

**Module 0.6 — Plakken (Blending)**
- Sounds play one by one with a short pause; child taps a button when they know the word
- Example: /m/ ... /aa/ ... /n/ ... child taps "maan"
- Multiple-choice visual: four illustrated options; child taps the picture

**Design note:** Phase 0 requires illustrated picture cards for every word — this is a content requirement that does not currently exist in the app.

### Phase 1: Individuele Letters — Eerste Groep (First Letters)
**School alignment:** Kern Start (September-October, groep 3)
**Prerequisite:** Phase 0 completion OR school has introduced these letters
**Letters:** i, k, m, s (the exact VLL Kern Start set)
**Goal:** Connect sound to symbol for the first four letters

For each letter, the progression is:

1. **Sound introduction:** The letter appears large on screen. TTS plays the klank (not the name). A picture whose name starts with that letter appears alongside (e.g., "m" with a picture of "maan").

2. **Sound recognition — begin:** "Which picture starts with /m/?" — four pictures, one correct.

3. **Sound recognition — end:** "Which picture has /m/ somewhere?" — includes words where the sound appears in the middle or end.

4. **Flip card practice:** Words using only letters from the introduced set. After Kern Start, valid words include: "ik," "mis," "kim," "ski." The flip card shows the letter breakdown.

5. **Mini-blending quiz:** Three sounds play sequentially; child picks the written word (or picture) that matches.

**Content constraint:** Words in Phase 1 lessons must use ONLY letters the child has already encountered. This is a strict requirement derived from how VLL works — children should not see letters they cannot decode yet.

### Phase 2: Individuele Letters — Tweede Groep (Kern 1-2 Letters)
**School alignment:** Kern 1-2 (October-November, groep 3)
**Letters:** p, aa, r, e, v, n, t, ee, b, oo
**Goal:** Expand the decodable word space; introduce the first long vowels (aa, ee, oo)

This is where the **current Phase 1 content** (aa, ee, oo) fits — but only for children who have completed Phase 1 and whose school has introduced these letters. Long vowels are not introduced in isolation from the consonants that accompany them.

The flip card mechanic is appropriate here. A word like "maan" (m-aa-n) can be displayed as prefix | sound | suffix because the child now knows all three elements.

**New requirement:** Each long vowel lesson must be preceded by a consonant review that confirms the child knows the surrounding letters. If the child does not yet know "m" and "n," showing "m-aa-n" teaches nothing about reading — it only teaches pronunciation in isolation.

### Phase 3: Vowel Combinations — Eerste Set
**School alignment:** Kern 3-4 (December-February, groep 3)
**Sounds:** oe, ij, h, w, o, a, u, j, eu, ie
**Goal:** Introduce the first wave of digraphs and short vowels

Note that "oe" and "ij" belong here — before "uu," "ou," "au," and "ui." The current app treats them as "Phase 2" (advanced), which is the reverse of the school sequence.

### Phase 4: Vowel Combinations — Tweede Set
**School alignment:** Kern 5-6 (February-April, groep 3)
**Sounds:** l, ou, uu, g, au, ui, f, ei
**Goal:** Complete the core Dutch vowel and digraph system

This is where "uu," "ui," "ou," and "au" belong — the current app's "advanced" content.

### Phase 5: Eenvoudige Zinnen (Simple Sentences)
**School alignment:** Kern 7-11 (April-July, groep 3) and groep 4
**Goal:** Move from word recognition to sentence reading
**Content:** Short decodable sentences with illustrated context

---

## Part 3: Age-Appropriate Design Principles for a 5-Year-Old

### 3.1 Attention Span and Session Length

Research on preschool and early primary children consistently shows:
- **Maximum focused engagement:** 10-15 minutes per session for a 5-year-old
- **Optimal session design:** 5-8 minutes of active practice, then a natural break point
- **Daily practice:** Short and daily is far more effective than long and weekly (this is the spaced repetition principle applied to session scheduling)

**Recommendation for Flipcards:**
- Each practice module should take no more than 5 minutes to complete
- Sessions should end with a clear "done for today" signal — not an open loop that invites continuing indefinitely
- The app should not have an infinite scroll or endless practice mode
- A "star of the day" mechanic (one star earned per completed session, maximum one session per day signaled to the parent) encourages daily habit without overstimulation

### 3.2 Role of Images, Audio, and Text

At age 5, children are **pre-literate or emergent readers**. Text is not a primary communication channel. The hierarchy of information channels for this age is:

1. **Audio** (highest priority) — The child must hear every word, every sound, every instruction. Audio is not optional; it is the primary modality.
2. **Images/illustrations** (high priority) — Every word card must have an associated picture. "Maan" without a picture of the moon is an abstract symbol. With the picture, it is a meaningful word.
3. **Text** (supporting role) — Letters and words appear in text, but they are reinforced by audio and image, not presented independently.

**Current app gap:** The existing flip card design shows only text (prefix | SOUND | suffix). There is no image. For a 5-year-old, this is insufficient. The center card should show the full word's illustration; the flip side shows the breakdown.

**Audio trigger:** At age 5, the child should not have to tap a "pronounce" button. Audio should play **automatically** when a new card appears. A replay button is welcome, but the first play must be automatic.

### 3.3 Error Handling — Encouragement Over Correction

Children this age have fragile self-concept in academic contexts. A red X or a "wrong" signal can trigger shame and avoidance. The evidence-based design principle for this age is:

- **Never show a negative symbol (X, red) alone.** If an error occurs, show the correct answer immediately and positively, without drawing visual attention to the mistake.
- **Use "Try again" not "Wrong."** The message is always forward-looking.
- **No score countdown or lives lost.** Points can go up; they must never go down.
- **The correct answer always plays audio** after an error, so the child's last sensory experience of that item is always the correct one (this is the "errorless learning" principle applied loosely).

**Current app gap:** The current quiz design shows "red X on wrong option + correct option highlighted green." For an adult learner, this is appropriate feedback. For a 5-year-old, the red X should be removed. Only the correct answer is highlighted. The message is "This is the right one!" not "That was wrong."

### 3.4 Reward and Motivation Systems for Age 5

At age 5, children are intrinsically motivated by:
- **Mastery pleasure:** "I did it!" — the satisfaction of completing a task
- **Novelty:** New characters, new sounds, new animations that surprise
- **Parental attention:** Showing a parent what they accomplished is a primary motivator
- **Characters and narrative:** A companion character who reacts to their progress

Extrinsic motivators (points, badges) work for this age but with important caveats:
- **Points must be visible and simple** — a counter of stars or animals, not an abstract number like "140 points"
- **Rewards must be immediate** — delayed rewards (a badge unlocked after 10 lessons) are too abstract for a 5-year-old to act toward
- **Physical-feeling rewards** — a sticker collection, animals being added to a scene, flowers growing — are more engaging than score counters
- **No comparative rewards** — no leaderboards, no "you did better than yesterday" pressure

**Proposed reward system for Flipcards:**
- Replace abstract points with a **sticker album or garden metaphor**: each completed lesson places a sticker or grows a flower
- Each session earns a **daily star** that fills a weekly constellation (5 stars = a small celebration)
- Badges are retained but renamed and illustrated as simple images a child recognizes (a moon for "maan" mastery, a bear for "beer" mastery)
- The parent can see the sticker album and celebrate it with the child — this activates parental involvement as a motivator

### 3.5 Role of Parental Involvement

At age 5, independent app use for learning is **not the optimal model**. The research on technology-mediated learning for young children consistently shows:

- Children learn more from apps when a parent co-engages, asks questions, and connects app content to real life
- A parent asking "what sound does that make?" after the app plays it is a retrieval practice trigger
- A parent celebrating a completed session ("show me your new sticker!") is a more powerful reward than any in-app animation

**Flipcards should design for the parent as a co-participant:**
- A brief "parent dashboard" view showing today's lesson topic and one suggested question to ask
- Session-end screen designed to be shown to a parent ("Show mama/papa what you learned!")
- Avoid auto-advancing through lessons — the parent and child should advance together

---

## Part 4: Exercise Type Recommendations

### 4.1 Listen and Repeat (Auditory Discrimination)

**What it is:** Audio plays a sound or word; child is asked to repeat it aloud (the app cannot evaluate this, but the parent can); then the child taps a picture that matches.

**Pedagogical rationale:** Auditory discrimination — distinguishing /aa/ from /a/ from /ae/ — is a prerequisite for both reading and spelling. Children must develop fine-grained phonetic representations before they can map sounds to letters. This is supported by Ehri's phase theory of reading development: the "pre-alphabetic" and "partial alphabetic" phases both depend on sound discrimination.

**Implementation note:** The app cannot hear the child repeat. The exercise is structured as: (1) audio plays, (2) child repeats aloud (parental monitoring), (3) child taps the correct picture. The "repeat" instruction must be explicit on screen ("Zeg het na!" / "Say it!").

**Caution:** Do not make this exercise feel like a test. Frame it as "your turn to say it."

### 4.2 Phoneme Recognition (Which Words Have This Sound?)

**What it is:** A target sound is played. Four picture cards appear. Child taps the pictures whose names contain the target sound.

**Pedagogical rationale:** This is the core phoneme awareness skill that groep 1-2 develops through hakken. By asking "does this word have /m/ in it?", the exercise trains the child to listen inside words — the foundational skill for both reading and spelling. It maps directly to the "fonemisch bewustzijn" curriculum.

**Difficulty levels:**
- Level A: Sound at the start of the word only (easiest — children notice initial sounds first)
- Level B: Sound at the end of the word
- Level C: Sound anywhere in the word (including middle)

**Word choice requirement:** All words used must be decodable or recognizable to the child. Use only high-frequency words and common nouns that a Dutch 5-year-old would know from speech.

### 4.3 Letter Hunt (Find the Letter in These Words)

**What it is:** A target letter is shown. A series of illustrated word cards is shown. Child taps all cards whose word contains that letter.

**Pedagogical rationale:** This exercise bridges phoneme awareness and grapheme-phoneme correspondence — the child must connect the visual symbol (the letter) to the sound they can hear. This is the "cipher" insight that characterizes the alphabetic phase of reading development. It is appropriate from Kern Start onward, once the child has been introduced to the letter at school.

**Strict sequencing requirement:** This exercise must only use letters the child has been introduced to at school. The app must not show a child the letter "g" if their school has not yet reached Kern 5. A settings panel for the parent to indicate the current school kern (or the letters learned so far) is needed to gate this exercise correctly.

### 4.4 Image-Sound Association (See Picture, Hear Word, Identify Sound)

**What it is:** A picture appears. The word plays in audio. Then three sounds play. Child taps the sound they heard at the start (or end, or middle) of the word.

**Pedagogical rationale:** This exercise builds the mental chain: image (meaning) + word (auditory) + sound (phoneme). It is the closest digital equivalent to what a groep 1-2 teacher does when showing a picture card and asking "what sound do you hear at the start of banana?" The image grounds the word in meaning; the audio provides the phonological form; the phoneme identification is the analytical act.

**Why this matters for a bilingual learner:** This child is likely receiving Dutch at school while Spanish may be the home language. The image-sound link must be strong before the letter-sound link can be built. Images prevent the child from attempting to read the Dutch word through Spanish phonics.

### 4.5 Flip Card — Revised Purpose

**What it is:** The existing flip card mechanic — prefix | SOUND | suffix — remains, but with modifications.

**Front face:** Full illustrated word + audio (auto-plays). Large, colorful image. Word written below in large, clear font (Dutch school handwriting style — lowercase, not capitals).

**Tap to flip:** Shows the word broken into parts. Each part is color-coded. The target sound is highlighted. A tap on any part plays that segment's audio.

**Pedagogical rationale:** The revised flip card now serves as a **decoding scaffold**. The child sees the whole word and hears it (meaningful input), then sees it segmented (analytical input). This matches the VLL didactic sequence: whole word recognition followed by sound analysis. The color coding of the target sound is a visual analogue to the "sound boxes" used in groep 3 classrooms.

**What to remove:** IPA notation, Spanish approximations, English approximations, and adult-oriented pronunciation descriptions. These are adult learner scaffolds with no value for a 5-year-old.

### 4.6 Blending Exercise (Drag Letters Together — Future Phase)

**What it is:** Individual sound blocks (or letter tiles) appear on screen. Child drags them together sequentially to form a word. Each drag plays the phoneme. The completed word plays as a whole.

**Pedagogical rationale:** This is a digital version of the groep 2-3 "plakken" activity. Physically assembling a word from sounds embodies the blending process — it provides haptic and visual reinforcement of what is otherwise a purely auditory skill. Research on embodied cognition supports the use of manipulation tasks in phonics instruction for young children.

**Prerequisite:** This exercise requires that the child knows individual letter-sound correspondences. It is only appropriate from Phase 1 onward, and only for letters the child has been introduced to at school.

---

## Part 5: Assessment Strategy for a 5-Year-Old

### 5.1 The Core Principle: Assessment Through Play

Traditional assessment — a quiz with a pass/fail threshold — is inappropriate for this age and this context. The 80% passing threshold in the current design is an adult certification standard. For a 5-year-old, the question is never "did they pass?" but "what do they know and what do they need more time with?"

The app should measure progress through **implicit performance tracking** embedded in normal play.

### 5.2 What to Track (Implicitly)

For each sound or letter, track:

**Response accuracy:** Did the child tap the correct picture on the first try? Track this without showing the child a score.

**Response latency (approximate):** A child who hesitates significantly before a correct answer is less consolidated than one who responds quickly. This does not require precise timing — just a threshold (e.g., response within 3 seconds vs. after).

**Retry behavior:** How many times did the child see this item before getting it right? One-shot correct = consolidated. Two or three attempts = still learning. More than three = needs more exposure.

**Session completion:** Did the child complete the session, or did they disengage mid-way? Disengagement at a particular exercise type is a signal about difficulty or boredom.

### 5.3 Advancement Logic

**Never block on a quiz score.** A 5-year-old who fails a quiz is not failing to learn — they may need more time, more exposure, or the lesson may be ahead of what school has introduced.

The advancement logic should be:
- **Exposure-based, not accuracy-based:** After a child has seen a lesson's content the recommended number of times (e.g., 3 separate sessions), the next lesson becomes available regardless of quiz scores.
- **Parent-controlled gates:** A parent decides when to advance, informed by what the child's school is currently teaching.
- **Soft recommendations:** The app can suggest "it looks like [name] might benefit from more practice with 'aa'" without blocking access to new content.

### 5.4 Spaced Repetition for Young Children

Standard spaced repetition systems (SM-2, Anki intervals) are designed for explicit adult memorization. They are not appropriate as-is for a 5-year-old because:
- The child is not managing their own review schedule
- Sessions are parent-initiated and irregular
- The child cannot self-report confidence (the "Easy/Hard/Again" buttons in Anki require metacognitive awareness that develops around age 7-8)

**Adapted spaced repetition for Flipcards:**

**Session-level spacing:** After a lesson is first completed, re-introduce it in 2 days, then in 5 days, then in 10 days. This is a simple fixed-interval schedule that the app manages transparently.

**Mixed review sessions:** Periodically (e.g., every 5th session), the app presents a "review day" that mixes sounds from previously completed lessons. This implements the interleaving principle, which strengthens long-term retention compared to blocked practice.

**Parent notification:** The app signals to the parent (not the child) when a review session is recommended: "It's been 5 days since [name] practiced 'aa' — today is a good day for a review."

**No "forgetting penalty":** If the child has not used the app for a week, the app does not reset progress or show a warning. It simply offers a gentle review of recent content before introducing anything new.

### 5.5 When to Review vs. When to Advance

**Review is appropriate when:**
- The child has not seen a lesson in more than 7 days
- Accuracy on a previous lesson drops below 60% in a review session (a soft signal to the parent)
- The child actively requests to practice a familiar lesson ("I want to do the moon one again")
- The school has not yet advanced to the next kern

**Advance is appropriate when:**
- The school has introduced the next set of letters (strongest signal)
- The child completes the review session for a lesson with high accuracy on the first try (consolidated)
- The parent judges the child is ready based on observation

---

## Part 6: Gamification Assessment for the Revised Audience

### 6.1 Current Gamification Inventory

| Mechanic | Current Design | Child-Appropriateness |
|----------|---------------|----------------------|
| Points (abstract numbers) | +20 per correct, +50 perfect score | Not appropriate — abstract numerals lack meaning at age 5 |
| Badges | Text-named, unlock on milestones | Partially appropriate — needs visual redesign |
| 80% passing threshold | Blocks progression | Not appropriate — creates anxiety, not learning |
| Difficulty marking (Easy/Hard) | Child self-rates cards | Not appropriate — requires metacognition not yet developed |
| Red X on wrong answers | Shows in quiz | Not appropriate — creates shame at this age |
| Lesson unlock (beg before adv) | Sequential gating | Appropriate — scaffolding principle |
| TTS pronunciation | Manual trigger | Partially appropriate — should auto-play for this age |

### 6.2 Recommended Gamification Replacements

**Replace points with collectibles.** A number like "140 points" is meaningless to a 5-year-old. A collection of 7 illustrated stars, or 4 animals in a sticker book, is concrete and visible. Each completed session earns one collectible. The collection is the progress indicator.

**Replace text badges with illustrated achievement cards.** A badge called "aa Master" means nothing. An illustrated card showing a moon (maan) with "jij kan maan lezen!" ("you can read maan!") means something. The image is the reward.

**Replace the quiz format with a "game round."** The word "quiz" implies evaluation. The same exercise structure, called "laten zien wat je kunt" ("show what you can do"), with no pass/fail outcome, is pedagogically identical but motivationally opposite.

**Replace red X with a gentle redirect.** When a child selects the wrong answer: the selected card gently bounces back (not highlighted red), and the correct card lights up and plays audio. No negative symbol. No "oops." Just the positive signal.

**Add a session-end celebration that involves the parent.** The final screen of each session should be designed to be shown to a parent: "Laat mama/papa zien wat je vandaag hebt geleerd!" ("Show mama/papa what you learned today!") with a visual summary of the sounds practiced.

---

## Part 7: Content Revision Requirements

### 7.1 Words to Remove from Existing Lessons

The following word types must be removed from lessons intended for a 5-year-old:

- **Abstract vocabulary:** "vaak" (often), "zaak" (matter/affair), "staat" (state), "cultuur" (culture) — a 5-year-old does not have these concepts
- **Compound words in early lessons:** "grootmoeder" (grandmother) as a Phase 1 word is too long for initial decoding
- **Low-imageability words:** "maat" (measure/size), "baan" (job/lane), "leer" (leather/learn) — these cannot be illustrated unambiguously for a child
- **Archaic or low-frequency forms:** "kleeren" (clothes, archaic), "keuzestreet" (not a real Dutch word)

### 7.2 Words to Prioritize

Prioritize words that are:
- **Highly imageable:** Every word should have a clear, unambiguous picture (maan, beer, boot, rood, boom)
- **In the child's spoken vocabulary:** Words the child knows from spoken Dutch at school (not adult vocabulary)
- **Part of the VLL/Lijn 3 example word sets:** The exact words used in school methods have the highest transfer value (maan, roos, vis, sok, pen — the VLL Kern Start example words)
- **Decodable with known letters:** A word in a Phase 2 lesson should only use letters from Phase 0-2

### 7.3 The VLL Core Word Set

The VLL methodology introduces reading through these anchor words, which are known to Dutch groep 3 teachers and appear on classroom walls nationwide. Prioritizing these creates school-home alignment:

- Kern Start words: **ik, maan, roos, vis, sok, aan, pen, en, kim, mis**
- Kern 1 adds: **paar, raam, riep, veer, neem, meer, peer**
- Kern 2 adds: **teen, beet, boot, rood, toon, been**

These are the words the child will recognize from school. Seeing them in the app creates a powerful "I know that word!" moment — a mastery signal that is intrinsically motivating.

---

## Part 8: Technical Implications

### 8.1 New Content Requirements

| Requirement | Priority | Notes |
|-------------|----------|-------|
| Illustrated picture for every word | Critical | Cannot be replaced by text for this age group |
| Auto-play audio on card display | Critical | Manual trigger is insufficient for 5-year-olds |
| Phoneme-level audio (isolated sounds) | Critical | Phase 0-1 exercises require /m/, /s/ etc. not just whole words |
| Kern-based content gating (parent sets current kern) | Important | Prevents app from introducing letters before school |
| Session length limiter (5-8 min max) | Important | Attention span management |
| Parent-facing session summary screen | Important | Parental involvement activation |
| Collectible/sticker reward system | Important | Replaces abstract points |
| Spaced repetition scheduler (session-level) | Important | Manages review cadence |
| Remove IPA, Spanish/English descriptions | Required | Designed for adult learners; confusing for children |
| Remove red X on incorrect answers | Required | Replaces with positive redirect |
| Remove 80% pass threshold as gate | Required | Replace with exposure-based advancement |

### 8.2 What Can Be Retained

- The flip card visual mechanic — adapted as described above
- The multiple-choice exercise structure — adapted with removed negative feedback
- LocalStorage persistence — appropriate for this use case
- TTS via Web Speech API — critical; must be configured for Dutch (nl-NL)
- PWA structure — appropriate for home use
- The BEG/ADV level distinction within each sound — appropriate as a difficulty scaffold

### 8.3 TTS Configuration Note

The Web Speech API's Dutch voice (nl-NL) does not support phoneme-level synthesis through standard text input. To produce the isolated sound /m/, the TTS text input must be carefully constructed — for example, using the word "mmm" or "mama" clipped, or a pre-recorded audio file for each phoneme. Pre-recorded phoneme audio files are strongly recommended for Phase 0 exercises, as TTS may not produce clean isolated phonemes reliably.

---

## Part 9: Implementation Roadmap

### Priority 1 — Foundational Corrections (Before Any New Content)

1. Remove IPA notation and adult pronunciation descriptions from all screens
2. Remove red X negative feedback; implement positive redirect
3. Remove the 80% pass threshold as a progression gate
4. Add auto-play audio on card display
5. Add illustrated images for all existing word cards
6. Add parent-facing session summary screen

### Priority 2 — Phase 0 Content (New Development)

1. Build the fonemisch bewustzijn exercise types (rhyming, syllables, beginklank, hakken, plakken)
2. Create content for each module with illustrated word cards
3. Implement phoneme-level audio (pre-recorded files recommended)
4. Build the collectible reward system (sticker album or equivalent)

### Priority 3 — Curriculum Alignment (Content Rework)

1. Audit existing word lists against child vocabulary and imageability standards
2. Rebuild Phase 1 content around VLL Kern Start words (i, k, m, s)
3. Rebuild Phase 2 content around VLL Kern 1-2 words (aa, ee, oo with consonant context)
4. Resequence Phase 3 to match school sequence (oe, ij before uu, ui)
5. Add parent settings to indicate current school kern

### Priority 4 — Spaced Repetition and Review (Enhancement)

1. Implement session-level spaced repetition scheduler
2. Build mixed review session format
3. Add parent notification for recommended review sessions

---

## Part 10: Open Questions Requiring Parent and Teacher Input

1. **Which school and methodology?** VLL or Lijn 3? This determines the exact letter sequence and timing.
2. **Current school kern?** What letters has the child been introduced to at school as of today?
3. **Language at home?** If Spanish is the home language, Phase 0 exercises should present Dutch words with extra audio context. If Dutch is also spoken at home, the baseline is higher.
4. **Session timing?** When does the child use the app — after school, weekend, before bed? This affects session length recommendations.
5. **Parent participation?** Will a parent always be present, or is the child sometimes using the app independently? This affects which feedback and instruction mechanisms to rely on.
6. **Teacher communication?** Can the parent communicate with the teacher to learn the current kern? This is the most direct way to ensure app-school alignment.

---

## References and Methodological Sources

- Veilig Leren Lezen (VLL), Zwijsen Publishers: kern sequence i, k, m, s → p, aa, r, e, v, n → t, ee, b, oo → d, oe, z, ij, h → w, o, a, u, j, eu, ie → l, ou, uu, g, au, ui → f, ei
- [Veilig Leren Lezen — Zwijsen methodiek](https://www.zwijsen.nl/lesmethodes/veilig-leren-lezen/hoe-werkt-veilig-leren-lezen/)
- [Mijn kind leert lezen — Kern Start](https://www.zwijsen.nl/leren-lezen/mijn-kind-leert-lezen-kern-start/)
- [Fonemisch bewustzijn — Onderwijskennis.nl](https://www.onderwijskennis.nl/kennisbank/fonemisch-bewustzijn-fundament-voor-het-leren-lezen)
- [Hakken en plakken in groep 2](https://wijzeroverdebasisschool.nl/uitleg/hakken-en-plakken)
- [Lijn 3 — Malmberg aanvankelijk lezen](https://www.malmberg.nl/basisonderwijs/methodes/lezen/lijn-3.htm)
- [De lettervolgorde in Lijn 3](https://www.onderwijsvanmorgen.nl/po/de-lettervolgorde-in-lijn-3/)
- [Drie cruciale fases in het leesonderwijs groep 3](https://wij-leren.nl/drie-cruciale-fases-leesonderwijs-groep-3.php)
- Ehri, L.C. (1995). Phases of development in learning to read words. Journal of Research in Reading.
- Sweller, J. (1988). Cognitive Load Theory. Cognitive Science.
- Deci, E.L. & Ryan, R.M. (1985). Intrinsic Motivation and Self-Determination in Human Behavior.
- [Gamification in Early Childhood Education](https://icistech.org/index.php/icistech/article/download/130/157/731)
- [UX Design for Kids](https://gapsystudio.com/blog/ux-design-for-kids/)
