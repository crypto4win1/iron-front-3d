using System.Collections;
using UnityEngine;

namespace IronFront
{
    /// <summary>Spawns the 49 bots that fill the 50-fighter match.</summary>
    public class BotManager : MonoBehaviour
    {
        void Start()
        {
            StartCoroutine(SpawnRoutine());
        }

        IEnumerator SpawnRoutine()
        {
            var rnd = new System.Random(9001);
            for (int i = 0; i < GameConfig.BotCount; i++)
            {
                float x = GameConfig.MinX + 60f + (float)rnd.NextDouble() * (GameConfig.MapWidth - 120f);
                float z = GameConfig.MinZ + 60f + (float)rnd.NextDouble() * (GameConfig.MapDepth - 120f);
                float y = Mathf.Max(MapGenerator.Height(x, z), GameConfig.WaterLevel + 1f) + 1f;

                var go = new GameObject("Bot_" + i);
                go.transform.SetParent(transform, false);
                go.transform.position = new Vector3(x, y, z);

                var col = go.AddComponent<CapsuleCollider>();
                col.height = 1.8f; col.radius = 0.35f; col.center = new Vector3(0f, 0.9f, 0f);

                var vis = Prim.Cube(null, Vector3.zero, new Vector3(0.7f, 1.7f, 0.5f), new Color(0.65f, 0.2f, 0.2f), false);
                vis.transform.SetParent(go.transform, false);
                vis.transform.localPosition = new Vector3(0f, 0.9f, 0f);

                go.AddComponent<BotController>();

                if (i % 8 == 0) yield return null;
            }
        }
    }
}