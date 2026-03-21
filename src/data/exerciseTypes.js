/**
 * Exercise Type Framework
 *
 * @fileoverview Defines pluggable exercise types for the learning app.
 * Each exercise type has metadata, configuration, and rendering hints
 * that components can use to present the appropriate UI.
 *
 * This is a data-driven framework: exercise types are defined declaratively
 * and the UI layer reads these definitions to render the correct components.
 */

/**
 * @typedef {'flipcard' | 'quiz' | 'listen-choose' | 'phoneme-recognition' | 'letter-hunt' | 'listen-repeat' | 'image-sound' | 'blending'} ExerciseTypeId
 */

/**
 * @typedef {Object} ExerciseType
 * @property {ExerciseTypeId} id - Unique exercise type identifier
 * @property {import('./schema.js').Translation} name - Display name
 * @property {import('./schema.js').Translation} description - Short description
 * @property {string} icon - Emoji icon for the exercise type
 * @property {'practice' | 'quiz' | 'game'} mode - Exercise mode category
 * @property {number} minAge - Minimum recommended age
 * @property {number} estimatedMinutes - Average time to complete
 * @property {string[]} requiredAssets - Asset types needed: 'audio', 'image', 'tts'
 * @property {string[]} inputMethods - User input: 'tap', 'drag', 'swipe', 'microphone'
 * @property {boolean} implemented - Whether this exercise type is currently implemented
 * @property {string} [component] - Component name if implemented
 * @property {number} choiceCount - Number of answer choices (for quiz-style exercises)
 * @property {boolean} autoPlayAudio - Whether audio plays automatically
 * @property {ExercisePhase[]} applicablePhases - Which learning phases this exercise fits
 */

/**
 * @typedef {'phase-0-letters' | 'phase-1-long-vowels' | 'phase-2-combinations' | 'phase-3-consonants' | 'phase-4-sentences'} ExercisePhase
 */

/**
 * All exercise type definitions
 * @type {ExerciseType[]}
 */
export const EXERCISE_TYPES = [
  {
    id: 'flipcard',
    name: { es: 'Tarjetas', en: 'Flip Cards' },
    description: {
      es: 'Practica sonidos con tarjetas interactivas',
      en: 'Practice sounds with interactive flip cards',
    },
    icon: '🃏',
    mode: 'practice',
    minAge: 4,
    estimatedMinutes: 5,
    requiredAssets: ['tts'],
    inputMethods: ['tap', 'swipe'],
    implemented: true,
    component: 'FlipCard',
    choiceCount: 0,
    autoPlayAudio: false,
    applicablePhases: ['phase-1-long-vowels', 'phase-2-combinations'],
  },
  {
    id: 'quiz',
    name: { es: 'Examen', en: 'Quiz' },
    description: {
      es: 'Responde preguntas de opcion multiple',
      en: 'Answer multiple choice questions',
    },
    icon: '✅',
    mode: 'quiz',
    minAge: 4,
    estimatedMinutes: 3,
    requiredAssets: ['tts'],
    inputMethods: ['tap'],
    implemented: true,
    component: 'Quiz',
    choiceCount: 4,
    autoPlayAudio: true,
    applicablePhases: ['phase-1-long-vowels', 'phase-2-combinations'],
  },
  {
    id: 'listen-choose',
    name: { es: 'Escucha y Elige', en: 'Listen & Choose' },
    description: {
      es: 'Escucha el sonido y elige la imagen correcta',
      en: 'Listen to the sound and choose the correct image',
    },
    icon: '👂',
    mode: 'quiz',
    minAge: 4,
    estimatedMinutes: 3,
    requiredAssets: ['tts', 'image'],
    inputMethods: ['tap'],
    implemented: false,
    choiceCount: 3,
    autoPlayAudio: true,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels', 'phase-2-combinations'],
  },
  {
    id: 'phoneme-recognition',
    name: { es: 'Busca el Sonido', en: 'Find the Sound' },
    description: {
      es: 'Encuentra las palabras que tienen este sonido',
      en: 'Find the words that have this sound',
    },
    icon: '🔍',
    mode: 'game',
    minAge: 5,
    estimatedMinutes: 4,
    requiredAssets: ['tts', 'image'],
    inputMethods: ['tap'],
    implemented: false,
    choiceCount: 4,
    autoPlayAudio: true,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels', 'phase-2-combinations'],
  },
  {
    id: 'letter-hunt',
    name: { es: 'Busca la Letra', en: 'Letter Hunt' },
    description: {
      es: 'Encuentra la letra dentro de las palabras',
      en: 'Find the letter inside the words',
    },
    icon: '🎯',
    mode: 'game',
    minAge: 5,
    estimatedMinutes: 3,
    requiredAssets: ['tts'],
    inputMethods: ['tap'],
    implemented: false,
    choiceCount: 0,
    autoPlayAudio: false,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels'],
  },
  {
    id: 'listen-repeat',
    name: { es: 'Escucha y Repite', en: 'Listen & Repeat' },
    description: {
      es: 'Escucha la palabra y repitela en voz alta',
      en: 'Listen to the word and repeat it out loud',
    },
    icon: '🎤',
    mode: 'practice',
    minAge: 4,
    estimatedMinutes: 5,
    requiredAssets: ['tts', 'image'],
    inputMethods: ['tap'],
    implemented: false,
    choiceCount: 0,
    autoPlayAudio: true,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels', 'phase-2-combinations', 'phase-4-sentences'],
  },
  {
    id: 'image-sound',
    name: { es: 'Imagen y Sonido', en: 'Image & Sound' },
    description: {
      es: 'Ve la imagen, escucha la palabra, identifica el sonido',
      en: 'See the image, hear the word, identify the sound',
    },
    icon: '🖼️',
    mode: 'quiz',
    minAge: 4,
    estimatedMinutes: 4,
    requiredAssets: ['tts', 'image'],
    inputMethods: ['tap'],
    implemented: false,
    choiceCount: 3,
    autoPlayAudio: true,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels', 'phase-2-combinations'],
  },
  {
    id: 'blending',
    name: { es: 'Combina Letras', en: 'Blend Letters' },
    description: {
      es: 'Arrastra las letras para formar palabras',
      en: 'Drag the letters together to form words',
    },
    icon: '🧩',
    mode: 'game',
    minAge: 5,
    estimatedMinutes: 5,
    requiredAssets: ['tts', 'image'],
    inputMethods: ['drag'],
    implemented: false,
    choiceCount: 0,
    autoPlayAudio: false,
    applicablePhases: ['phase-0-letters', 'phase-1-long-vowels'],
  },
];

