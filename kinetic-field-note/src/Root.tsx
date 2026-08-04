import React from 'react';
import {Composition} from 'remotion';
import {FieldNote} from './FieldNote';
import {FPS, LAYOUT} from './theme';
import {TOTAL_FRAMES} from './timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FieldNote"
      component={FieldNote}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={LAYOUT.width}
      height={LAYOUT.height}
    />
  );
};
