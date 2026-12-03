#!/usr/bin/env python3
"""
IRON FRONT 3D - deterministic Unity project asset generator.

Writes the binary-free parts of the Unity project:
  * Assets/Settings/URP-Asset.asset (UniversalRenderPipelineAsset)
  * Assets/Settings/URP-Renderer.asset (UniversalRendererData)
  * Assets/Materials/*.mat, Assets/Resources/Materials/IF_Lit.mat
  * Assets/Prefabs/*.prefab
  * Assets/Scenes/{Loading,MainMenu,MainGame}.unity
  * ProjectSettings/{ProjectSettings,GraphicsSettings,QualitySettings,
                     EditorBuildSettings,TagManager,TimeManager,InputManager}.asset
  * .meta files with stable GUIDs for every script / asset / folder that is
    referenced by another asset (so references never break between machines).

Unity itself is not required. Running this script twice produces byte-identical
output, so the generated files can be committed.
"""

import hashlib
import os
import textwrap

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PROJ = os.path.join(ROOT, "UnityProject")
ASSETS = os.path.join(PROJ, "Assets")

# ---------------------------------------------------------------- GUID helpers
# Package shader / script GUIDs (stable across URP 12-14).
URP_LIT_SHADER = "933532a4fcc9baf4fa0491de14d08ed7"   # Universal Render Pipeline/Lit
URP_ASSET_SCRIPT = "bf2edee5c58d82540a51f03df9d42094"  # UniversalRenderPipelineAsset
URP_RENDERER_SCRIPT = "de640fe3d0db1804a85f9fc8f5cadab6"  # UniversalRendererData
URP_EDITOR_RESOURCES = "a3d8d823eedde654bb4c11a1cfaf1abb"
UNITY_DEFAULT_ICON = "0000000000000000f000000000000000"


def guid(relpath):
    """Stable 32 hex char GUID derived from the asset path inside UnityProject."""
    return hashlib.md5(("ironfront-unity:" + relpath.replace(os.sep, "/")).encode()).hexdigest()


def asset_guid(relpath_from_assets):
    return guid("Assets/" + relpath_from_assets)


def write(relpath, text):
    path = os.path.join(PROJ, relpath)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", newline="\n") as f:
        f.write(text if text.endswith("\n") else text + "\n")


# ------------------------------------------------------------------- URP set-up
def urp_asset():
    renderer = asset_guid("Settings/URP-Renderer.asset")
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!114 &11400000
MonoBehaviour:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: 0}}
  m_Enabled: 1
  m_EditorHideFlags: 0
  m_Script: {{fileID: 11500000, guid: {URP_ASSET_SCRIPT}, type: 3}}
  m_Name: URP-Asset
  m_EditorClassIdentifier: 
  k_AssetVersion: 11
  k_AssetPreviousVersion: 11
  m_RendererType: 1
  m_RendererData: {{fileID: 0}}
  m_RendererDataList:
  - {{fileID: 11400000, guid: {renderer}, type: 2}}
  m_DefaultRendererIndex: 0
  m_RequireDepthTexture: 0
  m_RequireOpaqueTexture: 0
  m_OpaqueDownsampling: 1
  m_SupportsTerrainHoles: 1
  m_SupportsHDR: 0
  m_HDRColorBufferPrecision: 0
  m_MSAA: 4
  m_RenderScale: 0.9
  m_UpscalingFilter: 1
  m_FsrOverrideSharpness: 0
  m_FsrSharpness: 0.92
  m_EnableLODCrossFade: 1
  m_LODCrossFadeDitheringType: 1
  m_ShEvalMode: 0
  m_MainLightRenderingMode: 1
  m_MainLightShadowsSupported: 1
  m_MainLightShadowmapResolution: 1024
  m_AdditionalLightsRenderingMode: 0
  m_AdditionalLightsPerObjectLimit: 4
  m_AdditionalLightShadowsSupported: 0
  m_AdditionalLightsShadowmapResolution: 512
  m_ShadowDistance: 110
  m_ShadowCascadeCount: 2
  m_Cascade2Split: 0.25
  m_Cascade3Split: {{x: 0.1, y: 0.3}}
  m_Cascade4Split: {{x: 0.067, y: 0.2, z: 0.467}}
  m_CascadeBorder: 0.2
  m_ShadowDepthBias: 1
  m_ShadowNormalBias: 1
  m_SoftShadowsSupported: 1
  m_ConservativeEnclosingSphere: 1
  m_NumIterationsEnclosingSphere: 64
  m_SoftShadowQuality: 1
  m_StoreActionsOptimization: 0
  m_UseSRPBatcher: 1
  m_SupportsDynamicBatching: 0
  m_MixedLightingSupported: 1
  m_SupportsLightCookies: 1
  m_SupportsLightLayers: 1
  m_DebugLevel: 0
  m_UseAdaptivePerformance: 1
  m_ColorGradingMode: 0
  m_ColorGradingLutSize: 24
  m_UseFastSRGBLinearConversion: 1
  m_ShadowType: 1
  m_LocalShadowsSupported: 0
  m_LocalShadowsAtlasResolution: 256
  m_MaxPixelLights: 0
  m_ShadowAtlasResolution: 256
  m_VolumeFrameworkUpdateMode: 0
  m_EditorResourcesAsset: {{fileID: 11400000, guid: {URP_EDITOR_RESOURCES}, type: 2}}
"""


def urp_renderer():
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!114 &11400000
MonoBehaviour:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: 0}}
  m_Enabled: 1
  m_EditorHideFlags: 0
  m_Script: {{fileID: 11500000, guid: {URP_RENDERER_SCRIPT}, type: 3}}
  m_Name: URP-Renderer
  m_EditorClassIdentifier: 
  m_RenderingMode: 0
  m_DepthPrimingMode: 0
  m_CopyDepthMode: 0
  m_AccurateGbufferNormals: 0
  m_IntermediateTextureMode: 1
  m_UseNativeRenderPass: 0
  m_RendererFeatures: []
  m_RendererFeatureMap: 
  postProcessData: {{fileID: 0}}
  m_AssetVersion: 2
  m_OpaqueLayerMask:
    serializedVersion: 2
    m_Bits: 4294967295
  m_TransparentLayerMask:
    serializedVersion: 2
    m_Bits: 4294967295
  m_DefaultStencilState:
    overrideStencilState: 0
    stencilReference: 0
    stencilCompareFunction: 8
    passOperation: 2
    failOperation: 0
    zFailOperation: 0
  m_ShadowTransparentReceive: 1
"""


# -------------------------------------------------------------------- materials
MATERIALS = {
    "IF_Ground": (0.30, 0.42, 0.22, 0.05, 0.0),
    "IF_Wall": (0.78, 0.74, 0.66, 0.10, 0.0),
    "IF_Roof": (0.35, 0.30, 0.26, 0.08, 0.0),
    "IF_Road": (0.22, 0.22, 0.24, 0.20, 0.0),
    "IF_Water": (0.09, 0.28, 0.55, 0.85, 0.0),
    "IF_TreeBark": (0.35, 0.24, 0.14, 0.05, 0.0),
    "IF_TreeLeaves": (0.18, 0.40, 0.20, 0.05, 0.0),
    "IF_Metal": (0.45, 0.47, 0.45, 0.55, 0.9),
    "IF_Gold": (1.00, 0.835, 0.29, 0.70, 0.9),
    "IF_BotRed": (0.65, 0.20, 0.20, 0.15, 0.0),
    "IF_PlayerGreen": (0.22, 0.50, 0.24, 0.15, 0.0),
    "IF_White": (1.00, 1.00, 1.00, 0.20, 0.0),
}


def material(name):
    r, g, b, smooth, metal = MATERIALS[name]
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!21 &2100000
Material:
  serializedVersion: 8
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_Name: {name}
  m_Shader: {{fileID: 4800000, guid: {URP_LIT_SHADER}, type: 3}}
  m_Parent: {{fileID: 0}}
  m_ModifiedSerializedProperties: 0
  m_ValidKeywords: []
  m_InvalidKeywords: []
  m_LightmapFlags: 4
  m_EnableInstancingVariants: 0
  m_DoubleSidedGI: 0
  m_CustomRenderQueue: -1
  stringTagMap:
    RenderType: Opaque
  disabledShaderPasses: []
  m_LockedProperties: 
  m_SavedProperties:
    serializedVersion: 3
    m_TexEnvs:
    - _BaseMap:
        m_Texture: {{fileID: 0}}
        m_Scale: {{x: 1, y: 1}}
        m_Offset: {{x: 0, y: 0}}
    - _BumpMap:
        m_Texture: {{fileID: 0}}
        m_Scale: {{x: 1, y: 1}}
        m_Offset: {{x: 0, y: 0}}
    - _EmissionMap:
        m_Texture: {{fileID: 0}}
        m_Scale: {{x: 1, y: 1}}
        m_Offset: {{x: 0, y: 0}}
    - _MetallicGlossMap:
        m_Texture: {{fileID: 0}}
        m_Scale: {{x: 1, y: 1}}
        m_Offset: {{x: 0, y: 0}}
    - _OcclusionMap:
        m_Texture: {{fileID: 0}}
        m_Scale: {{x: 1, y: 1}}
        m_Offset: {{x: 0, y: 0}}
    m_Floats:
    - _AlphaClip: 0
    - _Blend: 0
    - _BumpScale: 1
    - _ClearCoatMask: 0
    - _ClearCoatSmoothness: 0
    - _Cull: 2
    - _Cutoff: 0.5
    - _DetailAlbedoMapScale: 1
    - _DetailNormalMapScale: 1
    - _EnvironmentReflections: 1
    - _Metallic: {metal}
    - _OcclusionStrength: 1
    - _QueueOffset: 0
    - _ReceiveShadows: 1
    - _Smoothness: {smooth}
    - _SmoothnessTextureChannel: 0
    - _SpecularHighlights: 1
    - _Surface: 0
    - _WorkflowMode: 1
    - _ZWrite: 1
    m_Colors:
    - _BaseColor: {{r: {r}, g: {g}, b: {b}, a: 1}}
    - _Color: {{r: {r}, g: {g}, b: {b}, a: 1}}
    - _EmissionColor: {{r: 0, g: 0, b: 0, a: 1}}
    - _SpecColor: {{r: 0.2, g: 0.2, b: 0.2, a: 1}}
  m_BuildTextureStacks: []
