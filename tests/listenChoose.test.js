// @ts-check
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  generateListenChooseQuestions,
  createListenChoose,
} from '../src/components/ListenChoose.js';

// Mock TTS
vi.mock('../src/lib/tts.js', () => ({
  speakDutch: vi.fn().mockResolvedValue(undefined),
  isDutchVoiceAvailable: vi.fn().mockReturnValue(true),
}));

// Mock sound effects
vi.mock('../src/lib/soundEffects.js', () => ({
  playCorrectSound: vi.fn(),
  playIncorrectSound: vi.fn(),
  playCelebrationSound: vi.fn(),
}));

/** @type {import('../src/data/schema.js').Word[]} */
const MOCK_WORDS = [
  { wordId: 'aa-001', word: 'maan', prefix: 'm', suffix: 'n', translation: { es: 'luna', en: 'moon' }, syllables: 1 },
  { wordId: 'aa-002', word: 'baan', prefix: 'b', suffix: 'n', translation: { es: 'carril', en: 'lane' }, syllables: 1 },
  { wordId: 'aa-003', word: 'naam', prefix: 'n', suffix: 'm', translation: { es: 'nombre', en: 'name' }, syllables: 1 },
  { wordId: 'aa-004', word: 'raam', prefix: 'r', suffix: 'm', translation: { es: 'ventana', en: 'window' }, syllables: 1 },
  { wordId: 'aa-005', word: 'kaas', prefix: 'k', suffix: 's', translation: { es: 'queso', en: 'cheese' }, syllables: 1 },
];

describe('generateListenChooseQuestions', () => {
  it('should generate the requested number of questions', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    expect(questions).toHaveLength(3);
  });

  it('should not exceed available word count', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 10, 2);
    expect(questions).toHaveLength(5);
  });

  it('should return empty if not enough words for options', () => {
    const questions = generateListenChooseQuestions([MOCK_WORDS[0]], 1, 2);
    expect(questions).toHaveLength(0);
  });

  it('should generate 2 options by default', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 1, 2);
    expect(questions[0].options).toHaveLength(2);
  });

  it('should generate 3 options when requested', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 1, 3);
    expect(questions[0].options).toHaveLength(3);
  });

  it('should include the target word in options', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    questions.forEach((q) => {
      expect(q.options).toContain(q.targetWord);
    });
  });

  it('should set targetWord from word list', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const allWords = MOCK_WORDS.map((w) => w.word);
    questions.forEach((q) => {
      expect(allWords).toContain(q.targetWord);
    });
  });

  it('should not have duplicate options', () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 3);
    questions.forEach((q) => {
      const unique = new Set(q.options);
      expect(unique.size).toBe(q.options.length);
    });
  });
});

