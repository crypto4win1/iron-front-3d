# Test Report

## Status: not executed
No Unity Editor exists in the environment where this branch was authored, and the
CI build is blocked by the missing Unity license (see `ANDROID_BUILD_STATUS.md`).
Therefore:

- **Compilation:** not verified.
- **EditMode / PlayMode tests:** none committed or run yet (`unity-tests.yml` is
  provided and marked non-blocking).
- **On-device / emulator FPS:** not measured. No FPS numbers are claimed.

## Manual checks to run once a build exists
1. Boot scene loads (not a black screen); main menu shows SOLO/DUO/SQUAD.
2. Start a match: terrain renders, player spawns on ground, camera follows.
3. Touch controls: joystick moves, look pad rotates camera, FIRE shoots.
4. Zoom toggle (tap twice) changes FOV and stays until tapped again.
5. Crouch/Prone change player height.
6. Enter a house, open a door (USE), pick up loot; health/armor update.
7. Bots spawn (49); ALIVE counter decrements on kills.
8. Safe zone ring shrinks over ~7 phases; leaving it deals damage.
9. Four drops appear at the configured times.
10. Lucky wheel spins (USE near it) and grants a prize.
11. Save file written to persistentDataPath; coins persist across restarts.

## Known verification gaps
- Building collision and door swing not visually checked.
- Bot AI balance/navigation not tuned.
- URP asset auto-creation path not exercised.
