# Build Guide

## Automated (GitHub Actions)
Workflow: `.github/workflows/unity-android-build.yml`.

Triggers:
- Push to `unity-urp-migration`
- Manual (workflow_dispatch)
- Published GitHub Release

Pipeline:
1. `actions/checkout` (with LFS).
2. Cache `UnityProject/Library`.
3. `game-ci/unity-builder@v4` with:
   - `projectPath: UnityProject`
   - `unityVersion: 2022.3.20f1`
   - `targetPlatform: Android`
   - `buildMethod: IronFront.EditorTools.ProjectSetup.BuildAndroidApk`
   - Env: `UNITY_LICENSE`, `UNITY_EMAIL`, `UNITY_PASSWORD`
4. Locate `IronFront3D.apk`, upload as artifact `IronFront3D-apk`.
5. On a Release, attach the APK with `softprops/action-gh-release`.

`ProjectSetup.BuildAndroidApk()` (in `Assets/Editor/ProjectSetup.cs`) configures
URP, the boot scene and Android player settings, then calls `BuildPipeline.BuildPlayer`
and writes `UnityProject/Builds/IronFront3D.apk`.

## License requirement
The build step needs a valid Unity license (`UNITY_LICENSE`, `UNITY_EMAIL`,
`UNITY_PASSWORD`). See `ANDROID_BUILD_STATUS.md` for the one-time, Unity Hub-based
activation steps. Without it, the workflow stops at the build step with
"Missing Unity License File".

## Local (optional, not required)
Open `UnityProject/` with Unity Hub at 2022.3.20f1 (Android Build Support + IL2CPP).
Run menu **IRON FRONT → Configure Project**, then build via **File → Build Settings → Android → Build**.
