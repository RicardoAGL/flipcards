/**
 * Dutch Alphabet Phoneme Data
 *
 * @fileoverview Defines the Dutch alphabet as phonemes (sounds, not letter names)
 * following the methodology used in Dutch elementary schools (groep 3, VLL).
 * Each letter includes its phoneme, IPA, example words, and descriptions.
 *
 * Ordering follows the "kern" system used in methods like "Veilig Leren Lezen":
 * high-frequency, easy-to-articulate letters first, building toward blending.
 */

/**
 * @typedef {Object} ExampleWord
 * @property {string} word - The Dutch word
 * @property {string} position - Where the target letter appears: 'start' | 'middle' | 'end'
 * @property {import('./schema.js').Translation} translation
 */

/**
 * VLL Kern groups — maps kern name to approx. school month and letters introduced.
 * Based on "Veilig Leren Lezen" (kim-versie) methodology.
 * @type {Readonly<Record<string, { month: string, letters: string[] }>>}
 */
export const VLL_KERNS = Object.freeze({
  start: { month: 'September', letters: ['i', 'k', 'm', 's'] },
  1: { month: 'October', letters: ['p', 'aa', 'r', 'e', 'v', 'n'] },
  2: { month: 'November', letters: ['t', 'ee', 'b', 'oo'] },
  3: { month: 'December', letters: ['d', 'oe', 'z', 'ij', 'h'] },
  4: { month: 'January-February', letters: ['w', 'o', 'a', 'u', 'j', 'eu', 'ie'] },
  5: { month: 'February-March', letters: ['l', 'ou', 'uu', 'g', 'au', 'ui'] },
  6: { month: 'March-April', letters: ['f', 'ei'] },
});

/**
 * @typedef {Object} LetterPhoneme
 * @property {string} letter - The letter (lowercase)
 * @property {string} phoneme - How the letter sounds (not its name)
 * @property {string} ipa - IPA notation for the phoneme
 * @property {string} descriptionES - Spanish pronunciation description
 * @property {string} descriptionEN - English pronunciation description
 * @property {string} category - 'consonant' | 'vowel' | 'digraph'
 * @property {number} kernOrder - Introduction order (1 = first taught, based on Dutch school methods)
 * @property {string} kern - VLL kern group: 'start' | '1' | '2' | '3' | '4' | '5' | '6' | '7'
 * @property {ExampleWord[]} exampleWords - Words demonstrating this letter/sound
 * @property {string} [imageHint] - Suggested image for visual association
 */

/**
 * Dutch short vowel phonemes (Phase 0 - individual letter sounds)
 * Short vowels are taught before long vowels in Dutch schools.
 * @type {LetterPhoneme[]}
 */
