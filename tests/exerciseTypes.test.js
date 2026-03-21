import { describe, it, expect } from 'vitest';
import {
  EXERCISE_TYPES,
  getExerciseType,
  getImplementedExercises,
  getExercisesForPhase,
  getExercisesForAge,
  getExercisesWithAssets,
  validateExerciseType,
} from '../src/data/exerciseTypes.js';

describe('EXERCISE_TYPES', () => {
  it('should define at least 6 exercise types', () => {
    expect(EXERCISE_TYPES.length).toBeGreaterThanOrEqual(6);
  });

  it('should have unique IDs', () => {
    const ids = EXERCISE_TYPES.map((type) => type.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should all have bilingual names', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(typeof type.name.es).toBe('string');
      expect(typeof type.name.en).toBe('string');
      expect(type.name.es.length).toBeGreaterThan(0);
      expect(type.name.en.length).toBeGreaterThan(0);
    });
  });

  it('should all have bilingual descriptions', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(typeof type.description.es).toBe('string');
      expect(typeof type.description.en).toBe('string');
    });
  });

  it('should all have valid mode values', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(['practice', 'quiz', 'game']).toContain(type.mode);
    });
  });

  it('should all have non-empty requiredAssets arrays', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(Array.isArray(type.requiredAssets)).toBe(true);
      expect(type.requiredAssets.length).toBeGreaterThan(0);
    });
  });

  it('should all have non-empty inputMethods arrays', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(Array.isArray(type.inputMethods)).toBe(true);
      expect(type.inputMethods.length).toBeGreaterThan(0);
    });
  });

  it('should all have non-empty applicablePhases arrays', () => {
    EXERCISE_TYPES.forEach((type) => {
      expect(Array.isArray(type.applicablePhases)).toBe(true);
      expect(type.applicablePhases.length).toBeGreaterThan(0);
    });
  });

  it('should include flipcard and quiz as implemented', () => {
    const flipcard = /** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (EXERCISE_TYPES.find((t) => t.id === 'flipcard'));
    const quiz = /** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (EXERCISE_TYPES.find((t) => t.id === 'quiz'));
    expect(flipcard.implemented).toBe(true);
    expect(quiz.implemented).toBe(true);
  });

  it('should have component names for implemented types', () => {
    EXERCISE_TYPES.filter((t) => t.implemented).forEach((type) => {
      expect(type.component).toBeDefined();
      expect(typeof type.component).toBe('string');
    });
  });

  it('should pass validation for all exercise types', () => {
    EXERCISE_TYPES.forEach((type) => {
      const result = validateExerciseType(type);
      expect(result.valid).toBe(true);
    });
  });
});

describe('getExerciseType', () => {
  it('should find flipcard by ID', () => {
    const result = getExerciseType('flipcard');
    expect(result).toBeDefined();
    expect(/** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (result).id).toBe('flipcard');
    expect(/** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (result).component).toBe('FlipCard');
  });

  it('should find quiz by ID', () => {
    const result = getExerciseType('quiz');
    expect(result).toBeDefined();
    expect(/** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (result).id).toBe('quiz');
  });

  it('should find listen-choose by ID', () => {
    const result = getExerciseType('listen-choose');
    expect(result).toBeDefined();
    expect(/** @type {import('../src/data/exerciseTypes.js').ExerciseType} */ (result).id).toBe('listen-choose');
  });

  it('should return undefined for unknown ID', () => {
    expect(getExerciseType(/** @type {any} */ ('nonexistent'))).toBeUndefined();
  });
});

describe('getImplementedExercises', () => {
  it('should return only implemented exercises', () => {
    const implemented = getImplementedExercises();
    implemented.forEach((type) => {
      expect(type.implemented).toBe(true);
    });
  });

  it('should include flipcard and quiz', () => {
    const ids = getImplementedExercises().map((t) => t.id);
    expect(ids).toContain('flipcard');
    expect(ids).toContain('quiz');
  });

  it('should not include unimplemented exercises', () => {
    const implemented = getImplementedExercises();
    const unimplemented = EXERCISE_TYPES.filter((t) => !t.implemented);
    unimplemented.forEach((type) => {
      expect(implemented.find((t) => t.id === type.id)).toBeUndefined();
    });
  });
});

