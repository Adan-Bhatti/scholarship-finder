import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {TimedBeat} from '../timeline';
import {CONTENT_WIDTH, LAYOUT, TYPE} from '../theme';
import {Card} from './Card';
import {Rule} from './Rule';

type Props = {beat: TimedBeat};

/**
 * One beat: the active card of type, left-aligned inside the safe zone, with
 * the vermillion rule under it. Card and rule sit in normal flow inside a
 * centred column, so the rule tracks the real height of the type and the block
 * stays optically centred whether the copy runs one line or three.
 */
export const Beat: React.FC<Props> = ({beat}) => {
  // Inside a <Sequence>, this is already beat-local.
  const localFrame = useCurrentFrame();

  const active =
    beat.cards.find((card) => {
      const start = card.from - beat.from;
      return localFrame >= start && localFrame < start + card.durationInFrames;
    }) ?? beat.cards[beat.cards.length - 1];

  const size = beat.kind === 'mono' ? TYPE.mono.size : (beat.size ?? TYPE.headline.size);

  return (
    <AbsoluteFill
      style={{
        paddingLeft: LAYOUT.sideMargin,
        paddingRight: LAYOUT.sideMargin,
        paddingTop: LAYOUT.safeTop,
        paddingBottom: LAYOUT.safeBottom,
        // Content box is the safe zone; centring here centres within it.
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div style={{width: CONTENT_WIDTH}}>
        <Card
          // Remount on card change so each card's words restart their stagger.
          key={active.from}
          tokens={active.tokens}
          kind={beat.kind}
          size={size}
          localFrame={localFrame - (active.from - beat.from)}
        />
        <Rule localFrame={localFrame} beatFrames={beat.durationInFrames} />
      </div>
    </AbsoluteFill>
  );
};
