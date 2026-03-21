/**
 * Phoneme Recognition Exercise Component
 * Shows a target sound, child taps all words containing that sound.
 *
 * Designed for a 5-year-old: TTS reads each word on tap, multiple
 * correct answers per round, gentle feedback without penalties.
 *
 * All content comes from trusted internal lesson data.
 * The only innerHTML usage is for a static SVG close icon (no dynamic data).
 */

import { speakDutch } from '../lib/tts.js';
import { playCorrectSound, playIncorrectSound, playCelebrationSound } from '../lib/soundEffects.js';
import './PhonemeRecognition.css';

/**
 * @typedef {Object} PhonemeQuestion
 * @property {string} targetSound - The sound to find (e.g., 'aa')
 * @property {string} targetIpa - IPA for the target sound
 * @property {WordOption[]} words - All words to display (some contain target, some don't)
 */

/**
 * @typedef {Object} WordOption
 * @property {string} word - The Dutch word
 * @property {boolean} hasTarget - Whether this word contains the target sound
 */

const TEXT = {
  es: {
    instruction: 'Toca las palabras con el sonido',
    check: 'Comprobar',
    next: 'Siguiente',
    done: 'Listo',
    close: 'Cerrar',
    correct: 'Muy bien!',
    tryAgain: 'Casi!',
    complete: 'Terminado!',
    score: 'Aciertos',
    tapToHear: 'Toca una palabra para escucharla',
  },
  en: {
    instruction: 'Tap words with the sound',
    check: 'Check',
    next: 'Next',
    done: 'Done',
    close: 'Close',
    correct: 'Great job!',
    tryAgain: 'Almost!',
    complete: 'All done!',
    score: 'Correct',
    tapToHear: 'Tap a word to hear it',
  },
};

/**
 * Generate phoneme recognition questions from lesson data.
 * @param {import('../data/schema.js').Word[]} targetWords - Words containing the target sound
 * @param {import('../data/schema.js').Word[]} distractorWords - Words with different sounds
 * @param {string} targetSound - The target sound combination
 * @param {string} targetIpa - IPA notation for the sound
 * @param {number} questionCount - Number of rounds
 * @param {number} wordsPerRound - Total words shown per round
 * @returns {PhonemeQuestion[]}
 */
export function generatePhonemeQuestions(targetWords, distractorWords, targetSound, targetIpa, questionCount = 3, wordsPerRound = 4) {
  if (targetWords.length < 2 || distractorWords.length < 1) {
    return [];
  }

  const shuffledTarget = [...targetWords].sort(() => Math.random() - 0.5);
  const shuffledDistractor = [...distractorWords].sort(() => Math.random() - 0.5);

  /** @type {PhonemeQuestion[]} */
  const questions = [];
  const targetPerRound = Math.min(2, Math.ceil(wordsPerRound / 2));
  const distractorPerRound = wordsPerRound - targetPerRound;

  for (let i = 0; i < questionCount; i++) {
    const targetSlice = [];
    for (let j = 0; j < targetPerRound; j++) {
      targetSlice.push(shuffledTarget[(i * targetPerRound + j) % shuffledTarget.length]);
    }

    const distractorSlice = [];
    for (let j = 0; j < distractorPerRound; j++) {
      distractorSlice.push(shuffledDistractor[(i * distractorPerRound + j) % shuffledDistractor.length]);
    }

    /** @type {WordOption[]} */
    const words = [
      ...targetSlice.map((w) => ({ word: w.word, hasTarget: true })),
      ...distractorSlice.map((w) => ({ word: w.word, hasTarget: false })),
    ].sort(() => Math.random() - 0.5);

    questions.push({ targetSound, targetIpa, words });
  }

  return questions;
}

// Static SVG for the close button icon (no dynamic content)
const CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>';

/**
 * Create the Phoneme Recognition exercise component.
 * @param {Object} [options]
 * @param {PhonemeQuestion[]} [options.questions] - Pre-generated questions
 * @param {string} [options.language] - Display language
 * @param {Function} [options.onComplete] - Called with { score, total, passed }
 * @param {Function} [options.onClose] - Called when closed
 * @returns {{ mount: (el: HTMLElement) => Promise<void>, destroy: () => void, getState: () => any }}
 */
