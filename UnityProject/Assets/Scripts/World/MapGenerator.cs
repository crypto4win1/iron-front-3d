using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    public struct MapResult
    {
        public Vector3 playerSpawn;
        public List<Vector3> interiors;
    }

    /// <summary>
    /// Deterministic procedural map: rolling terrain, a water level, five regions
    /// (city, military base, forest, desert, bridge), roads, houses with real
    /// doors and interiors, trees, rocks and mesas. Seeded so it is reproducible.
    /// Build runs as a coroutine so the main thread is not blocked on mobile.
    /// </summary>
    public static class MapGenerator
    {
        public static IEnumerator Build(Transform root, int seed, System.Action<MapResult> onDone)
        {
            var rnd = new System.Random(seed);
            var res = new MapResult { interiors = new List<Vector3>() };
            _footprints.Clear();

            // Stage timing: shows in logcat which map step is the expensive one.
            var sw = System.Diagnostics.Stopwatch.StartNew();
            float last = 0f;

            BuildTerrain(root, seed);
            Mark("terrain", sw, ref last);
            yield return null;
            BuildWater(root);
            Mark("water", sw, ref last);
            yield return BuildRegions(root, rnd, res);
            Mark("regions", sw, ref last);
            yield return null;
            BuildRoads(root);
            Mark("roads", sw, ref last);
            BuildBridge(root);
            Mark("bridge", sw, ref last);
            BuildVehicles(root, rnd);
            Mark("vehicles", sw, ref last);
            yield return null;

            float cx = 0f, cz = 0f;
            res.playerSpawn = new Vector3(cx, Height(cx, cz) + 2.5f, cz);
            Debug.Log(string.Format("[IRON FRONT][MAP] build done in {0} ms | interiors={1}",
                Mathf.RoundToInt(sw.ElapsedMilliseconds), res.interiors.Count));
            onDone?.Invoke(res);
        }

        static void Mark(string stage, System.Diagnostics.Stopwatch sw, ref float last)
        {
            float now = sw.ElapsedMilliseconds;
            Debug.Log(string.Format("[IRON FRONT][MAP] {0,-10} {1,6} ms  (total {2} ms)",
                stage, Mathf.RoundToInt(now - last), Mathf.RoundToInt(now)));
            last = now;
        }

        public static float Height(float x, float z)
        {
            float n1 = Mathf.PerlinNoise((x + 10000f) * 0.0016f, (z + 10000f) * 0.0016f);
            float n2 = Mathf.PerlinNoise((x + 20000f) * 0.006f, (z + 20000f) * 0.006f);
            return (n1 - 0.45f) * 42f + (n2 - 0.5f) * 6f;
        }

        static void BuildTerrain(Transform root, int seed)
        {
            const int segX = 120, segZ = 100;
            float w = GameConfig.MapWidth, d = GameConfig.MapDepth;
            var verts = new Vector3[(segX + 1) * (segZ + 1)];
            var uvs = new Vector2[verts.Length];
            for (int i = 0, z = 0; z <= segZ; z++)
            {
                for (int x = 0; x <= segX; x++, i++)
                {
                    float wx = GameConfig.MinX + (w * x / segX);
                    float wz = GameConfig.MinZ + (d * z / segZ);
                    verts[i] = new Vector3(wx, Height(wx, wz), wz);
                    uvs[i] = new Vector2((float)x / segX, (float)z / segZ);
                }
            }
            var tris = new int[segX * segZ * 6];
            for (int ti = 0, z = 0; z < segZ; z++)
            {
                for (int x = 0; x < segX; x++)
                {
                    int i = z * (segX + 1) + x;
                    tris[ti++] = i;
                    tris[ti++] = i + segX + 1;
                    tris[ti++] = i + 1;
                    tris[ti++] = i + 1;
                    tris[ti++] = i + segX + 1;
                    tris[ti++] = i + segX + 2;
                }
            }
            var mesh = new Mesh { indexFormat = UnityEngine.Rendering.IndexFormat.UInt32 };
            mesh.vertices = verts;
            mesh.uv = uvs;
            mesh.triangles = tris;
            mesh.RecalculateNormals();
            mesh.RecalculateBounds();

            var go = new GameObject("Terrain");
            go.transform.SetParent(root, false);
            go.AddComponent<MeshFilter>().sharedMesh = mesh;
            go.AddComponent<MeshRenderer>().sharedMaterial = Prim.Mat(new Color(0.30f, 0.42f, 0.22f));
            go.AddComponent<MeshCollider>().sharedMesh = mesh;
        }

        static void BuildWater(Transform root)
        {
            var water = Prim.Cube(root,
                new Vector3(0f, GameConfig.WaterLevel - 0.6f, -200f),
                new Vector3(GameConfig.MapWidth, 1f, GameConfig.MapDepth),
                new Color(0.09f, 0.28f, 0.55f, 0.85f), false);
            water.name = "Water";
        }

        static IEnumerator BuildRegions(Transform root, System.Random rnd, MapResult res)
        {
            // City: dense blocks of houses
            var city = new Vector2(0f, 300f);
            for (int i = 0; i < 26; i++)
            {
                float x = city.x + R(rnd, -260f, 260f);
                float z = city.y + R(rnd, -200f, 200f);
                BuildHouse(root, new Vector3(x, 0f, z), R(rnd, 9f, 15f), R(rnd, 8f, 13f), rnd, res.interiors, 2f);
            }
            yield return null;

            // Military base: warehouses + watchtowers
            var mil = new Vector2(-650f, -300f);
            for (int i = 0; i < 12; i++)
            {
                float x = mil.x + R(rnd, -200f, 200f);
                float z = mil.y + R(rnd, -160f, 160f);
                BuildWarehouse(root, new Vector3(x, 0f, z), R(rnd, 16f, 24f), R(rnd, 12f, 18f), rnd, res.interiors);
            }
            for (int i = 0; i < 6; i++)
            {
                float x = mil.x + R(rnd, -220f, 220f);
                float z = mil.y + R(rnd, -180f, 180f);
                BuildTower(root, new Vector3(x, 0f, z), R(rnd, 12f, 18f));
            }
            yield return null;

            // Forest: many trees
            var forest = new Vector2(620f, -420f);
            for (int i = 0; i < 380; i++)
            {
                float x = forest.x + R(rnd, -300f, 300f);
                float z = forest.y + R(rnd, -300f, 300f);
                if (!NearBuilding(x, z, 6f)) Tree(root, x, z, R(rnd, 0.7f, 1.4f));
                if (i % 60 == 0) yield return null;
            }
            yield return null;

            // Desert: rocks + mesas
            var desert = new Vector2(-320f, 520f);
            for (int i = 0; i < 140; i++)
            {
                float x = desert.x + R(rnd, -320f, 320f);
                float z = desert.y + R(rnd, -260f, 260f);
                if (!NearBuilding(x, z, 5f)) Rock(root, x, z, R(rnd, 0.6f, 2.2f));
                if (i % 60 == 0) yield return null;
            }
            for (int i = 0; i < 14; i++)
            {
                float x = desert.x + R(rnd, -340f, 340f);
                float z = desert.y + R(rnd, -280f, 280f);
                Mesa(root, x, z, R(rnd, 8f, 18f), R(rnd, 6f, 14f));
            }
            yield return null;

            // Scattered trees across the whole map
            for (int i = 0; i < 220; i++)
            {
                float x = R(rnd, GameConfig.MinX + 40f, GameConfig.MaxX - 40f);
                float z = R(rnd, GameConfig.MinZ + 40f, GameConfig.MaxZ - 40f);
                float h = Height(x, z);
                if (h > GameConfig.WaterLevel + 1.5f && !NearBuilding(x, z, 5f)) Tree(root, x, z, R(rnd, 0.7f, 1.3f));
                if (i % 60 == 0) yield return null;
            }
        }

        static void BuildHouse(Transform root, Vector3 center, float sx, float sz, System.Random rnd, List<Vector3> interiors, float lootBias)
        {
            float gy = Height(center.x, center.z);
            float floorY = Mathf.Max(gy, GameConfig.WaterLevel + 1f) + 0.2f;
            float h = 3.6f;
            var c = new Vector3(center.x, floorY, center.z);
            _footprints.Add(new Vector2(center.x, center.z));

            Prim.Cube(root, c + new Vector3(0f, 2.5f, 0f), new Vector3(sx, 5f, sz), new Color(0.35f, 0.35f, 0.38f), true).name = "Foundation";
            Prim.Cube(root, c + new Vector3(0f, -0.1f, 0f), new Vector3(sx, 0.3f, sz), new Color(0.55f, 0.5f, 0.42f), true).name = "Floor";
            Prim.Cube(root, c + new Vector3(0f, h, 0f), new Vector3(sx + 0.6f, 0.3f, sz + 0.6f), new Color(0.35f, 0.3f, 0.26f), true).name = "Roof";

            Color wall = new Color(0.78f, 0.74f, 0.66f);
            float t = 0.4f;
            Prim.Cube(root, c + new Vector3(0f, h / 2f, sz / 2f), new Vector3(sx, h, t), wall);
            Prim.Cube(root, c + new Vector3(-sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall);
            Prim.Cube(root, c + new Vector3(sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall);

            float gap = 2.2f;
            float segW = (sx - gap) / 2f;
            Prim.Cube(root, c + new Vector3(-sx / 2f + segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall);
            Prim.Cube(root, c + new Vector3(sx / 2f - segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall);
            Prim.Cube(root, c + new Vector3(0f, h * 0.9f, -sz / 2f), new Vector3(gap, h * 0.2f, t), wall);

            // Door
            var pivot = new GameObject("Door");
            pivot.transform.SetParent(root, false);
            pivot.transform.position = c + new Vector3(-gap / 2f, 0f, -sz / 2f);
            var leaf = Prim.Cube(pivot.transform, Vector3.zero, new Vector3(gap, h * 0.92f, 0.12f), new Color(0.5f, 0.34f, 0.2f));
            leaf.transform.localPosition = new Vector3(gap / 2f, h / 2f, 0f);
            pivot.AddComponent<Door>();

            // Interior furniture
            Prim.Cube(root, c + new Vector3(R(rnd, -sx / 3f, sx / 3f), 0.6f, R(rnd, -sz / 3f, sz / 3f)),
                new Vector3(1.6f, 0.8f, 1.0f), new Color(0.42f, 0.3f, 0.2f));

            // Loot anchor(s) inside
            int n = 1 + (int)(lootBias);
            for (int i = 0; i < n; i++)
            {
                interiors.Add(c + new Vector3(R(rnd, -sx / 4f, sx / 4f), 1.0f, R(rnd, -sz / 4f, sz / 4f)));
            }
        }

        static void BuildWarehouse(Transform root, Vector3 center, float sx, float sz, System.Random rnd, List<Vector3> interiors)
        {
            float gy = Height(center.x, center.z);
            float floorY = Mathf.Max(gy, GameConfig.WaterLevel + 1f) + 0.2f;
            float h = 5f;
            var c = new Vector3(center.x, floorY, center.z);
            _footprints.Add(new Vector2(center.x, center.z));
            Color wall = new Color(0.45f, 0.47f, 0.45f);
            Prim.Cube(root, c + new Vector3(0f, -0.1f, 0f), new Vector3(sx, 0.3f, sz), new Color(0.4f, 0.4f, 0.4f), true);
            Prim.Cube(root, c + new Vector3(0f, h, 0f), new Vector3(sx + 0.4f, 0.3f, sz + 0.4f), new Color(0.3f, 0.3f, 0.32f), true);
            float t = 0.5f;
            Prim.Cube(root, c + new Vector3(0f, h / 2f, sz / 2f), new Vector3(sx, h, t), wall);
            Prim.Cube(root, c + new Vector3(-sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall);
            Prim.Cube(root, c + new Vector3(sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall);
            float gap = 3.0f, segW = (sx - gap) / 2f;
            Prim.Cube(root, c + new Vector3(-sx / 2f + segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall);
            Prim.Cube(root, c + new Vector3(sx / 2f - segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall);

            Prim.Cube(root, c + new Vector3(0f, 1.2f, 0f), new Vector3(sx * 0.5f, 1.6f, sz * 0.4f), new Color(0.35f, 0.33f, 0.3f));
            for (int i = 0; i < 3; i++)
                interiors.Add(c + new Vector3(R(rnd, -sx / 3f, sx / 3f), 1.0f, R(rnd, -sz / 3f, sz / 3f)));
        }

        static void BuildTower(Transform root, Vector3 center, float h)
        {
            float gy = Height(center.x, center.z);
            var c = new Vector3(center.x, gy, center.z);
            Prim.Cube(root, c + new Vector3(0f, h / 2f, 0f), new Vector3(2.2f, h, 2.2f), new Color(0.32f, 0.34f, 0.3f));
            Prim.Cube(root, c + new Vector3(0f, h + 0.6f, 0f), new Vector3(4.5f, 0.4f, 4.5f), new Color(0.4f, 0.36f, 0.28f));
            Prim.Cube(root, c + new Vector3(0f, h + 2f, 0f), new Vector3(4.6f, 0.3f, 4.6f), new Color(0.25f, 0.28f, 0.24f), false);
        }

        static void Tree(Transform root, float x, float z, float scale)
        {
            float gy = Height(x, z);
            var c = new Vector3(x, gy, z);
            Prim.Cube(root, c + new Vector3(0f, 2f * scale, 0f), new Vector3(0.5f * scale, 4f * scale, 0.5f * scale),
                new Color(0.35f, 0.24f, 0.14f));
            Prim.Cylinder(root, c + new Vector3(0f, 5.5f * scale, 0f), new Vector3(3.2f * scale, 2.4f * scale, 3.2f * scale),
                new Color(0.18f, 0.4f, 0.2f));
        }

        static void Rock(Transform root, float x, float z, float s)
        {
            float gy = Height(x, z);
            Prim.Sphere(root, new Vector3(x, gy + s * 0.5f, z), new Vector3(s * 2f, s * 1.4f, s * 2f),
                new Color(0.5f, 0.5f, 0.48f));
        }

        static void Mesa(Transform root, float x, float z, float r, float h)
        {
            float gy = Height(x, z);
            Prim.Cylinder(root, new Vector3(x, gy + h / 2f, z), new Vector3(r * 2f, h / 2f, r * 2f),
                new Color(0.62f, 0.45f, 0.3f));
        }

        static void BuildRoads(Transform root)
        {
            Road(root, new Vector2(0f, 300f), new Vector2(-650f, -300f));
            Road(root, new Vector2(0f, 300f), new Vector2(620f, -420f));
            Road(root, new Vector2(0f, 300f), new Vector2(-320f, 520f));
            Road(root, new Vector2(0f, 300f), new Vector2(0f, -700f));
        }

        static void Road(Transform root, Vector2 a, Vector2 b)
        {
            int segs = 48;
            Vector3 prev = Vector3.zero;
            for (int i = 0; i <= segs; i++)
            {
                float t = (float)i / segs;
                float x = Mathf.Lerp(a.x, b.x, t);
                float z = Mathf.Lerp(a.y, b.y, t);
                var p = new Vector3(x, Height(x, z) + 0.15f, z);
                if (i > 0)
                {
                    Vector3 mid = (prev + p) / 2f;
                    float len = Vector3.Distance(prev, p);
                    var seg = Prim.Cube(root, mid, new Vector3(9f, 0.15f, len + 0.2f),
                        new Color(0.22f, 0.22f, 0.24f), false);
                    seg.transform.rotation = Quaternion.LookRotation(p - prev);
                }
                prev = p;
            }
        }

        static void BuildVehicles(Transform root, System.Random rnd)
        {
            var spots = new Vector2[]
            {
                new Vector2(0f, 300f),
                new Vector2(-650f, -300f),
                new Vector2(620f, -420f),
                new Vector2(-320f, 520f),
                new Vector2(0f, -650f)
            };
            for (int i = 0; i < spots.Length; i++)
            {
                for (int k = 0; k < 3; k++)
                {
                    float x = spots[i].x + R(rnd, -80f, 80f);
                    float z = spots[i].y + R(rnd, -80f, 80f);
                    float y = Mathf.Max(Height(x, z), GameConfig.WaterLevel + 0.5f) + 0.2f;
                    Vehicle.Spawn(root, new Vector3(x, y, z), (VehicleKind)((i + k) % 3));
                }
            }
        }

        static void BuildBridge(Transform root)
        {
            var c = new Vector3(0f, GameConfig.WaterLevel + 4f, -700f);
            Prim.Cube(root, c, new Vector3(14f, 0.6f, 120f), new Color(0.35f, 0.34f, 0.32f));
            for (int i = -2; i <= 2; i++)
            {
                Prim.Cube(root, c + new Vector3(0f, -2.5f, i * 22f), new Vector3(3f, 5f, 3f), new Color(0.4f, 0.4f, 0.4f), false);
            }
            Prim.Cube(root, c + new Vector3(-7f, 1.2f, 0f), new Vector3(0.4f, 1.6f, 120f), new Color(0.5f, 0.5f, 0.5f), false);
            Prim.Cube(root, c + new Vector3(7f, 1.2f, 0f), new Vector3(0.4f, 1.6f, 120f), new Color(0.5f, 0.5f, 0.5f), false);
        }

        static readonly List<Vector2> _footprints = new List<Vector2>();
        static bool NearBuilding(float x, float z, float r)
        {
            var p = new Vector2(x, z);
            foreach (var f in _footprints) if ((f - p).sqrMagnitude < r * r * 4f) return true;
            return false;
        }

        static float R(System.Random rnd, float a, float b) => a + (float)rnd.NextDouble() * (b - a);
    }
}