# Known Limitations

This Unity port is a **working core**, not full 1:1 parity with the v61 web game.
The following are not yet implemented or only partially implemented.

## Not implemented
- Parachute / drop-in sequence.
- Vehicles (Sedan, Jeep, Buggy, Bike, Horse, Boat) and vehicle combat.
- Squad teammates, revive/downed system, team commands (DUO/SQUAD use bots only).
- Advanced bot AI: NavMesh pathing, cover, healing, reload state, vehicle use, safe-zone pathing.
- Progression gameplay: 60 stages, stars, chapters, missions, achievements, daily rewards, shop, arsenal, skins, upgrades UI.
- Backpack capacity tiers and full inventory grants (weapon/ammo pickups are visual only).
- Audio system (weapons, footsteps, vehicles, music, ambience).
- Weather, day/night cycle, night vision / IR goggles.
- Custom button layout editor, UI size setting, language switching UI.
- Dynamic resolution scaling, LODs, GPU instancing, occlusion culling tuning.
- LAN multiplayer rebuild (web `js/mp.js` + `server/local.js` remain untouched in the repo).

## Partially implemented
- Combat: hitscan + reload + swap work; no aim-assist, recoil patterns, headshots, damage numbers.
- Bots: spawn/wander/chase/shoot; movement is height-snapped (no collision with buildings).
- Save: schema covers the original `D` fields; only coins/kills/headshots persist through play.
- Performance: adaptive quality + frame cap; no dynamic resolution.

## Verification caveats
- The code **has been compiled** by Unity Cloud Build (Build #2 and #4 succeeded; the v64/v65 failures
  and their C# errors were fixed) — but never in a local Unity Editor.
- A real Unity APK exists (v63 built from Build #4). It was installed and it froze on the menu; the root
  cause (broken `InputManager.asset` axes) is fixed in v66, which still needs its own build.
- No FPS or memory measurements exist for this port; nothing here is measured on a device yet.
- Startup is now instrumented (`[IRON FRONT][STARTUP]` stage timings in logcat) so the next freeze can be
  located to an exact stage instead of guessed.

## Unchanged
The original web project and its APK pipeline on `main` are untouched by this branch.