export const SHORT_VOWELS = [
  {
    letter: 'a',
    phoneme: 'a',
    ipa: '[ɑ]',
    descriptionES: 'Como la "a" en "gato", pero un poco mas cerrada',
    descriptionEN: 'Like "a" in "cat"',
    category: 'vowel',
    kernOrder: 3,
    kern: '4',
    exampleWords: [
      { word: 'ap', position: 'start', translation: { es: 'mono', en: 'monkey' } },
      { word: 'kat', position: 'middle', translation: { es: 'gato', en: 'cat' } },
      { word: 'bal', position: 'middle', translation: { es: 'pelota', en: 'ball' } },
      { word: 'tas', position: 'middle', translation: { es: 'bolsa', en: 'bag' } },
      { word: 'pan', position: 'middle', translation: { es: 'sarten', en: 'pan' } },
    ],
    imageHint: 'monkey (aap)',
  },
  {
    letter: 'e',
    phoneme: 'e',
    ipa: '[ɛ]',
    descriptionES: 'Como la "e" en "perro"',
    descriptionEN: 'Like "e" in "pet"',
    category: 'vowel',
    kernOrder: 5,
    kern: '1',
    exampleWords: [
      { word: 'een', position: 'start', translation: { es: 'uno', en: 'one' } },
      { word: 'bed', position: 'middle', translation: { es: 'cama', en: 'bed' } },
      { word: 'zes', position: 'middle', translation: { es: 'seis', en: 'six' } },
      { word: 'pen', position: 'middle', translation: { es: 'boligrafo', en: 'pen' } },
      { word: 'net', position: 'middle', translation: { es: 'red', en: 'net' } },
    ],
    imageHint: 'bed',
  },
  {
    letter: 'i',
    phoneme: 'i',
    ipa: '[ɪ]',
    descriptionES: 'Como la "i" en "silla", corta',
    descriptionEN: 'Like "i" in "sit"',
    category: 'vowel',
    kernOrder: 7,
    kern: 'start',
    exampleWords: [
      { word: 'ik', position: 'start', translation: { es: 'yo', en: 'I' } },
      { word: 'vis', position: 'middle', translation: { es: 'pez', en: 'fish' } },
      { word: 'pit', position: 'middle', translation: { es: 'hueso (fruta)', en: 'pit/seed' } },
      { word: 'kin', position: 'middle', translation: { es: 'barbilla', en: 'chin' } },
      { word: 'rit', position: 'middle', translation: { es: 'paseo', en: 'ride' } },
    ],
    imageHint: 'fish (vis)',
  },
  {
    letter: 'o',
    phoneme: 'o',
    ipa: '[ɔ]',
    descriptionES: 'Como la "o" en "sol", corta',
    descriptionEN: 'Like "o" in "hot"',
    category: 'vowel',
    kernOrder: 9,
    kern: '4',
    exampleWords: [
      { word: 'op', position: 'start', translation: { es: 'en/sobre', en: 'on' } },
      { word: 'bos', position: 'middle', translation: { es: 'bosque', en: 'forest' } },
      { word: 'pot', position: 'middle', translation: { es: 'olla', en: 'pot' } },
      { word: 'rok', position: 'middle', translation: { es: 'falda', en: 'skirt' } },
      { word: 'zon', position: 'middle', translation: { es: 'sol', en: 'sun' } },
    ],
    imageHint: 'sun (zon)',
  },
  {
    letter: 'u',
    phoneme: 'u',
    ipa: '[ʏ]',
    descriptionES: 'Como la "u" en "bus", corta y cerrada',
    descriptionEN: 'Like "u" in "put" but shorter',
    category: 'vowel',
    kernOrder: 11,
    kern: '4',
    exampleWords: [
      { word: 'bus', position: 'middle', translation: { es: 'autobus', en: 'bus' } },
      { word: 'mus', position: 'middle', translation: { es: 'gorrion', en: 'sparrow' } },
      { word: 'kus', position: 'middle', translation: { es: 'beso', en: 'kiss' } },
      { word: 'nul', position: 'middle', translation: { es: 'cero', en: 'zero' } },
      { word: 'stuk', position: 'middle', translation: { es: 'pieza/roto', en: 'piece/broken' } },
    ],
    imageHint: 'bus',
  },
];

/**
 * Dutch consonant phonemes (Phase 0 - individual letter sounds)
 * Ordered by kern introduction sequence (frequency + articulatory ease).
 * @type {LetterPhoneme[]}
 */