describe('getExercisesForPhase', () => {
  it('should return exercises for phase-0-letters', () => {
    const phase0 = getExercisesForPhase('phase-0-letters');
    expect(phase0.length).toBeGreaterThan(0);
    phase0.forEach((type) => {
      expect(type.applicablePhases).toContain('phase-0-letters');
    });
  });

  it('should return exercises for phase-1-long-vowels', () => {
    const phase1 = getExercisesForPhase('phase-1-long-vowels');
    expect(phase1.length).toBeGreaterThan(0);
    phase1.forEach((type) => {
      expect(type.applicablePhases).toContain('phase-1-long-vowels');
    });
  });

  it('should return empty for unknown phase', () => {
    expect(getExercisesForPhase(/** @type {any} */ ('phase-99'))).toHaveLength(0);
  });

  it('should include flipcard and quiz for phase-1', () => {
    const phase1Ids = getExercisesForPhase('phase-1-long-vowels').map((t) => t.id);
    expect(phase1Ids).toContain('flipcard');
    expect(phase1Ids).toContain('quiz');
  });
});

describe('getExercisesForAge', () => {
  it('should return exercises for age 5', () => {
    const age5 = getExercisesForAge(5);
    expect(age5.length).toBe(EXERCISE_TYPES.length);
  });

  it('should return exercises for age 4', () => {
    const age4 = getExercisesForAge(4);
    age4.forEach((type) => {
      expect(type.minAge).toBeLessThanOrEqual(4);
    });
  });

  it('should return fewer exercises for age 3', () => {
    const age3 = getExercisesForAge(3);
    expect(age3.length).toBe(0);
  });
});

describe('getExercisesWithAssets', () => {
  it('should return exercises that only need tts when only tts available', () => {
    const ttsOnly = getExercisesWithAssets(['tts']);
    ttsOnly.forEach((type) => {
      expect(type.requiredAssets.every((a) => a === 'tts')).toBe(true);
    });
  });

  it('should return more exercises when images are also available', () => {
    const ttsOnly = getExercisesWithAssets(['tts']);
    const ttsAndImage = getExercisesWithAssets(['tts', 'image']);
    expect(ttsAndImage.length).toBeGreaterThanOrEqual(ttsOnly.length);
  });

  it('should return all exercises when all assets available', () => {
    const all = getExercisesWithAssets(['tts', 'image', 'audio', 'microphone']);
    expect(all.length).toBe(EXERCISE_TYPES.length);
  });

  it('should return empty when no assets available', () => {
    expect(getExercisesWithAssets([])).toHaveLength(0);
  });
});

describe('validateExerciseType', () => {
  it('should validate a correct exercise type', () => {
    const result = validateExerciseType(EXERCISE_TYPES[0]);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should reject exercise type with missing id', () => {
    const result = validateExerciseType(/** @type {any} */ ({
      id: '',
      name: { es: 'test', en: 'test' },
      mode: 'quiz',
      minAge: 4,
      requiredAssets: ['tts'],
      inputMethods: ['tap'],
      applicablePhases: ['phase-0-letters'],
    }));
    expect(result.valid).toBe(false);
  });

  it('should reject exercise type with invalid mode', () => {
    const result = validateExerciseType(/** @type {any} */ ({
      id: 'test',
      name: { es: 'test', en: 'test' },
      mode: 'invalid',
      minAge: 4,
      requiredAssets: ['tts'],
      inputMethods: ['tap'],
      applicablePhases: ['phase-0-letters'],
    }));
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('mode must be "practice", "quiz", or "game"');
  });

  it('should reject exercise type with negative minAge', () => {
    const result = validateExerciseType(/** @type {any} */ ({
      id: 'test',
      name: { es: 'test', en: 'test' },
      mode: 'quiz',
      minAge: -1,
      requiredAssets: ['tts'],
      inputMethods: ['tap'],
      applicablePhases: ['phase-0-letters'],
    }));
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('minAge must be a non-negative number');
  });
});
