using UnityEngine;

namespace IronFront
{
    /// <summary>Spawns exactly four automatic supply drops: first at 55-80s, then every 100-150s.</summary>
    public class DropSystem : MonoBehaviour
    {
        int _spawned;
        float _timer;
        bool _first = true;

        void Start() { Schedule(); }

        void Schedule()
        {
            if (_spawned >= GameConfig.MatchDrops) { _timer = float.MaxValue; return; }
            _timer = _first
                ? Random.Range(GameConfig.FirstDropMin, GameConfig.FirstDropMax)
                : Random.Range(GameConfig.NextDropMin, GameConfig.NextDropMax);
            _first = false;
        }

        void Update()
        {
            if (GameManager.I == null || GameManager.I.State != MatchState.Playing) return;
            _timer -= Time.deltaTime;
            if (_timer <= 0f && _spawned < GameConfig.MatchDrops)
            {
                Spawn();
                _spawned++;
                Schedule();
            }
        }

        void Spawn()
        {
            float x = Random.Range(GameConfig.MinX + 100f, GameConfig.MaxX - 100f);
            float z = Random.Range(GameConfig.MinZ + 100f, GameConfig.MaxZ - 100f);
            float y = Mathf.Max(MapGenerator.Height(x, z), GameConfig.WaterLevel + 1f);
            var center = new Vector3(x, y + 1f, z);

            Prim.Cube(transform, center, new Vector3(2.2f, 2.2f, 2.2f), new Color(0.85f, 0.7f, 0.2f), true).name = "DropCrate";
            for (int i = 0; i < 4; i++)
            {
                var off = new Vector3(Random.Range(-3f, 3f), 0.8f, Random.Range(-3f, 3f));
                LootItem.Create(transform, center + off, (LootType)Random.Range(0, 7));
            }
        }
    }
}
