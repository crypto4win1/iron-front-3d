# Android Build Status

## Summary
- Unity project: `UnityProject/` (Unity **2022.3.20f1**, URP **14.0.8**).
- Target: Android, **ARM64**, **IL2CPP**, Landscape, package id **`com.ironfront.game`**, product **IRON FRONT 3D**, versionCode 62 / versionName 62.0.
- CI: `.github/workflows/unity-android-build.yml` (GameCI `unity-builder@v4`) builds `IronFront3D.apk`, uploads it as an artifact, and attaches it to a published Release.

## Current build state: BLOCKED (Unity license)
The repository has **no Unity license secret**. Present secrets: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` (Android signing). Missing: `UNITY_LICENSE`, `UNITY_EMAIL`, `UNITY_PASSWORD`.

A real CI run was executed and failed at activation with:
> `Missing Unity License File and no Serial was found. … set the UNITY_LICENSE GitHub secret …`

So an APK has **not** been produced. This is the single external blocker; all other build scaffolding is in place. (GameCI's old `unity-request-activation-file` action is deprecated and no longer works, so license activation is a manual, account-bound step — it cannot be automated without your Unity account.)

### One-time license setup (official GameCI flow)
GameCI now requires the license file to be created locally with Unity Hub — this is unavoidable for a Personal license:
1. Install **Unity Hub** on any computer and sign in with a Unity ID.
2. **Unity Hub → Preferences → Licenses → Add → Get a free personal license.** Make sure the `.ulf` file is actually created.
3. Copy the `.ulf` file:
   - Windows: `C:\ProgramData\Unity\Unity_lic.ulf`
   - macOS: `/Library/Application Support/Unity/Unity_lic.ulf`
   - Linux: `~/.local/share/unity3d/Unity/Unity_lic.ulf`
4. Add repository secrets (**Settings → Secrets and variables → Actions**):
   - `UNITY_LICENSE` = full text of the `.ulf`
   - `UNITY_EMAIL` = the Unity account email
   - `UNITY_PASSWORD` = the Unity account password
5. Sign out of Unity Hub (returns the Personal seat so CI can use it).
6. Run **Actions → "Unity Android Build" → Run workflow** (or push to `unity-urp-migration`). The APK appears as the `IronFront3D-apk` artifact; on a published Release it is attached as `IronFront3D.apk`.

Reference: https://game.ci/docs/github/activation/

## Honest caveats
- The C# in `UnityProject/` was written without a Unity Editor in this sandbox, so it has **not been compiled or play-tested**. Expect to fix import/compile issues on the first successful CI run (after the license is added).
- The first CI run will also generate `Assets/Settings/URP-Asset.asset` and `Assets/Scenes/Boot.unity` via `ProjectSetup` before building.
- No APK exists yet; do not treat any link as a working build until the workflow succeeds.

## Existing web APK (unaffected)
The legacy WebView APK pipeline (`.github/workflows/apk.yml`) still builds from the web project on the `main` branch and is unchanged.
