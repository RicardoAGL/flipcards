# Image and Audio Strategy
## Dutch Pronunciation Flip Cards — Asset Pipeline for a 5-Year-Old Learner

**Date:** 2026-03-19
**Status:** Approved for implementation planning
**Scope:** 260 current words (24 lessons), target 400+ words across Phase 1–3

---

## Context and Constraints

Before choosing tools, the constraints of this project define which options are realistic:

- **Audience:** One 5-year-old girl. Not a commercial product. Cost matters.
- **Deployment:** GitHub Pages static SPA. No backend, no CDN budget.
- **Scale:** 400+ images, 400+ audio clips. Numbers that matter for per-unit cost.
- **PWA requirement:** Assets must cache offline via service worker. Large bundles degrade install UX.
- **Tech stack:** Vite 5, vanilla JS, vite-plugin-pwa (Workbox). No React or bundler tree-shaking for assets.
- **Word IDs already exist:** Every word has a stable `wordId` (e.g., `aa-001`, `ui-008`). This is the natural key for all asset file naming.

---

## Part 1: Image Strategy

### 1.1 Requirements Recap

| Requirement | Implication |
|---|---|
| One illustration per word | ~400 images total |
| Consistent visual style | Every image must feel like the same illustrator drew it |
| Age-appropriate (5-year-old) | Large, simple shapes; bright colors; friendly; no ambiguity |
| Unambiguous representation | "maat" (size/measure) is harder than "kaas" (cheese) — abstract words need special handling |
| Lightweight for PWA | Target: under 20 KB per image after compression |

### 1.2 Option Analysis

#### Option A: AI-Generated Images

**DALL-E 3 / GPT Image 1 (OpenAI API)**

Current pricing (March 2026):
- DALL-E 3 standard 1024x1024: $0.040/image
- DALL-E 3 HD 1024x1024: $0.080/image
- GPT Image 1 (newer model): variable by resolution/quality, roughly $0.04–$0.17/image

Cost for 400 images at standard quality: **$16 USD**. This is affordable.

Style consistency is the real challenge. DALL-E 3 does not have a native style-lock mechanism. To get consistency you must:
1. Write a highly specific style prompt that you include verbatim in every generation request
2. Generate 2–3 variants per word and manually pick the best
3. Accept that 10–20% of words will need regeneration due to style drift

A proven prompt template for this use case:
```
Flat vector children's illustration, bold outlines, bright primary colors, white background,
simple shapes, no text, no shadows, cartoon style, friendly and clear,
suitable for 5-year-old learning vocabulary. Subject: [DUTCH WORD ENGLISH TRANSLATION].
```

Verdict: Usable, but requires manual curation of every image. Style drift is real across 400 generations. Budget for 20% regeneration overhead = ~480 API calls = ~$20 total.

**Midjourney**

Midjourney's `--sref` (style reference) parameter is the strongest tool for maintaining visual consistency across large batches. Workflow:
1. Generate 4–6 "anchor" images using a children's illustration prompt
2. Use the best anchor as the `--sref` URL in every subsequent generation
3. Use `--cref` for character consistency if the same illustrated character appears across words

Midjourney does not have a batch API. Every generation requires Discord interaction or the (still-limited) Midjourney API. For 400 images, this means semi-manual work. The Basic plan ($10/month) allows ~200 images/month at fast GPU time, so the batch would take 2 months or require upgrading to Standard ($30/month).

Style quality is significantly better than DALL-E 3 for illustration work. The `--sref` lock produces noticeably more consistent results than DALL-E 3 prompt-only approaches.

Verdict: Best quality and consistency among AI options, but no batch API makes it the slowest for large volumes.

**Flux (Black Forest Labs) via ComfyUI — Local / Self-Hosted**

Flux.1 (Dev or Schnell variants) running locally via ComfyUI is the best option if you have a capable GPU (12GB VRAM minimum for Flux Dev). Key advantages:

- Zero per-image cost after setup
- Full batch automation via ComfyUI workflows (queue 400 jobs, walk away)
- Style LoRA support: fine-tune a LoRA on 15–20 reference images to lock the exact style across all 400 generations
- FLUX.1 Kontext (released early 2026) adds instruction-based image editing, useful for correcting individual images without regenerating from scratch

The workflow for 400 images:
1. Generate 20 hand-picked "seed" illustrations (can use Midjourney for these)
2. Train a style LoRA on those 20 images (3–4 hours on a mid-range GPU)
3. Build a ComfyUI batch workflow that reads a CSV of word IDs + English translations, generates images, and saves as `{wordId}.png`
4. Review output, flag failures, re-run only the failed IDs

