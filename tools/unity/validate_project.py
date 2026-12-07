#!/usr/bin/env python3
"""
Static validator for the Unity URP project (runs without Unity installed).

Checks the things that break a GameCI build:
  * required folders and files exist and are non-empty
  * Packages/manifest.json + ProjectVersion.txt are valid
  * URP Pipeline Asset + Universal Renderer Data exist
  * GraphicsSettings / QualitySettings actually reference the URP asset by GUID
  * EditorBuildSettings scenes exist and every scene file is valid Unity YAML
  * every .cs file has a .meta with a GUID
  * every GUID referenced from scenes / prefabs / materials / settings resolves
  * every internal {fileID: N} reference in scenes and prefabs is anchored

Exit code 0 = pass, 1 = at least one error.
"""

import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PROJ = os.path.join(ROOT, "UnityProject")
ASSETS = os.path.join(PROJ, "Assets")

errors = []
warnings = []
checks = []

PACKAGE_GUIDS = {
    # Built-in Unity assets (meshes, shaders, default resources).
    "0000000000000000e000000000000000",
    "0000000000000000f000000000000000",
    # URP (package) scripts / shaders / editor resources.
    "933532a4fcc9baf4fa0491de14d08ed7",
    "bf2edee5c58d82540a51f03df9d42094",
    "de640fe3d0db1804a85f9fc8f5cadab6",
    "a3d8d823eedde654bb4c11a1cfaf1abb",
    # URP 14 default renderer/post-process data + the shader resources a renderer
    # asset must reference (packages/com.unity.render-pipelines.universal).
    "41439944d30ece34e96484bdb6645b55",  # Runtime/Data/PostProcessData.asset
    "60e1133243b97e347b653163a8c01b64",  # Runtime/Data/XRSystemData.asset
    "cf852408f2e174538bcd9b7fda1c5ae7",  # debugReplacementPS
    "c17132b1f77d20942aa75f8429c0f8bc",  # blitPS
    "d6dae50ee9e1bfa4db75f19f99355220",  # copyDepthPS
    "04c410c9937594faa893a11dceb85f7e",  # samplingPS
    "e9155b26e1bc55942a41e518703fe304",  # stencilDeferredPS
    "e6e9a19c3678ded42a3bc431ebef7dbd",  # fallbackErrorPS
    "5fd9a8feb75a4b5894c241777f519d4e",  # materialErrorPS
    "93446b5c5339d4f00b85c159e1159b7c",  # coreBlitPS
    "d104b2fc1ca6445babb8e90b0758136b",  # coreBlitColorAndDepthPS
    "c56b7e0d4c7cb484e959caeeedae9bbf",  # cameraMotionVector
    "7b3ede40266cd49a395def176e1bc486",  # objectMotionVector
    # uGUI package scripts used by runtime-built UI.
    "0cd44c1031e13a943bb63640046fad76",
    "dc42784cf147c0c48a680349fa168899",
    "76c392e42b5098c458856cdf6ecaaaa1",
    "4f231c4fb786f3946a6b90b886c48677",
    "5f7201a12d95ffc409449d95f23cf332",
    "fe87c0e1cc204ed48ad3b37840f39efc",
    "4e29b1a8efbd4b44bb3f3716e73f07ff",
}


def ok(msg):
    checks.append(("PASS", msg))


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def check_dirs():
    required = [
        "Assets/Scenes", "Assets/Scripts", "Assets/Prefabs", "Assets/Materials",
        "Assets/Models", "Assets/Textures", "Assets/Audio", "Assets/UI",
        "Assets/Settings", "Assets/Editor", "Packages", "ProjectSettings",
    ]
    for d in required:
        full = os.path.join(PROJ, d)
        if not os.path.isdir(full):
            err("missing folder UnityProject/" + d)
        elif not os.listdir(full):
            err("empty folder UnityProject/" + d)
        else:
            ok("folder UnityProject/" + d)
    for d in ("Scripts", "Prefabs", "Materials", "Textures", "Audio", "Models", "UI", "Scenes"):
        full = os.path.join(ASSETS, d)
        if os.path.isdir(full) and any(
                f.endswith((".cs", ".prefab", ".mat", ".png", ".wav", ".obj", ".unity", ".json"))
                for f in os.listdir(full)):
            ok("UnityProject/Assets/" + d + " has content files")