export function createPhonemeRecognition(options = {}) {
  const {
    questions = [],
    language = 'es',
    onComplete,
    onClose,
  } = options;

  const text = TEXT[/** @type {'es' | 'en'} */ (language)] || TEXT.es;

  /** @type {HTMLElement | null} */
  let container = null;
  let currentIndex = 0;
  let score = 0;
  let isChecked = false;
  /** @type {Set<string>} */
  let selectedWords = new Set();

  const getCurrentQuestion = () => questions[currentIndex];

  /** @param {string} word */
  const speakWord = async (word) => {
    try {
      await speakDutch(word);
    } catch {
      // TTS may not be available
    }
  };

  /** @param {string} word */
  const toggleSelection = (word) => {
    if (isChecked) { return; }

    if (selectedWords.has(word)) {
      selectedWords.delete(word);
    } else {
      selectedWords.add(word);
    }
    updateWordUI(word);
    speakWord(word);
  };

  /** @param {string} word */
  const updateWordUI = (word) => {
    if (!container) { return; }
    const btn = container.querySelector(`[data-word="${word}"]`);
    if (btn) {
      btn.classList.toggle('pr-word--selected', selectedWords.has(word));
    }
  };

  const handleCheck = () => {
    if (isChecked) { return; }
    isChecked = true;

    const question = getCurrentQuestion();
    const correctWords = question.words.filter((w) => w.hasTarget).map((w) => w.word);
    const allCorrect = correctWords.every((w) => selectedWords.has(w))
      && [...selectedWords].every((w) => correctWords.includes(w));

    if (allCorrect) {
      score++;
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    revealAnswers(question.words);
    showFeedback(allCorrect);
    showNextButton();
  };

  /** @param {WordOption[]} words */
  const revealAnswers = (words) => {
    if (!container) { return; }
    const c = container;
    words.forEach((w) => {
      const btn = c.querySelector(`[data-word="${w.word}"]`);
      if (!btn) { return; }
      /** @type {HTMLButtonElement} */ (btn).disabled = true;

      if (w.hasTarget && selectedWords.has(w.word)) {
        btn.classList.add('pr-word--correct');
      } else if (w.hasTarget && !selectedWords.has(w.word)) {
        btn.classList.add('pr-word--missed');
      } else if (!w.hasTarget && selectedWords.has(w.word)) {
        btn.classList.add('pr-word--wrong');
      } else {
        btn.classList.add('pr-word--neutral');
      }
    });
  };

  /** @param {boolean} allCorrect */
  const showFeedback = (allCorrect) => {
    if (!container) { return; }
    const feedback = container.querySelector('.pr-feedback');
    if (feedback) {
      feedback.textContent = allCorrect ? text.correct : text.tryAgain;
      feedback.className = `pr-feedback ${allCorrect ? 'pr-feedback--correct' : 'pr-feedback--incorrect'}`;
      /** @type {HTMLElement} */ (feedback).style.display = 'block';
    }
  };

  const showNextButton = () => {
    if (!container) { return; }
    const checkBtn = container.querySelector('.pr-check-btn');
    const nextBtn = container.querySelector('.pr-next-btn');
    if (checkBtn) { /** @type {HTMLElement} */ (checkBtn).style.display = 'none'; }
    if (nextBtn) {
      const isLast = currentIndex >= questions.length - 1;
      nextBtn.textContent = isLast ? text.done : text.next;
      /** @type {HTMLElement} */ (nextBtn).style.display = 'flex';
    }
  };

  const handleNext = () => {
    if (currentIndex >= questions.length - 1) {
      showResults();
      return;
    }
    currentIndex++;
    isChecked = false;
    selectedWords = new Set();
    renderQuestion();
  };

  const showResults = () => {
    if (!container) { return; }
    const total = questions.length;
    const passed = score >= Math.ceil(total * 0.5);

    if (passed) { playCelebrationSound(); }

    const resultsEl = document.createElement('div');
    resultsEl.className = 'pr-results';

    const icon = document.createElement('div');
    icon.className = 'pr-results-icon';
    icon.textContent = passed ? '🎉' : '💪';

    const title = document.createElement('h2');
    title.className = 'pr-results-title';
    title.textContent = text.complete;

    const scoreEl = document.createElement('div');
    scoreEl.className = 'pr-results-score';
    scoreEl.textContent = `${score} / ${total} ${text.score}`;

    const doneBtn = document.createElement('button');
    doneBtn.className = 'pr-results-btn';
    doneBtn.type = 'button';
    doneBtn.textContent = text.done;
    doneBtn.addEventListener('click', () => {
      if (onComplete) { onComplete({ score, total, passed }); }
    });

    resultsEl.append(icon, title, scoreEl, doneBtn);
    container.replaceChildren(resultsEl);
  };

  const renderQuestion = () => {
    if (!container) { return; }
    const question = getCurrentQuestion();

    const exercise = document.createElement('div');
    exercise.className = 'pr-exercise';

    // Header
    const header = document.createElement('header');
    header.className = 'pr-header';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'pr-close-btn';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', text.close);
    closeBtn.innerHTML = CLOSE_SVG; // static SVG, no dynamic data
    closeBtn.addEventListener('click', () => { if (onClose) { onClose(); } });

    const progressDiv = document.createElement('div');
    progressDiv.className = 'pr-progress';
    questions.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'pr-dot';
      if (i < currentIndex) { dot.classList.add('pr-dot--done'); }
      if (i === currentIndex) { dot.classList.add('pr-dot--current'); }
      progressDiv.appendChild(dot);
    });

    const counterEl = document.createElement('span');
    counterEl.className = 'pr-counter';
    counterEl.textContent = `${currentIndex + 1}/${questions.length}`;

    header.append(closeBtn, progressDiv, counterEl);

    // Target sound
    const target = document.createElement('div');
    target.className = 'pr-target';

    const targetLabel = document.createElement('div');
    targetLabel.className = 'pr-target-label';
    targetLabel.textContent = text.instruction;

    const targetSoundEl = document.createElement('div');
    targetSoundEl.className = 'pr-target-sound';
    targetSoundEl.textContent = question.targetSound;

    const targetIpaEl = document.createElement('div');
    targetIpaEl.className = 'pr-target-ipa';
    targetIpaEl.textContent = question.targetIpa;

    target.append(targetLabel, targetSoundEl, targetIpaEl);

    // Hint
    const hint = document.createElement('div');
    hint.className = 'pr-hint';
    hint.textContent = text.tapToHear;

    // Word grid
    const wordGrid = document.createElement('div');
    wordGrid.className = 'pr-words';
    question.words.forEach((w) => {
      const btn = document.createElement('button');
      btn.className = 'pr-word';
      btn.type = 'button';
      btn.dataset.word = w.word;
      btn.textContent = w.word;
      btn.addEventListener('click', () => toggleSelection(w.word));
      wordGrid.appendChild(btn);
    });

    // Feedback
    const feedback = document.createElement('div');
    feedback.className = 'pr-feedback';
    feedback.style.display = 'none';

    // Check button
    const checkBtn = document.createElement('button');
    checkBtn.className = 'pr-check-btn';
    checkBtn.type = 'button';
    checkBtn.textContent = text.check;
    checkBtn.addEventListener('click', handleCheck);

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'pr-next-btn';
    nextBtn.type = 'button';
    nextBtn.textContent = text.next;
    nextBtn.style.display = 'none';
    nextBtn.addEventListener('click', handleNext);

    exercise.append(header, target, hint, wordGrid, feedback, checkBtn, nextBtn);
    container.replaceChildren(exercise);
  };

  return {
    /** @param {HTMLElement} targetContainer */
    mount: async (targetContainer) => {
      container = targetContainer;
      if (questions.length === 0) {
        const p = document.createElement('p');
        p.textContent = 'No questions available';
        container.replaceChildren(p);
        return;
      }
      renderQuestion();
    },

    destroy: () => {
      if (container) {
        container.replaceChildren();
        container = null;
      }
    },

    getState: () => ({
      currentIndex,
      score,
      total: questions.length,
      isChecked,
      selectedWords: [...selectedWords],
    }),
  };
}