export const CONSONANTS = [
  {
    letter: 'm',
    phoneme: 'mmm',
    ipa: '[m]',
    descriptionES: 'Como la "m" en "mama"',
    descriptionEN: 'Like "m" in "mom"',
    category: 'consonant',
    kernOrder: 1,
    kern: 'start',
    exampleWords: [
      { word: 'maan', position: 'start', translation: { es: 'luna', en: 'moon' } },
      { word: 'muis', position: 'start', translation: { es: 'raton', en: 'mouse' } },
      { word: 'boom', position: 'end', translation: { es: 'arbol', en: 'tree' } },
      { word: 'lam', position: 'end', translation: { es: 'cordero', en: 'lamb' } },
    ],
    imageHint: 'moon (maan)',
  },
  {
    letter: 'r',
    phoneme: 'rrr',
    ipa: '[r]',
    descriptionES: 'Similar a la "r" en espanol',
    descriptionEN: 'Rolled or trilled "r"',
    category: 'consonant',
    kernOrder: 2,
    kern: '1',
    exampleWords: [
      { word: 'roos', position: 'start', translation: { es: 'rosa', en: 'rose' } },
      { word: 'raam', position: 'start', translation: { es: 'ventana', en: 'window' } },
      { word: 'beer', position: 'end', translation: { es: 'oso', en: 'bear' } },
      { word: 'deur', position: 'end', translation: { es: 'puerta', en: 'door' } },
    ],
    imageHint: 'rose (roos)',
  },
  {
    letter: 's',
    phoneme: 'sss',
    ipa: '[s]',
    descriptionES: 'Como la "s" en "sol"',
    descriptionEN: 'Like "s" in "sun"',
    category: 'consonant',
    kernOrder: 4,
    kern: 'start',
    exampleWords: [
      { word: 'sok', position: 'start', translation: { es: 'calcetin', en: 'sock' } },
      { word: 'slak', position: 'start', translation: { es: 'caracol', en: 'snail' } },
      { word: 'vis', position: 'end', translation: { es: 'pez', en: 'fish' } },
      { word: 'huis', position: 'end', translation: { es: 'casa', en: 'house' } },
    ],
    imageHint: 'sock (sok)',
  },
  {
    letter: 'p',
    phoneme: 'p',
    ipa: '[p]',
    descriptionES: 'Como la "p" en "papa"',
    descriptionEN: 'Like "p" in "pop"',
    category: 'consonant',
    kernOrder: 6,
    kern: '1',
    exampleWords: [
      { word: 'pop', position: 'start', translation: { es: 'muneca', en: 'doll' } },
      { word: 'pet', position: 'start', translation: { es: 'gorra', en: 'cap' } },
      { word: 'sap', position: 'end', translation: { es: 'jugo', en: 'juice' } },
      { word: 'kop', position: 'end', translation: { es: 'taza', en: 'cup' } },
    ],
    imageHint: 'doll (pop)',
  },
  {
    letter: 'n',
    phoneme: 'nnn',
    ipa: '[n]',
    descriptionES: 'Como la "n" en "nada"',
    descriptionEN: 'Like "n" in "no"',
    category: 'consonant',
    kernOrder: 8,
    kern: '1',
    exampleWords: [
      { word: 'neus', position: 'start', translation: { es: 'nariz', en: 'nose' } },
      { word: 'noot', position: 'start', translation: { es: 'nuez', en: 'nut' } },
      { word: 'pan', position: 'end', translation: { es: 'sarten', en: 'pan' } },
      { word: 'zon', position: 'end', translation: { es: 'sol', en: 'sun' } },
    ],
    imageHint: 'nose (neus)',
  },
  {
    letter: 't',
    phoneme: 't',
    ipa: '[t]',
    descriptionES: 'Como la "t" en "taza"',
    descriptionEN: 'Like "t" in "top"',
    category: 'consonant',
    kernOrder: 10,
    kern: '2',
    exampleWords: [
      { word: 'tien', position: 'start', translation: { es: 'diez', en: 'ten' } },
      { word: 'tas', position: 'start', translation: { es: 'bolsa', en: 'bag' } },
      { word: 'kat', position: 'end', translation: { es: 'gato', en: 'cat' } },
      { word: 'pot', position: 'end', translation: { es: 'olla', en: 'pot' } },
    ],
    imageHint: 'bag (tas)',
  },
  {
    letter: 'l',
    phoneme: 'lll',
    ipa: '[l]',
    descriptionES: 'Como la "l" en "luna"',
    descriptionEN: 'Like "l" in "lamp"',
    category: 'consonant',
    kernOrder: 12,
    kern: '5',
    exampleWords: [
      { word: 'lam', position: 'start', translation: { es: 'cordero', en: 'lamb' } },
      { word: 'lip', position: 'start', translation: { es: 'labio', en: 'lip' } },
      { word: 'bal', position: 'end', translation: { es: 'pelota', en: 'ball' } },
      { word: 'mol', position: 'end', translation: { es: 'topo', en: 'mole' } },
    ],
    imageHint: 'lamb (lam)',
  },
  {
    letter: 'b',
    phoneme: 'b',
    ipa: '[b]',
    descriptionES: 'Como la "b" en "bola"',
    descriptionEN: 'Like "b" in "ball"',
    category: 'consonant',
    kernOrder: 13,
    kern: '2',
    exampleWords: [
      { word: 'bal', position: 'start', translation: { es: 'pelota', en: 'ball' } },
      { word: 'boom', position: 'start', translation: { es: 'arbol', en: 'tree' } },
      { word: 'bed', position: 'start', translation: { es: 'cama', en: 'bed' } },
    ],
    imageHint: 'ball (bal)',
  },
  {
    letter: 'd',
    phoneme: 'd',
    ipa: '[d]',
    descriptionES: 'Como la "d" en "dedo"',
    descriptionEN: 'Like "d" in "dog"',
    category: 'consonant',
    kernOrder: 14,
    kern: '3',
    exampleWords: [
      { word: 'dak', position: 'start', translation: { es: 'techo', en: 'roof' } },
      { word: 'dier', position: 'start', translation: { es: 'animal', en: 'animal' } },
      { word: 'bed', position: 'end', translation: { es: 'cama', en: 'bed' } },
    ],
    imageHint: 'roof (dak)',
  },
  {
    letter: 'k',
    phoneme: 'k',
    ipa: '[k]',
    descriptionES: 'Como la "k" en "kilo"',
    descriptionEN: 'Like "k" in "king"',
    category: 'consonant',
    kernOrder: 15,
    kern: 'start',
    exampleWords: [
      { word: 'kat', position: 'start', translation: { es: 'gato', en: 'cat' } },
      { word: 'kip', position: 'start', translation: { es: 'pollo', en: 'chicken' } },
      { word: 'rok', position: 'end', translation: { es: 'falda', en: 'skirt' } },
    ],
    imageHint: 'cat (kat)',
  },
  {
    letter: 'v',
    phoneme: 'vvv',
    ipa: '[v]',
    descriptionES: 'Como la "v" en ingles "very"',
    descriptionEN: 'Like "v" in "van"',
    category: 'consonant',
    kernOrder: 16,
    kern: '1',
    exampleWords: [
      { word: 'vis', position: 'start', translation: { es: 'pez', en: 'fish' } },
      { word: 'vos', position: 'start', translation: { es: 'zorro', en: 'fox' } },
      { word: 'vijf', position: 'start', translation: { es: 'cinco', en: 'five' } },
    ],
    imageHint: 'fish (vis)',
  },
  {
    letter: 'h',
    phoneme: 'h',
    ipa: '[ɦ]',
    descriptionES: 'Como una "j" suave, aspirada',
    descriptionEN: 'Like "h" in "hello"',
    category: 'consonant',
    kernOrder: 17,
    kern: '3',
    exampleWords: [
      { word: 'huis', position: 'start', translation: { es: 'casa', en: 'house' } },
      { word: 'hond', position: 'start', translation: { es: 'perro', en: 'dog' } },
      { word: 'ham', position: 'start', translation: { es: 'jamon', en: 'ham' } },
    ],
    imageHint: 'house (huis)',
  },
  {
    letter: 'w',
    phoneme: 'w',
    ipa: '[ʋ]',
    descriptionES: 'Entre "v" y "w" en ingles',
    descriptionEN: 'Between English "v" and "w"',
    category: 'consonant',
    kernOrder: 18,
    kern: '4',
    exampleWords: [
      { word: 'wit', position: 'start', translation: { es: 'blanco', en: 'white' } },
      { word: 'water', position: 'start', translation: { es: 'agua', en: 'water' } },
      { word: 'wolk', position: 'start', translation: { es: 'nube', en: 'cloud' } },
    ],
    imageHint: 'cloud (wolk)',
  },
  {
    letter: 'j',
    phoneme: 'j',
    ipa: '[j]',
    descriptionES: 'Como la "y" en "yo"',
    descriptionEN: 'Like "y" in "yes"',
    category: 'consonant',
    kernOrder: 19,
    kern: '4',
    exampleWords: [
      { word: 'jas', position: 'start', translation: { es: 'chaqueta', en: 'coat' } },
      { word: 'juf', position: 'start', translation: { es: 'maestra', en: 'teacher' } },
      { word: 'jaar', position: 'start', translation: { es: 'ano', en: 'year' } },
    ],
    imageHint: 'coat (jas)',
  },
  {
    letter: 'z',
    phoneme: 'zzz',
    ipa: '[z]',
    descriptionES: 'Como la "z" en ingles "zoo"',
    descriptionEN: 'Like "z" in "zoo"',
    category: 'consonant',
    kernOrder: 20,
    kern: '3',
    exampleWords: [
      { word: 'zon', position: 'start', translation: { es: 'sol', en: 'sun' } },
      { word: 'zee', position: 'start', translation: { es: 'mar', en: 'sea' } },
      { word: 'zes', position: 'start', translation: { es: 'seis', en: 'six' } },
    ],
    imageHint: 'sun (zon)',
  },
  {
    letter: 'g',
    phoneme: 'g',
    ipa: '[ɣ]',
    descriptionES: 'Sonido gutural, como la "g" en "jota" pero mas suave',
    descriptionEN: 'A throaty sound, no English equivalent',
    category: 'consonant',
    kernOrder: 21,
    kern: '5',
    exampleWords: [
      { word: 'gat', position: 'start', translation: { es: 'agujero', en: 'hole' } },
      { word: 'geel', position: 'start', translation: { es: 'amarillo', en: 'yellow' } },
      { word: 'gras', position: 'start', translation: { es: 'hierba', en: 'grass' } },
    ],
    imageHint: 'grass (gras)',
  },
  {
    letter: 'f',
    phoneme: 'fff',
    ipa: '[f]',
    descriptionES: 'Como la "f" en "foto"',
    descriptionEN: 'Like "f" in "fun"',
    category: 'consonant',
    kernOrder: 22,
    kern: '6',
    exampleWords: [
      { word: 'fiets', position: 'start', translation: { es: 'bicicleta', en: 'bicycle' } },
      { word: 'fee', position: 'start', translation: { es: 'hada', en: 'fairy' } },
      { word: 'suf', position: 'end', translation: { es: 'adormecido', en: 'drowsy' } },
    ],
    imageHint: 'bicycle (fiets)',
  },
];

