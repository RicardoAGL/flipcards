import { describe, it, expect } from 'vitest';
import {
  SHORT_VOWELS,
  CONSONANTS,
  RARE_LETTERS,
  DIGRAPHS,
  ALPHABET_BY_KERN_ORDER,
  ALPHABET_ALPHABETICAL,
  VLL_KERNS,
  getLetterPhoneme,
  getLettersByCategory,
  getLettersByKern,
  getKernRange,
  validateLetterPhoneme,
} from '../src/data/alphabet.js';

describe('Alphabet Data', () => {
  describe('SHORT_VOWELS', () => {
    it('should contain exactly 5 short vowels', () => {
      expect(SHORT_VOWELS).toHaveLength(5);
    });

    it('should contain a, e, i, o, u', () => {
      const letters = SHORT_VOWELS.map((v) => v.letter);
      expect(letters).toEqual(['a', 'e', 'i', 'o', 'u']);
    });

    it('should all have category "vowel"', () => {
      SHORT_VOWELS.forEach((vowel) => {
        expect(vowel.category).toBe('vowel');
      });
    });

    it('should all have IPA notation', () => {
      SHORT_VOWELS.forEach((vowel) => {
        expect(vowel.ipa).toBeTruthy();
        expect(vowel.ipa.startsWith('[')).toBe(true);
      });
    });

    it('should all have at least 3 example words', () => {
      SHORT_VOWELS.forEach((vowel) => {
        expect(vowel.exampleWords.length).toBeGreaterThanOrEqual(3);
      });
    });
  });

  describe('CONSONANTS', () => {
    it('should contain at least 15 consonants', () => {
      expect(CONSONANTS.length).toBeGreaterThanOrEqual(15);
    });

    it('should all have category "consonant"', () => {
      CONSONANTS.forEach((c) => {
        expect(c.category).toBe('consonant');
      });
    });

    it('should have unique kern orders', () => {
      const orders = CONSONANTS.map((c) => c.kernOrder);
      expect(new Set(orders).size).toBe(orders.length);
    });

    it('should include common Dutch consonants', () => {
      const letters = CONSONANTS.map((c) => c.letter);
      expect(letters).toContain('m');
      expect(letters).toContain('r');
      expect(letters).toContain('s');
      expect(letters).toContain('p');
      expect(letters).toContain('n');
      expect(letters).toContain('t');
    });
  });

  describe('RARE_LETTERS', () => {
    it('should contain c, q, x, y', () => {
      const letters = RARE_LETTERS.map((l) => l.letter);
      expect(letters).toEqual(['c', 'q', 'x', 'y']);
    });

    it('should have higher kern orders than common letters', () => {
      const maxCommonOrder = Math.max(
        ...CONSONANTS.map((c) => c.kernOrder),
        ...SHORT_VOWELS.map((v) => v.kernOrder)
      );
      RARE_LETTERS.forEach((l) => {
        expect(l.kernOrder).toBeGreaterThan(maxCommonOrder);
      });
    });
  });

  describe('DIGRAPHS', () => {
    it('should contain ch, sch, ng', () => {
      const letters = DIGRAPHS.map((d) => d.letter);
      expect(letters).toContain('ch');
      expect(letters).toContain('sch');
      expect(letters).toContain('ng');
    });

    it('should have the highest kern orders', () => {
      const maxLetterOrder = Math.max(
        ...CONSONANTS.map((c) => c.kernOrder),
        ...SHORT_VOWELS.map((v) => v.kernOrder),
        ...RARE_LETTERS.map((l) => l.kernOrder)
      );
      DIGRAPHS.forEach((d) => {
        expect(d.kernOrder).toBeGreaterThan(maxLetterOrder);
      });
    });
  });

  describe('ALPHABET_BY_KERN_ORDER', () => {
    it('should contain all letters and digraphs', () => {
      const expectedLength =
        CONSONANTS.length + SHORT_VOWELS.length + RARE_LETTERS.length + DIGRAPHS.length;
      expect(ALPHABET_BY_KERN_ORDER).toHaveLength(expectedLength);
    });

    it('should be sorted by kern order', () => {
      for (let i = 1; i < ALPHABET_BY_KERN_ORDER.length; i++) {
        expect(ALPHABET_BY_KERN_ORDER[i].kernOrder).toBeGreaterThanOrEqual(
          ALPHABET_BY_KERN_ORDER[i - 1].kernOrder
        );
      }
    });

    it('should start with m (kern order 1)', () => {
      expect(ALPHABET_BY_KERN_ORDER[0].letter).toBe('m');
    });
  });

  describe('ALPHABET_ALPHABETICAL', () => {
    it('should not include digraphs', () => {
      const letters = ALPHABET_ALPHABETICAL.map((l) => l.letter);
      expect(letters).not.toContain('ch');
      expect(letters).not.toContain('sch');
      expect(letters).not.toContain('ng');
    });

    it('should be sorted alphabetically', () => {
      for (let i = 1; i < ALPHABET_ALPHABETICAL.length; i++) {
        expect(
          ALPHABET_ALPHABETICAL[i].letter.localeCompare(ALPHABET_ALPHABETICAL[i - 1].letter)
        ).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe('Example words', () => {
    it('should all have valid position values', () => {
      ALPHABET_BY_KERN_ORDER.forEach((entry) => {
        entry.exampleWords.forEach((word) => {
          expect(['start', 'middle', 'end']).toContain(word.position);
        });
      });
    });

    it('should all have bilingual translations', () => {
      ALPHABET_BY_KERN_ORDER.forEach((entry) => {
        entry.exampleWords.forEach((word) => {
          expect(word.translation).toBeDefined();
          expect(typeof word.translation.es).toBe('string');
          expect(typeof word.translation.en).toBe('string');
        });
      });
    });
  });
});

describe('getLetterPhoneme', () => {
  it('should find a letter by lowercase', () => {
    const result = /** @type {import('../src/data/alphabet.js').LetterPhoneme} */ (getLetterPhoneme('m'));
    expect(result).toBeDefined();
    expect(result.letter).toBe('m');
    expect(result.ipa).toBe('[m]');
  });

  it('should find a letter case-insensitively', () => {
    const result = /** @type {import('../src/data/alphabet.js').LetterPhoneme} */ (getLetterPhoneme('M'));
    expect(result).toBeDefined();
    expect(result.letter).toBe('m');
  });

  it('should find digraphs', () => {
    const result = /** @type {import('../src/data/alphabet.js').LetterPhoneme} */ (getLetterPhoneme('ch'));
    expect(result).toBeDefined();
    expect(result.letter).toBe('ch');
  });

  it('should return undefined for unknown letters', () => {
    expect(getLetterPhoneme('ñ')).toBeUndefined();
  });

  it('should find vowels', () => {
    const result = /** @type {import('../src/data/alphabet.js').LetterPhoneme} */ (getLetterPhoneme('a'));
    expect(result).toBeDefined();
    expect(result.category).toBe('vowel');
  });
});

describe('getLettersByCategory', () => {
  it('should return only vowels when category is "vowel"', () => {
    const vowels = getLettersByCategory('vowel');
    expect(vowels.length).toBe(5);
    vowels.forEach((v) => {
      expect(v.category).toBe('vowel');
    });
  });

  it('should return only consonants when category is "consonant"', () => {
    const consonants = getLettersByCategory('consonant');
    consonants.forEach((c) => {
      expect(c.category).toBe('consonant');
    });
    expect(consonants.length).toBeGreaterThan(15);
  });
});

describe('getKernRange', () => {
  it('should return letters within the specified kern range', () => {
    const firstFive = getKernRange(1, 5);
    expect(firstFive.length).toBeGreaterThanOrEqual(5);
    firstFive.forEach((entry) => {
      expect(entry.kernOrder).toBeGreaterThanOrEqual(1);
      expect(entry.kernOrder).toBeLessThanOrEqual(5);
    });
  });

  it('should return empty array for invalid range', () => {
    expect(getKernRange(100, 200)).toHaveLength(0);
  });

  it('should include both consonants and vowels in mixed ranges', () => {
    const range = getKernRange(1, 10);
    const categories = new Set(range.map((e) => e.category));
    expect(categories.has('consonant')).toBe(true);
    expect(categories.has('vowel')).toBe(true);
  });
});

describe('validateLetterPhoneme', () => {
  it('should validate a correct phoneme entry', () => {
    const result = validateLetterPhoneme(SHORT_VOWELS[0]);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should validate all SHORT_VOWELS entries', () => {
    SHORT_VOWELS.forEach((vowel) => {
      const result = validateLetterPhoneme(vowel);
      expect(result.valid).toBe(true);
    });
  });

  it('should validate all CONSONANTS entries', () => {
    CONSONANTS.forEach((consonant) => {
      const result = validateLetterPhoneme(consonant);
      expect(result.valid).toBe(true);
    });
  });

  it('should validate all DIGRAPHS entries', () => {
    DIGRAPHS.forEach((digraph) => {
      const result = validateLetterPhoneme(digraph);
      expect(result.valid).toBe(true);
    });
  });

  it('should reject a phoneme with missing letter', () => {
    const result = validateLetterPhoneme({
      letter: '',
      phoneme: 'a',
      ipa: '[a]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'vowel',
      kernOrder: 1,
      kern: 'start',
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('letter is required and must be a string');
  });

  it('should reject a phoneme with invalid category', () => {
    const result = validateLetterPhoneme({
      letter: 'z',
      phoneme: 'z',
      ipa: '[z]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'unknown',
      kernOrder: 1,
      kern: 'start',
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('category must be "consonant", "vowel", or "digraph"');
  });

  it('should accept "digraph" as a valid category', () => {
    const result = validateLetterPhoneme({
      letter: 'ch',
      phoneme: 'ch',
      ipa: '[x]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'digraph',
      kernOrder: 27,
      kern: '7',
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(true);
  });

  it('should reject a phoneme with empty example words', () => {
    const result = validateLetterPhoneme({
      letter: 'z',
      phoneme: 'z',
      ipa: '[z]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'consonant',
      kernOrder: 1,
      kern: 'start',
      exampleWords: [],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('exampleWords must be a non-empty array');
  });

  it('should reject a phoneme with negative kern order', () => {
    const result = validateLetterPhoneme({
      letter: 'z',
      phoneme: 'z',
      ipa: '[z]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'consonant',
      kernOrder: -1,
      kern: '3',
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('kernOrder must be a positive number');
  });

  it('should reject a phoneme with invalid kern', () => {
    const result = validateLetterPhoneme({
      letter: 'z',
      phoneme: 'z',
      ipa: '[z]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'consonant',
      kernOrder: 1,
      kern: 'invalid',
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(false);
  });

  it('should reject a phoneme with missing kern', () => {
    // @ts-ignore -- intentionally testing missing required field
    const result = validateLetterPhoneme({
      letter: 'z',
      phoneme: 'z',
      ipa: '[z]',
      descriptionES: 'test',
      descriptionEN: 'test',
      category: 'consonant',
      kernOrder: 1,
      exampleWords: [{ word: 'test', position: 'start', translation: { es: 't', en: 't' } }],
    });
    expect(result.valid).toBe(false);
  });
});

describe('VLL_KERNS', () => {
  it('should define 7 kern groups (start + 1-6)', () => {
    expect(Object.keys(VLL_KERNS)).toHaveLength(7);
  });

  it('should have kern start with i, k, m, s', () => {
    expect(VLL_KERNS.start.letters).toEqual(['i', 'k', 'm', 's']);
  });

  it('should have kern 1 in October', () => {
    expect(VLL_KERNS[1].month).toBe('October');
  });

  it('should have each kern contain a non-empty letters array', () => {
    Object.values(VLL_KERNS).forEach((kern) => {
      expect(kern.letters.length).toBeGreaterThan(0);
      expect(kern.month).toBeTruthy();
    });
  });
});

describe('getLettersByKern', () => {
  it('should return 4 letters for kern start (i, k, m, s)', () => {
    const startLetters = getLettersByKern('start');
    expect(startLetters.length).toBe(4);
    const letters = startLetters.map((l) => l.letter).sort();
    expect(letters).toEqual(['i', 'k', 'm', 's']);
  });

  it('should return letters from kern 3 including digraphs', () => {
    const kern3 = getLettersByKern('3');
    const letters = kern3.map((l) => l.letter);
    expect(letters).toContain('d');
    expect(letters).toContain('h');
    expect(letters).toContain('z');
  });

  it('should return empty array for unknown kern', () => {
    expect(getLettersByKern('99')).toHaveLength(0);
  });

  it('should include all letters across all kern groups', () => {
    const allKerns = ['start', '1', '2', '3', '4', '5', '6', '7'];
    const allLetters = allKerns.flatMap((k) => getLettersByKern(k));
    expect(allLetters.length).toBe(ALPHABET_BY_KERN_ORDER.length);
  });
});

describe('kern property on all entries', () => {
  it('every entry should have a valid kern property', () => {
    const validKerns = ['start', '1', '2', '3', '4', '5', '6', '7'];
    ALPHABET_BY_KERN_ORDER.forEach((entry) => {
      expect(validKerns).toContain(entry.kern);
    });
  });

  it('digraphs should have category "digraph"', () => {
    DIGRAPHS.forEach((d) => {
      expect(d.category).toBe('digraph');
    });
  });
});
