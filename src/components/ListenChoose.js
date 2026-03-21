/**
 * Listen & Choose Exercise Component
 * Plays a Dutch word via TTS, child selects the matching word from 2-3 options.
 *
 * Designed for a 5-year-old: large cards, audio-first, gentle feedback.
 * TTS speaks the target word, child matches by sound.
 *
 * Note: All innerHTML content is from trusted internal lesson data (JSON files
 * bundled at build time), not user input. This matches the existing Quiz
 * component pattern used throughout the app.
 */

import { speakDutch } from '../lib/tts.js';
import { playCorrectSound, playIncorrectSound, playCelebrationSound } from '../lib/soundEffects.js';
import './ListenChoose.css';

/**
 * @typedef {Object} ListenChooseQuestion
 * @property {string} targetWord - The correct word to match
 * @property {string[]} options - All options including the target (2-3 words)
 * @property {string} sound - The sound being practiced (e.g., 'aa')
 */

const TEXT = {
  es: {
    instruction: 'Escucha y elige la palabra',
    listenAgain: 'Escuchar otra vez',
    correct: 'Muy bien!',
    tryAgain: 'Intenta otra vez',
    complete: 'Terminado!',
    score: 'Aciertos',
    next: 'Siguiente',
    done: 'Listo',
    close: 'Cerrar',
  },
  en: {
    instruction: 'Listen and choose the word',
    listenAgain: 'Listen again',
    correct: 'Great job!',
    tryAgain: 'Try again',
    complete: 'All done!',
    score: 'Correct',
    next: 'Next',
    done: 'Done',
    close: 'Close',
  },
};

/**
 * Generate listen-choose questions from a lesson's words.
 * Words come from trusted internal lesson JSON files.
 * @param {import('../data/schema.js').Word[]} words - Lesson words
 * @param {number} questionCount - Number of questions to generate
 * @param {number} optionCount - Number of options per question (2 or 3)
 * @returns {ListenChooseQuestion[]}
 */
export function generateListenChooseQuestions(words, questionCount, optionCount = 2) {
  if (words.length < optionCount) {
    return [];
  }

  const shuffled = [...words].sort(() => Math.random() - 0.5);
  const count = Math.min(questionCount, words.length);
  /** @type {ListenChooseQuestion[]} */
  const questions = [];

  for (let i = 0; i < count; i++) {
    const target = shuffled[i];
    const distractors = shuffled
      .filter((w) => w.wordId !== target.wordId)
      .sort(() => Math.random() - 0.5)
      .slice(0, optionCount - 1)
      .map((w) => w.word);

    const options = [target.word, ...distractors].sort(() => Math.random() - 0.5);

    questions.push({
      targetWord: target.word,
      options,
      sound: '',
    });
  }

  return questions;
}

/**
 * Create the Listen & Choose exercise component.
 * All rendered content comes from trusted internal lesson data.
 * @param {Object} [options]
 * @param {ListenChooseQuestion[]} [options.questions] - Pre-generated questions
 * @param {string} [options.language] - Display language
 * @param {Function} [options.onComplete] - Called with { score, total, passed }
 * @param {Function} [options.onClose] - Called when exercise is closed
 * @returns {{ mount: (el: HTMLElement) => Promise<void>, destroy: () => void, getState: () => any }}
 */
