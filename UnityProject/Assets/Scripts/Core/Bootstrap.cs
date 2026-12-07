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
            root.AddComponent<Sound>();
            // Device-side tap diagnostics: every finger-down is logged with the UI
            // element it hit, so a stuck menu can be diagnosed from logcat alone.
            root.AddComponent<InputProbe>();
            // Rendering proof: pipeline/renderer state, camera state and a real pixel
            // read-back of one camera frame, all tagged [IRON FRONT][GFX] in logcat.
            root.AddComponent<RenderDiag>();
            // Self-healing frame guard: proves the camera drew pixels and repairs the
            // sky, the camera placement or the materials when a device renders blank.
            root.AddComponent<RenderGuard>();

            // Force the built-in pipeline before anything reads it (atmosphere, shaders,
            // camera). RuntimeInitializeOnLoadMethod order is not guaranteed, so doing it
            // here makes the order explicit and keeps the URP asset from leaking in.
            BuiltInPipeline.Force();

            ApplyAtmosphere();
        }

        static bool _sunSpawned;

        /// <summary>
        /// Ambient light, aerial haze and the procedural sky. RenderSettings belong to the
        /// scene, so the scene load that follows BeforeSceneLoad replaces everything set
        /// here: this is reapplied on every scene load (GameManager.OnSceneLoaded), which
        /// is what keeps the sky from falling back to a flat pale clear colour.
        /// </summary>
        public static void ApplyAtmosphere()
        {
            // v72: a fixed, bounded light rig. The ambient is one flat colour, and the exact
            // same colour is handed to IronFront/Surface as a global, so the world is lit by
            // "sun + ambient" only. No skybox probe, no reflection and no exposure can raise
            // it, which is what turned the whole frame (and the soldier) pale on the phone.
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Flat;
            RenderSettings.ambientLight = new Color(0.40f, 0.44f, 0.48f);
            RenderSettings.ambientIntensity = 1f;
            RenderSettings.reflectionIntensity = 0f;
            Shader.SetGlobalColor("_IFAmbientColor", new Color(0.38f, 0.42f, 0.46f, 1f));

            // Aerial haze: starts far enough that the player and the ground under their feet
            // are never tinted by it, and its colour matches the sky horizon.
            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogStartDistance = 260f;
            RenderSettings.fogEndDistance = 1400f;
            RenderSettings.fogColor = new Color(0.62f, 0.72f, 0.82f);
            SetupSky();

            // A directional light is authored in every scene; only add one if a
            // scene was opened without it (e.g. an empty test scene).
            Light sun = null;
            Light[] lights = Object.FindObjectsOfType<Light>();
            foreach (var l in lights)
                if (l != null && l.type == LightType.Directional) { sun = l; break; }

            if (sun == null && !_sunSpawned)
            {
                var sunGo = new GameObject("Sun");
                Object.DontDestroyOnLoad(sunGo);
                sun = sunGo.AddComponent<Light>();
                sun.type = LightType.Directional;
                sun.intensity = 1.05f;
                sun.shadows = LightShadows.Soft;
                sun.color = new Color(1f, 0.96f, 0.85f);
                sunGo.transform.rotation = Quaternion.Euler(50f, -30f, 0f);
                _sunSpawned = true;
            }

            // Sun reference: URP and the built-in skybox use it for the sky sun disc and
            // for image based lighting.
            if (sun != null) RenderSettings.sun = sun;
        }

        static Material _sky;

        /// <summary>
        /// The game's own gradient sky (Resources/Shaders/IFSky).
        ///
        /// v72: Skybox/Procedural applies exposure and atmospheric scattering. On the phone
        /// it rendered as a near-white dome, and because the camera also sampled it for
        /// ambient and reflections it washed the whole frame out. IronFront/Sky is three
        /// authored colours and no exposure, so the sky is always a blue gradient and can
        /// never flood the frame with white. The material is created once and reused, because
        /// this runs on every scene load.
        /// </summary>
        static void SetupSky()
        {
            if (_sky != null)
            {
                RenderSettings.skybox = _sky;
                return;
            }

            var shader = Resources.Load<Shader>("Shaders/IFSky");
            if (shader == null || !shader.isSupported) shader = Shader.Find("IronFront/Sky");
            if (shader != null && shader.isSupported)
            {
                var sky = new Material(shader);
                sky.name = "RuntimeSky";
                sky.SetColor("_Zenith", new Color(0.15f, 0.34f, 0.64f));
                sky.SetColor("_Horizon", new Color(0.70f, 0.79f, 0.88f));
                sky.SetColor("_Ground", new Color(0.30f, 0.30f, 0.28f));
                _sky = sky;
                RenderSettings.skybox = sky;
                Debug.Log("[IRON FRONT][GFX] IronFront/Sky gradient skybox assigned.");
                return;
            }

            // A flat horizon colour is the fallback: the camera never renders an empty sky.
            Debug.LogWarning("[IRON FRONT][GFX] IronFront/Sky unavailable; using a flat horizon colour.");
            RenderSettings.skybox = null;
        }
    }
}