/**
 * Less common letters in Dutch (introduced later)
 * @type {LetterPhoneme[]}
 */
export const RARE_LETTERS = [
  {
    letter: 'c',
    phoneme: 'k/s',
    ipa: '[k] or [s]',
    descriptionES: 'Como "k" antes de a/o/u, como "s" antes de e/i',
    descriptionEN: 'Like "k" before a/o/u, like "s" before e/i',
    category: 'consonant',
    kernOrder: 23,
    kern: '7',
    exampleWords: [
      { word: 'circus', position: 'start', translation: { es: 'circo', en: 'circus' } },
    ],
    imageHint: 'circus',
  },
  {
    letter: 'q',
    phoneme: 'k',
    ipa: '[k]',
    descriptionES: 'Como la "k", solo en palabras extranjeras',
    descriptionEN: 'Like "k", only in foreign words',
    category: 'consonant',
    kernOrder: 24,
    kern: '7',
    exampleWords: [
      { word: 'quiz', position: 'start', translation: { es: 'concurso', en: 'quiz' } },
    ],
    imageHint: 'quiz',
  },
  {
    letter: 'x',
    phoneme: 'ks',
    ipa: '[ks]',
    descriptionES: 'Como "ks"',
    descriptionEN: 'Like "ks" in "fox"',
    category: 'consonant',
    kernOrder: 25,
    kern: '7',
    exampleWords: [
      { word: 'taxi', position: 'middle', translation: { es: 'taxi', en: 'taxi' } },
    ],
    imageHint: 'taxi',
  },
  {
    letter: 'y',
    phoneme: 'i/j',
    ipa: '[i] or [j]',
    descriptionES: 'Como "i" o "j", solo en palabras extranjeras',
    descriptionEN: 'Like "ee" or "y", only in foreign words',
    category: 'consonant',
    kernOrder: 26,
    kern: '7',
    exampleWords: [
      { word: 'yoga', position: 'start', translation: { es: 'yoga', en: 'yoga' } },
    ],
    imageHint: 'yoga',
  },
];

