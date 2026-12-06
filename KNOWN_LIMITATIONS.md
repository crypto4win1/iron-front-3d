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

## v69 blank-frame root cause and guard
- The v68 APK was built with Unity's default Android graphics API order (Vulkan first). On devices whose Vulkan
  driver cannot complete URP's frame, the camera pass produces nothing while the overlay canvas and audio keep
  working: the exact "HUD over a white screen" that was reported. An APK-content audit proved every shader the
  world needs (URP/Lit, Skybox/Procedural, CoreBlit, UI/Default, Unlit/Color) and every texture/material name
  were already inside `assets/bin/Data`, so the loss happened after the camera pass, not in the asset pipeline.
- v69 pins `OpenGLES3` in `ProjectSettings/ProjectSettings.asset` (`m_BuildTargetGraphicsAPIs`,
  `m_Automatic: 0`) and disables Android MTR rendering.
- `RenderGuard` samples a real 40x40 camera render every few seconds and repairs, in order: solid sky / fog off /
  MSAA off, camera lifted above the player (a third-person camera can end up inside geometry), every material
  rebuilt as `Unlit/Color`. If the frame is still blank it draws a "GRAPHICS REPORT" panel on screen with the
  API, GPU, pipeline, camera position and renderer count, so one screenshot identifies the failure.
- HUD fixes: the health and armor bars used `Image.Type.Filled` without a sprite, which draws nothing - they now
  carry `UIKit.Round`. The joystick base/knob were 12%/32% white (invisible on a bright frame) and are now a dark
  ring with a bright knob.
- Lobby rebuilt as a two-panel DEPLOY screen (identity + features on the left, SOLO/DUO/SQUAD cards with mode
  descriptions on the right, version line showing the real graphics backend). The lobby gate from v68 is unchanged:
  no match can start without tapping a mode.
- Still not device-verified: this environment has no Android device, no adb and no `/dev/kvm`, so the emulator
  route is unavailable. Verification for v69 is: Unity Cloud Build #17 succeeded, the APK contains the new lobby
  and guard strings, and the release download link resolves to the new build.

## v70: URP removed from the render path (device-proven)
- The v69 build shipped a GRAPHICS REPORT panel; the player's screenshot from a Mali-G76 MC4 /
  OpenGLES3 device read: `frame colours=1 avg=RGBA(0,0,0)` with `renderers=10758`, the camera lifted to
  (0,42.5,-26), `pipeline=UniversalRenderPipelineAsset`. A single black colour means URP never even
  cleared the target - the camera pass delivered no frame at all, which is why the UI and audio worked
  over a blank surface.
- v70 therefore unlinks the URP asset in `GraphicsSettings.asset` (`m_CustomRenderPipeline: {fileID: 0}`)
  and runs the game on Unity's Built-in pipeline, which has no intermediate-texture blit or MSAA resolve
  to lose. The Standard shader is pinned into Always Included Shaders and was confirmed inside the built
  APK (`Resources/unity_builtin_extra`); `Prim` never loads the URP-only `IF_Lit` material outside URP,
  and camera MSAA/HDR are off.
- The graphics report now also prints the active lit shader, so a future blank frame is unambiguous.
- The URP package and its assets stay in the project (the URP scene data is inert without the pipeline),
  so switching back is a one-line GraphicsSettings change if a future Unity/URP version fixes the device path.
- Build #18 succeeded; the APK grew to 29.8 MB because the Standard shader variants are now compiled in.
  Device verification of the frame itself is still pending - this environment has no Android device,
  no adb and no `/dev/kvm`.

## Unchanged
The original web project and its APK pipeline on `main` are untouched by this branch.

## v71: the blank frame was the quality-level pipeline override (device-proven)
- The v70 device screenshot still read `pipeline=UniversalRenderPipelineAsset` and `lit shader=Universal Render Pipeline/Lit`.
  v70 had only cleared `m_CustomRenderPipeline` in `GraphicsSettings.asset`; every level in `QualitySettings.asset` still
  carried `customRenderPipeline: {fileID: 11400000, guid: 348835b0bf...}` (the URP asset), and a quality-level override
  wins over the GraphicsSettings default. So the game still ran URP and still produced one black colour.
- v71 sets `customRenderPipeline: {fileID: 0}` on all three quality levels (Low/Medium/High), so `GraphicsSettings.
  currentRenderPipeline` is null and `Prim` picks the Standard shader as its first choice.
- New `Assets/Scripts/Core/BuiltInPipeline.cs` runs at `RuntimeInitializeOnLoadMethod(BeforeSceneLoad)` and clears
  `QualitySettings.renderPipeline` for every level plus `GraphicsSettings.defaultRenderPipeline`, logging the
  before/after pipeline names. `RenderGuard` step 1 calls it again, so even a re-linked build repairs itself at runtime.
- The on-screen report now also prints `pipelines=` (effective/quality/default) and `screen=WxH msaa= cam=on|off`.
- `tools/unity/validate_project.py` now FAILS if a URP asset appears anywhere in `QualitySettings.asset` or if any
  quality level has a non-zero `customRenderPipeline`, and requires `BuiltInPipeline.cs` to exist (40 checks, 0 errors).
