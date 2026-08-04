import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './fonts';
import {Beat} from './components/Beat';
import {Grain} from './components/Grain';
import {COLORS} from './theme';
import {TIMELINE} from './timeline';

/**
 * Beats are plain <Sequence>s with no transition between them, which is the
 * hard cut the piece is built on.
 */
export const FieldNote: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper}}>
      {TIMELINE.map((beat) => (
        <Sequence
          key={beat.index}
          from={beat.from}
          durationInFrames={beat.durationInFrames}
          name={`Beat ${beat.index}`}
        >
          <Beat beat={beat} />
        </Sequence>
      ))}
      <Grain />
    </AbsoluteFill>
  );
};