/**
 * Get an exercise type by ID
 * @param {ExerciseTypeId} id
 * @returns {ExerciseType | undefined}
 */
export function getExerciseType(id) {
  return EXERCISE_TYPES.find((type) => type.id === id);
}

/**
 * Get all implemented exercise types
 * @returns {ExerciseType[]}
 */
export function getImplementedExercises() {
  return EXERCISE_TYPES.filter((type) => type.implemented);
}

/**
 * Get exercise types available for a given phase
 * @param {ExercisePhase} phase
 * @returns {ExerciseType[]}
 */
export function getExercisesForPhase(phase) {
  return EXERCISE_TYPES.filter((type) => type.applicablePhases.includes(phase));
}

/**
 * Get exercise types suitable for a given age
 * @param {number} age
 * @returns {ExerciseType[]}
 */
export function getExercisesForAge(age) {
  return EXERCISE_TYPES.filter((type) => age >= type.minAge);
}

/**
 * Get exercise types that can work with available assets
 * @param {string[]} availableAssets - Array of available asset types
 * @returns {ExerciseType[]}
 */
export function getExercisesWithAssets(availableAssets) {
  return EXERCISE_TYPES.filter((type) =>
    type.requiredAssets.every((asset) => availableAssets.includes(asset)),
  );
}

/**
 * Validate an ExerciseType object
 * @param {ExerciseType} exerciseType
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateExerciseType(exerciseType) {
  const errors = [];

  if (!exerciseType.id || typeof exerciseType.id !== 'string') {
    errors.push('id is required and must be a string');
  }
  if (!exerciseType.name || typeof exerciseType.name !== 'object') {
    errors.push('name is required with es/en translations');
  }
  if (!['practice', 'quiz', 'game'].includes(exerciseType.mode)) {
    errors.push('mode must be "practice", "quiz", or "game"');
  }
  if (typeof exerciseType.minAge !== 'number' || exerciseType.minAge < 0) {
    errors.push('minAge must be a non-negative number');
  }
  if (!Array.isArray(exerciseType.requiredAssets)) {
    errors.push('requiredAssets must be an array');
  }
  if (!Array.isArray(exerciseType.inputMethods)) {
    errors.push('inputMethods must be an array');
  }
  if (!Array.isArray(exerciseType.applicablePhases)) {
    errors.push('applicablePhases must be an array');
  }

  return { valid: errors.length === 0, errors };
}
