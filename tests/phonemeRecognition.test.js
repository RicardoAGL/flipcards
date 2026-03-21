// @ts-check
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  generatePhonemeQuestions,
  createPhonemeRecognition,
} from '../src/components/PhonemeRecognition.js';

vi.mock('../src/lib/tts.js', () => ({
  speakDutch: vi.fn().mockResolvedValue(undefined),
  isDutchVoiceAvailable: vi.fn().mockReturnValue(true),
}));

vi.mock('../src/lib/soundEffects.js', () => ({
  playCorrectSound: vi.fn(),
  playIncorrectSound: vi.fn(),
  playCelebrationSound: vi.fn(),
}));

/** @type {import('../src/data/schema.js').Word[]} */
const TARGET_WORDS = [
  { wordId: 'aa-001', word: 'maan', prefix: 'm', suffix: 'n', translation: { es: 'luna', en: 'moon' }, syllables: 1 },
  { wordId: 'aa-002', word: 'baan', prefix: 'b', suffix: 'n', translation: { es: 'carril', en: 'lane' }, syllables: 1 },
  { wordId: 'aa-003', word: 'naam', prefix: 'n', suffix: 'm', translation: { es: 'nombre', en: 'name' }, syllables: 1 },
];

/** @type {import('../src/data/schema.js').Word[]} */
const DISTRACTOR_WORDS = [
  { wordId: 'ee-001', word: 'been', prefix: 'b', suffix: 'n', translation: { es: 'pierna', en: 'leg' }, syllables: 1 },
  { wordId: 'ee-002', word: 'teen', prefix: 't', suffix: 'n', translation: { es: 'dedo', en: 'toe' }, syllables: 1 },
  { wordId: 'oo-001', word: 'boom', prefix: 'b', suffix: 'm', translation: { es: 'arbol', en: 'tree' }, syllables: 1 },
];

describe('generatePhonemeQuestions', () => {
  it('should generate requested number of questions', () => {
    const q = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 2, 4);
    expect(q).toHaveLength(2);
  });

  it('should return empty if not enough target words', () => {
    const q = generatePhonemeQuestions([TARGET_WORDS[0]], DISTRACTOR_WORDS, 'aa', '[a:]');
    expect(q).toHaveLength(0);
  });

  it('should return empty if no distractor words', () => {
    const q = generatePhonemeQuestions(TARGET_WORDS, [], 'aa', '[a:]');
    expect(q).toHaveLength(0);
  });

  it('should include both target and distractor words', () => {
    const q = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 1, 4);
    const hasTarget = q[0].words.some((w) => w.hasTarget);
    const hasDistractor = q[0].words.some((w) => !w.hasTarget);
    expect(hasTarget).toBe(true);
    expect(hasDistractor).toBe(true);
  });

  it('should set targetSound and targetIpa', () => {
    const q = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 1);
    expect(q[0].targetSound).toBe('aa');
    expect(q[0].targetIpa).toBe('[a:]');
  });

  it('should produce requested wordsPerRound', () => {
    const q = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 1, 3);
    expect(q[0].words).toHaveLength(3);
  });
});