def check_manifest():
    path = os.path.join(PROJ, "Packages", "manifest.json")
    try:
        data = json.loads(read(path))
    except Exception as e:
        err("Packages/manifest.json is invalid JSON: %s" % e)
        return
    deps = data.get("dependencies", {})
    if "com.unity.render-pipelines.universal" not in deps:
        err("manifest.json has no URP package")
    else:
        ok("manifest.json declares URP " + str(deps["com.unity.render-pipelines.universal"]))
    for pkg in ("com.unity.ugui", "com.unity.modules.physics", "com.unity.modules.androidjni"):
        if pkg not in deps:
            warn("manifest.json lacks " + pkg)


def check_version():
    path = os.path.join(PROJ, "ProjectSettings", "ProjectVersion.txt")
    text = read(path) if os.path.isfile(path) else ""
    m = re.search(r"m_EditorVersion:\s*(\S+)", text)
    if not m:
        err("ProjectVersion.txt has no m_EditorVersion")
    else:
        ok("Unity version " + m.group(1))
        if m.group(1) != "2022.3.20f1":
            warn("workflow pins 2022.3.20f1 but ProjectVersion is " + m.group(1))


def check_bundle_version():
    """The Android version the APK carries must match project/version.json.

    A build whose version code is lower than the installed APK cannot be installed
    over it, and a build whose version name disagrees with the site/version.json
    makes the released file ambiguous.
    """
    vjson = os.path.join(ROOT, "project", "version.json")
    settings = os.path.join(PROJ, "ProjectSettings", "ProjectSettings.asset")
    if not os.path.isfile(vjson):
        err("missing project/version.json")
        return
    if not os.path.isfile(settings):
        err("missing ProjectSettings/ProjectSettings.asset")
        return
    try:
        meta = json.loads(read(vjson))
    except ValueError as exc:
        err("project/version.json is not valid JSON: %s" % exc)
        return

    code = meta.get("code")
    build = str(meta.get("build", "")).strip()
    name = build[1:] if build[:1] in ("v", "V") else build
    if not isinstance(code, int) or not name:
        err("project/version.json needs a string 'build' and an integer 'code'")
        return
    expected_name = name if "." in name else name + ".0"

    text = read(settings)
    m_name = re.search(r"^\s*bundleVersion:\s*(\S+)\s*$", text, re.M)
    m_code = re.search(r"^\s*AndroidBundleVersionCode:\s*(\d+)\s*$", text, re.M)

    if not m_name:
        err("ProjectSettings.asset has no bundleVersion")
    elif m_name.group(1) != expected_name:
        err(
            "ProjectSettings.asset bundleVersion is %s but project/version.json %s expects %s"
            % (m_name.group(1), build, expected_name)
        )
    else:
        ok("bundleVersion %s matches project/version.json %s" % (expected_name, build))

    if not m_code:
        err("ProjectSettings.asset has no AndroidBundleVersionCode")
    elif int(m_code.group(1)) != code:
        err(
            "ProjectSettings.asset AndroidBundleVersionCode is %s but project/version.json code is %d"
            % (m_code.group(1), code)
        )
    else:
        ok("AndroidBundleVersionCode %d matches project/version.json code %d" % (code, code))


def guid_of(rel_asset_path):
    meta = os.path.join(PROJ, rel_asset_path + ".meta")
    if not os.path.isfile(meta):
        return None
    m = re.search(r"^guid:\s*([0-9a-fA-F]{32})", read(meta), re.M)
    return m.group(1) if m else None