/**
 * Common Dutch digraphs (introduced after individual letters)
 * @type {LetterPhoneme[]}
 */
export const DIGRAPHS = [
  {
    letter: 'ch',
    phoneme: 'ch',
    ipa: '[x]',
    descriptionES: 'Como la "j" espanola en "jamon"',
    descriptionEN: 'Like Scottish "ch" in "loch"',
    category: 'digraph',
    kernOrder: 27,
    kern: '7',
    exampleWords: [
      { word: 'chocola', position: 'start', translation: { es: 'chocolate', en: 'chocolate' } },
      { word: 'nacht', position: 'middle', translation: { es: 'noche', en: 'night' } },
      { word: 'lach', position: 'end', translation: { es: 'risa', en: 'laugh' } },
    ],
    imageHint: 'chocolate',
  },
  {
    letter: 'sch',
    phoneme: 'sch',
    ipa: '[sx]',
    descriptionES: 'Combinacion de "s" + "ch"',
    descriptionEN: 'Combination of "s" + "ch"',
    category: 'digraph',
    kernOrder: 28,
    kern: '7',
    exampleWords: [
      { word: 'school', position: 'start', translation: { es: 'escuela', en: 'school' } },
      { word: 'schoen', position: 'start', translation: { es: 'zapato', en: 'shoe' } },
      { word: 'schaar', position: 'start', translation: { es: 'tijeras', en: 'scissors' } },
    ],
    imageHint: 'school',
  },
  {
    letter: 'ng',
    phoneme: 'ng',
    ipa: '[ŋ]',
    descriptionES: 'Como la "ng" en ingles "sing"',
    descriptionEN: 'Like "ng" in "sing"',
    category: 'digraph',
    kernOrder: 29,
    kern: '7',
    exampleWords: [
      { word: 'ring', position: 'end', translation: { es: 'anillo', en: 'ring' } },
      { word: 'lang', position: 'end', translation: { es: 'largo', en: 'long' } },
      { word: 'slang', position: 'end', translation: { es: 'serpiente', en: 'snake' } },
    ],
    imageHint: 'ring',
  },
];

