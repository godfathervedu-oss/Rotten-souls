# Rotten Souls

Souls-like action game (single-file build, `index.html`).

## Changes in the second commit (boss AI + animation blending)
- Vharen boss attacks far more often (phase 1 cooldown 0.65-1.35s, phase 2 0.4-0.95s) and chains combos more (38% / 62%).
- Boss now circles/strafes instead of standing idle, keeps spacing, and delays its swing when the player is mid-roll.
- Smarter attack choice: sweep at close range, thrust as a gap-closer, overhead otherwise.
- Faster walk/charge speeds.
- Animation crossfade default 0.18s -> 0.24s, with timing sync on looping clips (player and boss).

## Not done yet
New enemy types, mutated boss, final rival fight with dialogue, new levels/parkour/foliage, Mixamo/Sketchfab assets.
Needs the original Vite source project (this repo only has the built bundle).