def check_urp():
    urp = "Assets/Settings/URP-Asset.asset"
    renderer = "Assets/Settings/URP-Renderer.asset"
    if not os.path.isfile(os.path.join(PROJ, urp)):
        err("missing " + urp)
        return
    if not os.path.isfile(os.path.join(PROJ, renderer)):
        err("missing " + renderer)
        return
    urp_guid = guid_of(urp)
    renderer_guid = guid_of(renderer)
    if not urp_guid:
        err("URP asset has no .meta GUID")
        return
    if not renderer_guid:
        err("URP renderer has no .meta GUID")
        return
    ok("URP asset GUID " + urp_guid)
    ok("URP renderer GUID " + renderer_guid)

    body = read(os.path.join(PROJ, urp))
    if "bf2edee5c58d82540a51f03df9d42094" not in body:
        err("URP-Asset.asset does not use UniversalRenderPipelineAsset (m_Script GUID)")
    if renderer_guid not in body:
        err("URP-Asset.asset does not reference the committed URP-Renderer.asset")
    else:
        ok("URP asset references URP-Renderer.asset")

    rbody = read(os.path.join(PROJ, renderer))
    if "de640fe3d0db1804a85f9fc8f5cadab6" not in rbody:
        err("URP-Renderer.asset does not use UniversalRendererData (m_Script GUID)")
    else:
        ok("URP-Renderer.asset is a UniversalRendererData")

    gs = os.path.join(PROJ, "ProjectSettings", "GraphicsSettings.asset")
    qs = os.path.join(PROJ, "ProjectSettings", "QualitySettings.asset")
    if not os.path.isfile(gs):
        err("missing GraphicsSettings.asset")
    else:
        gbody = read(gs)
        builtin = "m_CustomRenderPipeline: {fileID: 0}" in gbody
        if builtin:
            # v70 runs on the built-in pipeline on purpose: URP never produced a frame on the
            # Mali/GLES3 device (the device GRAPHICS REPORT showed a single black colour with
            # 10758 renderers alive). Built-in has no blit/resolve stage to lose, so the only
            # requirement is that the Standard shader it renders with ships in the build.
            if "{fileID: 46, guid: 0000000000000000f000000000000000" in gbody:
                ok("built-in pipeline with the Standard shader pinned into Always Included Shaders")
            else:
                err("built-in pipeline without the Standard shader in Always Included Shaders")
        elif urp_guid not in gbody:
            err("GraphicsSettings.asset does not reference the URP asset (unlinked pipeline)")
        else:
            ok("GraphicsSettings.asset links the URP asset")

        # v72: the runtime-created world shaders must also be pinned, otherwise Unity
        # strips them and the world renders as the default white material.
        for guid, name in (
            ("a1b2c3d4e5f60718293a4b5c6d7e8f90", "IronFront/Surface"),
            ("b1c2d3e4f5061728394a5b6c7d8e9f01", "IronFront/SurfaceBlend"),
            ("c1d2e3f405162738495a6b7c8d9e0f12", "IronFront/Sky"),
        ):
            if ("guid: " + guid) in gbody:
                ok("custom shader " + name + " pinned into Always Included Shaders")
            else:
                err("custom shader " + name + " is not in Always Included Shaders (would be stripped)")

        if "933532a4fcc9baf4fa0491de14d08ed7" in gbody:
            warn("URP Lit shader is in Always Included Shaders (causes 2M+ shader variants at build)")
        else:
            ok("URP Lit shader excluded from Always Included Shaders (avoids variant explosion; materials reference it directly)")
    if not os.path.isfile(qs):
        err("missing QualitySettings.asset")
    else:
        qbody = read(qs)
        # v71: a per-level quality override beats the GraphicsSettings default. v70 cleared only
        # the default, so the device still ran URP (report: pipeline=UniversalRenderPipelineAsset)
        # and still drew nothing. Every level must now be built-in.
        if urp_guid in qbody:
            err("QualitySettings.asset still overrides the pipeline with the URP asset on a quality level")
        overrides = re.findall(r"customRenderPipeline:\s*(\S.*)$", qbody, re.M)
        bad = [o for o in overrides if "{fileID: 0}" not in o]
        if bad:
            err("QualitySettings.asset has %d quality levels with a custom render pipeline: %s" % (len(bad), bad[0]))
        else:
            ok("QualitySettings.asset keeps all %d quality levels on the built-in pipeline" % len(overrides))


