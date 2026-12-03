using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Creates the persistent game root before the first scene loads, so an empty
    /// scene is enough to boot the whole game. This is what makes the CI build
    /// deterministic without hand-authored scene assets.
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

            var sun = new GameObject("Sun");
            Object.DontDestroyOnLoad(sun);
            var light = sun.AddComponent<Light>();
            light.type = LightType.Directional;
            light.intensity = 1.1f;
            light.color = new Color(1f, 0.96f, 0.85f);
            sun.transform.rotation = Quaternion.Euler(50f, -30f, 0f);

            RenderSettings.ambientLight = new Color(0.45f, 0.5f, 0.6f);
        }
    }
}
