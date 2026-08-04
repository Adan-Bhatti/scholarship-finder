import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import {COLORS, CONTENT_WIDTH, LAYOUT} from '../theme';
import {MOTION} from '../theme';

type Props = {
  /** Frames since the beat came on screen. */
  localFrame: number;
  /** Length of the whole beat, in frames. */
  beatFrames: number;
};

/** Fraction of the beat the rule takes to draw, leaving a held beat after it. */
const DRAW_RATIO = 0.7;

/**
 * The vermillion measure rule. It draws once per beat and resets on the hard
 * cut, so it reads as the beat's own underline rather than a progress bar.
 */
export const Rule: React.FC<Props> = ({localFrame, beatFrames}) => {
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: localFrame,
    fps,
    config: MOTION.spring,
    durationInFrames: Math.max(1, Math.round(beatFrames * DRAW_RATIO)),
  });

  return (
    <div
      style={{
        marginTop: LAYOUT.ruleGap,
        width: progress * CONTENT_WIDTH,
        height: LAYOUT.ruleHeight,
        backgroundColor: COLORS.vermillion,
        flexShrink: 0,
      }}
    />
  );
};