"""


# ---------------------------------------------------------------- prefab helpers
BUILTIN_MESH = {
    "Cube": 10202,
    "Cylinder": 10206,
    "Sphere": 10207,
    "Capsule": 10208,
    "Plane": 10209,
    "Quad": 10210,
}


def go_block(fid, name, components, layer=0, tag="Untagged", active=1):
    comps = "\n".join(f"  - component: {{fileID: {c}}}" for c in components)
    return f"""--- !u!1 &{fid}
GameObject:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  serializedVersion: 6
  m_Component:
{comps}
  m_Layer: {layer}
  m_Name: {name}
  m_TagString: {tag}
  m_Icon: {{fileID: 0}}
  m_NavMeshLayer: 0
  m_StaticEditorFlags: 0
  m_IsActive: {active}
"""


def transform_block(fid, go, pos=(0, 0, 0), rot=(0, 0, 0, 1), scale=(1, 1, 1),
                    children=(), parent=0, order=0, euler=None):
    x, y, z, w = rot
    ex, ey, ez = euler if euler else (0, 0, 0)
    kids = "\n".join(f"  - {{fileID: {c}}}" for c in children)
    children_block = ("  m_Children:\n" + kids) if kids else "  m_Children: []"
    return f"""--- !u!4 &{fid}
Transform:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  serializedVersion: 2
  m_LocalRotation: {{x: {x}, y: {y}, z: {z}, w: {w}}}
  m_LocalPosition: {{x: {pos[0]}, y: {pos[1]}, z: {pos[2]}}}
  m_LocalScale: {{x: {scale[0]}, y: {scale[1]}, z: {scale[2]}}}
  m_ConstrainProportionsScale: 0
{children_block}
  m_Father: {{fileID: {parent}}}
  m_RootOrder: {order}
  m_LocalEulerAnglesHint: {{x: {ex}, y: {ey}, z: {ez}}}
"""


def mesh_filter(fid, go, mesh="Cube"):
    return f"""--- !u!33 &{fid}
MeshFilter:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Mesh: {{fileID: {BUILTIN_MESH[mesh]}, guid: 0000000000000000e000000000000000, type: 0}}
"""


def mesh_renderer(fid, go, mat_asset):
    return f"""--- !u!23 &{fid}
MeshRenderer:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Enabled: 1
  m_CastShadows: 1
  m_ReceiveShadows: 1
  m_DynamicOccludee: 1
  m_StaticShadowCaster: 0
  m_MotionVectors: 1
  m_LightProbeUsage: 1
  m_ReflectionProbeUsage: 1
  m_RayTracingMode: 2
  m_RayTraceProcedural: 0
  m_RenderingLayerMask: 1
  m_RendererPriority: 0
  m_Materials:
  - {{fileID: 2100000, guid: {asset_guid(mat_asset)}, type: 2}}
  m_StaticBatchInfo:
    firstSubMesh: 0
    subMeshCount: 0
  m_StaticBatchRoot: {{fileID: 0}}
  m_ProbeAnchor: {{fileID: 0}}
  m_LightProbeVolumeOverride: {{fileID: 0}}
  m_ScaleInLightmap: 1
  m_ReceiveGI: 1
  m_PreserveUVs: 0
  m_IgnoreNormalsForChartDetection: 0
  m_ImportantGI: 0
  m_StitchLightmapSeams: 1
  m_SelectedEditorRenderState: 3
  m_MinimumChartSize: 4
  m_AutoUVMaxDistance: 0.5
  m_AutoUVMaxAngle: 89
  m_LightmapParameters: {{fileID: 0}}
  m_SortingLayerID: 0
  m_SortingLayer: 0
  m_SortingOrder: 0
  m_AdditionalVertexStreams: {{fileID: 0}}
"""


def box_collider(fid, go, size=(1, 1, 1), center=(0, 0, 0), trigger=0):
    return f"""--- !u!65 &{fid}
BoxCollider:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Material: {{fileID: 0}}
  m_IncludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_ExcludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_LayerOverridePriority: 0
  m_IsTrigger: {trigger}
  m_Enabled: 1
  serializedVersion: 3
  m_Size: {{x: {size[0]}, y: {size[1]}, z: {size[2]}}}
  m_Center: {{x: {center[0]}, y: {center[1]}, z: {center[2]}}}
"""


def capsule_collider(fid, go, height=1.8, radius=0.35, center=(0, 0.9, 0), trigger=0):
    return f"""--- !u!136 &{fid}
CapsuleCollider:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Material: {{fileID: 0}}
  m_IncludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_ExcludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_LayerOverridePriority: 0
  m_IsTrigger: {trigger}
  m_Enabled: 1
  m_Radius: {radius}
  m_Height: {height}
  m_Direction: 1
  m_Center: {{x: {center[0]}, y: {center[1]}, z: {center[2]}}}
"""


def character_controller(fid, go):
    return f"""--- !u!143 &{fid}
CharacterController:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Material: {{fileID: 0}}
  m_IncludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_ExcludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_LayerOverridePriority: 0
  m_IsTrigger: 0
  m_Enabled: 1
  serializedVersion: 3
  m_Height: 1.8
  m_Radius: 0.35
  m_SlopeLimit: 50
  m_StepOffset: 0.5
  m_SkinWidth: 0.08
  m_MinMoveDistance: 0.001
  m_Center: {{x: 0, y: 0.9, z: 0}}
"""


def rigidbody(fid, go, mass=1200, drag=0.05, angular=0.05):
    return f"""--- !u!54 &{fid}
Rigidbody:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  serializedVersion: 4
  m_Mass: {mass}
  m_Drag: {drag}
  m_AngularDrag: {angular}
  m_CenterOfMass: {{x: 0, y: 0, z: 0}}
  m_InertiaTensor: {{x: 1, y: 1, z: 1}}
  m_InertiaRotation: {{x: 0, y: 0, z: 0, w: 1}}
  m_IncludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_ExcludeLayers:
    serializedVersion: 2
    m_Bits: 0
  m_ImplicitCom: 1
  m_ImplicitTensor: 1
  m_UseGravity: 1
  m_IsKinematic: 0
  m_Interpolate: 1
  m_Constraints: 0
  m_CollisionDetection: 1
"""


def mono(fid, go, script_asset, fields=""):
    return f"""--- !u!114 &{fid}