describe('createPhonemeRecognition', () => {
  /** @type {HTMLElement} */
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('should mount with questions', async () => {
    const questions = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 2, 4);
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    expect(container.querySelector('.pr-exercise')).not.toBeNull();
    expect(container.querySelector('.pr-target-sound')?.textContent).toBe('aa');
    expect(container.querySelectorAll('.pr-word').length).toBe(4);
  });

  it('should show fallback with empty questions', async () => {
    const pr = createPhonemeRecognition({ questions: [], language: 'en' });
    await pr.mount(container);
    expect(container.textContent).toContain('No questions available');
  });

  it('should toggle word selection on click', async () => {
    const questions = [{
      targetSound: 'aa',
      targetIpa: '[a:]',
      words: [
        { word: 'maan', hasTarget: true },
        { word: 'baan', hasTarget: true },
        { word: 'been', hasTarget: false },
        { word: 'boom', hasTarget: false },
      ],
    }];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    const maanBtn = /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]'));
    maanBtn.click();
    expect(maanBtn.classList.contains('pr-word--selected')).toBe(true);

    // Click again to deselect
    maanBtn.click();
    expect(maanBtn.classList.contains('pr-word--selected')).toBe(false);
  });

  it('should check answers correctly on check button click', async () => {
    const questions = [{
      targetSound: 'aa',
      targetIpa: '[a:]',
      words: [
        { word: 'maan', hasTarget: true },
        { word: 'baan', hasTarget: true },
        { word: 'been', hasTarget: false },
        { word: 'boom', hasTarget: false },
      ],
    }];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    // Select both correct words
    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('[data-word="baan"]')).click();

    // Click check
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();

    expect(pr.getState().score).toBe(1);
    expect(container.querySelector('.pr-feedback')?.textContent).toBe('Great job!');
  });

  it('should mark incorrect answers', async () => {
    const questions = [{
      targetSound: 'aa',
      targetIpa: '[a:]',
      words: [
        { word: 'maan', hasTarget: true },
        { word: 'been', hasTarget: false },
      ],
    }];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    // Select only the wrong word
    /** @type {HTMLElement} */ (container.querySelector('[data-word="been"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();

    expect(pr.getState().score).toBe(0);
    const beenBtn = container.querySelector('[data-word="been"]');
    expect(beenBtn?.classList.contains('pr-word--wrong')).toBe(true);

    const maanBtn = container.querySelector('[data-word="maan"]');
    expect(maanBtn?.classList.contains('pr-word--missed')).toBe(true);
  });

  it('should disable words after check', async () => {
    const questions = [{
      targetSound: 'aa',
      targetIpa: '[a:]',
      words: [
        { word: 'maan', hasTarget: true },
        { word: 'been', hasTarget: false },
      ],
    }];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();

    container.querySelectorAll('.pr-word').forEach((btn) => {
      expect(/** @type {HTMLButtonElement} */ (btn).disabled).toBe(true);
    });
  });

  it('should show next button after check', async () => {
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }, { word: 'been', hasTarget: false }] },
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'baan', hasTarget: true }, { word: 'boom', hasTarget: false }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();

    const nextBtn = /** @type {HTMLElement} */ (container.querySelector('.pr-next-btn'));
    expect(nextBtn.style.display).toBe('flex');
  });

  it('should advance to next question', async () => {
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }, { word: 'been', hasTarget: false }] },
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'baan', hasTarget: true }, { word: 'boom', hasTarget: false }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-next-btn')).click();

    expect(pr.getState().currentIndex).toBe(1);
    expect(container.querySelector('.pr-counter')?.textContent).toBe('2/2');
  });

  it('should show results after last question', async () => {
    const onComplete = vi.fn();
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }, { word: 'been', hasTarget: false }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'en', onComplete });
    await pr.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-check-btn')).click();
    /** @type {HTMLElement} */ (container.querySelector('.pr-next-btn')).click();

    expect(container.querySelector('.pr-results')).not.toBeNull();

    // Click done
    /** @type {HTMLElement} */ (container.querySelector('.pr-results-btn')).click();
    expect(onComplete).toHaveBeenCalledWith({ score: 1, total: 1, passed: true });
  });

  it('should call onClose', async () => {
    const onClose = vi.fn();
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'en', onClose });
    await pr.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('.pr-close-btn')).click();
    expect(onClose).toHaveBeenCalled();
  });

  it('should support Spanish language', async () => {
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'es' });
    await pr.mount(container);

    expect(container.querySelector('.pr-target-label')?.textContent).toBe('Toca las palabras con el sonido');
  });

  it('should clean up on destroy', async () => {
    const questions = generatePhonemeQuestions(TARGET_WORDS, DISTRACTOR_WORDS, 'aa', '[a:]', 1);
    const pr = createPhonemeRecognition({ questions });
    await pr.mount(container);

    pr.destroy();
    expect(container.children.length).toBe(0);
  });

  it('should return correct state', async () => {
    const questions = [
      { targetSound: 'aa', targetIpa: '[a:]', words: [{ word: 'maan', hasTarget: true }, { word: 'been', hasTarget: false }] },
    ];
    const pr = createPhonemeRecognition({ questions, language: 'en' });
    await pr.mount(container);

    const state = pr.getState();
    expect(state.currentIndex).toBe(0);
    expect(state.score).toBe(0);
    expect(state.total).toBe(1);
    expect(state.isChecked).toBe(false);
    expect(state.selectedWords).toEqual([]);
  });
});
