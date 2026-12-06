[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/witty-owl-29/makefun-the-last-light/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/witty-owl-29/makefun-the-last-light/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Last Light

A point-and-click adventure for make.fun's "best point and click game" bounty:
[https://make.fun/c/best-point-and-click-game-20261206-2000](https://make.fun/c/best-point-and-click-game-20261206-2000)

Keeper Elias tends a lighthouse on a storm night. The lamp is dead, and the
ship SS Petrel is closing on the reef. **Light the lamp before the ship hits
the reef.**

## How to play

- **Mouse:** hover a hotspot to see what it does, click to walk there and act.
  Click the floor to walk. Click an inventory item, then a target, to use it.
- **Keyboard:** Left/Right or A/D walk, Tab cycles hotspots, Enter/E interacts,
  1–7 selects an inventory item, H asks for a hint, L opens the logbook,
  Esc closes panels.
- Explore five rooms (cottage, boathouse, cliff, stairwell, lamp room), talk
  to Mara on the radio and Tomas the fisher, solve a four-puzzle chain, and
  relight the lamp. NPCs remember what you have done; the logbook fills in as
  you learn.

Run it locally with any static server, e.g. `node serve.ts`, then open
http://localhost:8080/. The game itself needs no network and no build step.

## Layout

- `main.ts` — copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` via `vendor/makefun-game.ts`.
- `serve.ts` — tiny static server for local play (port 8080).
- `game/index.html` — the page; loads ES modules from `game/src/`.
- `game/src/main.js` — boot, game loop, walking, interaction dispatch.
- `game/src/state.js` — game state, objectives, milestones, save.
- `game/src/rooms.js` — room and hotspot data (about 40 hotspots).
- `game/src/art.js` — procedural canvas painting for every room.
- `game/src/actors.js` — Elias and Tomas drawing and walk cycle.
- `game/src/dialog.js` — NPC topics and milestone memory.
- `game/src/inventory.js` — items and use logic.
- `game/src/puzzles.js` — foothold sequence and mirror alignment.
- `game/src/hud.js` — inventory strip, objective line, panels, finale.
- `game/src/input.js` — mouse and keyboard, cursor labels.
- `game/src/audio.js` — procedural WebAudio (rain, bell, clicks).
- `game/src/shots.js` — deterministic screenshot staging (`?shot=`).
- `game/src/rng.js` — seeded random number generator.
- `shots.json` — the four screenshot recipes.
- `screenshots/` — 1-cover, 2-cottage, 3-cliff, 4-finale.

All art and sound are generated in code. No external assets, no network.