MonoBehaviour:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Enabled: 1
  m_EditorHideFlags: 0
  m_Script: {{fileID: 11500000, guid: {asset_guid(script_asset)}, type: 3}}
  m_Name: 
  m_EditorClassIdentifier: 
{fields}"""


def header():
    return "%YAML 1.1\n%TAG !u! tag:unity3d.com,2011:\n"


# ---------------------------------------------------------------------- prefabs
def prefabs():
    # Player: CharacterController + PlayerController + PlayerCombat + visual rig
    # Player: CharacterController + PlayerController + PlayerCombat + visual rig
    parts = [header(),
             go_block(100000, "Player", [100001, 100002, 100010, 100011], tag="Player"),
             transform_block(100001, 100000, pos=(0, 2, 0), children=[100021]),
             character_controller(100002, 100000),
             mono(100010, 100000, "Scripts/Player/PlayerController.cs",
                  "  Walk: 4.5\n  Run: 7\n  Sprint: 9.5\n  Jump: 7\n  Gravity: -20\n"
                  "  Health: 100\n  Armor: 0\n  IsAlive: 1\n"),
             mono(100011, 100000, "Scripts/Combat/PlayerCombat.cs", ""),
             go_block(100020, "Body", [100021, 100022, 100023]),
             transform_block(100021, 100020, pos=(0, 0.9, 0), parent=100001, order=0,
                             scale=(0.7, 1.6, 0.5)),
             mesh_filter(100022, 100020, "Cube"),
             mesh_renderer(100023, 100020, "Materials/IF_PlayerGreen.mat")]
    write("Assets/Prefabs/Player.prefab", "".join(parts))

    # Bot
    parts = [header(),
             go_block(200000, "Bot", [200001, 200002, 200010], tag="Bot"),
             transform_block(200001, 200000, children=[200021]),
             capsule_collider(200002, 200000),
             mono(200010, 200000, "Scripts/AI/BotController.cs",
                  "  Health: 100\n  Speed: 3.2\n"),
             go_block(200020, "Body", [200021, 200022]),
             transform_block(200021, 200020, pos=(0, 0.9, 0), parent=200001,
                             scale=(0.7, 1.7, 0.5)),
             mesh_filter(200022, 200020, "Cube"),
             mesh_renderer(200023, 200020, "Materials/IF_BotRed.mat")]
    write("Assets/Prefabs/Bot.prefab", "".join(parts))

    # Loot crate
    parts = [header(),
             go_block(300000, "LootCrate", [300001, 300002, 300010], tag="Loot"),
             transform_block(300001, 300000, scale=(0.55, 0.55, 0.55), children=[300021]),
             box_collider(300002, 300000, trigger=1),
             mono(300010, 300000, "Scripts/Loot/LootItem.cs", "  Type: 0\n"),
             go_block(300020, "Crate", [300021, 300022]),
             transform_block(300021, 300020, parent=300001),
             mesh_filter(300022, 300020, "Cube"),
             mesh_renderer(300023, 300020, "Materials/IF_Metal.mat")]
    write("Assets/Prefabs/LootCrate.prefab", "".join(parts))

    # Door
    parts = [header(),
             go_block(400000, "Door", [400001, 400002, 400010], tag="Door"),
             transform_block(400001, 400000, children=[400021]),
             box_collider(400002, 400000, size=(0.12, 2.6, 2.2), center=(0, 1.3, 1.1)),
             mono(400010, 400000, "Scripts/World/Door.cs", "  OpenAngle: 100\n"),
             go_block(400020, "Leaf", [400021, 400022]),
             transform_block(400021, 400020, pos=(0, 1.3, 1.1), parent=400001,
                             scale=(0.12, 2.6, 2.2)),
             mesh_filter(400022, 400020, "Cube"),
             mesh_renderer(400023, 400020, "Materials/IF_Roof.mat")]
    write("Assets/Prefabs/Door.prefab", "".join(parts))

    # Vehicle (jeep)
    parts = [header(),
             go_block(500000, "Vehicle_Jeep", [500001, 500002, 500003, 500010], tag="Vehicle"),
             transform_block(500001, 500000, children=[500021]),
             box_collider(500002, 500000, size=(2.0, 1.8, 4.0), center=(0, 0.9, 0)),
             rigidbody(500003, 500000),
             mono(500010, 500000, "Scripts/Vehicles/Vehicle.cs",
                  "  Kind: 0\n  MaxSpeed: 22\n  Acceleration: 9\n  TurnSpeed: 70\n"
                  "  Health: 260\n  SeatOffset: {x: 0, y: 1.8, z: 0}\n"),
             go_block(500020, "Body", [500021, 500022]),
             transform_block(500021, 500020, pos=(0, 0.9, 0), parent=500001,
                             scale=(2.0, 0.9, 4.0)),
             mesh_filter(500022, 500020, "Cube"),
             mesh_renderer(500023, 500020, "Materials/IF_Metal.mat")]
    write("Assets/Prefabs/Vehicle_Jeep.prefab", "".join(parts))

    # Lucky wheel
    parts = [header(),
             go_block(600000, "LuckyWheel", [600001, 600010]),
             transform_block(600001, 600000, pos=(0, 3, 11), children=[600021]),
             mono(600010, 600000, "Scripts/BattleRoyale/LuckyWheel.cs", ""),
             go_block(600020, "Disc", [600021, 600022]),
             transform_block(600021, 600020, parent=600001, scale=(6.4, 0.15, 6.4)),
             mesh_filter(600022, 600020, "Cylinder"),
             mesh_renderer(600023, 600020, "Materials/IF_Gold.mat")]
    write("Assets/Prefabs/LuckyWheel.prefab", "".join(parts))


# ----------------------------------------------------------------------- scenes
def scene_settings(fog=1):
    return f"""--- !u!29 &1
OcclusionCullingSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 2
  m_OcclusionBakeSettings:
    smallestOccluder: 5
    smallestHole: 0.25
    backfaceThreshold: 100
  m_SceneGUID: 00000000000000000000000000000000
  m_OcclusionCullingData: {{fileID: 0}}
--- !u!104 &2
RenderSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 9
  m_Fog: {fog}
  m_FogColor: {{r: 0.45, g: 0.53, b: 0.62, a: 1}}
  m_FogMode: 3
  m_FogDensity: 0.0015
  m_LinearFogStart: 0
  m_LinearFogEnd: 300
  m_AmbientSkyColor: {{r: 0.52, g: 0.58, b: 0.66, a: 1}}
  m_AmbientEquatorColor: {{r: 0.36, g: 0.4, b: 0.46, a: 1}}
  m_AmbientGroundColor: {{r: 0.2, g: 0.22, b: 0.25, a: 1}}
  m_AmbientIntensity: 1
  m_AmbientMode: 3
  m_SubtractiveShadowColor: {{r: 0.42, g: 0.478, b: 0.627, a: 1}}
  m_SkyboxMaterial: {{fileID: 0}}
  m_HaloStrength: 0.5
  m_FlareStrength: 1
  m_FlareFadeSpeed: 3
  m_HaloTexture: {{fileID: 0}}
  m_SpotCookie: {{fileID: 10001, guid: 0000000000000000e000000000000000, type: 0}}
  m_DefaultReflectionMode: 0
  m_DefaultReflectionResolution: 128
  m_ReflectionBounces: 1
  m_ReflectionIntensity: 1
  m_CustomReflection: {{fileID: 0}}
  m_Sun: {{fileID: 0}}
  m_IndirectSpecularColor: {{r: 0, g: 0, b: 0, a: 1}}
  m_UseRadianceAmbientProbe: 0
--- !u!157 &3
LightmapSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 12
  m_GIWorkflowMode: 1
  m_GISettings:
    serializedVersion: 2
    m_BounceScale: 1
    m_IndirectOutputScale: 1
    m_AlbedoBoost: 1
    m_EnvironmentLightingMode: 0
    m_EnableBakedLightmaps: 0
    m_EnableRealtimeLightmaps: 0
  m_LightmapEditorSettings:
    serializedVersion: 12
    m_Resolution: 2
    m_BakeResolution: 40
    m_AtlasSize: 1024
    m_AO: 0
    m_AOMaxDistance: 1
    m_CompAOExponent: 1
    m_CompAOExponentDirect: 0
    m_ExtractAmbientOcclusion: 0
    m_Padding: 2
    m_LightmapParameters: {{fileID: 0}}
    m_LightmapsBakeMode: 1
    m_TextureCompression: 1
    m_FinalGather: 0
    m_FinalGatherFiltering: 1
    m_FinalGatherRayCount: 256
    m_ReflectionCompression: 2
    m_MixedBakeMode: 2
    m_BakeBackend: 1
    m_PVRSampling: 1
    m_PVRDirectSampleCount: 32
    m_PVRSampleCount: 512
    m_PVRBounces: 2
    m_PVREnvironmentSampleCount: 256
    m_PVREnvironmentReferencePointCount: 2048
    m_PVRFilteringMode: 1
    m_PVRDenoiserTypeDirect: 1
    m_PVRDenoiserTypeIndirect: 1
    m_PVRDenoiserTypeAO: 1
    m_PVRFilterTypeDirect: 0
    m_PVRFilterTypeIndirect: 0
    m_PVRFilterTypeAO: 0
    m_PVREnvironmentMIS: 1
    m_PVRCulling: 1
    m_PVRFilteringGaussRadiusDirect: 1
    m_PVRFilteringGaussRadiusIndirect: 5
    m_PVRFilteringGaussRadiusAO: 2
    m_PVRFilteringAtrousPositionSigmaDirect: 0.5
    m_PVRFilteringAtrousPositionSigmaIndirect: 2
    m_PVRFilteringAtrousPositionSigmaAO: 1
    m_ExportTrainingData: 0
    m_TrainingDataDestination: TrainingData
    m_LightProbeSampleCountMultiplier: 4
  m_LightingDataAsset: {{fileID: 0}}
  m_LightingSettings: {{fileID: 0}}
--- !u!196 &4
NavMeshSettings:
  serializedVersion: 2
  m_ObjectHideFlags: 0
  m_BuildSettings:
    serializedVersion: 3
    agentTypeID: 0
    agentRadius: 0.5
    agentHeight: 2
    agentSlope: 45
    agentClimb: 0.4
    ledgeDropHeight: 0
    maxJumpAcrossDistance: 0
    minRegionArea: 2
    manualCellSize: 0
    cellSize: 0.16666667
    manualTileSize: 0
    tileSize: 256
    buildHeightMesh: 0
    maxJobWorkers: 0
    preserveTilesOutsideBounds: 0
    debug:
      m_Flags: 0
  m_NavMeshData: {{fileID: 0}}
