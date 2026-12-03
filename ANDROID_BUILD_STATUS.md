# Android Build Status

## Summary
- Unity project: `UnityProject/` (Unity **2022.3.20f1**, URP **14.0.8**).
- Target: Android, **ARM64**, **IL2CPP**, Landscape, package id **`com.ironfront.game`**, product **IRON FRONT 3D**, versionCode 62 / versionName 62.0.
- CI: `.github/workflows/unity-android-build.yml` (GameCI `unity-builder@v4`) builds `IronFront3D.apk` and uploads it as an artifact; on a published GitHub Release it also attaches the APK.
- Activation helper: `.github/workflows/unity-activation.yml` produces a Unity `.alf` activation file.

## Current build state: BLOCKED (Unity license)
The repository has **no Unity license secret**. Present secrets: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` (Android signing). Missing: `UNITY_LICENSE`, `UNITY_EMAIL`, `UNITY_PASSWORD`.

GameCI cannot activate Unity without these, so an APK has **not** been produced. This is the single external blocker; all other build scaffolding is in place.

### One-time steps for the repo owner (no local installs required)
1. Run **Actions → "Unity License Activation (request file)" → Run workflow**.
2. Download the `unity-activation-file` artifact (a `.alf`).
3. Open https://license.unity3d.com/manual, sign in with a Unity ID, upload the `.alf`, download the resulting `.ulf`.
4. Add repository secrets (**Settings → Secrets and variables → Actions**):
   - `UNITY_LICENSE` = full text of the `.ulf`
   - `UNITY_EMAIL` = the Unity account email
   - `UNITY_PASSWORD` = the Unity account password
5. Run **"Unity Android Build"**. The APK appears as the `IronFront3D-apk` artifact; on a published Release it is attached as `IronFront3D.apk`.

## Honest caveats
- The C# in `UnityProject/` was written without a Unity Editor in this sandbox, so it has **not been compiled or play-tested**. Expect to fix import/compile issues on the first CI run.
- The first CI run will also generate `Assets/Settings/URP-Asset.asset` and `Assets/Scenes/Boot.unity` via `ProjectSetup` before building.
- No APK exists yet; do not treat any link as a working build until the workflow succeeds.

## Existing web APK (unaffected)
The legacy WebView APK pipeline (`.github/workflows/apk.yml`) still builds from the web project on the `main` branch and is unchanged.
