// @ts-check
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock Web Audio API before importing module
const mockOscillator = {
  type: '',
  frequency: {
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
  },
  connect: vi.fn(),
  start: vi.fn(),
  stop: vi.fn(),
};

const mockAudioContext = {
  currentTime: 0,
  state: 'running',
  resume: vi.fn(),
  destination: {},
  createOscillator: vi.fn(() => ({ ...mockOscillator })),
  createGain: vi.fn(() => ({
    gain: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(),
  })),
};

describe('soundEffects', () => {
  /** @type {typeof import('../src/lib/soundEffects.js')} */
  let soundEffects;

  beforeEach(async () => {
    vi.resetModules();

    // @ts-ignore - Mock AudioContext constructor
    globalThis.AudioContext = vi.fn(() => ({ ...mockAudioContext,
      createOscillator: vi.fn(() => ({
        type: '',
        frequency: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      })),
      createGain: vi.fn(() => ({
        gain: {
          setValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
      })),
    }));

    soundEffects = await import('../src/lib/soundEffects.js');
  });

  afterEach(() => {
    // @ts-ignore
    delete globalThis.AudioContext;
    vi.restoreAllMocks();
  });

  describe('playCorrectSound', () => {
    it('should create AudioContext and play tones', () => {
      soundEffects.playCorrectSound();
      expect(globalThis.AudioContext).toHaveBeenCalled();
    });

    it('should not throw when called multiple times', () => {
      expect(() => {
        soundEffects.playCorrectSound();
        soundEffects.playCorrectSound();
      }).not.toThrow();
    });
  });

  describe('playIncorrectSound', () => {
    it('should create AudioContext and play a tone', () => {
      soundEffects.playIncorrectSound();
      expect(globalThis.AudioContext).toHaveBeenCalled();
    });

    it('should not throw when called multiple times', () => {
      expect(() => {
        soundEffects.playIncorrectSound();
        soundEffects.playIncorrectSound();
      }).not.toThrow();
    });
  });

  describe('playCelebrationSound', () => {
    it('should create AudioContext and play tones', () => {
      soundEffects.playCelebrationSound();
      expect(globalThis.AudioContext).toHaveBeenCalled();
    });

    it('should not throw when called multiple times', () => {
      expect(() => {
        soundEffects.playCelebrationSound();
        soundEffects.playCelebrationSound();
      }).not.toThrow();
    });
  });

  describe('when AudioContext is unavailable', () => {
    it('should not throw if AudioContext constructor fails', async () => {
      vi.resetModules();
      // @ts-ignore
      delete globalThis.AudioContext;

      const mod = await import('../src/lib/soundEffects.js');
      expect(() => mod.playCorrectSound()).not.toThrow();
      expect(() => mod.playIncorrectSound()).not.toThrow();
      expect(() => mod.playCelebrationSound()).not.toThrow();
    });
  });

  describe('when AudioContext is suspended', () => {
    it('should resume suspended context', async () => {
      vi.resetModules();
      const resumeFn = vi.fn();
      // @ts-ignore
      globalThis.AudioContext = vi.fn(() => ({
        ...mockAudioContext,
        state: 'suspended',
        resume: resumeFn,
        createOscillator: vi.fn(() => ({
          type: '',
          frequency: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        })),
        createGain: vi.fn(() => ({
          gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
          connect: vi.fn(),
        })),
      }));

      const mod = await import('../src/lib/soundEffects.js');
      mod.playCorrectSound();
      expect(resumeFn).toHaveBeenCalled();
    });
  });
});
