# Every Item Box You Crack Rewrites One Corner Of The Circuit — 1,296 Seeded Circuits, 144 Kart Builds, 108 Item Variants, 24 Named Rivals

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/RealOverGrow/makefun-kart-racer-dec23/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/RealOverGrow/makefun-kart-racer-dec23/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A kart racer with one dangerous rule: **every item box anyone cracks rewrites one corner
of the circuit, live, for everyone**. The Hairpin you memorised on lap 1 is a Zigzag by
lap 2 — the track bends, corner labels change, the minimap redraws. So the racing line is
never learned, only re-read: crack boxes to bend corners your way, and pray the leader's
box bends theirs into a wall.

**1,296 seeded circuits** (12 corner kinds × 12 surface themes × 9 skies), **144 kart
builds** (12 frames × 12 engines, press B to swap), **108 item variants** (12 kinds × 9
charges, trailing racers roll stronger charges for comebacks), **24 named rivals** (7 drawn
per race). The entry program counts every generator axis from the shipped source and
asserts 1,296 / 144 / 108 / 24 before writing the dossier.

It **auto-starts into gameplay**: a demo race is already running on load — karts on the
grid, item rows ahead, lap counter and live standings ticking. No menu, no click. Touch
any control to take the wheel. 3 laps, cross the chequers first to win.

Systems on screen: lap counter, position, live standings with gaps and rival names,
race checklist, speedometer, drift-charge meter, item slot, minimap with every kart,
corner labels (C1–C12) that rename when rewritten, and event banners for every rewrite
you cause. Drift (SHIFT) to charge a boost, release to fire it; off-road slows you hard,
so shortcuts through rewritten corners are a real gamble. Items: chili boost, soap slick,
magnet tow, bubble shield, spring hop, confetti bomb, tailwind, anchor drop, mirror kart,
banana peel, star surge, and the corner wrench that rewrites a corner on demand.

## Play

Open `game/index.html` in a desktop browser (static files, no network), or serve it:

```sh
python3 -m http.server -d game 8080   # then open http://localhost:8080
```

Controls: WASD/arrows drive · hold mouse to steer · SPACE/click use item · SHIFT drift ·
B swap kart build (144) · R new seeded circuit (`?seed=N` too).

## Run the entry program

Gate: `main.ts` at the repo root (Node 22) copies `game/` + `screenshots/` to `$OUTPUT_DIR`
(default `/output`) and writes `dossier.json` there with the vendored
`vendor/makefun-game.ts` library — 3–4 screenshots, each ≤ 262,144 bytes, asserted in
code along with the generator counts.

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
```

Discarded concepts before choosing this one: drift charges your item (generic), the last
kart picks the next track (menu in costume), gravity flips each lap (unreadable), rivals
steal your item (punishing, not a decision), the track shrinks every lap (timer in
costume), mirror-image rival copies your inputs (chaos, no line), coins buy corners
(economy bloat).

MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
