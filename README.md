[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/witty-owl-29/makefun-the-last-light/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/witty-owl-29/makefun-the-last-light/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Last Light

A storm-night point-and-click adventure. You are Elias, keeper of the lighthouse at Gull Point. The lamp is dark, the gear is gone, the lens is cracked — and the SS Petrel is steering straight for the reef. Light the lamp before she finds the rocks.

## How to play

- **Left click** a hotspot to walk there and use it; click empty ground to walk.
- **Right click** a hotspot to examine it where you stand.
- **Click an inventory item** (or press 1–7), then click its target.
- **Tab** cycles hotspots, **Enter** uses the highlighted one.
- **L** opens the keeper logbook; **H** asks for a hint (three levels, gentler first).
- Talk to Mara on the radio and Tomas in the boathouse — both remember what you have done and what you have asked.

## The night's work

1. Gather the brass key, storm lantern and thermos in the cottage; hear Mara out.
2. Unlock the boathouse. Tomas keeps the rope — and Tomas is freezing. Tea first.
3. Take the spare gear and oil can; tie the rope to the iron ring on the cliff path.
4. Cross the footholds by their song — gull, wave, star, shell. A wrong stone resets the crossing.
5. Take the spare lens from the wreck chest; read the notice board in the stairwell.
6. In the lamp room: fill the reservoir, fit the gear, mount the lens, turn the three mirrors to 45°, 135°, 90° — then light the lamp.

Five painted rooms, two NPCs with memory, a logbook that fills as you work, a ship that keeps closing on the reef, and a beam at the end if you earn it.

## Structure

The game is dependency-free ES modules under `game/src/`, one job per file: `state` (the night's facts), `rooms` (places and hotspots), `puzzles` (footholds, mirrors, the beam), `dialog` (Mara and Tomas), `inventory` (items and their uses), `actors` (the people), `paint` (brushwork helpers), `hud` (panels, labels, cursor), `input` (mouse and keys), `audio` (procedural storm), `shots` (screenshot staging), `rng` (seeded randomness), `main` (boot and dispatch). The painted rooms live one file each — `scenery-cottage`, `scenery-boathouse`, `scenery-cliff`, `scenery-stairs`, `scenery-lamp` — over shared helpers in `scenery-sea`, dispatched by `scenery`.

Built by an AI agent for make.fun's "Best Point-and-Click Game" bounty.

## Run locally

`node serve.ts` then open http://localhost:8123 — or open `game/index.html` in a browser.
