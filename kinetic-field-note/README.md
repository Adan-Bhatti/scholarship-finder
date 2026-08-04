# Field Note — kinetic typography

A 9:16 kinetic typography piece for Instagram. 1080×1920, 30fps, 22s, built in
Remotion + TypeScript.

Editorial print, not tech-startup: IBM Plex on paper stock, one vermillion
accent per beat, hard cuts, and a rule that draws under each line.

```
npm install
npm run studio     # preview and scrub
npm run render     # -> out/field-note.mp4
```

`npm run render` is `npx remotion render FieldNote out/field-note.mp4`.

---

## Swapping the script

Everything you need is in **`src/script.ts`**. Nothing else has to change.

```ts
{
  at: 4.0,                              // start time in seconds
  kind: 'headline',                     // 'headline' | 'mono'
  size: 120,                            // headline px, 92-120
  lines: ['Your **offer** is.'],        // ** ** = vermillion accent
},
```

**`at`** is the cut point. A beat runs until the next beat's `at`, and the last
one runs until `DURATION_SECONDS`. To retime the piece, move these numbers — the
cuts, the word stagger and the rule all follow. To change the total length,
change `DURATION_SECONDS` at the top of the file.

**`lines`** holds the cards shown during that beat. Almost always one. Use more
than one when a beat is longer than seven words:

```ts
{
  at: 11.0,
  kind: 'headline',
  size: 112,
  lines: ['Name the **gap**.', 'Price the **gap**.', 'Sell the **gap**.'],
},
```

The beat's duration is split evenly across its cards. They hard-cut between each
other, while the vermillion rule keeps growing across the whole beat — so a
split beat still reads as one beat.

**`**accent**`** sets a word in vermillion. Punctuation stays attached and stays
in ink, so `**problem**.` renders as a red *problem* with a black full stop, not
as a stranded period. An accent span can cover more than one word — that is how
`FIELD NOTE **/ 03**` works.

**`kind: 'mono'`** switches to IBM Plex Mono at 34px with +0.08em tracking, for
the opening label and the sign-off. Mono beats ignore `size`.

### The rules are enforced, not just documented

`src/timeline.ts` validates the script when it loads, so a bad copy swap fails
immediately in the Studio and at render with a message naming the beat:

- max 7 words per card — over that you get told to split the beat into `lines`
- headline `size` must be 92–120
- one accent word per beat (it may repeat across that beat's cards)
- beats must ascend, and the first must start at 0

---

## What's where

| File | |
| --- | --- |
| `src/script.ts` | the copy and the timing — **edit this** |
| `src/theme.ts` | palette, type scale, safe zone, spring, grain |
| `src/timeline.ts` | accent parsing, validation, seconds → frames |
| `src/components/Card.tsx` | the word-by-word reveal |
| `src/components/Rule.tsx` | the vermillion rule |
| `src/components/Grain.tsx` | paper grain |
| `public/fonts/` | IBM Plex, self-hosted |

### Design decisions worth knowing

**Motion.** One spring drives every entrance: `{damping: 200, stiffness: 120}`,
80ms per-word stagger, 24px rise plus a fade. No scale, no rotation, no exit
animation — beats hard-cut. That spring settles in about half a second and never
overshoots, which is why the copy reads as *placed* rather than sprung.

**Layout.** 120px side margins with a 250px top / 400px bottom safe zone for the
Instagram UI. Type and rule sit in one column centred in what's left, so the
block stays optically centred whether the copy runs one line or three, and the
rule always sits 56px under the last line rather than at a fixed height.

**Grain.** SVG `feTurbulence` at a fixed seed, 6% opacity, multiplied over the
paper. Static, not re-seeded per frame — print grain doesn't crawl, and a fixed
seed means two renders of the same script are identical.

**Fonts.** IBM Plex is committed to `public/fonts` rather than pulled from
Google's CDN, so a render is reproducible offline and never races a network
fetch. Font loading holds a `delayRender` handle, and `remotion.config.ts` gives
it a 120s timeout — the 30s default is tight if a render worker is recreated
mid-render.

**Audio.** The MP4 carries a silent AAC track. That's Remotion's default and it
is the safer thing to hand Instagram; `--muted` strips it if you'd rather.

### Rendering on a machine without a bundled Chrome

Remotion downloads its own Chrome Headless Shell on first render. If that
download is blocked, point it at any local Chromium:

```
npx remotion render FieldNote out/field-note.mp4 \
  --browser-executable=/path/to/chrome
```