describe('createListenChoose', () => {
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
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    expect(container.querySelector('.lc-exercise')).not.toBeNull();
    expect(container.querySelector('.lc-listen-btn')).not.toBeNull();
    expect(container.querySelectorAll('.lc-option').length).toBe(2);
  });

  it('should show "No questions available" with empty questions', async () => {
    const lc = createListenChoose({ questions: [], language: 'en' });
    await lc.mount(container);

    expect(container.textContent).toContain('No questions available');
  });

  it('should show progress dots', async () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    expect(container.querySelectorAll('.lc-dot').length).toBe(3);
    expect(container.querySelector('.lc-dot--current')).not.toBeNull();
  });

  it('should show counter', async () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const counter = container.querySelector('.lc-counter');
    expect(counter?.textContent).toBe('1/3');
  });

  it('should return correct state', async () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const state = lc.getState();
    expect(state.currentIndex).toBe(0);
    expect(state.score).toBe(0);
    expect(state.total).toBe(3);
    expect(state.isAnswered).toBe(false);
  });

  it('should handle correct answer click', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const correctBtn = /** @type {HTMLElement} */ (
      container.querySelector('[data-word="maan"]')
    );
    correctBtn.click();

    expect(correctBtn.classList.contains('lc-option--correct')).toBe(true);
    expect(lc.getState().score).toBe(1);
  });

  it('should handle incorrect answer click', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const wrongBtn = /** @type {HTMLElement} */ (
      container.querySelector('[data-word="baan"]')
    );
    wrongBtn.click();

    expect(wrongBtn.classList.contains('lc-option--incorrect')).toBe(true);
    expect(lc.getState().score).toBe(0);
  });

  it('should disable options after answer', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const btn = /** @type {HTMLButtonElement} */ (
      container.querySelector('[data-word="maan"]')
    );
    btn.click();

    const allBtns = container.querySelectorAll('.lc-option');
    allBtns.forEach((b) => {
      expect(/** @type {HTMLButtonElement} */ (b).disabled).toBe(true);
    });
  });

  it('should show feedback after answer', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const btn = container.querySelector('[data-word="maan"]');
    /** @type {HTMLElement} */ (btn).click();

    const feedback = container.querySelector('.lc-feedback');
    expect(/** @type {HTMLElement} */ (feedback).style.display).toBe('block');
    expect(feedback?.textContent).toBe('Great job!');
  });

  it('should show next button after answer', async () => {
    const questions = [
      { targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' },
      { targetWord: 'naam', options: ['naam', 'raam'], sound: 'aa' },
    ];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const btn = container.querySelector('[data-word="maan"]');
    /** @type {HTMLElement} */ (btn).click();

    const nextBtn = /** @type {HTMLElement} */ (container.querySelector('.lc-next-btn'));
    expect(nextBtn.style.display).toBe('flex');
    expect(nextBtn.textContent).toBe('Next');
  });

  it('should show done button on last question', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    const btn = container.querySelector('[data-word="maan"]');
    /** @type {HTMLElement} */ (btn).click();

    const nextBtn = container.querySelector('.lc-next-btn');
    expect(nextBtn?.textContent).toBe('Done');
  });

  it('should advance to next question on next click', async () => {
    const questions = [
      { targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' },
      { targetWord: 'naam', options: ['naam', 'raam'], sound: 'aa' },
    ];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    // Answer first question
    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    // Click next
    /** @type {HTMLElement} */ (container.querySelector('.lc-next-btn')).click();

    // Should now show question 2
    expect(lc.getState().currentIndex).toBe(1);
    expect(container.querySelector('.lc-counter')?.textContent).toBe('2/2');
  });

  it('should show results after last question', async () => {
    const onComplete = vi.fn();
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en', onComplete });
    await lc.mount(container);

    // Answer
    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    // Click done
    /** @type {HTMLElement} */ (container.querySelector('.lc-next-btn')).click();

    // Should show results
    expect(container.querySelector('.lc-results')).not.toBeNull();
    expect(container.querySelector('.lc-results-score')?.textContent).toContain('1 / 1');
  });

  it('should call onComplete when done button is clicked in results', async () => {
    const onComplete = vi.fn();
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en', onComplete });
    await lc.mount(container);

    // Answer and go to results
    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    /** @type {HTMLElement} */ (container.querySelector('.lc-next-btn')).click();

    // Click done in results
    /** @type {HTMLElement} */ (container.querySelector('.lc-results-btn')).click();

    expect(onComplete).toHaveBeenCalledWith({ score: 1, total: 1, passed: true });
  });

  it('should call onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en', onClose });
    await lc.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('.lc-close-btn')).click();
    expect(onClose).toHaveBeenCalled();
  });

  it('should clean up on destroy', async () => {
    const questions = generateListenChooseQuestions(MOCK_WORDS, 3, 2);
    const lc = createListenChoose({ questions });
    await lc.mount(container);

    lc.destroy();
    expect(container.children.length).toBe(0);
  });

  it('should support Spanish language', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'es' });
    await lc.mount(container);

    expect(container.querySelector('.lc-instruction')?.textContent).toBe('Escucha y elige la palabra');
  });

  it('should ignore clicks after answering', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    // Answer correctly
    /** @type {HTMLElement} */ (container.querySelector('[data-word="maan"]')).click();
    // Try clicking again
    /** @type {HTMLElement} */ (container.querySelector('[data-word="baan"]')).click();

    // Score should still be 1
    expect(lc.getState().score).toBe(1);
  });

  it('should reveal correct answer on incorrect selection', async () => {
    const questions = [{ targetWord: 'maan', options: ['maan', 'baan'], sound: 'aa' }];
    const lc = createListenChoose({ questions, language: 'en' });
    await lc.mount(container);

    /** @type {HTMLElement} */ (container.querySelector('[data-word="baan"]')).click();

    const correctCard = container.querySelector('[data-word="maan"]');
    expect(correctCard?.classList.contains('lc-option--reveal')).toBe(true);
  });
});
