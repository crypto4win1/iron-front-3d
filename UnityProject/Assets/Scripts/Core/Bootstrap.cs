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
            // Lighting: warm key light, cool sky/ground bounce, light aerial haze. The
            // haze colour matches the sky horizon so distant geometry melts into it.
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = new Color(0.58f, 0.65f, 0.74f);
            RenderSettings.ambientEquatorColor = new Color(0.42f, 0.45f, 0.48f);
            RenderSettings.ambientGroundColor = new Color(0.22f, 0.23f, 0.21f);
            RenderSettings.ambientIntensity = 1.05f;
            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogStartDistance = 220f;
            RenderSettings.fogEndDistance = 1500f;
            RenderSettings.fogColor = new Color(0.66f, 0.73f, 0.80f);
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
                sun.intensity = 1.15f;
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
        /// Real sky instead of a flat clear colour. The procedural skybox shader ships
        /// with Unity; if a build ever strips it we keep the plain horizon colour, so
        /// this can never leave a broken screen. The material is created once and reused,
        /// because this runs on every scene load.
        /// </summary>
        static void SetupSky()
        {
            if (_sky != null)
            {
                RenderSettings.skybox = _sky;
                return;
            }

            var shader = Shader.Find("Skybox/Procedural");
            if (shader == null)
            {
                Debug.LogWarning("[IRON FRONT][GFX] Skybox/Procedural missing; using a flat horizon colour.");
                RenderSettings.skybox = null;
                return;
            }

            var sky = new Material(shader);
            sky.name = "RuntimeSky";
            sky.SetFloat("_SunSize", 0.035f);
            sky.SetFloat("_SunSizeConvergence", 4f);
            sky.SetFloat("_AtmosphereThickness", 0.75f);
            sky.SetColor("_SkyTint", new Color(0.48f, 0.58f, 0.72f));
            sky.SetColor("_GroundColor", new Color(0.35f, 0.34f, 0.30f));
            sky.SetFloat("_Exposure", 1.15f);
            _sky = sky;
            RenderSettings.skybox = sky;
            DynamicGI.UpdateEnvironment();
            Debug.Log("[IRON FRONT][GFX] procedural skybox assigned.");
        }
    }
}