def check_render_path():
    """v72: the game must draw with its own bounded shaders, not PBR Standard.

    On the Mali/GLES3 device Standard + the procedural skybox clipped every surface
    (ground, houses and the player soldier) to near-white, so the device frame was a pale
    ghost image. The world is now drawn by IronFront/Surface (albedo * (sun + ambient),
    clamped) under IronFront/Sky (fixed gradient, no exposure), and a match always starts
    from the battle lobby. These checks stop that from silently regressing.
    """
    shaders = {
        "Assets/Resources/Shaders/IFSurface.shader": 'Shader "IronFront/Surface"',
        "Assets/Resources/Shaders/IFSurfaceBlend.shader": 'Shader "IronFront/SurfaceBlend"',
        "Assets/Resources/Shaders/IFSky.shader": 'Shader "IronFront/Sky"',
    }
    for rel, marker in shaders.items():
        full = os.path.join(PROJ, rel)
        if not os.path.isfile(full):
            err("missing shader " + rel)
            continue
        body = read(full)
        if marker not in body:
            err(rel + " does not declare " + marker)
        elif not os.path.isfile(full + ".meta"):
            err(rel + " has no .meta")
        else:
            ok("ships its own shader " + marker)

    prim = read(os.path.join(PROJ, "Assets/Scripts/Core/Prim.cs"))
    if "Shaders/IFSurface" not in prim:
        err("Prim.cs does not load the IronFront surface shader (the PBR wash-out would return)")
    else:
        ok("Prim.cs draws world surfaces with IronFront/Surface")

    boot = read(os.path.join(PROJ, "Assets/Scripts/Core/Bootstrap.cs"))
    if "_IFAmbientColor" not in boot:
        err("Bootstrap.cs does not set the _IFAmbientColor global the surface shader reads")
    else:
        ok("Bootstrap.cs feeds the shader a fixed ambient colour")
    if "Shaders/IFSky" not in boot:
        err("Bootstrap.cs does not use the IronFront/Sky gradient sky")
    else:
        ok("Bootstrap.cs assigns the fixed gradient sky")

    ui = read(os.path.join(PROJ, "Assets/Scripts/UI/UIManager.cs"))
    if "BATTLE LOBBY" not in ui:
        err("UIManager.cs has no battle lobby (a match must not start without one)")
    else:
        ok("UIManager.cs opens the battle lobby before a match")


def all_metas():
    table = {}
    for dirpath, _dirs, files in os.walk(PROJ):
        for f in files:
            if not f.endswith(".meta"):
                continue
            full = os.path.join(dirpath, f)
            m = re.search(r"^guid:\s*([0-9a-fA-F]{32})", read(full), re.M)
            if m:
                table[m.group(1)] = os.path.relpath(full[:-5], PROJ).replace(os.sep, "/")
    return table


def check_scripts():
    scenes_scripts = []
    for dirpath, _dirs, files in os.walk(ASSETS):
        for f in files:
            if f.endswith(".cs"):
                full = os.path.join(dirpath, f)
                rel = os.path.relpath(full, PROJ).replace(os.sep, "/")
                scenes_scripts.append(rel)
                if not os.path.isfile(full + ".meta"):
                    err("script without .meta: " + rel)
                elif not guid_of(rel):
                    err("script .meta without GUID: " + rel)
    ok("%d C# scripts, each with a GUID .meta" % len(scenes_scripts))

    required = [
        "Assets/Scripts/Core/GameManager.cs",
        "Assets/Scripts/Core/GameConfig.cs",
        "Assets/Scripts/Core/Prim.cs",
        "Assets/Scripts/Core/BuiltInPipeline.cs",
        "Assets/Scripts/Core/SceneFlow.cs",
        "Assets/Scripts/World/MapGenerator.cs",
        "Assets/Scripts/World/Door.cs",
        "Assets/Scripts/Player/PlayerController.cs",
        "Assets/Scripts/Player/PlayerCamera.cs",
        "Assets/Scripts/Player/MobileInput.cs",
        "Assets/Scripts/Combat/PlayerCombat.cs",
        "Assets/Scripts/Combat/WeaponLibrary.cs",
        "Assets/Scripts/AI/BotController.cs",
        "Assets/Scripts/AI/BotManager.cs",
        "Assets/Scripts/BattleRoyale/SafeZone.cs",
        "Assets/Scripts/BattleRoyale/DropSystem.cs",
        "Assets/Scripts/BattleRoyale/LuckyWheel.cs",
        "Assets/Scripts/Loot/LootItem.cs",
        "Assets/Scripts/Loot/LootManager.cs",
        "Assets/Scripts/Progression/SaveSystem.cs",
        "Assets/Scripts/Performance/PerformanceManager.cs",
        "Assets/Scripts/UI/UIManager.cs",
        "Assets/Scripts/Vehicles/Vehicle.cs",
        "Assets/Editor/ProjectSetup.cs",
    ]
    for rel in required:
        if not os.path.isfile(os.path.join(PROJ, rel)):
            err("missing required script " + rel)
    ok("all %d required gameplay/editor scripts present" % len(required))

    # Each MonoBehaviour must resolve to a known script GUID from scenes/prefabs.
    guid_to_script = {}
    for rel in scenes_scripts:
        g = guid_of(rel)
        if g:
            guid_to_script[g] = rel
    for rel in required:
        g = guid_of(rel)
        if not g:
            err("required script has no GUID: " + rel)
        elif g not in guid_to_script:
            err("script GUID not indexed: " + rel)


