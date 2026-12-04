using UnityEngine;
using UnityEngine.SceneManagement;

namespace IronFront
{
    /// <summary>
    /// Creates the persistent game root before the first scene loads, so any scene
    /// (Loading, MainMenu, MainGame) boots the whole game. Scenes keep the authoring
    /// data: camera, sun, world anchors and the URP settings.
    /// </summary>
    public static class Bootstrap
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        static void Init()
        {
            if (GameObject.Find("GameRoot") != null) return;

            var root = new GameObject("GameRoot");
            Object.DontDestroyOnLoad(root);
            root.AddComponent<GameManager>();
            root.AddComponent<UIManager>();
            root.AddComponent<MobileInput>();
            root.AddComponent<PerformanceManager>();
            // Device-side tap diagnostics: every finger-down is logged with the UI
            // element it hit, so a stuck menu can be diagnosed from logcat alone.
            root.AddComponent<InputProbe>();

            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = new Color(0.52f, 0.58f, 0.66f);
            RenderSettings.ambientEquatorColor = new Color(0.36f, 0.40f, 0.46f);
            RenderSettings.ambientGroundColor = new Color(0.20f, 0.22f, 0.25f);
            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogStartDistance = 120f;
            RenderSettings.fogEndDistance = 900f;
            RenderSettings.fogColor = new Color(0.45f, 0.53f, 0.62f);

            // A directional light is authored in every scene; only add one if a
            // scene was opened without it (e.g. an empty test scene).
            Light[] lights = Object.FindObjectsOfType<Light>();
            bool hasSun = false;
            foreach (var l in lights)
                if (l != null && l.type == LightType.Directional) { hasSun = true; break; }

            if (!hasSun)
            {
                var sun = new GameObject("Sun");
                Object.DontDestroyOnLoad(sun);
                var light = sun.AddComponent<Light>();
                light.type = LightType.Directional;
                light.intensity = 1.15f;
                light.shadows = LightShadows.Soft;
                light.color = new Color(1f, 0.96f, 0.85f);
                sun.transform.rotation = Quaternion.Euler(50f, -30f, 0f);
            }
        }
    }
}
