/**
 * ============================================================================
 * THE SCRIPT — this is the only file you need to touch to swap copy.
 * ============================================================================
 *
 * One entry per beat. `at` is the beat's start time in seconds; a beat runs
 * until the next beat starts (the last one runs until DURATION_SECONDS).
 * Cuts are hard — there is no crossfade — so these numbers are the cut points.
 *
 * `lines` holds the cards shown during that beat. Almost every beat has one
 * card. Use more than one only when a beat is longer than 7 words: the beat's
 * duration is split evenly across its cards, and they hard-cut between each
 * other while the vermillion rule keeps growing across the whole beat.
 *
 * Wrap the accent word in **double asterisks** to set it in vermillion.
 * One accent word per beat (it may repeat across that beat's cards).
 *
 * `size` overrides the headline font size for that beat. Keep it in 92-120.
 * Mono beats are locked to 34px by the brand tokens.
 *
 * Constraints are enforced at load time by validateScript() — if you break one
 * you get a precise error in the Studio and at render, not a silently wrong
 * video. See README.md "Swapping the script".
 */

export type BeatKind = 'mono' | 'headline';

export type Beat = {
  /** Start time in seconds. Must ascend. The first beat must start at 0. */
  at: number;
  kind: BeatKind;
  /** Cards shown in sequence during this beat. Usually one. */
  lines: string[];
  /** Headline size in px, 92-120. Ignored for mono beats. */
  size?: number;
};

export const DURATION_SECONDS = 22;

export const BEATS: Beat[] = [
  {
    at: 0.0,
    kind: 'mono',
    lines: ['FIELD NOTE **/ 03**'],
  },
  {
    at: 1.5,
    kind: 'headline',
    size: 104,
    lines: ['Your ads are not the **problem**.'],
  },
  {
    at: 4.0,
    kind: 'headline',
    size: 120,
    lines: ['Your **offer** is.'],
  },
  {
    at: 7.0,
    kind: 'headline',
    size: 96,
    lines: ['Nobody buys a service.', 'They buy the **gap** it closes.'],
  },
  {
    at: 11.0,
    kind: 'headline',
    size: 112,
    lines: ['Name the **gap**.', 'Price the **gap**.', 'Sell the **gap**.'],
  },
  {
    at: 15.0,
    kind: 'headline',
    size: 112,
    lines: ['That is the **whole** job.'],
  },
  {
    at: 19.0,
    kind: 'mono',
    lines: ['**@thrivewithadan**'],
  },
];
