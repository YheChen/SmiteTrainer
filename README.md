# Smite Trainer

A polished single-page League-inspired smite trainer built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Features

- Random objective every round: Baron Nashor or Dragon
- Random smite tier each round:
  - 600 Smite
  - 900 Unleashed Smite
  - 1200 Primal Smite
- Bursty, non-linear HP decay with higher tension near smite range
- Smite by keyboard (`D` or `F`) or HUD button click
- Round results:
  - `Success`
  - `Too Early`
  - `Too Late`
- Settings panel:
  - Smite keybind (`D`/`F`)
  - Difficulty (`Easy`/`Normal`/`Hard`)
- Persistent local stats in `localStorage`:
  - Total rounds
  - Successful secures
  - Success rate
  - Reset stats action

## Project Structure

- `app/page.tsx` - main game state and gameplay loop
- `components/ObjectiveArena.tsx` - objective display and health bar
- `components/SmiteHud.tsx` - bottom summoner spell HUD
- `components/ResultModal.tsx` - round result modal
- `components/SettingsPanel.tsx` - keybind and difficulty settings
- `components/StatsPanel.tsx` - local stats and reset action
- `lib/game.ts` - random round generation and game math
- `lib/types.ts` - app-wide TypeScript models

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Custom Art Assets

The app supports custom transparent PNG assets for a League-authentic look.

Add these files under `public/images/`:

- `baron.png` (Baron image with transparent background)
- `dragon.png` (Dragon image with transparent background)
- `hud-base.png` (full HUD frame/base texture overlay)
- `hud-portrait.png` (left portrait image)
- `flash.png` (flash icon)
- `smite.png` (default smite icon)

Optional per-tier smite icons (auto-selected by round):

- `smite-600.png`
- `smite-900.png`
- `smite-1200.png`

If these files are missing, the app automatically falls back to built-in placeholder SVGs.

Important:
Only use assets you have rights to use. This repository does not include Riot/LoL copyrighted artwork.

## Production

```bash
npm run build
npm run start
```
