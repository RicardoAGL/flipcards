/**
 * TTS Utility Tests
 * Tests for text-to-speech voice selection and scoring
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createSpeechSynthesisMock } from './setup.js';

// Set up speech synthesis mock before imports
/** @type {any} */
let synthMock;

beforeEach(() => {
  synthMock = createSpeechSynthesisMock();
});

afterEach(() => {
  vi.restoreAllMocks();
});

// Import tested module — functions are stateless so safe to import once
import {
  scoreVoice,
  getDutchVoices,
  isDutchVoiceAvailable,
  isSpeechSynthesisSupported,
  getVoiceQuality,
} from '../src/lib/tts.js';

describe('TTS Utilities', () => {
  // ==========================================
  // scoreVoice
  // ==========================================
  describe('scoreVoice', () => {
    it('should score nl-NL higher than nl-BE', () => {
      const nlNL = /** @type {any} */ ({ lang: 'nl-NL', name: 'Voice', localService: true });
      const nlBE = /** @type {any} */ ({ lang: 'nl-BE', name: 'Voice', localService: true });

      expect(scoreVoice(nlNL)).toBeGreaterThan(scoreVoice(nlBE));
    });

    it('should score nl-BE higher than other nl variants', () => {
      const nlBE = /** @type {any} */ ({ lang: 'nl-BE', name: 'Voice', localService: true });
      const nlOther = /** @type {any} */ ({ lang: 'nl', name: 'Voice', localService: true });

      expect(scoreVoice(nlBE)).toBeGreaterThan(scoreVoice(nlOther));
    });

    it('should prefer cloud voices over local voices', () => {
      const cloud = /** @type {any} */ ({ lang: 'nl-NL', name: 'Voice', localService: false });
      const local = /** @type {any} */ ({ lang: 'nl-NL', name: 'Voice', localService: true });

      expect(scoreVoice(cloud)).toBeGreaterThan(scoreVoice(local));
    });

    it('should give bonus for named premium engines (Google, Microsoft, Apple)', () => {
      const google = /** @type {any} */ ({ lang: 'nl-NL', name: 'Google Dutch', localService: true });
      const generic = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch Voice', localService: true });

      expect(scoreVoice(google)).toBeGreaterThan(scoreVoice(generic));

      const microsoft = /** @type {any} */ ({ lang: 'nl-NL', name: 'Microsoft Anna', localService: true });
      expect(scoreVoice(microsoft)).toBeGreaterThan(scoreVoice(generic));

      const apple = /** @type {any} */ ({ lang: 'nl-NL', name: 'Apple Xander', localService: true });
      expect(scoreVoice(apple)).toBeGreaterThan(scoreVoice(generic));
    });

    it('should rank cloud nl-NL Google voice highest', () => {
      const best = /** @type {any} */ ({ lang: 'nl-NL', name: 'Google Dutch', localService: false });
      const good = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch Voice', localService: true });
      const ok = /** @type {any} */ ({ lang: 'nl-BE', name: 'Dutch Voice', localService: true });

      expect(scoreVoice(best)).toBeGreaterThan(scoreVoice(good));
      expect(scoreVoice(good)).toBeGreaterThan(scoreVoice(ok));
    });

    it('should penalize compact/embedded voices', () => {
      const compact = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch (compact)', localService: true });
      const embedded = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch Embedded', localService: true });
      const normal = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch Voice', localService: true });

      expect(scoreVoice(normal)).toBeGreaterThan(scoreVoice(compact));
      expect(scoreVoice(normal)).toBeGreaterThan(scoreVoice(embedded));
    });

    it('should give bonus for Amazon voices', () => {
      const amazon = /** @type {any} */ ({ lang: 'nl-NL', name: 'Amazon Lotte', localService: false });
      const generic = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch Voice', localService: false });

      expect(scoreVoice(amazon)).toBeGreaterThan(scoreVoice(generic));
    });

    it('should rank cloud Google nl-NL above local compact nl-NL', () => {
      const cloudGoogle = /** @type {any} */ ({ lang: 'nl-NL', name: 'Google Nederlands', localService: false });
      const localCompact = /** @type {any} */ ({ lang: 'nl-NL', name: 'Dutch (compact)', localService: true });

      expect(scoreVoice(cloudGoogle)).toBeGreaterThan(scoreVoice(localCompact));
    });

    it('should ensure nl-NL local generic outscores nl-BE cloud generic', () => {
      const nlNLLocal = /** @type {any} */ ({ lang: 'nl-NL', name: 'Voice', localService: true });
      const nlBECloud = /** @type {any} */ ({ lang: 'nl-BE', name: 'Voice', localService: false });

      expect(scoreVoice(nlNLLocal)).toBeGreaterThan(scoreVoice(nlBECloud));
    });
  });

  // ==========================================
  // getDutchVoices — Chrome-like scenario
  // ==========================================
  describe('getDutchVoices — Chrome-like voices', () => {
    it('should pick Google nl-NL cloud voice first among Chrome voices', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'en-US', name: 'Google US English', localService: false },
        { lang: 'nl-NL', name: 'Google Nederlands', localService: false },
        { lang: 'nl-NL', name: 'Dutch (compact)', localService: true },
        { lang: 'nl-BE', name: 'Google Vlaams', localService: false },
      ]);

      const voices = await getDutchVoices();

      expect(voices).toHaveLength(3);
      expect(voices[0].name).toBe('Google Nederlands');
      // nl-BE Google cloud should beat nl-NL local compact
      expect(voices[1].name).toBe('Google Vlaams');
      expect(voices[2].name).toBe('Dutch (compact)');
    });
  });

  // ==========================================
  // getDutchVoices — Safari-like scenario
  // ==========================================
  describe('getDutchVoices — Safari-like voices', () => {
    it('should prefer Apple nl-NL over Apple nl-BE and generic local', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'nl-NL', name: 'Apple Xander', localService: true },
        { lang: 'nl-NL', name: 'Dutch', localService: true },
        { lang: 'nl-BE', name: 'Apple Ellen', localService: true },
      ]);

      const voices = await getDutchVoices();

      expect(voices).toHaveLength(3);
      // Apple nl-NL (20+15=35) first
      expect(voices[0].name).toBe('Apple Xander');
      // Apple nl-BE (10+15=25) beats generic nl-NL (20)
      expect(voices[1].name).toBe('Apple Ellen');
      expect(voices[2].name).toBe('Dutch');
    });
  });

  // ==========================================
  // getDutchVoices — no Dutch voice available
  // ==========================================
  describe('getDutchVoices — no Dutch voice', () => {
    it('should return empty array when only non-Dutch voices exist', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'en-US', name: 'English', localService: true },
        { lang: 'de-DE', name: 'German', localService: true },
        { lang: 'fr-FR', name: 'French', localService: false },
      ]);

      const voices = await getDutchVoices();
      expect(voices).toEqual([]);
    });
  });

  // ==========================================
  // getDutchVoices — deterministic ordering
  // ==========================================
  describe('getDutchVoices — deterministic ordering', () => {
    it('should produce consistent order for same-score voices via name tiebreaker', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'nl-NL', name: 'Zara', localService: true },
        { lang: 'nl-NL', name: 'Anna', localService: true },
        { lang: 'nl-NL', name: 'Maria', localService: true },
      ]);

      const voices = await getDutchVoices();

      expect(voices).toHaveLength(3);
      // Alphabetical tiebreaker for same-score voices
      expect(voices[0].name).toBe('Anna');
      expect(voices[1].name).toBe('Maria');
      expect(voices[2].name).toBe('Zara');
    });
  });

  // ==========================================
  // getDutchVoices (original tests)
  // ==========================================
  describe('getDutchVoices', () => {
    it('should return Dutch voices sorted by score', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'en-US', name: 'English', localService: true },
        { lang: 'nl-BE', name: 'Belgian Dutch', localService: true },
        { lang: 'nl-NL', name: 'Dutch', localService: true },
        { lang: 'nl-NL', name: 'Google Dutch', localService: false },
      ]);

      const voices = await getDutchVoices();

      expect(voices).toHaveLength(3);
      // Cloud Google nl-NL should be first
      expect(voices[0].name).toBe('Google Dutch');
      // Local nl-NL should be second
      expect(voices[1].name).toBe('Dutch');
      // nl-BE should be last
      expect(voices[2].name).toBe('Belgian Dutch');
    });

    it('should filter out non-Dutch voices', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'en-US', name: 'English', localService: true },
        { lang: 'fr-FR', name: 'French', localService: true },
        { lang: 'nl-NL', name: 'Dutch', localService: true },
      ]);

      const voices = await getDutchVoices();

      expect(voices).toHaveLength(1);
      expect(voices[0].lang).toBe('nl-NL');
    });

    it('should resolve empty after timeout when no voices load', async () => {
      vi.useFakeTimers();

      // Empty initial voices, no onvoiceschanged ever fires
      synthMock.mockSynthesis.getVoices.mockReturnValue([]);

      const promise = getDutchVoices(100);

      vi.advanceTimersByTime(100);

      const voices = await promise;
      expect(voices).toEqual([]);

      vi.useRealTimers();
    });

    it('should resolve via onvoiceschanged when initial voices empty', async () => {
      // First call returns empty
      synthMock.mockSynthesis.getVoices
        .mockReturnValueOnce([])
        .mockReturnValueOnce([
          { lang: 'nl-NL', name: 'Dutch', localService: true },
        ]);

      const promise = getDutchVoices();

      // Trigger onvoiceschanged
      synthMock.mockSynthesis.onvoiceschanged();

      const voices = await promise;
      expect(voices).toHaveLength(1);
      expect(voices[0].lang).toBe('nl-NL');
    });
  });

  // ==========================================
  // getVoiceQuality
  // ==========================================
  describe('getVoiceQuality', () => {
    it('should return "degraded" for empty voices list', () => {
      expect(getVoiceQuality([])).toBe('degraded');
    });

    it('should return "cloud" for remote voice', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Google Nederlands', localService: false },
      ]);
      expect(getVoiceQuality(voices)).toBe('cloud');
    });

    it('should return "cloud" for local voice from named cloud provider', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Microsoft Fenna', localService: true },
      ]);
      expect(getVoiceQuality(voices)).toBe('cloud');
    });

    it('should return "degraded" for compact local voice', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Dutch (compact)', localService: true },
      ]);
      expect(getVoiceQuality(voices)).toBe('degraded');
    });

    it('should return "degraded" for embedded local voice', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Dutch Embedded', localService: true },
      ]);
      expect(getVoiceQuality(voices)).toBe('degraded');
    });

    it('should return "local" for generic local voice', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Dutch', localService: true },
      ]);
      expect(getVoiceQuality(voices)).toBe('local');
    });

    it('should assess quality based on the first (best) voice only', () => {
      const voices = /** @type {any[]} */ ([
        { lang: 'nl-NL', name: 'Dutch', localService: true },
        { lang: 'nl-NL', name: 'Google Nederlands', localService: false },
      ]);
      // First voice is generic local — quality is "local" even if second is cloud
      expect(getVoiceQuality(voices)).toBe('local');
    });
  });

  // ==========================================
  // isDutchVoiceAvailable
  // ==========================================
  describe('isDutchVoiceAvailable', () => {
    it('should return true when Dutch voices exist', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'nl-NL', name: 'Dutch', localService: true },
      ]);

      const available = await isDutchVoiceAvailable();
      expect(available).toBe(true);
    });

    it('should return false when no Dutch voices exist', async () => {
      synthMock.mockSynthesis.getVoices.mockReturnValue([
        { lang: 'en-US', name: 'English', localService: true },
      ]);

      const available = await isDutchVoiceAvailable();
      expect(available).toBe(false);
    });
  });

  // ==========================================
  // isSpeechSynthesisSupported
  // ==========================================
  describe('isSpeechSynthesisSupported', () => {
    it('should return true when speechSynthesis is available', () => {
      expect(isSpeechSynthesisSupported()).toBe(true);
    });
  });
});