/**
 * All alphabet entries sorted by kern order (teaching sequence)
 * @type {LetterPhoneme[]}
 */
export const ALPHABET_BY_KERN_ORDER = [
  ...CONSONANTS,
  ...SHORT_VOWELS,
  ...RARE_LETTERS,
  ...DIGRAPHS,
].sort((a, b) => a.kernOrder - b.kernOrder);

/**
 * All individual letters (no digraphs) sorted alphabetically
 * @type {LetterPhoneme[]}
 */
export const ALPHABET_ALPHABETICAL = [
  ...CONSONANTS,
  ...SHORT_VOWELS,
  ...RARE_LETTERS,
].sort((a, b) => a.letter.localeCompare(b.letter));

/**
 * Lookup a letter phoneme by letter string
 * @param {string} letter - The letter to look up (lowercase)
 * @returns {LetterPhoneme | undefined}
 */
export function getLetterPhoneme(letter) {
  const lower = letter.toLowerCase();
  return ALPHABET_BY_KERN_ORDER.find((entry) => entry.letter === lower);
}

/**
 * Get all letters in a specific category
 * @param {'consonant' | 'vowel' | 'digraph'} category
 * @returns {LetterPhoneme[]}
 */
export function getLettersByCategory(category) {
  return ALPHABET_BY_KERN_ORDER.filter((entry) => entry.category === category);
}

/**
 * Get all letters/sounds in a specific VLL kern group
 * @param {string} kern - Kern group: 'start', '1', '2', '3', '4', '5', '6', '7'
 * @returns {LetterPhoneme[]}
 */
export function getLettersByKern(kern) {
  return ALPHABET_BY_KERN_ORDER.filter((entry) => entry.kern === kern);
}

/**
 * Get the teaching sequence for a specific kern range
 * @param {number} fromKern - Start kern order (inclusive)
 * @param {number} toKern - End kern order (inclusive)
 * @returns {LetterPhoneme[]}
 */
export function getKernRange(fromKern, toKern) {
  return ALPHABET_BY_KERN_ORDER.filter(
    (entry) => entry.kernOrder >= fromKern && entry.kernOrder <= toKern,
  );
}

/**
 * Validate a LetterPhoneme object
 * @param {LetterPhoneme} phoneme
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateLetterPhoneme(phoneme) {
  const errors = [];

  if (!phoneme.letter || typeof phoneme.letter !== 'string') {
    errors.push('letter is required and must be a string');
  }
  if (!phoneme.phoneme || typeof phoneme.phoneme !== 'string') {
    errors.push('phoneme is required and must be a string');
  }
  if (!phoneme.ipa || typeof phoneme.ipa !== 'string') {
    errors.push('ipa is required and must be a string');
  }
  if (!phoneme.descriptionES || typeof phoneme.descriptionES !== 'string') {
    errors.push('descriptionES is required and must be a string');
  }
  if (!phoneme.descriptionEN || typeof phoneme.descriptionEN !== 'string') {
    errors.push('descriptionEN is required and must be a string');
  }
  if (!['consonant', 'vowel', 'digraph'].includes(phoneme.category)) {
    errors.push('category must be "consonant", "vowel", or "digraph"');
  }
  if (typeof phoneme.kernOrder !== 'number' || phoneme.kernOrder < 1) {
    errors.push('kernOrder must be a positive number');
  }
  const validKerns = ['start', '1', '2', '3', '4', '5', '6', '7'];
  if (!phoneme.kern || !validKerns.includes(phoneme.kern)) {
    errors.push('kern must be one of: ' + validKerns.join(', '));
  }
  if (!Array.isArray(phoneme.exampleWords) || phoneme.exampleWords.length === 0) {
    errors.push('exampleWords must be a non-empty array');
  }

  return { valid: errors.length === 0, errors };
}
