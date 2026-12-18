# The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/aangerk/umbrella-excuse-20261218/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/aangerk/umbrella-excuse-20261218/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)

One funny line, at most 280 characters: the excuse your umbrella
gave for vanishing when it rained, in the umbrella's own voice.
See the bounty:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68

## The entry (190 characters, 37 words)

> I'm in witness protection: you cracked me open indoors, said I'd jinxed the wedding, then left me head-down in a mop bucket—so the rain gave me a new identity, and it gets me wet to my face.

## Why this excuse

- **The twist is a defection, not an accident:** the umbrella was
  not lost, borrowed or blown away — the rain gave it a new
  identity, so the witness-protection hook pays off and the
  vanishing becomes a deliberate relocation.
- **Concrete umbrella grievances:** being cracked open indoors,
  accused of jinxing the wedding, and left head-down in a mop
  bucket are specific, visual, umbrella-only humiliations, not
  generic complaints.
- **The punchline lands last:** "it gets me wet to my face" turns
  the rain — the one thing an umbrella exists to fight — into the
  more honest partner.
- **Quotable on first read:** "I'm in witness protection" opens
  with the joke already running, and the whole line reads as one
  breath in the umbrella's own voice.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for
local checks). Node standard library only (`node:fs`, `node:path`),
no network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–279 characters (190, or 191 with the
trailing newline, inside the 1–280 gate), is a single line with no
links, and contains every required element.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 190 characters (191 with the trailing newline), inside
  the 1–280 character gate, one line, no links.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
