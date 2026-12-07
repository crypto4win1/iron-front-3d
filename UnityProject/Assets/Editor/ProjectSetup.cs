#if UNITY_EDITOR
using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

namespace IronFront.EditorTools
{
    /// <summary>
    /// Configures the committed Unity project (URP, quality, Android player settings,
    /// build scenes, material repair) and exposes BuildAndroidApk() for GameCI's
    /// custom buildMethod. Runs on editor load and before every CI build, so the
    /// committed ProjectSettings files and the build always agree.
    /// </summary>
    [InitializeOnLoad]
    public static class ProjectSetup
    {
        const string SettingsDir = "Assets/Settings";
        const string PipelinePath = SettingsDir + "/URP-Asset.asset";
        const string RendererPath = SettingsDir + "/URP-Renderer.asset";

        static readonly string[] BuildScenes =
        {
            "Assets/Scenes/Loading.unity",
            "Assets/Scenes/MainMenu.unity",
            "Assets/Scenes/MainGame.unity"
        };

        static ProjectSetup()
        {
            EditorApplication.delayCall += Configure;
        }

        [MenuItem("IRON FRONT/Configure Project")]
        public static void Configure()
        {
            try
            {
                ConfigurePlayer();
                var urp = EnsureURP();
                ConfigureQuality(urp);
                EnsureScenes();
                RepairMaterials();
                EnsureShadersIncluded();
                AssetDatabase.SaveAssets();
                Debug.Log("[IRON FRONT] Project configured. URP = " +
                          (urp != null ? urp.name : "MISSING") +
                          ", quality levels = " + QualitySettings.names.Length);
            }
            catch (System.Exception e)
            {
                Debug.LogError("[IRON FRONT] ProjectSetup failed: " + e);
            }
        }

        static void ConfigurePlayer()
        {
            PlayerSettings.companyName = "Crypto4Win";
            PlayerSettings.productName = "IRON FRONT 3D";
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, GameConfig.PackageId);
            PlayerSettings.bundleVersion = GameConfig.VersionName;
            PlayerSettings.Android.bundleVersionCode = GameConfig.VersionCode;
            PlayerSettings.defaultInterfaceOrientation = UIOrientation.LandscapeLeft;
            PlayerSettings.allowedAutorotateToPortrait = false;
            PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
            PlayerSettings.allowedAutorotateToLandscapeLeft = true;
            PlayerSettings.allowedAutorotateToLandscapeRight = true;
            PlayerSettings.colorSpace = ColorSpace.Linear;
            PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel24;
            PlayerSettings.Android.targetSdkVersion = AndroidSdkVersions.AndroidApiLevelAuto;
            PlayerSettings.Android.forceInternetPermission = false;
            PlayerSettings.Android.forceSDCardPermission = false;
            EditorUserBuildSettings.buildAppBundle = false;
        }

        static UniversalRenderPipelineAsset EnsureURP()
        {
            Directory.CreateDirectory(SettingsDir);

            var renderer = AssetDatabase.LoadAssetAtPath<UniversalRendererData>(RendererPath);

            // A renderer asset without URP's shader resources cannot finish a frame: the
            // scene is drawn into an intermediate texture and the final blit is skipped,
            // which is exactly the "UI on a blank white screen" bug. Rebuild the asset
            // from a fresh instance (the editor reloads the package shaders) whenever a
            // resource is missing, so the committed YAML can never ship half-initialised.
            if (renderer == null || NeedsRepair(renderer))
            {
                if (renderer != null) AssetDatabase.DeleteAsset(RendererPath);
                renderer = ScriptableObject.CreateInstance<UniversalRendererData>();
                renderer.name = "URP-Renderer";
                AssetDatabase.CreateAsset(renderer, RendererPath);
                Debug.Log("[IRON FRONT] " + (renderer != null ? "Rebuilt" : "Created") + " " + RendererPath +
                          " with full URP shader resources.");
            }

            var urp = AssetDatabase.LoadAssetAtPath<UniversalRenderPipelineAsset>(PipelinePath);
            if (urp == null)
            {
                urp = UniversalRenderPipelineAsset.Create(renderer);
                urp.name = "URP-Asset";
                AssetDatabase.CreateAsset(urp, PipelinePath);
                Debug.Log("[IRON FRONT] Created " + PipelinePath);
            }

            Tune(urp);

            if (GraphicsSettings.defaultRenderPipeline != urp)
            {
                GraphicsSettings.defaultRenderPipeline = urp;
                Debug.Log("[IRON FRONT] Linked GraphicsSettings → " + PipelinePath);
            }

            AssetDatabase.SaveAssets();
            return urp;
        }