This is technically demanding but produces the most consistent results at zero marginal cost.

Verdict: Best long-term solution if you have GPU access (Mac M-series with 32GB+ unified memory works). Not suitable if you want to generate images this week with no setup.

**Stable Diffusion (SDXL)**

Older than Flux. Still capable but Flux has clearly surpassed SDXL for illustration quality and consistency. Use Flux instead.

#### Option B: Open-Source / Free Illustration Libraries

**Noto Emoji (Google)**

Noto Color Emoji is a fully open-source set of 3,700+ emoji in SVG and PNG. License: OFL (Open Font License) — free for personal and commercial use, no attribution required.

For 5-year-old vocabulary, emoji coverage is excellent for concrete nouns:
- kaas (cheese): exists
- huis (house): exists
- boom (tree): exists
- boot (boat): exists
- schaap (sheep): exists

Coverage gaps appear for:
- Abstract concepts: "vaak" (often), "waar" (where/true), "graag" (gladly)
- Dutch-specific cultural items: some foods, some compound words
- Partial matches: "straat" (street) — there's a road emoji but it reads as "road" not "street"

Coverage estimate: roughly 55–65% of the 400 words have a clear, unambiguous Noto Emoji match.

**Advantages of emoji-first approach:**
- Zero cost, already SVG
- Instantly recognizable to children worldwide
- No consistency problem — entire set has a unified art direction
- Each SVG is ~15–40 KB before optimization

**Disadvantages:**
- Emoji were not designed to illustrate specific words — they illustrate concepts
- "meer" (lake/more) — the water-wave emoji reads as ocean/waves, not lake
- "beer" (bear) — this works perfectly
- "leer" (leather/learn) — no clear emoji for either meaning
- Abstract words, verbs, and adjectives have poor coverage

Verdict: Use Noto Emoji as the first-pass source for concrete nouns. Expect to cover 50–60% of words for free. Fall back to AI generation for the remainder.

**Twemoji (Twitter/X)**

Similar coverage to Noto, different art style (more cartoon-forward). License: CC-BY 4.0. Also available as SVG. Alternative to Noto if you prefer its style. Do not mix both — pick one to maintain visual consistency.

**OpenClipart / Pixabay Vectors / SVGRepo**

OpenClipart has a large collection but art styles vary wildly between contributors. Mixing 50 different illustrators' work across 400 cards would be visually incoherent. Not recommended for this use case.

**Flaticon / Freepik illustration sets**

