using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Spawns the 49 enemy soldiers that fill the 50-fighter match. Squad-sized groups
    /// are dropped on a jittered grid so the battlefield is populated across every
    /// region instead of one clump, and each soldier is a full humanoid rig.
    /// </summary>
    public class BotManager : MonoBehaviour
    {
        public static BotManager I;
        public static readonly List<BotController> All = new List<BotController>();

        void Awake() { I = this; }

        void Start()
        {
            All.Clear();
            StartCoroutine(SpawnRoutine());
        }

        IEnumerator SpawnRoutine()
        {
            var rnd = new System.Random(9001);
            int count = GameConfig.BotCount;
            int cols = Mathf.CeilToInt(Mathf.Sqrt(count * 1.4f));

            for (int i = 0; i < count; i++)
            {
                int cx = i % cols;
                int cz = i / cols;
                float cellW = GameConfig.MapWidth / cols;
                float cellD = GameConfig.MapDepth / Mathf.Max(1, Mathf.CeilToInt((float)count / cols));

                float x = GameConfig.MinX + 70f + cx * cellW + (float)rnd.NextDouble() * (cellW - 60f);
                float z = GameConfig.MinZ + 70f + cz * cellD + (float)rnd.NextDouble() * (cellD - 60f);
                x = Mathf.Clamp(x, GameConfig.MinX + 60f, GameConfig.MaxX - 60f);
                z = Mathf.Clamp(z, GameConfig.MinZ + 60f, GameConfig.MaxZ - 60f);

                // Keep the drop away from the player spawn at the centre of the map.
                if (new Vector2(x, z).magnitude < 90f)
                {
                    x += x >= 0f ? 110f : -110f;
                    z += z >= 0f ? 110f : -110f;
                }

                float y = Mathf.Max(MapGenerator.Height(x, z), GameConfig.WaterLevel + 1.1f);

                var go = new GameObject("Bot_" + i);
                go.transform.SetParent(transform, false);
                go.transform.position = new Vector3(x, y, z);
                go.transform.rotation = Quaternion.Euler(0f, (float)rnd.NextDouble() * 360f, 0f);

                var col = go.AddComponent<CapsuleCollider>();
                col.height = 1.75f; col.radius = 0.34f; col.center = new Vector3(0f, 0.88f, 0f);

                var bot = go.AddComponent<BotController>();
                bot.Configure(i);

                if (i % 6 == 0) yield return null;
            }

            Debug.Log("[IRON FRONT][AI] " + count + " humanoid soldiers deployed across " + cols + " columns.");
        }
    }
}
