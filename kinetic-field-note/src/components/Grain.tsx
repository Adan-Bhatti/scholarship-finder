import React from 'react';
import {AbsoluteFill} from 'remotion';
import {GRAIN, LAYOUT} from '../theme';

/**
 * Paper tooth. Static (not re-seeded per frame) — print grain does not crawl,
 * and a fixed seed keeps renders identical run to run.
 */
export const Grain: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        opacity: GRAIN.opacity,
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
      }}
    >
      <svg width={LAYOUT.width} height={LAYOUT.height}>
        <defs>
          <filter
            id="paper-grain"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={GRAIN.baseFrequency}
              numOctaves={GRAIN.numOctaves}
              seed={GRAIN.seed}
              stitchTiles="stitch"
            />
            {/* Desaturate the noise and force alpha to 1 so the texture is even. */}
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0    0    0    0 1"
            />
          </filter>
        </defs>
        <rect width={LAYOUT.width} height={LAYOUT.height} filter="url(#paper-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
