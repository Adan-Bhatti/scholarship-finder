import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import type {BeatKind} from '../script';
import type {Token} from '../timeline';
import {COLORS, FONTS, MOTION, TYPE} from '../theme';

type Props = {
  tokens: Token[];
  kind: BeatKind;
  size: number;
  /** Frames since this card came on screen. */
  localFrame: number;
};

/**
 * One card of type. Words enter one at a time on a shared spring: 24px up and
 * a fade in. No scale, no rotation, no exit — beats hard-cut.
 */
export const Card: React.FC<Props> = ({tokens, kind, size, localFrame}) => {
  const {fps} = useVideoConfig();
  const style = kind === 'mono' ? TYPE.mono : TYPE.headline;
  const staggerFrames = (MOTION.staggerMs / 1000) * fps;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: 'flex-start',
        columnGap: `${style.columnGap}em`,
        rowGap: `${style.rowGap}em`,
        fontFamily: kind === 'mono' ? FONTS.mono : FONTS.headline,
        fontWeight: style.weight,
        fontSize: size,
        lineHeight: style.lineHeight,
        letterSpacing: style.letterSpacing,
        color: COLORS.ink,
      }}
    >
      {tokens.map((token, i) => {
        const progress = spring({
          frame: Math.max(0, localFrame - i * staggerFrames),
          fps,
          config: MOTION.spring,
        });

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              opacity: Math.min(1, progress),
              transform: `translateY(${(1 - progress) * MOTION.travelY}px)`,
              willChange: 'transform, opacity',
            }}
          >
            {token.parts.map((part, j) => (
              <span key={j} style={{color: part.accent ? COLORS.vermillion : COLORS.ink}}>
                {part.text}
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
};
