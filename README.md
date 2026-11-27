# Kuulamismäng (20. saj muusika, music only)

Music-only version of `../muusika-klassimang` (copied 2026-11-27, then changed). Same class-game flow:
projector hosts, phones join with QR/code, 15 min, live leaderboard with ✓/✗, podium.

**Live:** https://giorgiomufen.github.io/muusika-kuulamismang/

## Differences from the main game
- Only listening questions: "Mis teos see on?" (×2 per piece) and "Kes on selle teose helilooja?".
- **Full-length pieces** in `full/*.mp3` (64 kbps mono, 46 MB total). Each question starts at a random point;
  a seek slider + play/pause lets players jump to any part. GitHub Pages serves byte ranges, so seeking streams.
- No text or photo questions (removed 2026-11-28); `questions.js` holds only the 11 pieces.
- Separate channels so the two games never collide: `PREFIX = "muusika20-kuula-v1-"`, MQTT topic `mk20kuula-v1/`,
  localStorage key `kuula-muusika-p2p-v1`.

## The 11 pieces
Gershwin: Rhapsody in Blue, I Got Plenty o' Nuttin' (Porgy ja Bess), I Got Rhythm (Ameeriklane Pariisis) ·
Bartók: Allegro barbaro, Võlumandariin · Orff: O Fortuna · Britten: Teejuht noortele orkestri juurde ·
Prokofjev: Sümfoonia nr 1 „Klassikaline“, Romeo ja Julia (Montecchid ja Capuletid), Petja ja hunt ·
Šostakovitš: Valss nr 2.

Everything else (transports, scoring, host resume, cache busting) works as in `../muusika-klassimang/README.md`.

## Tested
Playwright: host + 3 players, seek to 1:00 worked, questions advance, scores reach the host, no page errors.
