/**
 * Brand tokens. Everything visual traces back to this file.
 */

export const COLORS = {
  paper: '#F4F1EA',
  ink: '#14110E',
  vermillion: '#D9401F',
} as const;

export const FONTS = {
  headline: '"IBM Plex Sans"',
  mono: '"IBM Plex Mono"',
} as const;

/** Canvas + safe-zone geometry, in pixels of the 1080x1920 frame. */
export const LAYOUT = {
  width: 1080,
  height: 1920,
  /** Left/right gutter. */
  sideMargin: 120,
  /** Keep content clear of the Instagram top chrome. */
  safeTop: 250,
  /** Keep content clear of the caption / action rail. */
  safeBottom: 400,
  /** Gap between the last line of type and the rule. */
  ruleGap: 56,
  ruleHeight: 2,
} as const;

/** Content column width, derived. */
export const CONTENT_WIDTH = LAYOUT.width - LAYOUT.sideMargin * 2; // 840

export const TYPE = {
  headline: {
    weight: 700,
    /** Default; per-beat overrides live in script.ts and must stay in 92-120. */
    size: 104,
    lineHeight: 1.04,
    /** Extra leading between wrapped lines, in em. */
    rowGap: 0.04,
    /** Space between words, in em. */
    columnGap: 0.26,
    letterSpacing: '-0.015em',
  },
  mono: {
    weight: 500,
    size: 34,
    lineHeight: 1.2,
    rowGap: 0.2,
    columnGap: 0.42,
    letterSpacing: '0.08em',
  },
} as const;

/** Motion. One spring drives every entrance in the piece. */
export const MOTION = {
  spring: {damping: 200, stiffness: 120},
  /** Per-word entrance delay. Spec window is 60-90ms. */
  staggerMs: 80,
  /** Entrance travel, in px. Up-and-into place, no scale, no rotation. */
  travelY: 24,
} as const;

/** Paper grain. Fixed seed so every render is byte-identical. */
export const GRAIN = {
  seed: 7,
  baseFrequency: 0.65,
  numOctaves: 4,
  opacity: 0.06,
} as const;

export const FPS = 30;