"""


def camera_go(base, name="Main Camera", tag="MainCamera", pos=(0, 3, -8), rot=(10, 0, 0)):
    x, y, z, w = rot_quat(10, 0, 0)
    return "".join([
        go_block(base + 0, name, [base + 1, base + 2, base + 3], tag=tag),
        transform_block(base + 1, base + 0, pos=pos, rot=(x, y, z, w), euler=rot),
        camera_block(base + 2, base + 0),
        audio_listener(base + 3, base + 0),
    ])


def rot_quat(pitch, yaw, roll):
    import math
    p, y, r = (math.radians(v) / 2 for v in (pitch, yaw, roll))
    cy, sy = math.cos(y), math.sin(y)
    cp, sp = math.cos(p), math.sin(p)
    cr, sr = math.cos(r), math.sin(r)
    return (sr * cp * cy - cr * sp * sy,
            cr * sp * cy + sr * cp * sy,
            cr * cp * sy - sr * sp * cy,
            cr * cp * cy + sr * sp * sy)


def camera_block(fid, go):
    return f"""--- !u!20 &{fid}
Camera:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Enabled: 1
  serializedVersion: 2
  m_ClearFlags: 2
  m_BackGroundColor: {{r: 0.0412, g: 0.0706, b: 0.1255, a: 1}}
  m_projectionMatrixMode: 1
  m_GateFitMode: 2
  m_FOVAxisMode: 0
  m_SensorSize: {{x: 36, y: 24}}
  m_LensShift: {{x: 0, y: 0}}
  m_FocalLength: 50
  m_NormalizedViewPortRect:
    serializedVersion: 2
    x: 0
    y: 0
    width: 1
    height: 1
  near clip plane: 0.1
  far clip plane: 2500
  field of view: 65
  orthographic: 0
  orthographic size: 5
  m_Depth: -1
  m_CullingMask:
    serializedVersion: 2
    m_Bits: 4294967295
  m_RenderingPath: -1
  m_TargetTexture: {{fileID: 0}}
  m_TargetDisplay: 0
  m_TargetEye: 3
  m_HDR: 1
  m_AllowMSAA: 1
  m_AllowDynamicResolution: 1
  m_ForceIntoRT: 0
  m_OcclusionCulling: 1
  m_StereoConvergence: 10
  m_StereoSeparation: 0.022
"""


def audio_listener(fid, go):
    return f"""--- !u!81 &{fid}
AudioListener:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Enabled: 1
"""


def sun_go(base, name="Sun", pos=(0, 40, 0)):
    x, y, z, w = rot_quat(50, -30, 0)
    return "".join([
        go_block(base + 0, name, [base + 1, base + 2]),
        transform_block(base + 1, base + 0, pos=pos, rot=(x, y, z, w), euler=(50, -30, 0)),
        light_block(base + 2, base + 0),
    ])


def light_block(fid, go):
    return f"""--- !u!108 &{fid}
Light:
  m_ObjectHideFlags: 0
  m_CorrespondingSourceObject: {{fileID: 0}}
  m_PrefabInstance: {{fileID: 0}}
  m_PrefabAsset: {{fileID: 0}}
  m_GameObject: {{fileID: {go}}}
  m_Enabled: 1
  serializedVersion: 10
  m_Type: 1
  m_Shape: 0
  m_Color: {{r: 1, g: 0.9569, b: 0.8392, a: 1}}
  m_Intensity: 1.15
  m_Range: 10
  m_SpotAngle: 30
  m_InnerSpotAngle: 21.80208
  m_CookieSize: 10
  m_Shadows:
    m_Type: 2
    m_Resolution: -1
    m_CustomResolution: -1
    m_Strength: 0.75
    m_Bias: 0.05
    m_NormalBias: 0.4
    m_NearPlane: 0.2
    m_CullingMatrixOverride:
      e00: 1
      e01: 0
      e02: 0
      e03: 0
      e10: 0
      e11: 1
      e12: 0
      e13: 0
      e20: 0
      e21: 0
      e22: 1
      e23: 0
      e30: 0
      e31: 0
      e32: 0
      e33: 1
    m_UseCullingMatrixOverride: 0
  m_Cookie: {{fileID: 0}}
  m_DrawHalo: 0
  m_Flare: {{fileID: 0}}
  m_RenderMode: 0
  m_CullingMask:
    serializedVersion: 2
    m_Bits: 4294967295
  m_RenderingLayerMask: 1
  m_Lightmapping: 4
  m_LightShadowCasterMode: 0
  m_AreaSize: {{x: 1, y: 1}}
  m_BounceIntensity: 1
  m_ColorTemperature: 6570
  m_UseColorTemperature: 0
  m_BoundingSphereOverride: {{x: 0, y: 0, z: 0, w: 0}}
  m_UseBoundingSphereOverride: 0
  m_UseViewFrustumForShadowCasterCull: 1
  m_ShadowRadius: 0
  m_ShadowAngle: 0
"""


def anchor(base, name, parent, pos=(0, 0, 0), order=0):
    return "".join([
        go_block(base + 0, name, [base + 1]),
        transform_block(base + 1, base + 0, pos=pos, parent=parent, order=order),
    ])


def scene_main_game():
    parts = [header(), scene_settings(),
             camera_go(1000, pos=(0, 14, -26)),
             sun_go(1100),
             # Editable anchors describing where the runtime world is generated.
             go_block(1200, "WorldAnchors", [1201], active=1),
             transform_block(1201, 1200, children=[1211, 1221, 1231, 1241, 1251]),
             anchor(1210, "MapRoot", 1201, (0, 0, 0), 0),
             anchor(1220, "PlayerSpawn", 1201, (0, 3, 0), 1),
             anchor(1230, "BotsRoot", 1201, (0, 0, 0), 2),
             anchor(1240, "LootRoot", 1201, (0, 0, 0), 3),
             anchor(1250, "VehiclesRoot", 1201, (0, 0, 0), 4),
             # Player spawn marker + a directional sun + editable anchors.
             go_block(1300, "SpawnMarker", [1301]),
             transform_block(1301, 1300, pos=(0, 3, 0))]
    write("Assets/Scenes/MainGame.unity", "".join(parts))


def scene_main_menu():
    parts = [header(), scene_settings(),
             camera_go(2000, pos=(0, 12, -22)),
             sun_go(2100),
             go_block(2200, "LobbyCameraTarget", [2201]),
             transform_block(2201, 2200, pos=(0, 2, 0))]
    write("Assets/Scenes/MainMenu.unity", "".join(parts))


def scene_loading():
    parts = [header(), scene_settings(),
             camera_go(3000, pos=(0, 8, -18)),
             sun_go(3100),
             go_block(3200, "Loading", [3201, 3202]),
             transform_block(3201, 3200),
             mono(3202, 3200, "Scripts/Core/SceneFlow.cs",
                  "  NextScene: MainMenu\n  MinSeconds: 1.2\n")]
    write("Assets/Scenes/Loading.unity", "".join(parts))


# ---------------------------------------------------------------- ProjectSettings
def project_settings():
    return """%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!129 &1
PlayerSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 26
  productGUID: 8f1c2f1a6b0d4c1f9c3e5a7b9d1e3f57
  AndroidProfiler: 0
  AndroidFilterTouchesWhenObscured: 0
  AndroidEnableSustainedPerformanceMode: 1
  defaultScreenOrientation: 3
  targetDevice: 2
  useOnDemandResources: 0
  accelerometerFrequency: 60
  companyName: Crypto4Win
  productName: IRON FRONT 3D
  defaultCursor: {fileID: 0}
  cursorHotspot: {x: 0, y: 0}
  m_SplashScreenBackgroundColor: {r: 0.043137256, g: 0.07058824, b: 0.1254902, a: 1}
  m_ShowUnitySplashScreen: 1
  m_ShowUnitySplashLogo: 1
  m_SplashScreenOverlayOpacity: 1
  m_SplashScreenAnimation: 1
  m_SplashScreenLogoStyle: 1
  m_SplashScreenDrawMode: 0
  m_SplashScreenBackgroundAnimationZoom: 1
  m_SplashScreenLogoAnimationZoom: 1
  m_SplashScreenBackgroundLandscapeAspect: 1
  m_SplashScreenBackgroundPortraitAspect: 1
  m_SplashScreenBackgroundLandscapeUvs:
    serializedVersion: 2
    x: 0
    y: 0
    width: 1
    height: 1
  m_SplashScreenBackgroundPortraitUvs:
    serializedVersion: 2
    x: 0
    y: 0
    width: 1
    height: 1
  m_SplashScreenLogos: []
  m_VirtualRealitySplashScreen: {fileID: 0}
  m_HolographicTrackingLossScreen: {fileID: 0}
  defaultScreenWidth: 1920
  defaultScreenHeight: 1080
  defaultScreenWidthWeb: 960
  defaultScreenHeightWeb: 600
  m_StereoRenderingPath: 0
  m_ActiveColorSpace: 1
  unsupportedMSAAFallback: 0
  m_SpriteBatchVertexThreshold: 300
  m_MTRendering: 1
  mipStripping: 1
  numberOfMipsStripped: 0
  numberOfMipsStrippedPerMipmapLimitGroup: {}
  m_StackTraceTypes: 010000000100000001000000010000000100000001000000
  iosShowActivityIndicatorOnLoading: -1
  androidShowActivityIndicatorOnLoading: -1
  iosUseCustomAppBackgroundBehavior: 0
  allowedAutorotateToPortrait: 0
  allowedAutorotateToPortraitUpsideDown: 0
  allowedAutorotateToLandscapeRight: 1
  allowedAutorotateToLandscapeLeft: 1
  useOSAutorotation: 0
  use32BitDisplayBuffer: 1
  preserveFramebufferAlpha: 0
  disableDepthAndStencilBuffers: 0
  androidStartInFullscreen: 1
  androidRenderOutsideSafeArea: 1
  androidUseSwappy: 1
  androidBlitType: 0
  androidResizableWindow: 0
  androidDefaultWindowWidth: 1920
  androidDefaultWindowHeight: 1080
  androidMinimumWindowWidth: 400
  androidMinimumWindowHeight: 300
  androidFullscreenMode: 1
  androidAutoRotationBehavior: 1
  defaultIsNativeResolution: 1
  macRetinaSupport: 1
  runInBackground: 1
  captureSingleScreen: 0
  muteOtherAudioSources: 0
  Prepare IOS For Recording: 0
  Force IOS Speakers When Recording: 0
  deferSystemGesturesMode: 0
  hideHomeButton: 0
  submitAnalytics: 1
  usePlayerLog: 1
  dedicatedServerOptimizations: 0
  bakeCollisionMeshes: 0
  forceSingleInstance: 0
  useFlipModelSwapchain: 1
  resizableWindow: 0
  useMacAppStoreValidation: 0
  macAppStoreCategory: public.app-category.games
  gpuSkinning: 1
  xboxPIXTextureCapture: 0
  xboxEnableAvatar: 0
  xboxEnableKinect: 0
  xboxEnableKinectAutoTracking: 0
  xboxEnableFitness: 0
  visibleInBackground: 1
  allowFullscreenSwitch: 1
  fullscreenMode: 1
  xboxSpeechDB: 0
  xboxEnableHeadOrientation: 0
  xboxEnableGuest: 0
  xboxEnablePIXSampling: 0
  metalFramebufferOnly: 0
  xboxOneResolution: 0
  xboxOneSResolution: 0
  xboxOneXResolution: 3
  xboxOneMonoLoggingLevel: 0
  xboxOneLoggingLevel: 1
  xboxOneDisableEsram: 0
  xboxOneEnableTypeOptimization: 0
  xboxOnePresentImmediateThreshold: 0
  switchQueueCommandMemory: 1048576
  switchQueueControlMemory: 16384
  switchQueueComputeMemory: 262144
  switchNVNShaderPoolsGranularity: 33554432
  switchNVNDefaultPoolsGranularity: 16777216
  switchNVNOtherPoolsGranularity: 16777216
  switchGpuScratchPoolGranularity: 2097152
  switchAllowGpuScratchShrinking: 0
  switchNVNMaxPublicTextureIDCount: 0
  switchNVNMaxPublicSamplerIDCount: 0
  switchNVNGraphicsFirmwareMemory: 32
  switchMaxWorkerMultiple: 8
  stadiaPresentMode: 0
  stadiaTargetFramerate: 0
  vulkanNumSwapchainBuffers: 3
  vulkanEnableSetSRGBWrite: 0
  vulkanEnablePreTransform: 1
  vulkanEnableLateAcquireNextImage: 0
  vulkanEnableCommandBufferRecycling: 1
  loadStoreDebugModeEnabled: 0
  bundleVersion: 62.0
  preloadedAssets: []
  metroInputSource: 0
  wsaTransparentSwapchain: 0
  m_HolographicPauseOnTrackingLoss: 1
  xboxOneDisableKinectGpuReservation: 1
  xboxOneEnable7thCore: 1
  vrSettings:
    enable360StereoCapture: 0
  isWsaHolographicRemotingEnabled: 0
  enableFrameTimingStats: 0
  enableOpenGLProfilerGPURecorders: 1
  allowHDRDisplaySupport: 0
  useHDRDisplay: 0
  hdrBitDepth: 0
  m_ColorGamuts: 00000000
  targetPixelDensity: 30
  resolutionScalingMode: 0
  resetResolutionOnWindowResize: 0
  androidSupportedAspectRatio: 1
  androidMaxAspectRatio: 2.4
  applicationIdentifier:
    Android: com.ironfront.game
    Standalone: com.ironfront.game
  buildNumber:
    Standalone: 0
    iPhone: 0
    tvOS: 0
  overrideDefaultApplicationIdentifier: 1
  AndroidBundleVersionCode: 62
  AndroidMinSdkVersion: 24
  AndroidTargetSdkVersion: 34
  AndroidPreferredInstallLocation: 1
  aotOptions: nimt-trampolines=1024
  stripEngineCode: 0
  iPhoneStrippingLevel: 0
  iPhoneScriptCallOptimization: 0
  ForceInternetPermission: 0
  ForceSDCardPermission: 0
  CreateWallpaper: 0
  APKExpansionFiles: 0
  keepLoadedShadersAlive: 1
  StripUnusedMeshComponents: 0
  strictShaderVariantMatching: 0
  VertexChannelCompressionMask: 4054
  iPhoneSdkVersion: 988
  iOSTargetOSVersionString: 12.0
  tvOSSdkVersion: 0
  tvOSRequireExtendedGameController: 0
  tvOSTargetOSVersionString: 12.0
  uIPrerenderedIcon: 0
  uIRequiresPersistentWiFi: 0
  uIRequiresFullScreen: 1
  uIStatusBarHidden: 1
  uIExitOnSuspend: 0
  uIStatusBarStyle: 0
  appleTVSplashScreen: {fileID: 0}
  appleTVSplashScreen2x: {fileID: 0}
  tvOSSmallIconLayers: []
  tvOSSmallIconLayers2x: []
  tvOSLargeIconLayers: []
  tvOSLargeIconLayers2x: []
  tvOSTopShelfImageLayers: []
  tvOSTopShelfImageLayers2x: []
  tvOSTopShelfImageWideLayers: []
  tvOSTopShelfImageWideLayers2x: []
  iOSLaunchScreenType: 0
  iOSLaunchScreenPortrait: {fileID: 0}
  iOSLaunchScreenLandscape: {fileID: 0}
  iOSLaunchScreenBackgroundColor:
    serializedVersion: 2
    rgba: 0
  iOSLaunchScreenFillPct: 100
  iOSLaunchScreenSize: 100
  iOSLaunchScreenCustomXibPath: 
  iOSLaunchScreeniPadType: 0
  iOSLaunchScreeniPadImage: {fileID: 0}
  iOSLaunchScreeniPadBackgroundColor:
    serializedVersion: 2
    rgba: 0
  iOSLaunchScreeniPadFillPct: 100
  iOSLaunchScreeniPadSize: 100
  iOSLaunchScreeniPadCustomXibPath: 
  iOSLaunchScreenCustomStoryboardPath: 
  iOSLaunchScreeniPadCustomStoryboardPath: 
  iOSDeviceRequirements: []
  iOSURLSchemes: []
  macOSURLSchemes: []
  iOSBackgroundModes: 0
  iOSMetalForceHardShadows: 0
  metalEditorSupport: 1
  metalAPIValidation: 1
  iOSRenderExtraFrameOnPause: 0
  iosCopyPluginsCodeInsteadOfSymlink: 0
  appleDeveloperTeamID: 
  iOSManualSigningProvisioningProfileID: 
  tvOSManualSigningProvisioningProfileID: 
  iOSManualSigningProvisioningProfileType: 0
  tvOSManualSigningProvisioningProfileType: 0
  appleEnableAutomaticSigning: 0
  iOSRequireARKit: 0
  iOSAutomaticallyDetectAndAddCapabilities: 1
  appleEnableProMotion: 0
  shaderPrecisionModel: 0
  clonedFromGUID: 00000000000000000000000000000000
  templatePackageId: com.unity.template.mobile3d@7.0.4
  templateDefaultScene: Assets/Scenes/MainGame.unity
  useCustomMainManifest: 0
  useCustomLauncherManifest: 0
  useCustomMainGradleTemplate: 0
  useCustomLauncherGradleManifest: 0
  useCustomBaseGradleTemplate: 0
  useCustomGradlePropertiesTemplate: 0
  useCustomGradleSettingsTemplate: 0
  useCustomProguardFile: 0
  AndroidTargetArchitectures: 2
  AndroidTargetDevices: 0
  AndroidSplashScreenScale: 0
  androidSplashScreen: {fileID: 0}
  AndroidKeystoreName: 
  AndroidKeyaliasName: 
  AndroidEnableArmv9SecurityFeatures: 0
  AndroidBuildApkPerCpuArchitecture: 0
  AndroidTVCompatibility: 0
  AndroidIsGame: 1
  AndroidEnableTango: 0
  androidEnableBanner: 1
  androidUseLowAccuracyLocation: 0
  androidUseCustomKeystore: 0
  m_AndroidBanners:
  - width: 320
    height: 180
    banner: {fileID: 0}
  androidGamepadSupportLevel: 0
  chromeosInputEmulation: 1
  AndroidMinifyRelease: 0
  AndroidMinifyDebug: 0
  AndroidValidateAppBundleSize: 1
  AndroidAppBundleSizeToValidate: 150
  m_BuildTargetIcons: []
  m_BuildTargetPlatformIcons: []
  m_BuildTargetBatching: []
  m_BuildTargetShaderSettings: []
  m_BuildTargetGraphicsJobs: []
  m_BuildTargetGraphicsJobMode: []
  m_BuildTargetGraphicsAPIs: []
  m_BuildTargetVRSettings: []
  m_DefaultShaderChunkSizeInMB: 16
  m_DefaultShaderChunkCount: 0
  openGLRequireES31: 0
  openGLRequireES31AEP: 0
  openGLRequireES32: 0
  m_TemplateCustomTags: {}
  mobileMTRendering:
    Android: 1
    iPhone: 1
    tvOS: 1
  m_BuildTargetGroupLightmapEncodingQuality: []
  m_BuildTargetGroupLightmapSettings: []
  m_BuildTargetNormalMapEncoding: []
  m_BuildTargetDefaultTextureCompressionFormat: []
  playModeTestRunnerEnabled: 0
  runPlayModeTestAsEditModeTest: 0
  actionOnDotNetUnhandledException: 1
  enableInternalProfiler: 0
  logObjCUncaughtExceptions: 1
  enableCrashReportAPI: 0
  cameraUsageDescription: 
  locationUsageDescription: 
  microphoneUsageDescription: 
  bluetoothUsageDescription: 
  macOSTargetOSVersion: 10.13.0
  switchNMETAOverride: 
  switchNetLibKey: 
  switchSocketMemoryPoolSize: 6144
  switchSocketAllocatorPoolSize: 128
  switchSocketConcurrencyLimit: 14
  switchScreenResolutionBehavior: 2
  switchUseCPUProfiler: 0
  switchEnableFileSystemTrace: 0
  switchLTOSetting: 0
  switchApplicationID: 0x01004b9000490000
  switchNSODependencies: 
  switchCompilerFlags: 
  switchTitleNames_0: 
  switchTitleNames_1: 
  switchTitleNames_2: 
  switchTitleNames_3: 
  switchTitleNames_4: 
  switchTitleNames_5: 
  switchTitleNames_6: 
  switchTitleNames_7: 
  switchTitleNames_8: 
  switchTitleNames_9: 
  switchTitleNames_10: 
  switchTitleNames_11: 
  switchTitleNames_12: 
  switchTitleNames_13: 
  switchTitleNames_14: 
  switchTitleNames_15: 
  switchPublisherNames_0: 
  switchPublisherNames_1: 
  switchPublisherNames_2: 
  switchPublisherNames_3: 
  switchPublisherNames_4: 
  switchPublisherNames_5: 
  switchPublisherNames_6: 
  switchPublisherNames_7: 
  switchPublisherNames_8: 
  switchPublisherNames_9: 
  switchPublisherNames_10: 
  switchPublisherNames_11: 
  switchPublisherNames_12: 
  switchPublisherNames_13: 
  switchPublisherNames_14: 
  switchPublisherNames_15: 
  switchIcons_0: {fileID: 0}
  switchIcons_1: {fileID: 0}
  switchIcons_2: {fileID: 0}
  switchIcons_3: {fileID: 0}
  switchIcons_4: {fileID: 0}
  switchIcons_5: {fileID: 0}
  switchIcons_6: {fileID: 0}
  switchIcons_7: {fileID: 0}
  switchIcons_8: {fileID: 0}
  switchIcons_9: {fileID: 0}
  switchIcons_10: {fileID: 0}
  switchIcons_11: {fileID: 0}
  switchIcons_12: {fileID: 0}
  switchIcons_13: {fileID: 0}
  switchIcons_14: {fileID: 0}
  switchIcons_15: {fileID: 0}
  switchSmallIcons_0: {fileID: 0}
  switchSmallIcons_1: {fileID: 0}
  switchSmallIcons_2: {fileID: 0}
  switchSmallIcons_3: {fileID: 0}
  switchSmallIcons_4: {fileID: 0}
  switchSmallIcons_5: {fileID: 0}
  switchSmallIcons_6: {fileID: 0}
  switchSmallIcons_7: {fileID: 0}
  switchSmallIcons_8: {fileID: 0}
  switchSmallIcons_9: {fileID: 0}
  switchSmallIcons_10: {fileID: 0}
  switchSmallIcons_11: {fileID: 0}
  switchSmallIcons_12: {fileID: 0}
  switchSmallIcons_13: {fileID: 0}
  switchSmallIcons_14: {fileID: 0}
  switchSmallIcons_15: {fileID: 0}
  switchManualHTML: 
  switchAccessibleURLs: 
  switchLegalInformation: 
  switchMainThreadStackSize: 1048576
  switchPresenceGroupId: 
  switchLogoHandling: 0
  switchReleaseVersion: 0
  switchDisplayVersion: 1.0.0
  switchStartupUserAccount: 0
  switchTouchScreenUsage: 0
  switchSupportedLanguagesMask: 0
  switchLogoType: 0
  switchApplicationErrorCodeCategory: 
  switchUserAccountSaveDataSize: 0
  switchUserAccountSaveDataJournalSize: 0
  switchApplicationAttribute: 0
  switchCardSpecSize: -1
  switchCardSpecClock: -1
  switchRatingsMask: 0
  switchRatingsInt_0: 0
  switchRatingsInt_1: 0
  switchRatingsInt_2: 0
  switchRatingsInt_3: 0
  switchRatingsInt_4: 0
  switchRatingsInt_5: 0
  switchRatingsInt_6: 0
  switchRatingsInt_7: 0
  switchRatingsInt_8: 0
  switchRatingsInt_9: 0
  switchRatingsInt_10: 0
  switchRatingsInt_11: 0
  switchRatingsInt_12: 0
  switchLocalCommunicationIds_0: 
  switchLocalCommunicationIds_1: 
  switchLocalCommunicationIds_2: 
  switchLocalCommunicationIds_3: 
  switchLocalCommunicationIds_4: 
  switchLocalCommunicationIds_5: 
  switchLocalCommunicationIds_6: 
  switchLocalCommunicationIds_7: 
  switchParentalControl: 0
  switchAllowsScreenshot: 1
  switchAllowsVideoCapturing: 1
  switchAllowsRuntimeAddOnContentInstall: 0
  switchDataLossConfirmation: 0
  switchUserAccountLockEnabled: 0
  switchSystemResourceMemory: 16777216
  switchSupportedNpadStyles: 22
  switchNativeFsCacheSize: 32
  switchIsHoldTypeHorizontal: 0
  switchSupportedNpadCount: 8
  switchEnableTouchScreen: 1
  switchSocketConfigEnabled: 0
  switchTcpInitialSendBufferSize: 32
  switchTcpInitialReceiveBufferSize: 64
  switchTcpAutoSendBufferSizeMax: 256
  switchTcpAutoReceiveBufferSizeMax: 256
  switchUdpSendBufferSize: 9
  switchUdpReceiveBufferSize: 42
  switchSocketBufferEfficiency: 4
  switchSocketInitializeEnabled: 1
  switchNetworkInterfaceManagerInitializeEnabled: 1
  switchPlayerConnectionEnabled: 1
  switchUseNewStyleFilepaths: 0
  switchUseLegacyFmodPriorities: 0
  switchUseMicroSleepForYield: 1
  switchEnableRamDiskSupport: 0
  switchMicroSleepForYieldTime: 25
  switchRamDiskSpaceSize: 12
  ps4NPAgeRating: 12
  ps4NPTitleSecret: 
  ps4NPTrophyPackPath: 
  ps4ParentalLevel: 11
  ps4ContentID: ED1633-NPXX51362_00-0000000000000000
  ps4Category: 0
  ps4MasterVersion: 01.00
  ps4AppVersion: 01.00
  ps4AppType: 0
  ps4ParamSfxPath: 
  ps4VideoOutPixelFormat: 0
  ps4VideoOutInitialWidth: 1920
  ps4VideoOutBaseModeInitialWidth: 1920
  ps4VideoOutReprojectionRate: 60
  ps4PronunciationXMLPath: 
  ps4PronunciationSIGPath: 
  ps4BackgroundImagePath: 
  ps4StartupImagePath: 
  ps4StartupImagesFolder: 
  ps4IconImagesFolder: 
  ps4SaveDataImagePath: 
  ps4SdkOverride: 
  ps4BGMPath: 
  ps4ShareFilePath: 
  ps4ShareOverlayImagePath: 
  ps4PrivacyGuardImagePath: 
  ps4ExtraSceSysFile: 
  ps4NPtitleDatPath: 
  ps4RemotePlayKeyAssignment: -1
  ps4RemotePlayKeyMappingDir: 
  ps4PlayTogetherPlayerCount: 0
  ps4EnterButtonAssignment: 1
  ps4ApplicationParam1: 0
  ps4ApplicationParam2: 0
  ps4ApplicationParam3: 0
  ps4ApplicationParam4: 0
  ps4DownloadDataSize: 0
  ps4GarlicHeapSize: 2048
  ps4ProGarlicHeapSize: 2560
  playerPrefsMaxSize: 32768
  ps4Passcode: frAQBc8Wsa1xVPfvJcrgRYwTiizs2trQ
  ps4pnSessions: 1
  ps4pnPresence: 1
  ps4pnFriends: 1
  ps4pnGameCustomData: 1
  playerPrefsSupport: 0
  enableApplicationExit: 0
  resetTempFolder: 1
  restrictedAudioUsageRights: 0
  ps4UseResolutionFallback: 0
  ps4ReprojectionSupport: 0
  ps4UseAudio3dBackend: 0
  ps4UseLowGarlicFragmentationMode: 1
  ps4SocialScreenEnabled: 0
  ps4ScriptOptimizationLevel: 0
  ps4Audio3dVirtualSpeakerCount: 14
  ps4attribCpuUsage: 0
  ps4PatchPkgPath: 
  ps4PatchLatestPkgPath: 
  ps4PatchChangeinfoPath: 
  ps4PatchDayOne: 0
  ps4attribUserManagement: 0
  ps4attribMoveSupport: 0
  ps4attrib3DSupport: 0
  ps4attribShareSupport: 0
  ps4attribExclusiveVR: 0
  ps4disableAutoHideSplash: 0
  ps4videoRecordingFeaturesUsed: 0
  ps4contentSearchFeaturesUsed: 0
  ps4CompatibilityPS5: 0
  ps4AllowPS5Detection: 0
  ps4GPU800MHz: 1
  ps4attribEyeToEyeDistanceSettingVR: 0
  ps4IncludedModules: []
  ps4attribVROutputEnabled: 0
  monoEnv: 
  splashScreenBackgroundSourceLandscape: {fileID: 0}
  splashScreenBackgroundSourcePortrait: {fileID: 0}
  blurSplashScreenBackground: 1
  spritePackerPolicy: 
  webGLMemorySize: 16
  webGLExceptionSupport: 1
  webGLNameFilesAsHashes: 0
  webGLDataCaching: 1
  webGLDebugSymbols: 0
  webGLEmscriptenArgs: 
  webGLModulesDirectory: 
  webGLTemplate: APPLICATION:Default
  webGLAnalyzeBuildSize: 0
  webGLUseEmbeddedResources: 0
  webGLCompressionFormat: 0
  webGLWasmArithmeticExceptions: 0
  webGLLinkerTarget: 1
  webGLThreadsSupport: 0
  webGLDecompressionFallback: 0
  webGLInitialMemorySize: 32
  webGLMaximumMemorySize: 2048
  webGLMemoryGrowthMode: 2
  webGLMemoryLinearGrowthStep: 16
  webGLMemoryGeometricGrowthStep: 0.2
  webGLMemoryGeometricGrowthCap: 96
  webGLPowerPreference: 2
  scriptingDefineSymbols: {}
  additionalCompilerArguments: {}
  platformArchitecture: {}
  scriptingBackend:
    Android: 1
  il2cppCompilerConfiguration: {}
  il2cppCodeGeneration: {}
  managedStrippingLevel:
    Android: 1
  incrementalIl2cppBuild: {}
  suppressCommonWarnings: 1
  allowUnsafeCode: 0
  useDeterministicCompilation: 1
  additionalIl2CppArgs: 
  scriptingRuntimeVersion: 1
  gcIncremental: 1
  gcWBarrierValidation: 0
  apiCompatibilityLevelPerPlatform: {}
  m_RenderingPath: 1
  m_MobileRenderingPath: 1
  metroPackageName: IRON FRONT 3D
  metroPackageVersion: 
  metroCertificatePath: 
  metroCertificatePassword: 
  metroCertificateSubject: 
  metroCertificateIssuer: 
  metroCertificateNotAfter: 0000000000000000
  metroApplicationDescription: IRON FRONT 3D
  wsaImages: {}
  metroTileShortName: 
  metroTileShowName: 0
  metroMediumTileShowName: 0
  metroLargeTileShowName: 0
  metroWideTileShowName: 0
  metroSupportStreamingInstall: 0
  metroLastRequiredScene: 0
  metroDefaultTileSize: 1
  metroTileForegroundText: 2
  metroTileBackgroundColor: {r: 0.13333334, g: 0.17254902, b: 0.21568628, a: 0}
  metroSplashScreenBackgroundColor: {r: 0.12941177, g: 0.17254902, b: 0.21568628, a: 1}
  metroSplashScreenUseBackgroundColor: 0
  syncCapabilities: 0
  platformCapabilities: {}
  metroTargetDeviceFamilies: {}
  metroFTAName: 
  metroFTAFileTypes: []
  metroProtocolName: 
  vcxProjDefaultLanguage: 
  XboxOneProductId: 
  XboxOneUpdateKey: 
  XboxOneSandboxId: 
  XboxOneContentId: 
  XboxOneTitleId: 
  XboxOneSCId: 
  XboxOneGameOsOverridePath: 
  XboxOnePackagingOverridePath: 
  XboxOneAppManifestOverridePath: 
  XboxOneVersion: 1.0.0.0
  XboxOnePackageEncryption: 0
  XboxOnePackageUpdateGranularity: 2
  XboxOneDescription: 
  XboxOneLanguage:
  - enus
  XboxOneCapability: []
  XboxOneGameRating: {}
  XboxOneIsContentPackage: 0
  XboxOneEnhancedXboxCompatibilityMode: 0
  XboxOneEnableGPUVariability: 1
  XboxOneSockets: {}
  XboxOneSplashScreen: {fileID: 0}
  XboxOneAllowedProductIds: []
  XboxOnePersistentLocalStorageSize: 0
  XboxOneXTitleMemory: 8
  XboxOneOverrideIdentityName: 
  XboxOneOverrideIdentityPublisher: 
  vrEditorSettings: {}
  cloudServicesEnabled:
    Analytics: 0
    Build: 0
    Collab: 0
    Error Reporting: 0
    Hub: 0
    Purchasing: 0
  luminIcon:
    m_Name: 
    m_ModelFolderPath: 
    m_PortalFolderPath: 
  luminCert:
    m_CertPath: 
    m_SignPackage: 1
  luminIsChannelApp: 0
  luminVersion:
    m_VersionCode: 1
    m_VersionName: 
  apiCompatibilityLevel: 6
  activeInputHandler: 0
  windowsGamepadBackendHint: 0
  cloudProjectId: 
  framebufferDepthMemorylessMode: 0
  qualitySettingsNames: []
  projectName: IRON FRONT 3D
  organizationId: 
  cloudEnabled: 0
  legacyClampBlendShapeWeights: 0
  playerDataPath: 
  forceSRGBBlit: 1
  virtualTexturingSupportEnabled: 0
  insecureHttpOption: 0