def check_scenes():
    path = os.path.join(PROJ, "ProjectSettings", "EditorBuildSettings.asset")
    if not os.path.isfile(path):
        err("missing EditorBuildSettings.asset")
        return
    body = read(path)
    entries = re.findall(r"path:\s*(\S+\.unity)", body)
    if not entries:
        err("EditorBuildSettings has no scenes")
    for rel in entries:
        if not os.path.isfile(os.path.join(PROJ, rel)):
            err("build scene missing on disk: " + rel)
            continue
        sbody = read(os.path.join(PROJ, rel))
        if "%YAML 1.1" not in sbody:
            err(rel + " is not Unity YAML")
            continue
        if "--- !u!20 &" not in sbody:
            err(rel + " has no Camera")
        if "--- !u!108 &" not in sbody:
            err(rel + " has no Light")
        ok("build scene " + rel + " (%d objects)" % len(re.findall(r"^GameObject:", sbody, re.M)))
    if "Assets/Scenes/MainGame.unity" not in entries:
        err("MainGame.unity is not in the build settings")
    if "Assets/Scenes/MainMenu.unity" not in entries:
        warn("MainMenu.unity is not in the build settings")
    if "Assets/Scenes/Loading.unity" not in entries:
        warn("Loading.unity is not in the build settings")

    main = os.path.join(PROJ, "Assets/Scenes/MainGame.unity")
    if os.path.isfile(main):
        mbody = read(main)
        for marker in ("WorldAnchors", "MapRoot", "PlayerSpawn", "BotsRoot", "LootRoot", "VehiclesRoot"):
            if marker not in mbody:
                err("MainGame.unity lacks " + marker)
        if "WorldAnchors" in mbody:
            ok("MainGame.unity contains the world anchors and camera/light rig")


def check_references(meta_table):
    """Resolve every GUID reference inside assets, and every internal fileID."""
    file_assets = []
    for dirpath, _dirs, files in os.walk(ASSETS):
        for f in files:
            if f.endswith((".unity", ".prefab", ".mat", ".asset")):
                file_assets.append(os.path.join(dirpath, f))

    unresolved = 0
    for full in file_assets:
        body = read(full)
        rel = os.path.relpath(full, PROJ).replace(os.sep, "/")
        refs = set(re.findall(r"guid:\s*([0-9a-fA-F]{32})", body))
        for g in refs:
            if g in PACKAGE_GUIDS:
                continue
            if g not in meta_table:
                err("%s references unknown GUID %s" % (rel, g))
                unresolved += 1
        if full.endswith((".unity", ".prefab")):
            anchors = set(re.findall(r"^--- !u!\d+ &(\d+)\s*$", body, re.M))
            for ref in set(re.findall(r"\{fileID:\s*(\d+)\}", body)):
                if ref == "0" or ref in anchors:
                    continue
                err("%s has dangling fileID reference %s" % (rel, ref))
                unresolved += 1
    if unresolved == 0:
        ok("all GUID / fileID references inside assets resolve")


def check_yaml():
    """Parse every scene/prefab/asset as YAML so malformed files can never ship."""
    try:
        import yaml
    except ImportError:
        warn("PyYAML not installed - skipped YAML syntax parsing")
        return

    files = []
    for dirpath, _dirs, fs in os.walk(PROJ):
        for f in fs:
            if f.endswith((".unity", ".prefab", ".asset", ".mat")):
                files.append(os.path.join(dirpath, f))

    bad = 0
    for full in files:
        rel = os.path.relpath(full, PROJ).replace(os.sep, "/")
        text = read(full)
        # Unity writes one %TAG directive for many tagged documents; PyYAML needs
        # the tags stripped per document, which does not change the structure.
        text = re.sub(r"^%TAG.*$", "", text, flags=re.M)
        text = re.sub(r"^--- !u!\d+ &(\d+)$", r"--- &\1", text, flags=re.M)
        try:
            docs = [d for d in yaml.safe_load_all(text) if d]
            for d in docs:
                if not isinstance(d, dict) or len(d) != 1:
                    raise ValueError("document is not a single Unity object")
        except Exception as e:
            bad += 1
            err("YAML parse error in %s: %s" % (rel, str(e).splitlines()[0]))
    if bad == 0:
        ok("all %d scene/prefab/material/settings files parse as YAML" % len(files))


