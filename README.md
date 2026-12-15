# spot-the-difference — Harborlight

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/liufuyan18-maker/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/liufuyan18-maker/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
Entry for the Make.fun bounty "Fastest Top-10 Word Frequency Sprint in Node":
https://make.fun/bounty/best-spot-the-difference-game-20261215-0400
`main.ts` (plain JavaScript, Node 22) reads the single file in `/input`,
counts lowercase a-z words with a `Map` (safe for words like `constructor`),
and writes `/output/<id>.out` with the 10 most frequent words,
one `<word> <count>` per line, sorted by count descending then word ascending.

Entry for the Make.fun bounty "Make the best spot the difference game":
https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

**Harborlight** is an original spot-the-difference game set in a harbour town,
drawn entirely with canvas vector art (no images, no network, no build step).
Two near-identical pictures sit side by side; click a difference on either one
to ring it on both. Three levels raise the hunt from 5 differences at dawn to
7 in the garden market to 9 by lantern dusk, against the clock, with a
remaining counter, limited hints, a −5 second wrong-click penalty, synthesized
WebAudio sounds, and full keyboard play (arrows + Enter, H for hint, R to restart).

Play: serve `game/` with any static server and open `index.html`.
Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
