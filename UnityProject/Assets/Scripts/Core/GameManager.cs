using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace IronFront
{
    /// <summary>
    /// Owns the match lifecycle: spawn the procedural world, the player, the 49 bots
    /// and every gameplay system, and drive the Loading → MainMenu → MainGame flow.
    /// </summary>
    public class GameManager : MonoBehaviour
    {
        public static GameManager I;

        [Header("World")]
        public int WorldSeed = 1337;

        public MatchState State = MatchState.Menu;
        public MatchMode PendingMode = MatchMode.Solo;
        public MatchMode Mode = MatchMode.Solo;

        public PlayerController Player;
        public Transform WorldRoot;
        public int AliveCount;
        public float MatchTime;

        readonly List<GameObject> _world = new List<GameObject>();
        bool _starting;
        float _startBegin;

        void Awake()
        {
            if (I != null && I != this) { Destroy(gameObject); return; }
            I = this;
            Application.targetFrameRate = 60;
            Screen.orientation = ScreenOrientation.LandscapeLeft;
            Debug.Log(string.Format("[IRON FRONT][BOOT] v{0} ({1}) on {2} | screen={3}x{4}@{5} | {6} MB RAM",
                GameConfig.VersionCode, GameConfig.VersionName, SystemInfo.deviceModel,
                Screen.width, Screen.height, Mathf.RoundToInt((float)Screen.currentResolution.refreshRate),
                SystemInfo.systemMemorySize));
            SaveSystem.Load();
            SceneManager.sceneLoaded += OnSceneLoaded;
        }

        void OnDestroy()
        {
            if (I != this) return;
            SceneManager.sceneLoaded -= OnSceneLoaded;
            I = null;
        }

        void Start()
        {
            if (SceneManager.GetActiveScene().name == "MainGame") StartMatch(PendingMode);
        }

        void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            if (scene.name == "MainGame") StartMatch(PendingMode);
            else if (scene.name == "MainMenu" && State != MatchState.Menu) ReturnToMenu();
        }

        /// <summary>Loads a build-scene by name, degrading gracefully if it is absent.</summary>
        public void LoadScene(string sceneName)
        {
            if (Application.CanStreamedLevelBeLoaded(sceneName)) SceneManager.LoadScene(sceneName);
            else if (sceneName == "MainGame") StartMatch(PendingMode);
        }

        public void StartMatch(MatchMode mode)
        {
            // Guard: a double tap, or a scene callback plus a direct call, must never
            // start two world builds at once (the second one would destroy the first).
            if (_starting)
            {
                Debug.LogWarning("[IRON FRONT][STARTUP] StartMatch ignored: a match start is already running (" +
                                 Mathf.RoundToInt(Time.unscaledTime - _startBegin) + " ms in).");
                return;
            }

            Mode = mode;
            State = MatchState.Playing;
            MatchTime = 0f;
            AliveCount = GameConfig.TotalFighters;
            _starting = true;
            _startBegin = Time.unscaledTime;

            Debug.Log(string.Format("[IRON FRONT][STARTUP] ===== StartMatch begin | v{0} ({1}) | mode={2} | scene={3} | {4} | {5} cores | {6} MB RAM",
                GameConfig.VersionCode, GameConfig.VersionName, mode, SceneManager.GetActiveScene().name,
                SystemInfo.deviceModel, SystemInfo.processorCount, SystemInfo.systemMemorySize));

            // Leave the menu at once: building the world takes a moment on mobile, and a
            // menu that stays on screen while the build runs looks exactly like a freeze.
            if (UIManager.I != null)
            {
                UIManager.I.ShowHud();
                UIManager.I.Toast("Generating world...");
            }

            StartCoroutine(StartMatchRoutine());
        }

        IEnumerator StartMatchRoutine()
        {
            // Stage timing: every stage of the world build logs how long it took, so a
            // future stall shows up in logcat as the exact stage that burned the time.
            var sw = System.Diagnostics.Stopwatch.StartNew();
            float last = 0f;

            LogStage("toast", sw, ref last);
            if (UIManager.I != null) UIManager.I.Toast("Loading world...");
            LogStage("toast-ui", sw, ref last);
            yield return null;
            LogStage("first-frame", sw, ref last);

            ClearWorld();
            LogStage("clear-world", sw, ref last);

            var world = new GameObject("World");
            WorldRoot = world.transform;
            _world.Add(world);
            LogStage("world-root", sw, ref last);

            MapResult map = default;
            yield return StartCoroutine(MapGenerator.Build(WorldRoot, WorldSeed, r => map = r));
            LogStage("map-build", sw, ref last);

            // Player
            var pgo = new GameObject("Player");
            pgo.transform.SetParent(WorldRoot, false);
            pgo.transform.position = map.playerSpawn;
            pgo.AddComponent<CharacterController>();
            Player = pgo.AddComponent<PlayerController>();
            pgo.AddComponent<PlayerCombat>();
            LogStage("player", sw, ref last);

            SetupCamera();
            LogStage("camera", sw, ref last);

            // Systems
            var loot = new GameObject("Loot");
            loot.transform.SetParent(WorldRoot, false);
            yield return StartCoroutine(LootManager.SpawnRoutine(loot.transform, map.interiors));
            LogStage("loot", sw, ref last);

            var bots = new GameObject("Bots");
            bots.transform.SetParent(WorldRoot, false);
            bots.AddComponent<BotManager>();
            LogStage("bots", sw, ref last);

            var zone = new GameObject("SafeZone");
            zone.transform.SetParent(WorldRoot, false);
            zone.AddComponent<SafeZone>();
            LogStage("safe-zone", sw, ref last);

            var drops = new GameObject("Drops");
            drops.transform.SetParent(WorldRoot, false);
            drops.AddComponent<DropSystem>();
            LogStage("drops", sw, ref last);

            var wheel = new GameObject("LuckyWheel");
            wheel.transform.SetParent(WorldRoot, false);
            wheel.AddComponent<LuckyWheel>();
            LogStage("lucky-wheel", sw, ref last);

            yield return null;
            LogStage("second-frame", sw, ref last);

            if (UIManager.I != null) { UIManager.I.ShowHud(); UIManager.I.RefreshAlive(AliveCount); UIManager.I.Toast("FIGHT!"); }
            LogStage("hud", sw, ref last);
            if (MobileInput.I != null) MobileInput.I.Enable(true);
            LogStage("mobile-input", sw, ref last);
            _starting = false;

            Debug.Log(string.Format("[IRON FRONT][STARTUP] ===== StartMatch done in {0} ms | interiors={1} | spawn={2}",
                Mathf.RoundToInt(sw.ElapsedMilliseconds), map.interiors != null ? map.interiors.Count : 0, map.playerSpawn));
        }

        /// <summary>Logs one build stage with its own duration and the running total.</summary>
        static void LogStage(string stage, System.Diagnostics.Stopwatch sw, ref float last)
        {
            float now = sw.ElapsedMilliseconds;
            Debug.Log(string.Format("[IRON FRONT][STARTUP] {0,-14} {1,6} ms  (total {2} ms)",
                stage, Mathf.RoundToInt(now - last), Mathf.RoundToInt(now)));
            last = now;
        }

        void SetupCamera()
        {
            Camera cam = Camera.main;
            GameObject camGo;
            if (cam == null)
            {
                camGo = new GameObject("PlayerCamera");
                cam = camGo.AddComponent<Camera>();
                camGo.tag = "MainCamera";
                camGo.AddComponent<AudioListener>();
            }
            else
            {
                camGo = cam.gameObject;
            }

            cam.fieldOfView = 65f;
            cam.nearClipPlane = 0.1f;
            cam.farClipPlane = 2500f;
            cam.depth = 5;

            var rig = camGo.GetComponent<PlayerCamera>();
            if (rig == null) rig = camGo.AddComponent<PlayerCamera>();
            rig.Target = Player != null ? Player.transform : null;
            rig.Distance = 5.5f;
            rig.Height = 2.2f;
        }

        void Update()
        {
            if (State == MatchState.Playing) MatchTime += Time.deltaTime;

            // Watchdog: an aborted/blocked world build must never leave a dead screen.
            if (_starting && Time.unscaledTime - _startBegin > 45f)
            {
                Debug.LogError("[IRON FRONT] World generation timed out; returning to the menu.");
                ReturnToMenu();
                if (UIManager.I != null) UIManager.I.Toast("World build failed. Please try again.");
            }
        }

        void ClearWorld()
        {
            for (int i = 0; i < _world.Count; i++)
                if (_world[i] != null) Destroy(_world[i]);
            _world.Clear();
            Player = null;
            WorldRoot = null;
        }

        public void NotifyBotDead()
        {
            AliveCount--;
            if (UIManager.I != null) UIManager.I.RefreshAlive(AliveCount);
            if (AliveCount <= 1 && State == MatchState.Playing) EndMatch(true);
        }

        public void EndMatch(bool win)
        {
            if (State != MatchState.Playing) return;
            State = MatchState.Results;
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            if (win) { SaveSystem.AddCoins(200); SaveSystem.AddXp(120); }
            if (UIManager.I != null) UIManager.I.ShowResults(win);
        }

        public void ReturnToMenu()
        {
            StopAllCoroutines();
            _starting = false;
            ClearWorld();
            State = MatchState.Menu;
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            if (UIManager.I != null) UIManager.I.ShowMenu();
        }

        public void BackToLobby()
        {
            ReturnToMenu();
            LoadScene("MainMenu");
        }
    }
}
