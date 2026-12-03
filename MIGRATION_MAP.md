# IRON FRONT 3D — Web (v61) → Unity URP Migration Map

Original: Three.js / JavaScript (`project/`), v61.
Target: Unity URP / C#, `UnityProject/` (Unity 2022.3.20f1, URP 14.0.8).

Status legend: **Done** = implemented in C#; **Partial** = core behaviour present, advanced parity pending; **Scaffold** = class/entry exists, not wired to full gameplay; **Todo** = not yet implemented.

| Original system | Unity class(es) | Status | Notes |
|---|---|---|---|
| Map / terrain | `World/MapGenerator` | Done | Seeded rolling Perlin terrain 2400×2000, water level, mesh collider |
| Regions (City/Military/Forest/Desert/Bridge) | `MapGenerator.BuildRegions` | Done | Houses, warehouses, watchtowers, forest, desert rocks/mesas, bridge |
| Roads | `MapGenerator.BuildRoads` | Done | Sampled road segments along terrain |
| Houses + doors + interiors | `MapGenerator.BuildHouse`, `World/Door` | Done | Real hinged doors that block passage; interior loot anchors + furniture |
| Trees / rocks / mesas | `MapGenerator` | Done | Placed with building-footprint avoidance |
| Player movement | `Player/PlayerController` | Done | Walk/run/sprint, jump, crouch, prone, swim clamp, gravity |
| Parachute / drop-in | — | Todo | Not implemented |
| Camera (3rd person) | `Player/PlayerCamera` | Done | Smooth follow, look, toggle zoom, wall avoidance |
| Mobile touch controls | `Player/MobileInput` | Done | Joystick, look pad, hold/toggle buttons |
| Weapons / combat | `Combat/PlayerCombat`, `Combat/WeaponLibrary` | Done | Hitscan, reload, 2-weapon swap, tracers, grenades |
| Loot / inventory | `Loot/LootItem`, `Loot/LootManager` | Partial | Medkit/Armor/Coins apply; Weapon/Ammo/Intel/Grenades are pickups but not yet granted to inventory |
| Backpack capacity | — | Todo | Size tiers not implemented |
| Bots (49) | `AI/BotManager`, `AI/BotController` | Partial | Spawn + wander/chase/shoot; no NavMesh, cover, heal, vehicles |
| Squad / DUO / SQUAD | `GameManager.Mode` | Partial | Mode stored; no AI teammates/revive |
| Safe zone | `BattleRoyale/SafeZone` | Done | 7 phases, shrink, out-of-zone damage, ring |
| Drops (4) | `BattleRoyale/DropSystem` | Done | 55–80s first, 100–150s next, max 4 |
| Lucky wheel (14) | `BattleRoyale/LuckyWheel` | Done | Billboard, 2.6s / 3.4 turns, grants prize |
| Progression (60 stages, stars, XP) | `Progression/SaveSystem` | Partial | Save schema present; stage/star gameplay not built |
| Achievements / daily / shop | — | Todo | Not implemented |
| Save data (D) | `Progression/SaveSystem` | Done | JSON in persistentDataPath + PlayerPrefs fallback, corruption-safe |
| UI (menu/HUD/results) | `UI/UIManager` | Done | Brand palette, SOLO/DUO/SQUAD, health/armor/ammo/alive |
| Shop / Arsenal / Inventory / Challenges / Settings screens | — | Todo | Not implemented |
| Audio | — | Todo | No AudioManager yet |
| Weather / day-night / night vision | — | Todo | Not implemented |
| Performance | `Performance/PerformanceManager` | Partial | Adaptive quality + 60/30 cap; no dynamic resolution |
| LAN multiplayer | `project/js/mp.js`, `server/local.js` | Untouched (web) | Kept in repo; Unity rebuild is a separate phase |

## Preserved on `main`
The original web project (`project/`, `apkmod/`, `game_specs.txt`, existing workflows) is **not modified**. All Unity work is isolated on branch `unity-urp-migration`.
