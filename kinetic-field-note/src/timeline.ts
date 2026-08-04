import {BEATS, DURATION_SECONDS, type Beat, type BeatKind} from './script';
import {FPS} from './theme';

/** A run of characters inside a word that share one colour. */
export type TokenPart = {text: string; accent: boolean};

/**
 * One typographic word — the unit that gets its own spring. A word can be
 * partly accented, so that "**problem**." keeps its full stop attached in ink
 * instead of drifting off as a separate word.
 */
export type Token = {parts: TokenPart[]};

export type Card = {
  tokens: Token[];
  /** Frames, absolute on the composition timeline. */
  from: number;
  durationInFrames: number;
};

export type TimedBeat = {
  index: number;
  kind: BeatKind;
  size?: number;
  from: number;
  durationInFrames: number;
  cards: Card[];
};

const MAX_WORDS = 7;
const HEADLINE_MIN = 92;
const HEADLINE_MAX = 120;

const ACCENT = /\*\*(.+?)\*\*/g;

/**
 * Splits a line into words, flagging the ones wrapped in double asterisks.
 * An accent span may contain several words (as in the "/ 03" of the opening
 * label); every word in it is accented, and the span counts as a single accent
 * for validation.
 */
export const parseLine = (line: string): {tokens: Token[]; accents: string[]} => {
  const accents: string[] = [];

  // Flatten to characters carrying their accent flag, so word boundaries and
  // accent boundaries can be resolved independently of each other.
  const chars: TokenPart[] = [];
  const push = (chunk: string, accent: boolean) => {
    for (const text of chunk) chars.push({text, accent});
  };

  ACCENT.lastIndex = 0;
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = ACCENT.exec(line)) !== null) {
    push(line.slice(cursor, match.index), false);
    accents.push(match[1].trim());
    push(match[1], true);
    cursor = match.index + match[0].length;
  }
  push(line.slice(cursor), false);

  // Split on whitespace into words, then merge each word's runs of like colour.
  const tokens: Token[] = [];
  let parts: TokenPart[] = [];
  const flush = () => {
    if (parts.length > 0) tokens.push({parts});
    parts = [];
  };

  for (const char of chars) {
    if (/\s/.test(char.text)) {
      flush();
      continue;
    }
    const last = parts[parts.length - 1];
    if (last && last.accent === char.accent) {
      last.text += char.text;
    } else {
      parts.push({text: char.text, accent: char.accent});
    }
  }
  flush();

  return {tokens, accents};
};

const fail = (message: string): never => {
  throw new Error(`[script.ts] ${message}`);
};

/**
 * Enforces the constraints the piece is designed around. Runs at module load,
 * so a bad copy swap fails loudly in the Studio and at render time instead of
 * producing a quietly broken video.
 */
export const validateScript = (beats: Beat[], duration: number): void => {
  if (beats.length === 0) fail('BEATS is empty.');
  if (beats[0].at !== 0) fail(`The first beat must start at 0, got ${beats[0].at}.`);

  beats.forEach((beat, i) => {
    const label = `beat ${i} (at ${beat.at}s)`;
    const end = i === beats.length - 1 ? duration : beats[i + 1].at;

    if (end <= beat.at) {
      fail(`${label} ends at ${end}s, which is not after it starts. Beats must ascend.`);
    }
    if (beat.lines.length === 0) fail(`${label} has no lines.`);

    if (beat.kind === 'headline' && beat.size !== undefined) {
      if (beat.size < HEADLINE_MIN || beat.size > HEADLINE_MAX) {
        fail(
          `${label} sets size ${beat.size}px, outside the ${HEADLINE_MIN}-${HEADLINE_MAX}px headline range.`,
        );
      }
    }

    const accents = new Set<string>();
    beat.lines.forEach((line, j) => {
      const parsed = parseLine(line);
      if (parsed.tokens.length === 0) fail(`${label}, line ${j} is empty.`);
      if (parsed.tokens.length > MAX_WORDS) {
        fail(
          `${label}, line ${j} has ${parsed.tokens.length} words ("${line}"), over the ${MAX_WORDS}-word limit. ` +
            `Split it into two entries in this beat's "lines" array.`,
        );
      }
      for (const accent of parsed.accents) accents.add(accent);
    });

    if (accents.size > 1) {
      fail(
        `${label} has ${accents.size} different accent words (${[...accents]
          .map((a) => `"${a}"`)
          .join(', ')}). One accent word per beat — it may repeat across the beat's lines.`,
      );
    }
  });

  const last = beats[beats.length - 1];
  if (last.at >= duration) {
    fail(`The last beat starts at ${last.at}s but DURATION_SECONDS is ${duration}.`);
  }
};

/**
 * Turns the script into absolute frame ranges. Cut points are rounded to whole
 * frames so every hard cut lands exactly on its beat.
 */
export const buildTimeline = (beats: Beat[], duration: number, fps: number): TimedBeat[] => {
  validateScript(beats, duration);

  return beats.map((beat, i) => {
    const startSeconds = beat.at;
    const endSeconds = i === beats.length - 1 ? duration : beats[i + 1].at;
    const from = Math.round(startSeconds * fps);
    const durationInFrames = Math.round(endSeconds * fps) - from;

    const count = beat.lines.length;
    const cards: Card[] = beat.lines.map((line, j) => {
      const cardStart = Math.round((j * durationInFrames) / count);
      const cardEnd = Math.round(((j + 1) * durationInFrames) / count);
      return {
        tokens: parseLine(line).tokens,
        from: from + cardStart,
        durationInFrames: cardEnd - cardStart,
      };
    });

    return {index: i, kind: beat.kind, size: beat.size, from, durationInFrames, cards};
  });
};

export const TIMELINE = buildTimeline(BEATS, DURATION_SECONDS, FPS);

export const TOTAL_FRAMES = Math.round(DURATION_SECONDS * FPS);
