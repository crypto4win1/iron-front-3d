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
        // True only after the lobby asked for a match. Without it no match may start,
        // so the game always opens on the lobby and can never boot straight into battle.
        bool _matchRequested;
        bool _starting;
        float _startBegin;
        string _lastStage = "none";
        int _errorsLogged;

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

            // Every uncaught exception is re-logged with a stable tag, so a device log
            // always shows why the flow stopped instead of silently doing nothing.
            Application.logMessageReceived += OnLogMessage;

            Debug.Log("[IRON FRONT][BOOT] build scenes (" + SceneManager.sceneCountInBuildSettings + "): " + BuildSceneList());
        }

        /// <summary>Names of every scene compiled into this build, for a device log.</summary>
        public static string BuildSceneList()
        {
            var sb = new System.Text.StringBuilder();
            for (int i = 0; i < SceneManager.sceneCountInBuildSettings; i++)
            {
                string path = SceneUtility.GetScenePathByBuildIndex(i);
                sb.Append(System.IO.Path.GetFileNameWithoutExtension(path)).Append(' ');
            }
            return sb.Length == 0 ? "(none)" : sb.ToString().Trim();
        }

        void OnLogMessage(string condition, string stackTrace, LogType type)
        {
            if (type != LogType.Exception && type != LogType.Error && type != LogType.Assert) return;
            if (condition != null && condition.StartsWith("[IRON FRONT]")) return; // already tagged
            if (_errorsLogged++ >= 40) return;
            Debug.LogError("[IRON FRONT][EXC] " + condition + "\n" + stackTrace);
        }

        void OnDestroy()
        {
            if (I != this) return;
            SceneManager.sceneLoaded -= OnSceneLoaded;
            Application.logMessageReceived -= OnLogMessage;
            I = null;
        }

        void Start()
        {
            if (SceneManager.GetActiveScene().name != "MainGame") return;
            if (_matchRequested) StartMatch(PendingMode);
            else ReopenLobby("the game booted into 'MainGame' without a lobby request");
        }

        void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            Debug.Log("[IRON FRONT][FLOW] scene loaded: " + scene.name + " (mode=" + mode + ", index=" + scene.buildIndex + ")");

            // Sky, fog and ambient light live in RenderSettings, which every scene load
            // replaces: reapply them here or the world renders against a flat pale
            // clear colour (that is the "washed out / white" look on device).
            Bootstrap.ApplyAtmosphere();

            // The canvas only answers taps while a pointer module exists; re-assert it on
            // every scene change instead of trusting the object that survived.
            UIManager.EnsureEventSystem(transform);

            if (scene.name == "MainGame")
            {
                if (_matchRequested) StartMatch(PendingMode);
                else ReopenLobby("scene 'MainGame' loaded without a lobby request");
            }
            else if (scene.name == "MainMenu" && State != MatchState.Menu) ReturnToMenu();
        }

        /// <summary>
        /// Boot guard for the lobby. Any path that would reach the battle scene without
        /// the player pressing SOLO/DUO/SQUAD is bounced back to the lobby instead.
        /// </summary>
        void ReopenLobby(string why)
        {
            Debug.LogWarning("[IRON FRONT][FLOW] " + why + " -> showing the lobby instead of a match.");
            State = MatchState.Menu;
            _starting = false;
            if (UIManager.I != null) UIManager.I.ShowMenu();

            string current = SceneManager.GetActiveScene().name;
            if (current != "MainMenu" && Application.CanStreamedLevelBeLoaded("MainMenu")) LoadScene("MainMenu");
        }

        /// <summary>
        /// The only entry point into a match: the lobby calls it. Nothing else may start
        /// a match, so "launch the app and land in a battle" is impossible by construction.
        /// </summary>
        public void RequestMatch(MatchMode mode)
        {
            _matchRequested = true;
            PendingMode = mode;
            Debug.Log("[IRON FRONT][FLOW] lobby requested a match | mode=" + mode);
            LoadScene("MainGame");
        }

        /// <summary>
        /// Loads a build scene by name with explicit begin/ready logs. It never fakes a
        /// match inside the menu scene: if the battle scene is missing from the APK the
        /// log says exactly which scenes the build does contain.
        /// </summary>
        public void LoadScene(string sceneName)
        {
            Debug.Log("[IRON FRONT][FLOW] LoadScene('" + sceneName + "') requested | canLoad=" +
                      Application.CanStreamedLevelBeLoaded(sceneName) + " | scenes=" + BuildSceneList());
            StartCoroutine(LoadSceneLogged(sceneName));
        }

        IEnumerator LoadSceneLogged(string sceneName)
        {
            float t0 = Time.realtimeSinceStartup;

            if (!Application.CanStreamedLevelBeLoaded(sceneName))
            {
                Debug.LogError("[IRON FRONT][FLOW] Scene '" + sceneName + "' is not in this build. Available: " + BuildSceneList());
                if (UIManager.I != null) UIManager.I.Toast("Battle scene missing from this build.");
                yield break;
            }

            AsyncOperation op = SceneManager.LoadSceneAsync(sceneName, LoadSceneMode.Single);
            if (op == null)
            {
                Debug.LogError("[IRON FRONT][FLOW] LoadSceneAsync('" + sceneName + "') returned null.");
                yield break;
            }

            Debug.Log("[IRON FRONT][FLOW] loading '" + sceneName + "' ...");
            while (!op.isDone) yield return null;
            Debug.Log(string.Format("[IRON FRONT][FLOW] scene '{0}' ready in {1} ms | active={2}",
                sceneName, Mathf.RoundToInt((Time.realtimeSinceStartup - t0) * 1000f), SceneManager.GetActiveScene().name));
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

            if (!_matchRequested)
            {
                Debug.LogWarning("[IRON FRONT][STARTUP] StartMatch refused: the lobby did not request a match.");
                ReopenLobby("StartMatch was called without a lobby request");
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

            // Stay on the lobby, with a progress line, while the world is built: showing
            // the battle HUD over an empty scene is what looked like a frozen white screen.
            if (UIManager.I != null) UIManager.I.ShowPreparing("PREPARING BATTLE...");

            StartCoroutine(StartMatchRoutine());
        }

        IEnumerator StartMatchRoutine()
        {
            // Stage timing: every stage of the world build logs how long it took, so a
            // future stall shows up in logcat as the exact stage that burned the time.
            var sw = System.Diagnostics.Stopwatch.StartNew();
            float last = 0f;

            try
            {
                Step("toast");
                if (UIManager.I != null) UIManager.I.ShowPreparing("PREPARING BATTLE...");
                LogStage("toast", sw, ref last);
                yield return null;
                LogStage("first-frame", sw, ref last);

                Step("clear-world");
                ClearWorld();
                LogStage("clear-world", sw, ref last);

                var world = new GameObject("World");
                WorldRoot = world.transform;
                _world.Add(world);
                LogStage("world-root", sw, ref last);

                Step("map-build");
                MapResult map = default;
                yield return StartCoroutine(MapGenerator.Build(WorldRoot, WorldSeed, r => map = r));
                LogStage("map-build", sw, ref last);

                // Player
                Step("player");
                var pgo = new GameObject("Player");
                pgo.transform.SetParent(WorldRoot, false);
                pgo.transform.position = map.playerSpawn;
                pgo.AddComponent<CharacterController>();
                Player = pgo.AddComponent<PlayerController>();
                pgo.AddComponent<PlayerCombat>();
                LogStage("player", sw, ref last);

                Step("camera");
                SetupCamera();
                LogStage("camera", sw, ref last);

                // Systems
                Step("loot");
                var loot = new GameObject("Loot");
                loot.transform.SetParent(WorldRoot, false);
                yield return StartCoroutine(LootManager.SpawnRoutine(loot.transform, map.interiors));
                LogStage("loot", sw, ref last);

                Step("bots");
                var bots = new GameObject("Bots");
                bots.transform.SetParent(WorldRoot, false);
                bots.AddComponent<BotManager>();
                LogStage("bots", sw, ref last);

                Step("safe-zone");
                var zone = new GameObject("SafeZone");
                zone.transform.SetParent(WorldRoot, false);
                zone.AddComponent<SafeZone>();
                LogStage("safe-zone", sw, ref last);

                Step("drops");
                var drops = new GameObject("Drops");
                drops.transform.SetParent(WorldRoot, false);
                drops.AddComponent<DropSystem>();
                LogStage("drops", sw, ref last);

                Step("lucky-wheel");
                var wheel = new GameObject("LuckyWheel");
                wheel.transform.SetParent(WorldRoot, false);
                wheel.AddComponent<LuckyWheel>();
                LogStage("lucky-wheel", sw, ref last);

                Step("second-frame");
                yield return null;
                LogStage("second-frame", sw, ref last);

                Step("hud");
                if (UIManager.I != null) { UIManager.I.ShowHud(); UIManager.I.RefreshAlive(AliveCount); UIManager.I.Toast("FIGHT!"); }
                LogStage("hud", sw, ref last);

                Step("mobile-input");
                if (MobileInput.I != null) MobileInput.I.Enable(true);
                Sound.Ambient(true);
                LogStage("mobile-input", sw, ref last);

                Step("done");
                Debug.Log(string.Format("[IRON FRONT][STARTUP] ===== StartMatch done in {0} ms | mode={1} | interiors={2} | spawn={3}",
                    Mathf.RoundToInt(sw.ElapsedMilliseconds), Mode,
                    map.interiors != null ? map.interiors.Count : 0, map.playerSpawn));
            }
            finally
            {
                // Runs even if a stage throws: the start flag can never stay stuck, and the
                // log names the last stage that was entered.
                _starting = false;
                Debug.Log("[IRON FRONT][STARTUP] ===== routine exit after " +
                          Mathf.RoundToInt(sw.ElapsedMilliseconds) + " ms | lastStage=" + _lastStage);
            }
        }

        /// <summary>Marks the stage that is about to run, before it can block.</summary>
        void Step(string stage)
        {
            _lastStage = stage;
            if (UIManager.I != null) UIManager.I.SetPreparingStage(stage);
            Debug.Log("[IRON FRONT][STARTUP] >> " + stage);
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

            cam.enabled = true;
            cam.fieldOfView = 65f;
            cam.nearClipPlane = 0.35f;
            cam.farClipPlane = 2500f;
            cam.depth = 5;
            // The camera must never be left drawing nothing: full layer mask, a real sky
            // (or its horizon colour if the skybox shader is unavailable) and HDR off.
            cam.cullingMask = ~0;
            cam.clearFlags = RenderSettings.skybox != null ? CameraClearFlags.Skybox : CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0.66f, 0.73f, 0.80f);
            cam.allowHDR = false;
            // MSAA on a Mali GLES3 device goes through a resolve blit; v69 proved that path can
            // leave the whole frame untouched, so it stays off and the pipeline clears directly.
            cam.allowMSAA = false;
            Debug.Log("[IRON FRONT][GFX] camera ready | clear=" + cam.clearFlags +
                      " | skybox=" + (RenderSettings.skybox != null ? RenderSettings.skybox.shader.name : "none") +
                      " | culling=0x" + cam.cullingMask.ToString("X") +
                      " | forward=" + cam.transform.forward.ToString("F2"));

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
                Debug.LogError("[IRON FRONT] World generation timed out after 45 s; last stage entered = " + _lastStage + ". Returning to the menu.");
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

        public void NotifyBotDead(string callSign = null)
        {
            AliveCount--;
            if (UIManager.I != null) UIManager.I.RefreshAlive(AliveCount);

            if (!string.IsNullOrEmpty(callSign))
            {
                SaveSystem.RecordKill(false);
                if (UIManager.I != null) UIManager.I.KillFeed("YOU ELIMINATED " + callSign);
                Debug.Log("[IRON FRONT][MATCH] kill credited to the player: " + callSign);
            }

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
            _matchRequested = false;
            ClearWorld();
            State = MatchState.Menu;
            Sound.Ambient(false);
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            Sound.Ambient(false);
            if (UIManager.I != null) UIManager.I.ShowMenu();
        }

        public void BackToLobby()
        {
            ReturnToMenu();
            LoadScene("MainMenu");
        }
    }
}
