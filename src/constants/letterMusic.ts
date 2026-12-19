/**
 * Letter → audio fragment mapping for the hero headline.
 *
 * public/audio/sprite.mp3 contains 26 consecutive two-bar phrases of roughly
 * 3.7s, one per letter, in song order (A starts near 0:07, Z near 1:40).
 * Slots are ~4.015s apart (phrase + 0.3s silence).
 *
 * To remap, edit the start/duration values below (see build_sprite.py in the
 * source ZIP for regenerating the sprite and this map).
 */

export const SPRITE_SRC = '/audio/sprite.mp3'

export type LetterFragment = { start: number; duration: number }

export const LETTER_FRAGMENTS: Record<string, LetterFragment> = {
  A: { start: 0.000, duration: 3.715 },
  B: { start: 4.015, duration: 3.715 },
  C: { start: 8.030, duration: 3.715 },
  D: { start: 12.045, duration: 3.715 },
  E: { start: 16.060, duration: 3.716 },
  F: { start: 20.076, duration: 3.715 },
  G: { start: 24.091, duration: 3.715 },
  H: { start: 28.106, duration: 3.715 },
  I: { start: 32.121, duration: 3.715 },
  J: { start: 36.136, duration: 3.716 },
  K: { start: 40.152, duration: 3.715 },
  L: { start: 44.167, duration: 3.715 },
  M: { start: 48.182, duration: 3.715 },
  N: { start: 52.197, duration: 3.715 },
  O: { start: 56.212, duration: 3.716 },
  P: { start: 60.228, duration: 3.715 },
  Q: { start: 64.243, duration: 3.715 },
  R: { start: 68.258, duration: 3.715 },
  S: { start: 72.273, duration: 3.715 },
  T: { start: 76.288, duration: 3.716 },
  U: { start: 80.304, duration: 3.715 },
  V: { start: 84.319, duration: 3.715 },
  W: { start: 88.334, duration: 3.715 },
  X: { start: 92.349, duration: 3.715 },
  Y: { start: 96.364, duration: 3.715 },
  Z: { start: 100.379, duration: 3.716 },
}

export const LETTER_MUSIC = {
  fadeOutMs: 140,
  attackMs: 8,
  tailFadeMs: 60,
  maxGain: 0.15, // deliberately quiet by default; raise for a louder song
} as const

export const normalizeLetter = (letter: string) =>
  letter.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