export function createListenChoose(options = {}) {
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
  let isAnswered = false;
  let isSpeaking = false;

  const getCurrentQuestion = () => questions[currentIndex];

  const playTarget = async () => {
    if (isSpeaking) { return; }
    const question = getCurrentQuestion();
    isSpeaking = true;
    updateListenButton(true);
    try {
      await speakDutch(question.targetWord);
    } finally {
      isSpeaking = false;
      updateListenButton(false);
    }
  };

  /** @param {boolean} playing */
  const updateListenButton = (playing) => {
    if (!container) { return; }
    const btn = container.querySelector('.lc-listen-btn');
    if (btn) {
      btn.classList.toggle('is-playing', playing);
    }
  };

  /** @param {string} selected */
  const handleSelect = (selected) => {
    if (isAnswered) { return; }

    const question = getCurrentQuestion();
    const isCorrect = selected === question.targetWord;
    isAnswered = true;

    if (isCorrect) {
      score++;
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    updateOptionsUI(selected, question.targetWord, isCorrect);
    showFeedback(isCorrect);
    showNextButton();
  };

  /**
   * @param {string} selected
   * @param {string} correct
   * @param {boolean} isCorrect
   */
  const updateOptionsUI = (selected, correct, isCorrect) => {
    if (!container) { return; }
    const cards = container.querySelectorAll('.lc-option');
    cards.forEach((/** @type {any} */ card) => {
      const word = card.dataset.word;
      card.disabled = true;

      if (word === selected && isCorrect) {
        card.classList.add('lc-option--correct');
      } else if (word === selected && !isCorrect) {
        card.classList.add('lc-option--incorrect');
      } else if (word === correct && !isCorrect) {
        card.classList.add('lc-option--reveal');
      } else {
        card.classList.add('lc-option--disabled');
      }
    });
  };

  /** @param {boolean} isCorrect */
  const showFeedback = (isCorrect) => {
    if (!container) { return; }
    const feedback = container.querySelector('.lc-feedback');
    if (feedback) {
      feedback.textContent = isCorrect ? text.correct : text.tryAgain;
      feedback.className = `lc-feedback ${isCorrect ? 'lc-feedback--correct' : 'lc-feedback--incorrect'}`;
      /** @type {HTMLElement} */ (feedback).style.display = 'block';
    }
  };

  const showNextButton = () => {
    if (!container) { return; }
    const btn = container.querySelector('.lc-next-btn');
    if (btn) {
      const isLast = currentIndex >= questions.length - 1;
      btn.textContent = isLast ? text.done : text.next;
      /** @type {HTMLElement} */ (btn).style.display = 'flex';
    }
  };

  const handleNext = () => {
    if (currentIndex >= questions.length - 1) {
      showResults();
      return;
    }
    currentIndex++;
    isAnswered = false;
    renderQuestion();
    playTarget();
  };

  const showResults = () => {
    if (!container) { return; }
    const total = questions.length;
    const passed = score >= Math.ceil(total * 0.6);

    if (passed) {
      playCelebrationSound();
    }

    const resultsEl = document.createElement('div');
    resultsEl.className = 'lc-results';

    const icon = document.createElement('div');
    icon.className = 'lc-results-icon';
    icon.textContent = passed ? '🎉' : '💪';

    const title = document.createElement('h2');
    title.className = 'lc-results-title';
    title.textContent = text.complete;

    const scoreEl = document.createElement('div');
    scoreEl.className = 'lc-results-score';
    scoreEl.textContent = `${score} / ${total} ${text.score}`;

    const doneBtn = document.createElement('button');
    doneBtn.className = 'lc-results-btn';
    doneBtn.type = 'button';
    doneBtn.textContent = text.done;
    doneBtn.addEventListener('click', () => {
      if (onComplete) {
        onComplete({ score, total, passed });
      }
    });

    resultsEl.append(icon, title, scoreEl, doneBtn);
    container.replaceChildren(resultsEl);
  };

  const renderQuestion = () => {
    if (!container) { return; }
    const question = getCurrentQuestion();

    // Build DOM safely
    const exercise = document.createElement('div');
    exercise.className = 'lc-exercise';

    // Header
    const header = document.createElement('header');
    header.className = 'lc-header';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'lc-close-btn';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', text.close);
    closeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>';
    closeBtn.addEventListener('click', () => { if (onClose) { onClose(); } });

    const progress = document.createElement('div');
    progress.className = 'lc-progress';
    questions.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'lc-dot';
      if (i < currentIndex) { dot.classList.add('lc-dot--done'); }
      if (i === currentIndex) { dot.classList.add('lc-dot--current'); }
      progress.appendChild(dot);
    });

    const counter = document.createElement('span');
    counter.className = 'lc-counter';
    counter.textContent = `${currentIndex + 1}/${questions.length}`;

    header.append(closeBtn, progress, counter);

    // Instruction
    const instruction = document.createElement('div');
    instruction.className = 'lc-instruction';
    instruction.textContent = text.instruction;

    // Listen button
    const listenBtn = document.createElement('button');
    listenBtn.className = 'lc-listen-btn';
    listenBtn.type = 'button';
    listenBtn.innerHTML = '<svg class="lc-listen-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
    const listenText = document.createElement('span');
    listenText.textContent = text.listenAgain;
    listenBtn.appendChild(listenText);
    listenBtn.addEventListener('click', () => playTarget());

    // Options
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'lc-options';
    question.options.forEach((word) => {
      const btn = document.createElement('button');
      btn.className = 'lc-option';
      btn.type = 'button';
      btn.dataset.word = word;
      btn.textContent = word;
      btn.addEventListener('click', () => handleSelect(word));
      optionsDiv.appendChild(btn);
    });

    // Feedback
    const feedback = document.createElement('div');
    feedback.className = 'lc-feedback';
    feedback.style.display = 'none';

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'lc-next-btn';
    nextBtn.type = 'button';
    nextBtn.textContent = text.next;
    nextBtn.style.display = 'none';
    nextBtn.addEventListener('click', handleNext);

    exercise.append(header, instruction, listenBtn, optionsDiv, feedback, nextBtn);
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
      setTimeout(() => playTarget(), 500);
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
      isAnswered,
    }),
  };
}
