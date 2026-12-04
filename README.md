# Midnight Control: Overtime!

A small roflo-horror boss fight made for the **Harvest** game jam (Hack Club 2026), with the theme: **Bounce Back**.

You are a tired pest-control worker on a midnight call. The "rat" on the top floor of 13 Rebound St.
turns out to be Count Dracula (twice divorced). He cannot die he just keeps bouncing back.

## How "Bounce Back" is in the game
- Your garlic **ricochets** off the walls, and every bounce adds damage.
- The Count **bounces back** after every "death" in a new form.
- His divorce lawyer **bounces your shots back** (and makes them stronger).
- Then he splits into a **swarm of mini-Counts** that bounce around the room.
- He also throws empty bottles that **ricochet off the walls**, just like your garlic.
- The final form is literally **a ball** — bounce it into the coffin.
- You bounce back too: die and you respawn at the start of the current form, leaving a tombstone.

## Controls
| Action | Keys |
| --- | --- |
| Move | WASD / arrows |
| Aim / shoot | mouse / left click (or hold J) |
| Roll (short invulnerability) | Space / right click / Shift |
| Pause ("coffee break") | Esc / P |

## Running it
Built with [Phaser 3](https://phaser.io) (3.90)

Browsers do not let games load images straight from disk, so run it through a local server:
- **VS Code:** right-click `index.html` → *Open with Live Server*
- **Anywhere:** `python -m http.server 8000` in this folder, then open http://localhost:8000

## Project structure
```
index.html              entry page, loads the scripts in order
src/
  core/                 namespace, config (all tuning numbers), math helpers
  data/                 all in-game text (strings.js) and the asset list (assets.js)
  systems/              pixel font, synthesized sound + music, input, effects, run stats, arena helpers
  entities/             Player, Garlic, EnemyShot (Bat, Lawsuit, Bottle), Count, Lawyer, CountSwarm, CountBall, Coffin, Tombstone
  ui/                   HUD, speech bubbles, menu clipboard text, "He bounced back!" card, crosshair
  scenes/               Boot, Title, Menu, Intro, Game, Pause, Transform, Report, Outro
  main.js               Phaser game config
assets/
  backgrounds/          title, menu, arena
  characters/           hero, count (+ ball), lawyer horizontal sprite strips
  projectiles/  props/  ui/
```

Tuning (speeds, HP, cooldowns) lives in `src/core/config.js`; all text in `src/data/strings.js`.

## Credits
- Taras "Receveee" Neschetnyi — dev, art, sound, game design
- Zakhar "SteinerD" Dubyna — dev, game design