"""


def graphics_settings():
    urp = asset_guid("Settings/URP-Asset.asset")
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!30 &1
GraphicsSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 13
  m_Deferred:
    m_Mode: 1
    m_Shader: {{fileID: 69, guid: 0000000000000000f000000000000000, type: 0}}
  m_DeferredReflections:
    m_Mode: 1
    m_Shader: {{fileID: 74, guid: 0000000000000000f000000000000000, type: 0}}
  m_ScreenSpaceShadows:
    m_Mode: 1
    m_Shader: {{fileID: 64, guid: 0000000000000000f000000000000000, type: 0}}
  m_LegacyDeferred:
    m_Mode: 1
    m_Shader: {{fileID: 63, guid: 0000000000000000f000000000000000, type: 0}}
  m_DepthNormals:
    m_Mode: 1
    m_Shader: {{fileID: 62, guid: 0000000000000000f000000000000000, type: 0}}
  m_MotionVectors:
    m_Mode: 1
    m_Shader: {{fileID: 75, guid: 0000000000000000f000000000000000, type: 0}}
  m_LightHalo:
    m_Mode: 1
    m_Shader: {{fileID: 105, guid: 0000000000000000f000000000000000, type: 0}}
  m_LensFlare:
    m_Mode: 1
    m_Shader: {{fileID: 102, guid: 0000000000000000f000000000000000, type: 0}}
  m_AlwaysIncludedShaders:
  - {{fileID: 7, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 15104, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 15105, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 15106, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 4800000, guid: {URP_LIT_SHADER}, type: 3}}
  - {{fileID: 10770, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 10771, guid: 0000000000000000f000000000000000, type: 0}}
  - {{fileID: 10762, guid: 0000000000000000f000000000000000, type: 0}}
  m_PreloadedShaders: []
  m_PreloadShadersBatchTimeLimit: -1
  m_SpritesDefaultMaterial: {{fileID: 10754, guid: 0000000000000000f000000000000000, type: 0}}
  m_CustomRenderPipeline: {{fileID: 11400000, guid: {urp}, type: 2}}
  m_TransparencySortMode: 0
  m_TransparencySortAxis: {{x: 0, y: 0, z: 1}}
  m_DefaultRenderingPath: 1
  m_DefaultMobileRenderingPath: 1
  m_TierSettings: []
  m_LightmapStripping: 0
  m_FogStripping: 0
  m_InstancingStripping: 0
  m_BrgStripping: 0
  m_LightmapKeepPlain: 1
  m_LightmapKeepDirCombined: 1
  m_LightmapKeepDynamicPlain: 1
  m_LightmapKeepDynamicDirCombined: 1
  m_LightmapKeepShadowMask: 1
  m_LightmapKeepSubtractive: 1
  m_FogKeepLinear: 1
  m_FogKeepExp: 1
  m_FogKeepExp2: 1
  m_AlbedoSwatchInfos: []
  m_LightsUseLinearIntensity: 1
  m_LightsUseColorTemperature: 1
  m_DefaultRenderingLayerMask: 1
  m_LogWhenShaderIsCompiled: 0
  m_SRPDefaultSettings: {{}}
  m_LightProbeOutsideHullStrategy: 0
  m_CameraRelativeLightCulling: 0
  m_CameraRelativeShadowCulling: 0
  m_RenderPipelineGlobalSettingsMap:
    UnityEngine.Rendering.Universal.UniversalRenderPipeline: {{fileID: 0}}
"""