Flaticon has curated icon sets where every icon in a pack shares a style. The "Stickers" packs from specific authors (particularly the children's educational packs by Freepik) are the closest thing to a consistent vocabulary illustration set. However:

- Licensing: The free tier requires attribution; Flaticon Premium ($8–15/month) removes attribution and allows commercial use
- Coverage: Icon packs typically cover 50–200 items, not 400 vocabulary-specific words
- You would need to combine 3–5 different packs and they will not match

**Storyset / unDraw / Illustrations.co**

These libraries target UI/product design, not vocabulary illustration. Their images depict people in scenarios, not objects and animals. Not suitable for word-level vocabulary cards.

**Dedicated educational illustration sets**

The most relevant resource for this use case is the **Mulberry Symbol Set** (https://mulberrysymbols.org/), a free open-source AAC (Augmentative and Alternative Communication) symbol set designed specifically for language learning. It contains 3,500+ simple illustrations designed to unambiguously represent words. License: CC BY-SA 4.0.

A second option is **ARASAAC** (https://arasaac.org/), a Spanish government-funded pictogram database with 35,000+ symbols designed for language acquisition. Free for non-commercial use. This is particularly relevant given the bilingual (Dutch/Spanish) nature of this app.

Both sets were designed for exactly this use case — unambiguous word representation for language learners — and their style is simple enough for 5-year-olds.

Coverage estimate: 70–80% of Dutch vocabulary words will have a match across Mulberry + ARASAAC combined.

#### Option C: Hand-Drawn / Custom Style

A consistent hand-drawn style eliminates all consistency problems by definition, but introduces production bottlenecks.

**Procreate on iPad (self-drawn)**

If you draw the illustrations yourself in Procreate:
- Full control over style
- Zero cost beyond your time
- ~15–30 minutes per illustration at a beginner level
- 400 words x 20 minutes = 133 hours of drawing time

This is not realistic as a solo project alongside development.

**Fiverr / freelancer**

A children's book illustrator on Fiverr with a consistent flat vector style typically charges:
- Basic tier (simple icons): $5–15/image
- Mid-tier (more detailed, educational quality): $20–50/image

For 400 images at $10/image: **$4,000**. At $20/image: **$8,000**.

This is not realistic for a personal non-commercial project.

**SVG icon packs from design marketplaces (Envato, Creative Market)**

Some designers sell cohesive SVG packs with 200–500 items. Search Creative Market for "children vocabulary SVG pack" or "educational icons flat." A pack of 400+ related icons can cost $20–60 as a one-time purchase. These are designed with a single art direction and are the most practical paid option for a personal project.

Limitation: Packs are not built around Dutch vocabulary specifically, so coverage gaps are inevitable.

#### Option D: Hybrid Approach (Recommended)

The most pragmatic strategy combines the strengths of each option:

| Word category | Source | Effort |
|---|---|---|
| Concrete nouns (animals, food, objects, places) | Noto Emoji SVG or ARASAAC | Low — download and rename |
| Abstract concepts, verbs, adjectives | AI generation (DALL-E 3 or Midjourney) | Medium — batch with reviewed output |
| Words where emoji/ARASAAC match is ambiguous | AI generation with style prompt | Medium |
| Standalone sounds (aa-000, ee-000, etc.) | Special treatment — see below |

For standalone sound cards (e.g., `aa`, `ui`), an image of a mouth shape or waveform is more meaningful than an object illustration. These 12 cards should use a custom SVG of a stylized mouth/lips — consistent across all sounds.

### 1.3 Style Guide for AI-Generated Images

Define this before generating a single image. Every generation must reference these parameters.

**Visual tokens (match the app's design system):**
- Background: white (#FFFFFF) — no gradients, no scenes
- Line weight: bold outlines (3–4px equivalent at 512px)
- Color palette: bright, warm — align with the app's primary orange (#F97316) and complementary colors
- Shapes: rounded corners, simplified forms (2-layer complexity maximum)
- No text in images
- No shadows or drop shadows
- No photorealistic elements
- Subject fills 70% of the canvas — no small subjects lost in whitespace

**Negative prompt for Stable Diffusion / Flux:**
```
realistic, photographic, 3D render, dark, scary, text, watermark, complex background,
multiple objects, cluttered, shadows, gradient background, thin lines
```

**Midjourney base prompt:**
```
[SUBJECT], flat vector children's book illustration, bold black outlines, bright cheerful colors,
white background, simple clean shapes, no text, educational flashcard style,
suitable for kindergarten --style raw --sref [ANCHOR_IMAGE_URL] --stylize 200
```

**DALL-E 3 system prompt:**
```
You are generating educational flashcard illustrations for a 5-year-old child learning Dutch.
Every image must: use a flat vector illustration style with bold outlines, bright primary colors,
white background, no text, no shadows, simple shapes. The subject must be immediately
recognizable and fill most of the frame. Never add background scenes or secondary objects.
```

### 1.4 Image Pipeline (Step by Step)

**Phase 1: Classification (1–2 hours)**

Export the complete word list from all 24 lesson JSON files. For each word, classify into one of three categories:
- `emoji`: Has a clear, unambiguous Noto Emoji match
- `arasaac`: Has a clear match in ARASAAC database
- `ai`: Needs AI generation

```bash
# Extract all unique words and their English translations from lesson JSON files
node -e "
  const fs = require('fs');
  const lessons = fs.readdirSync('src/data/lessons').filter(f => f.endsWith('.json'));
  const words = [];
  lessons.forEach(file => {
    const lesson = JSON.parse(fs.readFileSync('src/data/lessons/' + file));
    lesson.words.forEach(w => {
      words.push({ wordId: w.wordId, word: w.word, en: w.translation.en });
    });
  });
  // Deduplicate by wordId
  const unique = [...new Map(words.map(w => [w.wordId, w])).values()];
  console.log(JSON.stringify(unique, null, 2));
" > scripts/word-list.json
```

**Phase 2: Emoji sourcing (2–4 hours)**

1. Clone or download Noto Emoji SVG repo: `git clone https://github.com/googlefonts/noto-emoji`
2. For each word in the `emoji` category, locate the corresponding SVG by emoji codepoint
3. Copy and rename to `public/images/words/{wordId}.svg`
4. Run SVGO to optimize: `svgo --multipass public/images/words/*.svg`

**Phase 3: ARASAAC sourcing (1–2 hours)**

ARASAAC provides a REST API: `https://api.arasaac.org/v1/pictograms/{id}/image/svg`
Search endpoint: `https://api.arasaac.org/v1/pictograms/{lang}/search/{keyword}`

```js
// Example: fetch ARASAAC image for a word
const response = await fetch(`https://api.arasaac.org/v1/pictograms/en/search/cheese`);
const results = await response.json();
const imageUrl = `https://api.arasaac.org/v1/pictograms/${results[0]._id}/image/png?download=false&skin=white&resolution=500`;
```

Save as `public/images/words/{wordId}.png`, then convert to WebP in the Vite build.

**Phase 4: AI generation batch (4–8 hours spread over days)**

For words in the `ai` category:
1. Build a prompt list: one line per word with the style prompt + subject description
2. Run batches of 20–50 via DALL-E 3 API using a script (see `/scripts/generate-images.js`)
3. Review all generated images manually — flag any that do not match style or are ambiguous
4. Regenerate flagged images with adjusted prompts
5. Save approved images as `public/images/words/{wordId}.png`

**Phase 5: Normalization and optimization (automated)**

All images (regardless of source) go through the same Vite build pipeline:

```bash
npm add -D vite-plugin-image-optimizer sharp
```

In `vite.config.js`:
```js
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

ViteImageOptimizer({
  png: { quality: 80 },
  webp: { quality: 80, lossless: false },
  avif: { quality: 65 },
  svg: { plugins: [{ name: 'removeViewBox', active: false }] },
})
```

Target size per image: 8–20 KB (WebP, 256x256). Emoji SVGs will be much smaller (~5–15 KB optimized).

**Phase 6: Quality review checklist**

Before committing any image batch, verify:
- [ ] Subject is immediately identifiable without reading the word
- [ ] Image matches the Dutch word's meaning (not just the English translation)
- [ ] No text, numbers, or letter-like marks in the image
- [ ] Background is white or transparent
- [ ] Style is consistent with adjacent cards (compare side by side in browser)
- [ ] Image renders clearly at 128x128 px (small card size on mobile)
- [ ] Abstract words have a concrete visual metaphor, not a literal abstraction

### 1.5 File Organization

```
public/
  images/
    words/
      aa-001.webp        # naam (name)
      aa-002.webp        # jaar (year)
      aa-000.webp        # aa (standalone sound — mouth shape SVG)
      ...
    sounds/
      aa-mouth.svg       # Standalone sound visual (shared across aa lessons)
      ee-mouth.svg
      ...
```

Naming convention: `{wordId}.webp` — exactly matches the `wordId` field in the lesson JSON. This enables zero-config image loading:

```js
const imageUrl = `./images/words/${word.wordId}.webp`;
```

### 1.6 Image Format Decision

Use **WebP as primary, SVG for emoji/Mulberry sources**.

| Format | Use case | Target size |
|---|---|---|
| WebP | AI-generated and ARASAAC raster images | 8–20 KB at 256x256 |
| SVG | Noto Emoji and Mulberry symbol sources | 5–15 KB optimized |
| AVIF | Do not use yet | Browser support at 93.8% is not sufficient for a PWA that must work on low-end Android devices parents may use |

PNG fallback via `<picture>` tag is unnecessary given WebP at 95%+ browser support. If a browser does not support WebP in 2026, it also likely does not support the Web Speech API, so the entire app would be degraded anyway.

### 1.7 Lazy Loading Strategy

Do not preload all 400 images. Load the image for the current word card only.

```js
// In FlipCard.js — when navigating to a word, set src dynamically
const img = document.createElement('img');
img.loading = 'lazy';
img.decoding = 'async';
img.src = `./images/words/${word.wordId}.webp`;
img.width = 256;
img.height = 256;
img.alt = word.translation[language]; // translated word as alt text
```

The service worker (Workbox via vite-plugin-pwa) uses a **StaleWhileRevalidate** strategy for images, meaning:
1. On first visit: images load from network and cache
2. On subsequent visits: images serve from cache instantly, update in background
3. Offline: images serve from cache

Update `vite.config.js` workbox config:
```js
workbox: {
  globPatterns: ['**/*.{js,css,html,svg,png,json,woff,woff2,webp}'],
  runtimeCaching: [
    {
      urlPattern: /\/images\/words\/.+\.webp$/,
      handler: 'StaleWhileRevalidate',
      options: {
        cacheName: 'word-images',
        expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
  ],
}
```

This keeps the initial install bundle small while caching images progressively as the learner encounters new words.

---

## Part 2: Audio Strategy

### 2.1 Current State Assessment

The current TTS implementation (`src/lib/tts.js`) is well-structured:
- Scores voices by region (nl-NL preferred), cloud status, and provider name
- Defaults to 0.9 rate (slightly slower than natural speech — correct for learners)
- Selects the best available Dutch voice per device

The **fundamental limitation** is that Web Speech API quality is entirely device-dependent. On a 5-year-old's device (likely an iPad or basic Android tablet), the available Dutch voices will be:
- iOS/macOS: Apple's "Xander" (nl-NL) — high quality neural voice, generally good
- Android: Google's nl-NL voice — quality varies significantly by Android version
- Chrome on desktop: Google Dutch — acceptable
- Firefox: OS-level voices, often absent for Dutch

For a 5-year-old learning phonemes, consistency matters more than average quality. If the app sounds different every time the child uses a different device, it is counterproductive.

### 2.2 TTS Quality for 5-Year-Old Phoneme Learning

The research on speech recognition for children (JASMIN-CGN corpus study, February 2025) confirms a key principle: children's speech perception is not the same as adults'. Children rely more on acoustic clarity and less on contextual inference. This means:

1. **Rate matters:** The current 0.9 rate is a good default, but for phoneme introduction screens (the SoundIntro component), consider 0.75. For word cards in practice, 0.85–0.9 is appropriate.

2. **Pitch matters:** Natural pitch (1.0) is correct. Do not increase pitch to sound "child-friendly" — this can distort formant patterns and teach incorrect phoneme boundaries.

3. **Prosody matters for phrases, not words:** Single-word TTS is generally acceptable. TTS failures (wrong stress, unnatural prosody) become significant only in full sentences.

4. **The "g" and "ch" problem:** Dutch guttural fricatives [x] and [ɣ] are notoriously poorly synthesized by all TTS systems. Standard TTS voices soften these into approximants that sound more like English [h]. This is a genuine pedagogical concern for Phase 3 (consonants). For Phase 1 and 2 (vowels), this is not an issue.

5. **ei/ij and ou/au:** TTS systems handle these correctly because they are diphthongs with predictable acoustic patterns. Not a concern for Phase 2 content.

### 2.3 Pre-Recorded vs TTS Decision Matrix

| Content type | Recommendation | Rationale |
|---|---|---|
| Standalone phoneme (aa, ee, ui) | Pre-record | Most critical for phoneme learning; TTS can produce unnatural isolated phoneme sounds |
| Individual word pronunciation | TTS (Web Speech API) | Acceptable quality for vocabulary; scales to 400+ words without recording cost |
| Word in quiz feedback | TTS | Same as above |
| Pronunciation description (SoundIntro) | Text only, no audio | The descriptions are in Spanish/English — TTS in those languages is fine but adds complexity |
| Full example sentences (future BL-012) | TTS | Sentence prosody from TTS is adequate for comprehension |

**Revised recommendation for standalone phonemes:**

The 24 isolated sound cards (one per lesson: `aa-000`, `ee-000`, `ui-000`, etc.) are the most critical audio in the app. A child hearing "aa" in isolation must get a perfectly clean, sustained [aː] — not a TTS artifact. Pre-record these 24 clips with a native Dutch speaker.

Recording spec:
- Native Dutch (Randstad/Hollands accent preferred — Standard Dutch)
- Each phoneme sustained for 1.0–1.5 seconds
- Clean room, no reverb
- 44.1 kHz, 16-bit WAV during recording
- Deliver as OGG Vorbis (q5) + MP3 (128 kbps) for browser compatibility

Cost: Recording 24 phonemes with a professional Dutch voice actor via Voices.com or Voice123 costs approximately $50–150 for a short session. This is entirely justified for the foundational content.

For budget-zero option: Post in r/dutchlearning or expat forums asking for a native Dutch speaker to record 24 phonemes (30-second recording session). This is commonly done for hobby language projects.

### 2.4 Cloud TTS as TTS Quality Upgrade (Optional)

If Web Speech API quality on the target device proves insufficient after real-world testing with the child, the upgrade path is:

**Google Cloud TTS — Neural2 Dutch voice (`nl-NL-Neural2-A`, `nl-NL-Neural2-C`)**
- Quality: Noticeably more natural than Web Speech API on Android
- Pricing: $16/million characters; free tier of 1M characters/month
- At ~10 characters average per word x 400 words x 100 listens per word over the app's lifetime = 400,000 characters total. This fits entirely within the free tier.
- Architecture: Call Google TTS API from a lightweight Cloudflare Worker to avoid embedding the API key client-side. Cache responses in the Worker's KV store.

**Azure Cognitive Services TTS — `nl-NL-FennaNeural`**
- Quality: Comparable to Google Neural2; "Fenna" is one of the highest-rated Dutch neural voices
- Pricing: $16/million characters (same as Google); 500K characters/month free
- `nl-NL-ColetteNeural` is the alternative female voice

**ElevenLabs**
- Quality: Best natural prosody of any provider, but primarily trained for longer utterances
- Pricing: Credit-based; starter free tier is 10,000 characters/month — insufficient even for a small vocabulary set
- Not recommended for this project at its current scale — cost-benefit does not justify it over Google/Azure

**Pre-generate and cache TTS audio (Recommended hybrid)**

Rather than calling a cloud TTS API at runtime (which requires network, introduces latency, and exposes API keys), pre-generate all audio files during the build process:

```bash
# Build-time script: scripts/generate-audio.js
# For each word in word-list.json, call Google TTS API
# Save as public/audio/words/{wordId}.ogg and {wordId}.mp3
# Commit audio files to repo
```

This converts the TTS concern from a runtime problem to a build-time problem:
- No API key in browser
- No network dependency at runtime
- Audio is served as static files, cached by service worker
- Can upgrade TTS provider without changing app code

The downside: audio files take storage. At ~15 KB per word (OGG q5) x 400 words = ~6 MB. This is acceptable for a PWA. GitHub Pages has a soft repository size limit of 1 GB — 6 MB of audio is not a concern.

### 2.5 Audio Pipeline

**File naming:**
```
public/audio/words/{wordId}.ogg      # Primary (smaller)
public/audio/words/{wordId}.mp3      # Fallback (broader support)
public/audio/phonemes/{sound}.ogg   # Pre-recorded phoneme (aa, ee, ui, etc.)
public/audio/phonemes/{sound}.mp3
```

**Format selection:**
- OGG Vorbis (q5): Primary format. ~15–20 KB per word. 96%+ browser support on modern browsers.
- MP3 (128 kbps): Fallback. ~18–25 KB per word. Universal support including older iOS Safari.
- WAV: Do not ship. 10x larger than OGG. No compression benefit.
- WebM/OPUS: Better compression than OGG but identical browser support. Alternative to consider.

**Playback in app:**

The current `speakDutch()` function handles everything via Web Speech API. When migrating to pre-recorded files, add a fallback chain:

```js
async function playWordAudio(wordId, fallbackText) {
  const ogg = new Audio(`./audio/words/${wordId}.ogg`);
  try {
    await ogg.play();
  } catch {
    // File not found or format unsupported — fall back to TTS
    await speakDutch(fallbackText);
  }
}
```

This means pre-generated audio is used when available, Web Speech API is the graceful fallback. During the transition period (some words have audio files, others do not), the hybrid works seamlessly.

**Audio sprites — not recommended for this project:**

Audio sprites (all audio in a single file with seek positions) reduce HTTP requests but introduce complexity. For a PWA with service worker caching, individual files cached on-demand are preferable. The child will not encounter all 400 words in one session; loading audio per-word matches the actual usage pattern.

### 2.6 Dutch-Specific Phoneme Concerns

The following sounds deserve extra attention in both TTS and pre-recorded content:

| Sound | IPA | TTS risk | Mitigation |
|---|---|---|---|
| ui | [œy] | Medium — rounded front vowel often approximated | Pre-record; test multiple TTS voices |
| eu | [ø] | Medium — no English equivalent; TTS may substitute [u] | Pre-record for SoundIntro |
| uu | [yː] | Medium — similar to eu risk | Test carefully |
| g | [ɣ] | High — fricative often softened | Phase 3 issue; pre-record when adding consonant lessons |
| sch | [sx] | High — cluster not in most TTS training data | Phase 3 issue |
| ei / ij | [ɛi] | Low — well-represented in TTS training data | TTS acceptable |
| ou / au | [ʌu] | Low — well-represented | TTS acceptable |

For the current Phase 1 and 2 content (vowels and diphthongs), Web Speech API with the nl-NL voice is acceptable for word-level pronunciation. The only pre-recording priority is the 24 isolated phoneme clips.

### 2.7 Speech Recognition (Future Feature Assessment)

**Web Speech API recognition for Dutch:**

The Web Speech API's speech recognition component has Dutch language support (`lang="nl-NL"`) in Chrome-based browsers. However, it requires a network connection (recognition happens server-side at Google's infrastructure) and its accuracy for a 5-year-old's speech is poor. Children's speech characteristics (higher fundamental frequency, more variable articulation, shorter breath groups) cause significantly higher word error rates than adult speech.

**Whisper / whisper.js for local recognition:**

Research published February 2025 (JASMIN-CGN corpus study) found that standard Whisper achieves very high word error rates on Dutch children's speech. Fine-tuned Whisper achieves an 81% relative WER reduction over zero-shot. This means:
- Out-of-the-box Whisper in the browser is not suitable for Dutch child speech assessment
- A fine-tuned model would be required, which is not feasible to run in-browser at reasonable size
- The base Whisper model is 145 MB; even Whisper Tiny is 75 MB — too large for PWA use

**Pronunciation scoring:**

Even if recognition works, assessing whether a 5-year-old's pronunciation is "correct" is a different problem from transcription. It requires a forced-alignment model or pronunciation scoring system, not just transcription.

**Assessment:**

Speech recognition for production pronunciation feedback is not technically feasible for this project in its current form. The feasibility window opens when:
1. A fine-tuned Dutch children's speech model becomes available as a small WASM model
2. Or when the app has a backend that can call a server-side fine-tuned Whisper model

For now, the pedagogically sound alternative is to show the written word alongside the pronunciation and ask the child to self-report ("Did you say it correctly?"). This is the approach used in the current flipcard design (flip to reveal, user judges themselves).

**Privacy note if speech recognition is added in the future:** Audio from a child must never leave the device without explicit parental consent. Any server-side audio processing requires a privacy policy update and GDPR consideration. In-browser/on-device processing (whisper.js) avoids this entirely, which is the correct architecture when the feature becomes feasible.

---

## Part 3: Asset Management

### 3.1 Repository Structure

```
flipcards/
  public/
    images/
      words/              # One image per wordId
        aa-001.webp
        aa-002.webp
        ...
      sounds/             # Visual for standalone sound cards (SVG mouth shapes)
        aa-mouth.svg
        ee-mouth.svg
        ...
    audio/
      words/              # One OGG + MP3 pair per wordId (pre-generated TTS or human)
        aa-001.ogg
        aa-001.mp3
        ...
      phonemes/           # Pre-recorded isolated phonemes (24 files x 2 formats)
        aa.ogg
        aa.mp3
        ee.ogg
        ...
  scripts/
    generate-audio.js     # Build-time TTS generation script
    generate-images.js    # Batch AI image generation script
    word-list.js          # Extract word list from lesson JSON files
```

### 3.2 Size Budget

| Asset type | Count | Size per file | Total |
|---|---|---|---|
| Word images (WebP) | 400 | 12 KB avg | ~4.8 MB |
| Emoji/SVG images | ~200 of the above | 8 KB avg | ~1.6 MB |
| Word audio OGG | 400 | 18 KB avg | ~7.2 MB |
| Word audio MP3 | 400 | 22 KB avg | ~8.8 MB |
| Phoneme audio (x2 formats) | 24 x 2 = 48 | 25 KB avg | ~1.2 MB |
| **Total** | | | **~23.6 MB** |

GitHub Pages repo limit: 1 GB (soft). This budget is fine.

Service worker cache: Modern browsers allocate 50 MB to several GB for PWA cache depending on device storage. 24 MB of assets is within safe limits on any device from 2020 onward.

**Strategy for progressive loading:** Do not precache all audio on install. Use runtime caching (StaleWhileRevalidate) so audio is cached only for lessons the child has visited. A first-time install will cache JS/CSS/HTML/icons (~500 KB) and lazily cache audio as the child encounters each lesson.

### 3.3 Service Worker Configuration

Extend the existing Workbox config in `vite.config.js`:

```js
workbox: {
  // Precache: only app shell (JS, CSS, HTML, icons, lesson JSON)
  globPatterns: ['**/*.{js,css,html,svg,png,json,woff,woff2}'],

  // Runtime cache: images and audio on demand
  runtimeCaching: [
    {
      urlPattern: /\/images\/words\/.+\.(webp|svg)$/,
      handler: 'StaleWhileRevalidate',
      options: {
        cacheName: 'word-images-v1',
        expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 90 },
      },
    },
    {
      urlPattern: /\/audio\/words\/.+\.(ogg|mp3)$/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'word-audio-v1',
        expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 90 },
      },
    },
    {
      urlPattern: /\/audio\/phonemes\/.+\.(ogg|mp3)$/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'phoneme-audio-v1',
        expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 365 },
      },
    },
  ],
}
```

Use `CacheFirst` for audio (it never changes once generated) and `StaleWhileRevalidate` for images (allows updates when you regenerate a bad image).

### 3.4 CDN vs Bundled Assets

GitHub Pages uses Fastly as its CDN. Assets served from a GitHub Pages domain (`*.github.io`) receive:
- Global CDN delivery via Fastly edge nodes
- HTTP/2 multiplexing
- Automatic Brotli compression for text assets (JS, CSS, JSON, SVG)
- Cache-Control headers set by GitHub Pages (typically short TTL — 10 minutes for HTML, longer for hashed assets)

For this project, **GitHub Pages CDN is sufficient**. The service worker fills the gap left by GitHub Pages' short cache TTLs by maintaining a long-lived local cache on the device.

A separate CDN (Cloudflare, BunnyCDN) would only be justified if:
- The app gains thousands of users (not the case — this is a personal project)
- Large media files need bandwidth beyond GitHub Pages limits (soft limit: 100 GB/month)

Do not add CDN complexity. GitHub Pages + service worker is the correct architecture.

### 3.5 Build Pipeline Integration

Add these npm scripts:

```json
{
  "scripts": {
    "assets:words":     "node scripts/word-list.js",
    "assets:audio":     "node scripts/generate-audio.js",
    "assets:images":    "node scripts/generate-images.js",
    "assets:optimize":  "svgo --multipass public/images/**/*.svg && npx sharp-cli ...",
    "build":            "vite build"
  }
}
```

The `build` script does not auto-run asset generation — assets are committed to the repo as static files. Generation scripts run manually when adding new content. This keeps CI fast (no API calls during CI builds) and keeps generated assets auditable in git history.

---

## Part 4: Implementation Roadmap

### Phase A: Foundation (No new features — just infrastructure)

1. Create `public/images/words/` and `public/audio/words/` directories
2. Add `vite-plugin-image-optimizer` to dev dependencies
3. Update `vite.config.js` with runtime caching rules
4. Write `scripts/word-list.js` to extract all wordIds with English translations
5. Add `loading="lazy"` and `decoding="async"` to any image rendering in FlipCard.js

### Phase B: Emoji-first image pass (~1 weekend)

1. Run word classification — identify which words have clear Noto Emoji matches
2. Download, rename, and optimize the matched SVGs
3. Add image rendering to FlipCard component (below the word display, between front/back faces)
4. Deploy with partial image coverage — missing images show gracefully (word text only)

### Phase C: ARASAAC fill-in (~1 weekend)

1. Script ARASAAC API calls for words without emoji coverage
2. Download, convert to WebP, commit
3. Visual QA: open every card in browser, verify image matches word

### Phase D: AI generation for remaining words (~2–3 hours active, days elapsed)

1. Export the remaining `ai`-category words
2. Run DALL-E 3 batch (or Midjourney for priority words)
3. Manual review, flag, regenerate
4. Optimize and commit

### Phase E: Phoneme audio pre-recording

1. Recruit or hire a native Dutch speaker for a 30-minute recording session
2. Record all 24 isolated phonemes: aa, ee, oo, uu, oe, ie, ei, ij, ou, au, eu, ui (+ any Phase 3 consonants planned)
3. Edit in Audacity: trim silence, normalize to -3 dBFS, export OGG and MP3
4. Place in `public/audio/phonemes/`, update SoundIntro component to use audio files instead of TTS for the phoneme demo button

### Phase F: Pre-generated word audio (optional upgrade)

1. Write `scripts/generate-audio.js` using Google Cloud TTS API
2. Run for all 400 words — generate OGG and MP3 pairs
3. Update `playWordAudio()` to check for pre-generated file before falling back to TTS
4. Commit audio files (6–8 MB added to repo)

---

## Part 5: Decision Summary

| Decision | Choice | Rationale |
|---|---|---|
| Primary image source | Noto Emoji SVG + ARASAAC | Free, consistent, designed for language learning |
| Gap-fill image source | DALL-E 3 API with style prompt | ~$20 for remaining words, acceptable quality |
| Image style | Flat vector, bold outlines, white background | Matches design system, scales well, accessible |
| Image format | WebP (raster), SVG (emoji/symbols) | Best size/quality/support balance for 2026 |
| Image loading | Lazy, per-word, runtime cached by service worker | Keeps install size small |
| Isolated phoneme audio | Pre-recorded native speaker | Critical for phoneme learning accuracy |
| Word-level audio (now) | Web Speech API (current implementation) | Adequate for vocabulary; zero cost |
| Word-level audio (upgrade) | Pre-generated Google TTS Neural2, served as static OGG/MP3 | Better consistency; fits in free tier |
| Audio format | OGG primary, MP3 fallback | Smallest size + universal support |
| Speech recognition | Not implemented — not feasible | Child speech ASR requires fine-tuned model not available in-browser |
| CDN | GitHub Pages built-in (Fastly) + service worker | Sufficient for personal project |
| Asset organization | `public/images/words/{wordId}.webp`, `public/audio/words/{wordId}.ogg` | Matches existing `wordId` schema |
