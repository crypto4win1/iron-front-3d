using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    /// <summary>Seeds loot at interior anchors returned by the map generator.</summary>
    public static class LootManager
    {
        public static void Spawn(Transform parent, List<Vector3> interiors)
        {
            if (interiors == null) return;
            var rnd = new System.Random(4242);
            foreach (var pos in interiors)
            {
                if (rnd.NextDouble() > 0.72) continue;
                var type = (LootType)rnd.Next(0, 7);
                LootItem.Create(parent, pos, type);
            }
        }

        public static IEnumerator SpawnRoutine(Transform parent, List<Vector3> interiors)
        {
            if (interiors == null) yield break;
            var rnd = new System.Random(4242);
            int n = 0;
            foreach (var pos in interiors)
            {
                if (rnd.NextDouble() > 0.72) continue;
                var type = (LootType)rnd.Next(0, 7);
                LootItem.Create(parent, pos, type);
                if (++n % 12 == 0) yield return null;
            }
            yield return null;
        }
    }
}