QUALITY_LEVELS = [
    ("Low", 0.75, 0, 25, 1, 0),
    ("Medium", 0.9, 1, 55, 2, 2),
    ("High", 1.0, 2, 90, 4, 4),
]


def quality_settings():
    urp = asset_guid("Settings/URP-Asset.asset")
    blocks = []
    for i, (name, scale, aa, shadow, cascades, pixel_lights) in enumerate(QUALITY_LEVELS):
        blocks.append(f"""  - serializedVersion: 5
    name: {name}
    pixelLightCount: {pixel_lights}
    shadows: 2
    shadowResolution: 1
    shadowProjection: 1
    shadowCascades: 1
    shadowDistance: {shadow}
    shadowNearPlaneOffset: 3
    shadowCascade2Split: 0.33333334
    shadowCascade4Split: {{x: 0.06666667, y: 0.2, z: 0.46666667}}
    shadowmaskMode: 0
    skinWeights: 2
    globalTextureMipmapLimit: 0
    textureMipmapLimitSettings: []
    anisotropicTextures: 0
    antiAliasing: {aa}
    softParticles: 0
    softVegetation: 0
    realtimeReflectionProbes: 0
    billboardsFaceCameraPosition: 0
    useLegacyDetailDistribution: 1
    vSyncCount: 0
    realtimeGICPUUsage: 25
    lodBias: 0.8
    maximumLODLevel: 1
    enableLODCrossFade: 1
    streamingMipmapsActive: 1
    streamingMipmapsAddAllCameras: 1
    streamingMipmapsMemoryBudget: 256
    streamingMipmapsRenderersPerFrame: 512
    streamingMipmapsMaxLevelReduction: 2
    streamingMipmapsMaxFileIORequests: 4
    particleRaycastBudget: 64
    asyncUploadTimeSlice: 2
    asyncUploadBufferSize: 16
    asyncUploadPersistentBuffer: 1
    resolutionScalingFixedDPIFactor: 1
    customRenderPipeline: {{fileID: 11400000, guid: {urp}, type: 2}}
    terrainQualityOverrides: 0
    terrainPixelError: 1
    terrainDetailDensityScale: 1
    terrainBasemapDistance: 1000
    terrainDetailDistance: 80
    terrainTreeDistance: 5000
    terrainBillboardStart: 50
    terrainFadeLength: 5
    terrainMaxTrees: 50
    excludedTargetPlatforms: []""")
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!47 &1
QualitySettings:
  m_ObjectHideFlags: 0
  serializedVersion: 5
  m_CurrentQuality: 1
  m_QualitySettings:
{chr(10).join(blocks)}
  m_TextureMipmapLimitGroupNames: []
  m_PerPlatformDefaultQuality:
    Android: 1
    Standalone: 2