        /// <summary>True when the renderer is missing a resource URP needs to render.</summary>
        static bool NeedsRepair(UniversalRendererData renderer)
        {
            if (renderer == null) return true;
            var type = typeof(UniversalRendererData);

            var ppField = type.GetField("postProcessData",
                System.Reflection.BindingFlags.Instance | System.Reflection.BindingFlags.Public |
                System.Reflection.BindingFlags.NonPublic);
            if (ppField != null && ppField.GetValue(renderer) == null) return true;

            var shadersField = type.GetField("shaders",
                System.Reflection.BindingFlags.Instance | System.Reflection.BindingFlags.Public |
                System.Reflection.BindingFlags.NonPublic);
            var shaders = shadersField != null ? shadersField.GetValue(renderer) : null;
            if (shaders == null) return true;

            foreach (var f in shaders.GetType().GetFields())
            {
                if (f.FieldType != typeof(Shader)) continue;
                if (f.Name == "screenSpaceShadowPS") continue; // obsolete, legitimately null
                if (f.GetValue(shaders) == null) return true;
            }
            return false;
        }

        static void Tune(UniversalRenderPipelineAsset urp)
        {
            var so = new SerializedObject(urp);
            SetInt(so, "m_MSAA", 4);
            SetFloat(so, "m_RenderScale", 0.9f);
            SetInt(so, "m_MainLightShadowmapResolution", 1024);
            SetFloat(so, "m_ShadowDistance", 110f);
            SetInt(so, "m_ShadowCascadeCount", 2);
            SetBool(so, "m_SoftShadowsSupported", true);
            SetBool(so, "m_SupportsHDR", false);
            SetInt(so, "m_AdditionalLightsRenderingMode", 0);
            SetInt(so, "m_UseAdaptivePerformance", 1);
            so.ApplyModifiedPropertiesWithoutUndo();
        }

        static void SetInt(SerializedObject so, string name, int value)
        {
            var p = so.FindProperty(name);
            if (p != null) p.intValue = value;
        }

        static void SetFloat(SerializedObject so, string name, float value)
        {
            var p = so.FindProperty(name);
            if (p != null) p.floatValue = value;
        }

        static void SetBool(SerializedObject so, string name, bool value)
        {
            var p = so.FindProperty(name);
            if (p != null) p.boolValue = value;
        }

        static void ConfigureQuality(UniversalRenderPipelineAsset urp)
        {
            if (urp == null) return;
            int levels = QualitySettings.names.Length;
            if (levels <= 0) return;

            for (int i = 0; i < levels; i++)
            {
                QualitySettings.SetQualityLevel(i, false);
                QualitySettings.renderPipeline = urp;
                QualitySettings.vSyncCount = 0;
                QualitySettings.shadowDistance = i == 0 ? 30f : (i == 1 ? 70f : 110f);
                QualitySettings.antiAliasing = i == 0 ? 0 : 2;
            }

            QualitySettings.SetQualityLevel(Mathf.Min(1, levels - 1), false);
            Application.targetFrameRate = 60;
        }

        static void EnsureScenes()
        {
            var wanted = BuildScenes.Where(File.Exists).ToArray();
            if (wanted.Length == 0) return;

            bool same = EditorBuildSettings.scenes.Length == wanted.Length;
            if (same)
            {
                for (int i = 0; i < wanted.Length; i++)
                {
                    if (EditorBuildSettings.scenes[i].path != wanted[i]) { same = false; break; }
                }
            }

            if (!same)
            {
                EditorBuildSettings.scenes = wanted
                    .Select(p => new EditorBuildSettingsScene(p, true))
                    .ToArray();
                Debug.Log("[IRON FRONT] Build scenes = " + string.Join(", ", wanted));
            }
        }

