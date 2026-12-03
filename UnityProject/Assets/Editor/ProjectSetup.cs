#if UNITY_EDITOR
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

namespace IronFront.EditorTools
{
    /// <summary>
    /// One-shot editor configuration used both interactively and by CI:
    /// creates the URP asset, an empty boot scene, and Android player settings,
    /// then exposes BuildAndroidApk() for GameCI's custom buildMethod.
    /// </summary>
    [InitializeOnLoad]
    public static class ProjectSetup
    {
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
                EnsureScene();
                EnsureURP();
                AssetDatabase.SaveAssets();
                Debug.Log("[IRON FRONT] Project configured.");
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
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, "com.ironfront.game");
            PlayerSettings.bundleVersion = "62.0";
            PlayerSettings.Android.bundleVersionCode = 62;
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
            EditorUserBuildSettings.buildAppBundle = false;
        }

        static void EnsureScene()
        {
            Directory.CreateDirectory("Assets/Scenes");
            const string path = "Assets/Scenes/Boot.unity";
            if (!File.Exists(path))
            {
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                EditorSceneManager.SaveScene(scene, path);
            }
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(path, true) };
        }

        static void EnsureURP()
        {
            if (GraphicsSettings.defaultRenderPipeline is UniversalRenderPipelineAsset) return;
            Directory.CreateDirectory("Assets/Settings");
            var rd = ScriptableObject.CreateInstance<UniversalRendererData>();
            rd.name = "URP-Renderer";
            AssetDatabase.CreateAsset(rd, "Assets/Settings/URP-Renderer.asset");
            var urp = UniversalRenderPipelineAsset.Create(rd);
            urp.name = "URP-Asset";
            AssetDatabase.CreateAsset(urp, "Assets/Settings/URP-Asset.asset");
            GraphicsSettings.defaultRenderPipeline = urp;
            QualitySettings.renderPipeline = urp;
        }

        /// <summary>GameCI buildMethod entry point — creates everything, then builds the APK.</summary>
        public static void BuildAndroidApk()
        {
            Configure();
            string outDir = Path.Combine(Directory.GetCurrentDirectory(), "Builds");
            Directory.CreateDirectory(outDir);
            string outPath = Path.Combine(outDir, "IronFront3D.apk");
            var opts = new BuildPlayerOptions
            {
                scenes = new[] { "Assets/Scenes/Boot.unity" },
                locationPathName = outPath,
                target = BuildTarget.Android,
                options = BuildOptions.None
            };
            var report = BuildPipeline.BuildPlayer(opts);
            if (report.summary.result != UnityEditor.Build.Reporting.BuildResult.Succeeded)
                throw new System.Exception("Android build failed: " + report.summary.result +
                                           " (" + report.summary.totalErrors + " errors)");
            Debug.Log("[IRON FRONT] APK written to " + outPath);
        }
    }
}
#endif