"""


def editor_build_settings():
    lines = []
    for name in ("Loading", "MainMenu", "MainGame"):
        g = asset_guid(f"Scenes/{name}.unity")
        lines.append(f"  - enabled: 1\n    path: Assets/Scenes/{name}.unity\n    guid: {g}")
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!1045 &1
EditorBuildSettings:
  m_ObjectHideFlags: 0
  serializedVersion: 2
  m_Scenes:
{chr(10).join(lines)}
  m_configObjects: {{}}
  m_UseUCBPForAssetBundles: 0
"""


def tag_manager():
    return """%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!78 &1
TagManager:
  serializedVersion: 2
  tags:
  - Loot
  - Bot
  - Vehicle
  - Door
  layers:
  - Default
  - TransparentFX
  - Ignore Raycast
  - 
  - Water
  - UI
  - Player
  - Bot
  - Vehicle
  - Loot
  - World
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  - 
  m_SortingLayers:
  - name: Default
    uniqueID: 0
    locked: 0
  m_RenderingLayers:
  - Default
"""


def time_manager():
    return """%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!5 &1
TimeManager:
  m_ObjectHideFlags: 0
  Fixed Timestep: 0.02
  Maximum Allowed Timestep: 0.1
  m_TimeScale: 1
  Maximum Particle Timestep: 0.03
"""


AXES = [
    ("Horizontal", "Horizontal", 0, 1, 3, 0.001, 3, 1),
    ("Vertical", "Vertical", 0, 1, 3, 0.001, 3, 1),
    ("Fire1", "Fire1", 0, 1, 0, 0.001, 1000, 0),
    ("Jump", "Jump", 0, 1, 0, 0.001, 1000, 0),
    ("Mouse X", "Mouse X", 1, 0.1, 0, 0, 0.1, 1),
    ("Mouse Y", "Mouse Y", 1, 0.1, 0, 0, 0.1, 1),
    ("Mouse ScrollWheel", "Mouse ScrollWheel", 1, 0.1, 0, 0, 0.1, 1),
]


def input_manager():
    axes = []
    for name, desc, typ, gravity, dead, sens, snap, invert in AXES:
        if typ == 0:  # key or mouse button
            positive = f"    positiveButton: {desc}"
            if name == "Jump":
                positive = "    positiveButton: space"
        else:
            positive = f"    positiveButton: "
        axes.append(f"""  - serializedVersion: 3
    m_Name: {name}
    descriptiveName: {desc}
    descriptiveNegativeName: 
    negativeButton: 
{positive}
    altNegativeButton: 
    altPositiveButton: 
    gravity: {gravity}
    dead: {dead}
    sensitivity: {sens}
    snap: {snap}
    invert: {invert}
    type: {typ}
    axis: 0
    joyNum: 0""")
    return f"""%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!13 &1
InputManager:
  m_ObjectHideFlags: 0
  serializedVersion: 2
  m_Axes:
{chr(10).join(axes)}
"""


# ------------------------------------------------------------------ .meta files
def meta_for(relpath, kind):
    g = guid(relpath.replace("UnityProject/", "", 1)) if relpath.startswith("UnityProject/") else guid(relpath)
    if kind == "folder":
        return f"""fileFormatVersion: 2
guid: {g}
folderAsset: yes
DefaultImporter:
  externalObjects: {{}}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    if kind == "script":
        return f"""fileFormatVersion: 2
guid: {g}
MonoImporter:
  externalObjects: {{}}
  serializedVersion: 2
  defaultReferences: []
  executionOrder: 0
  icon: {{instanceID: 0}}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    if kind == "scene":
        return f"""fileFormatVersion: 2
guid: {g}
DefaultImporter:
  externalObjects: {{}}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    if kind == "prefab":
        return f"""fileFormatVersion: 2
guid: {g}
PrefabImporter:
  externalObjects: {{}}
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    if kind == "material":
        return f"""fileFormatVersion: 2
guid: {g}
NativeFormatImporter:
  externalObjects: {{}}
  mainObjectFileID: 2100000
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    if kind == "asset":
        return f"""fileFormatVersion: 2
guid: {g}
NativeFormatImporter:
  externalObjects: {{}}
  mainObjectFileID: 11400000
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""
    raise ValueError(kind)


def write_script_metas_only():
    """GUIDs are derived from the path, so metas just need to exist once."""
    for dirpath, _dirs, files in os.walk(ASSETS):
        for f in files:
            full = os.path.join(dirpath, f)
            rel = os.path.relpath(full, PROJ).replace(os.sep, "/")
            if f.endswith(".cs"):
                kind = "script"
            elif f.endswith(".mat"):
                kind = "material"
            elif f.endswith(".prefab"):
                kind = "prefab"
            elif f.endswith(".unity"):
                kind = "scene"
            elif f.endswith(".asset"):
                kind = "asset"
            else:
                continue
            with open(full + ".meta", "w", newline="\n") as mh:
                mh.write(meta_for(rel, kind))


def main():
    write("Assets/Settings/URP-Asset.asset", urp_asset())
    write("Assets/Settings/URP-Renderer.asset", urp_renderer())
    for name in MATERIALS:
        write(f"Assets/Materials/{name}.mat", material(name))
    # The runtime's base material (guarantees URP Lit is never stripped).
    write("Assets/Resources/Materials/IF_Lit.mat", material("IF_White"))
    prefabs()
    scene_loading()
    scene_main_menu()
    scene_main_game()
    write("ProjectSettings/ProjectSettings.asset", project_settings())
    write("ProjectSettings/GraphicsSettings.asset", graphics_settings())
    write("ProjectSettings/QualitySettings.asset", quality_settings())
    write("ProjectSettings/EditorBuildSettings.asset", editor_build_settings())
    write("ProjectSettings/TagManager.asset", tag_manager())
    write("ProjectSettings/TimeManager.asset", time_manager())
    write("ProjectSettings/InputManager.asset", input_manager())
    write_script_metas_only()
    print("Unity project assets generated under", PROJ)


if __name__ == "__main__":
    main()