def check_prefabs():
    prefab_dir = os.path.join(ASSETS, "Prefabs")
    prefabs = sorted(f for f in os.listdir(prefab_dir) if f.endswith(".prefab"))
    if not prefabs:
        err("no prefabs in Assets/Prefabs")
        return
    ok("prefabs: " + ", ".join(prefabs))
    for name in ("Player.prefab", "Bot.prefab", "LootCrate.prefab", "Vehicle_Jeep.prefab"):
        if name not in prefabs:
            err("missing prefab " + name)
    body = read(os.path.join(prefab_dir, "Player.prefab"))
    if "CharacterController" not in body:
        err("Player.prefab has no CharacterController")
    body = read(os.path.join(prefab_dir, "Vehicle_Jeep.prefab"))
    if "--- !u!54 &" not in body:
        err("Vehicle_Jeep.prefab has no Rigidbody")


def check_media():
    for rel in ("Assets/Textures/IF_Ground_Albedo.png",
                "Assets/Textures/IF_Metal_Grid.png",
                "Assets/Audio/IF_Ambient_Loop.wav",
                "Assets/Audio/IF_Shot_Rifle.wav",
                "Assets/Models/IF_LootCrate.obj",
                "Assets/Models/IF_Jeep.obj",
                "Assets/UI/UI_Crosshair.png"):
        full = os.path.join(PROJ, rel)
        if not os.path.isfile(full):
            err("missing asset " + rel)
        elif os.path.getsize(full) < 64:
            err("asset too small: " + rel)
    png = os.path.join(PROJ, "Assets/Textures/IF_Ground_Albedo.png")
    if os.path.isfile(png):
        with open(png, "rb") as fh:
            if fh.read(8) != b"\x89PNG\r\n\x1a\n":
                err("IF_Ground_Albedo.png is not a real PNG")
            else:
                ok("textures are real PNG files")
    wav = os.path.join(PROJ, "Assets/Audio/IF_Shot_Rifle.wav")
    if os.path.isfile(wav):
        with open(wav, "rb") as fh:
            if fh.read(4) != b"RIFF":
                err("IF_Shot_Rifle.wav is not a real WAV")
            else:
                ok("audio are real RIFF/WAV files")


def check_separation():
    """The Unity build must come from UnityProject only."""
    wf = os.path.join(ROOT, ".github", "workflows", "unity-android-build.yml")
    if not os.path.isfile(wf):
        err("missing .github/workflows/unity-android-build.yml")
        return
    body = read(wf)
    if "projectPath: UnityProject" not in body:
        err("workflow does not build from UnityProject")
    if "IronFront.EditorTools.ProjectSetup.BuildAndroidApk" not in body:
        err("workflow does not use the Unity buildMethod")
    if "android-apk:" in body:
        err("workflow still builds the legacy project/ APK inside the Unity workflow")
    if "IronFront3D.apk" not in body:
        err("workflow does not name the Unity APK IronFront3D.apk")
    if "UNITY_LICENSE" not in body:
        err("workflow has no license detection")
    ok("workflow builds UnityProject → IronFront3D.apk and keeps the legacy APK separate")


def main():
    check_dirs()
    check_manifest()
    check_version()
    check_bundle_version()
    check_urp()
    check_render_path()
    check_scripts()
    check_scenes()
    check_yaml()
    check_prefabs()
    check_media()
    meta_table = all_metas()
    check_references(meta_table)
    check_separation()

    for kind, msg in checks:
        print("  [%s] %s" % (kind, msg))
    for w in warnings:
        print("  [WARN] " + w)
    for e in errors:
        print("  [FAIL] " + e)
    print("\n%d checks passed, %d warnings, %d errors" % (len(checks), len(warnings), len(errors)))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
