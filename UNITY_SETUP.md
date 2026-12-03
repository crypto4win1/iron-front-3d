# Unity Setup

- Engine: **Unity 2022.3.20f1** (LTS).
- Render pipeline: **Universal Render Pipeline 14.0.8**.
- Platform: Android (ARM64, IL2CPP), Landscape.
- Package id: `com.ironfront.game` (preserved from the existing Android wrapper).

## Project layout
```
UnityProject/
  Assets/
    Scripts/
      Core/        GameConfig, GameManager, Bootstrap, Prim
      World/       MapGenerator, Door
      Player/      PlayerController, PlayerCamera, MobileInput
      Combat/      WeaponLibrary, PlayerCombat
      Loot/        LootItem, LootManager
      AI/          BotManager, BotController
      BattleRoyale/SafeZone, DropSystem, LuckyWheel
      Progression/ SaveSystem
      UI/          UIManager
      Performance/ PerformanceManager
    Editor/        ProjectSetup (URP, scene, player settings, BuildAndroidApk)
  Packages/manifest.json   (URP + uGUI + engine modules)
  ProjectSettings/ProjectVersion.txt
```

## Boot flow
`Bootstrap` uses `[RuntimeInitializeOnLoadMethod(BeforeSceneLoad)]` to create the
persistent `GameRoot` (GameManager, UIManager, MobileInput, PerformanceManager, a
directional light). The boot scene is empty; the world, player, bots and UI are all
built procedurally at runtime — so the CI build needs no hand-authored scene assets.

## First CI run
`ProjectSetup` (an `[InitializeOnLoad]` editor script) creates:
- `Assets/Settings/URP-Asset.asset` + `Assets/Settings/URP-Renderer.asset`
- `Assets/Scenes/Boot.unity` and sets it in Build Settings
- Android player settings (package id, ARM64, IL2CPP, landscape)

These generated assets are produced by Unity and are intentionally not committed.
