# The Copper Cisterns

[![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/c/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/laithzz21/best-maze-game-20261212-1200/rank.svg)](https://make.fun/c/best-maze-game-20261212-1200/leaderboard)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/laithzz21/best-maze-game-20261212-1200/reward.svg)](https://make.fun/c/best-maze-game-20261212-1200/leaderboard)

A maze game about Pip, a little brass keeper-bot in a sunken aqueduct of
verdigris pipes. Five galleries, each larger than the last. In every one you
must find the brass key, gather pressure cogs, dodge steam vents and rust
mites, unlock the sluice gate and reach the glowing **EXIT** — against the
clock, with every step counted, while your chart fills in as you explore.

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with any static
server). It plays fully offline: one self-contained file, no network, no
build step.

- **WASD / arrow keys** — walk the corridors
- **Mouse click** on a corridor — Pip plots a dotted route there and follows it
- **M** — open/close the big gallery chart (the minimap fills as you explore)
- **P / Esc** — pause · **R** — restart the gallery · **N** — sound on/off
- **Enter / click** — start, next gallery, play again

Pressure cogs are worth 100 points, the brass key 150, and clearing a gallery
pays a route bonus that shrinks with time and steps. Steam vents scald on
their cycle (+5 seconds and a heart); rust mites hunt you by the shortest
corridor and chew a heart on contact. Three hearts per run. The panel always
shows how many corridors the key (or the EXIT) is away by the shortest route,
so a wrong turn is a real decision, not a guess.

Galleries: The Intake Gallery (21×13) → The Valve Terraces (25×15) → The
Verdigris Deep (29×17) → The Sluiceworks (33×19) → Heart of the Aqueduct
(37×21), with more mites, vents and cogs as the mazes grow. Mazes are
generated from a seed (`?seed=7`), so a run is reproducible; screenshots are
staged deterministically with `?shot=cover|play|map|win&seed=7` (see
`shots.json`).

## Entry note

Built for the make.fun competition **best-maze-game-20261212-1200** ("Make the
best maze game"). `main.ts` (Node 22, standard library only) copies `game/`
and `screenshots/` into the output directory and writes `dossier.json` with
`buildDossier` from the vendored `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Original idea, art, names and WebAudio bleeps; MIT licensed.