        static void RepairMaterials()
        {
            var lit = Shader.Find("Universal Render Pipeline/Lit");
            if (lit == null) return;

            foreach (var guid in AssetDatabase.FindAssets("t:Material", new[] { "Assets" }))
            {
                var path = AssetDatabase.GUIDToAssetPath(guid);
                var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
                if (mat == null) continue;
                if (mat.shader == null || mat.shader.name == "Hidden/InternalErrorShader")
                {
                    mat.shader = lit;
                    EditorUtility.SetDirty(mat);
                    Debug.Log("[IRON FRONT] Repaired URP Lit shader on " + path);
                }
            }
        }

        /// <summary>
        /// Keeps the game's own shaders in the build even though no material asset references
        /// them at edit time (they are created at runtime by Prim/Bootstrap). Without this,
        /// Unity strips IronFront/Surface and the world renders with the default white material.
        /// </summary>
        static void EnsureShadersIncluded()
        {
            string[] shaderGuids =
            {
                "a1b2c3d4e5f60718293a4b5c6d7e8f90", // IronFront/Surface
                "b1c2d3e4f5061728394a5b6c7d8e9f01", // IronFront/SurfaceBlend
                "c1d2e3f405162738495a6b7c8d9e0f12", // IronFront/Sky
            };

            var gs = AssetDatabase.LoadAssetAtPath<GraphicsSettings>("ProjectSettings/GraphicsSettings.asset");
            if (gs == null) return;

            var so = new SerializedObject(gs);
            var arr = so.FindProperty("m_AlwaysIncludedShaders");
            if (arr == null || !arr.isArray) return;

            var existing = new HashSet<string>();
            for (int i = 0; i < arr.arraySize; i++)
            {
                var elem = arr.GetArrayElementAtIndex(i);
                var guidProp = elem.FindPropertyRelative("guid");
                if (guidProp != null) existing.Add(guidProp.stringValue);
            }

            foreach (var g in shaderGuids)
            {
                if (existing.Contains(g)) continue;
                int idx = arr.arraySize;
                arr.InsertArrayElementAtIndex(idx);
                var elem = arr.GetArrayElementAtIndex(idx);
                var guidProp = elem.FindPropertyRelative("guid");
                if (guidProp != null) guidProp.stringValue = g;
                var fileIDProp = elem.FindPropertyRelative("fileID");
                if (fileIDProp != null) fileIDProp.intValue = 4800000;
                var typeProp = elem.FindPropertyRelative("type");
                if (typeProp != null) typeProp.intValue = 3;
                existing.Add(g);
            }
            so.ApplyModifiedPropertiesWithoutUndo();
            EditorUtility.SetDirty(gs);
        }

        /// <summary>GameCI buildMethod entry point.</summary>
        public static void BuildAndroidApk()
        {
            Configure();

            var scenes = EditorBuildSettings.scenes.Where(s => s.enabled).Select(s => s.path).ToList();
            if (scenes.Count == 0) scenes.Add("Assets/Scenes/MainGame.unity");

            string outDir = Path.Combine(Directory.GetCurrentDirectory(), "Builds");
            Directory.CreateDirectory(outDir);
            string outPath = Path.Combine(outDir, "IronFront3D.apk");

            var opts = new BuildPlayerOptions
            {
                scenes = scenes.ToArray(),
                locationPathName = outPath,
                target = BuildTarget.Android,
                targetGroup = BuildTargetGroup.Android,
                options = BuildOptions.None
            };

            var report = BuildPipeline.BuildPlayer(opts);
            var summary = report.summary;
            Debug.Log("[IRON FRONT] Build " + summary.result + ", scenes = " + scenes.Count +
                      ", size = " + summary.totalSize + " bytes, errors = " + summary.totalErrors);

            if (summary.result != BuildResult.Succeeded)
                throw new System.Exception("Unity Android build failed: " + summary.result +
                                           " (" + summary.totalErrors + " errors)");
        }
    }
}
#endif
