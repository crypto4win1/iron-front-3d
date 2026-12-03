using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    /// <summary>Owns match lifecycle: spawn world, player, bots, systems; track alive count.</summary>
    public class GameManager : MonoBehaviour
    {
        public static GameManager I;

        public MatchState State = MatchState.Menu;
        public MatchMode Mode = MatchMode.Solo;
        public PlayerController Player;
        public Transform WorldRoot;
        public int AliveCount;
        public float MatchTime;

        readonly List<GameObject> _world = new List<GameObject>();

        void Awake()
        {
            I = this;
            Application.targetFrameRate = 60;
            Screen.orientation = ScreenOrientation.LandscapeLeft;
            SaveSystem.Load();
        }

        public void StartMatch(MatchMode mode)
        {
            Mode = mode;
            State = MatchState.Playing;
            MatchTime = 0f;
            AliveCount = GameConfig.TotalFighters;

            foreach (var g in _world) if (g != null) Destroy(g);
            _world.Clear();

            var world = new GameObject("World");
            WorldRoot = world.transform;
            _world.Add(world);

            var map = MapGenerator.Build(WorldRoot, 1337);

            // Player
            var pgo = new GameObject("Player");
            pgo.transform.SetParent(WorldRoot, false);
            pgo.transform.position = map.playerSpawn;
            pgo.AddComponent<CharacterController>();
            Player = pgo.AddComponent<PlayerController>();
            pgo.AddComponent<PlayerCombat>();

            // Camera
            var camGo = new GameObject("PlayerCamera");
            camGo.transform.SetParent(WorldRoot, false);
            var cam = camGo.AddComponent<Camera>();
            cam.fieldOfView = 65f;
            cam.nearClipPlane = 0.1f;
            cam.farClipPlane = 2500f;
            cam.depth = 5;
            camGo.tag = "MainCamera";
            var camRig = camGo.AddComponent<PlayerCamera>();
            camRig.Target = Player.transform;

            // Systems
            var loot = new GameObject("Loot");
            loot.transform.SetParent(WorldRoot, false);
            LootManager.Spawn(loot.transform, map.interiors);

            var bots = new GameObject("Bots");
            bots.transform.SetParent(WorldRoot, false);
            bots.AddComponent<BotManager>();

            var zone = new GameObject("SafeZone");
            zone.transform.SetParent(WorldRoot, false);
            zone.AddComponent<SafeZone>();

            var drops = new GameObject("Drops");
            drops.transform.SetParent(WorldRoot, false);
            drops.AddComponent<DropSystem>();

            var wheel = new GameObject("LuckyWheel");
            wheel.transform.SetParent(WorldRoot, false);
            wheel.AddComponent<LuckyWheel>();

            if (UIManager.I != null) { UIManager.I.ShowHud(); UIManager.I.RefreshAlive(AliveCount); }
            if (MobileInput.I != null) MobileInput.I.Enable(true);
        }

        void Update()
        {
            if (State == MatchState.Playing) MatchTime += Time.deltaTime;
        }

        public void NotifyBotDead()
        {
            AliveCount--;
            if (UIManager.I != null) UIManager.I.RefreshAlive(AliveCount);
            if (AliveCount <= 1 && State == MatchState.Playing)
            {
                EndMatch(true);
            }
        }

        public void EndMatch(bool win)
        {
            if (State != MatchState.Playing) return;
            State = MatchState.Results;
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            if (win) SaveSystem.AddCoins(200);
            if (UIManager.I != null) UIManager.I.ShowResults(win);
        }
    }
}
