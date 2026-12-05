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

## v68 rendering caveat
- The blank-world bug (UI drawn over a white screen) was traced to `Assets/Settings/URP-Renderer.asset`
  having no `shaders` / `postProcessData`: URP rendered into an intermediate texture and the final blit had
  no shader, so no pixel reached the screen while the overlay canvas kept drawing. The asset now carries the
  full URP 14 resource set, the editor rebuilds it if anything is missing, and `RenderDiag` logs a real
  pixel read-back (`RENDER CHECK ... 3D OK`), which is the proof to look for in logcat.
- Textures, sky, fog, transparent water and the 3D beveled buttons are source-level changes; no APK was built
  in this environment, so none of it is device-verified yet.

## Verification caveats
- The code **has been compiled** by Unity Cloud Build (Build #2 and #4 succeeded; the v64/v65 failures
  and their C# errors were fixed) — but never in a local Unity Editor.
- A real Unity APK exists (v63 built from Build #4). It was installed and the menu did not respond to taps.
  Two root causes were found and fixed in source, neither of them confirmed on a device yet:
  1. v66 — broken `InputManager.asset` axes throwing inside `StandaloneInputModule.Process()`.
  2. v67 — the `EventSystem` was created as a plain root object instead of a child of the persistent
     `GameRoot`, so a `Single`-mode scene load could leave the canvas drawing with no pointer module:
     buttons painted, no click, no exception. `UIManager.EnsureEventSystem` now owns it under `GameRoot`,
     re-asserts it on every scene change, and self-heals every 2 s if it ever disappears.
- v67 is source-only: it has not been built (no Unity Build Automation credentials in this environment) and
  has not been run on an Android device. The menu-tap fix is therefore reasoned and instrumented, not
  device-verified. Every tap, scene load and match stage now logs under `[IRON FRONT]` in logcat so the next
  build pinpoints the exact stop point.
- No FPS or memory measurements exist for this port; nothing here is measured on a device yet.
- Startup is now instrumented (`[IRON FRONT][STARTUP]` stage timings in logcat) so the next freeze can be
  located to an exact stage instead of guessed.

## v68 lobby gate
- The app now opens on the lobby and no match can start without an explicit SOLO/DUO/SQUAD tap:
  `GameManager.RequestMatch` is the only entry point, `MainGame` loaded without it is bounced back to the
  lobby, and `StartMatch` refuses to run. The battle HUD stays hidden until the world build finishes (the
  lobby shows a `PREPARING BATTLE · <stage>` line instead), so a slow start can no longer look like a frozen
  white screen with controls on it.
- Source-level only: no APK was built with this change, so the lobby flow is not device-verified.

## Unchanged
The original web project and its APK pipeline on `main` are untouched by this branch.
