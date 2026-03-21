/**
 * Sound Effects Module
 * Generates audio feedback using Web Audio API (no external files needed).
 * Provides correct/incorrect/celebration sounds for quiz interactions.
 */

/** @type {AudioContext | null} */
let audioContext = null;

/**
 * Get or create the shared AudioContext.
 * Lazy-initialized on first user interaction to comply with autoplay policies.
 * @returns {AudioContext | null}
 */
function getAudioContext() {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || /** @type {any} */ (window).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

/**
 * Play a tone at a given frequency for a given duration.
 * @param {AudioContext} ctx
 * @param {number} frequency - Hz
 * @param {number} startTime - seconds from ctx.currentTime
 * @param {number} duration - seconds
 * @param {number} [volume=0.3] - gain (0-1)
 * @param {OscillatorType} [type='sine']
 */
function playTone(ctx, frequency, startTime, duration, volume = 0.3, type = 'sine') {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
}

/**
 * Play a cheerful ascending chime for correct answers.
 * Two quick rising notes (C5 -> E5).
 */
export function playCorrectSound() {
  const ctx = getAudioContext();
  if (!ctx) { return; }

  const now = ctx.currentTime;
  playTone(ctx, 523.25, now, 0.15, 0.25, 'sine');        // C5
  playTone(ctx, 659.25, now + 0.1, 0.2, 0.25, 'sine');   // E5
}

/**
 * Play a gentle low tone for incorrect answers.
 * Single soft descending note, not punishing.
 */
export function playIncorrectSound() {
  const ctx = getAudioContext();
  if (!ctx) { return; }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(330, now);       // E4
  osc.frequency.linearRampToValueAtTime(280, now + 0.25); // descend gently
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}

/**
 * Play a celebration fanfare for quiz completion / milestones.
 * Three ascending notes (C5 -> E5 -> G5) with a bright timbre.
 */
export function playCelebrationSound() {
  const ctx = getAudioContext();
  if (!ctx) { return; }

  const now = ctx.currentTime;
  playTone(ctx, 523.25, now, 0.2, 0.2, 'triangle');         // C5
  playTone(ctx, 659.25, now + 0.15, 0.2, 0.2, 'triangle');  // E5
  playTone(ctx, 783.99, now + 0.3, 0.35, 0.25, 'triangle'); // G5
}
