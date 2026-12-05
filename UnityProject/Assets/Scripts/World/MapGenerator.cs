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
    /// Deterministic procedural battlefield: rolling terrain with a finer mesh, a water
    /// level, five regions (city, military base, forest, desert, bridge), roads, houses
    /// with real doors, windows, porches and furnished interiors, warehouses with loading
    /// docks and container yards, watchtowers, street furniture, wrecked cars, sandbags,
    /// tents, a helipad, layered conifers and mesas. Seeded so it is reproducible.
    /// Build runs as a coroutine so the main thread is not blocked on mobile.
    /// </summary>
    public static class MapGenerator
    {
        public static IEnumerator Build(Transform root, int seed, System.Action<MapResult> onDone)
        {
            var rnd = new System.Random(seed);
            var res = new MapResult { interiors = new List<Vector3>() };
            _footprints.Clear();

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
            BuildCityProps(root, rnd);
            Mark("city-props", sw, ref last);
            yield return null;
            BuildBaseDetails(root, rnd);
            Mark("base-details", sw, ref last);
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
            Debug.Log(string.Format("[IRON FRONT][MAP] build done in {0} ms | interiors={1} | colliders={2}",
                Mathf.RoundToInt(sw.ElapsedMilliseconds), res.interiors.Count,
                Object.FindObjectsOfType<Collider>().Length));
            onDone?.Invoke(res);
        }

        static void Mark(string stage, System.Diagnostics.Stopwatch sw, ref float last)
        {
            float now = sw.ElapsedMilliseconds;
            Debug.Log(string.Format("[IRON FRONT][MAP] {0,-12} {1,6} ms  (total {2} ms)",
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
            const int segX = 180, segZ = 150;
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
                    uvs[i] = new Vector2((float)x / segX * 26f, (float)z / segZ * 22f);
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
            var mr = go.AddComponent<MeshRenderer>();
            mr.sharedMaterial = Surf.Grass;
            go.AddComponent<MeshCollider>().sharedMesh = mesh;
        }

        static void BuildWater(Transform root)
        {
            var water = Prim.Cube(root,
                new Vector3(0f, GameConfig.WaterLevel - 0.6f, -200f),
                new Vector3(GameConfig.MapWidth, 1f, GameConfig.MapDepth),
                Surf.Water, false);
            water.name = "Water";
        }

        static IEnumerator BuildRegions(Transform root, System.Random rnd, MapResult res)
        {
            // ---- city: dense blocks of furnished houses --------------------------
            var city = new Vector2(0f, 300f);
            for (int i = 0; i < 26; i++)
            {
                float x = city.x + R(rnd, -260f, 260f);
                float z = city.y + R(rnd, -200f, 200f);
                BuildHouse(root, new Vector3(x, 0f, z), R(rnd, 9f, 15f), R(rnd, 8f, 13f), rnd, res.interiors, 2f);
                if (i % 6 == 5) yield return null;
            }
            yield return null;

            // ---- military base: warehouses, watchtowers, container yards --------
            var mil = new Vector2(-650f, -300f);
            for (int i = 0; i < 12; i++)
            {
                float x = mil.x + R(rnd, -200f, 200f);
                float z = mil.y + R(rnd, -160f, 160f);
                BuildWarehouse(root, new Vector3(x, 0f, z), R(rnd, 16f, 24f), R(rnd, 12f, 18f), rnd, res.interiors);
                if (i % 4 == 3) yield return null;
            }
            for (int i = 0; i < 6; i++)
            {
                float x = mil.x + R(rnd, -220f, 220f);
                float z = mil.y + R(rnd, -180f, 180f);
                BuildTower(root, new Vector3(x, 0f, z), R(rnd, 12f, 18f));
                if (i % 3 == 2) yield return null;
            }
            yield return null;

            // ---- forest: layered conifers, broadleaf trees and undergrowth ------
            var forest = new Vector2(620f, -420f);
            for (int i = 0; i < 380; i++)
            {
                float x = forest.x + R(rnd, -300f, 300f);
                float z = forest.y + R(rnd, -300f, 300f);
                if (!NearBuilding(x, z, 6f)) Tree(root, x, z, R(rnd, 0.7f, 1.5f), i % 3 == 0);
                if (i % 55 == 0) yield return null;
            }
            for (int i = 0; i < 160; i++)
            {
                float x = forest.x + R(rnd, -320f, 320f);
                float z = forest.y + R(rnd, -320f, 320f);
                if (!NearBuilding(x, z, 3f)) Bush(root, x, z, R(rnd, 0.7f, 1.6f));
                if (i % 55 == 0) yield return null;
            }
            yield return null;

            // ---- desert: rocks, mesas and scrub ---------------------------------
            var desert = new Vector2(-320f, 520f);
            for (int i = 0; i < 140; i++)
            {
                float x = desert.x + R(rnd, -320f, 320f);
                float z = desert.y + R(rnd, -260f, 260f);
                if (!NearBuilding(x, z, 5f)) Rock(root, x, z, R(rnd, 0.6f, 2.2f));
                if (i % 55 == 0) yield return null;
            }
            for (int i = 0; i < 14; i++)
            {
                float x = desert.x + R(rnd, -340f, 340f);
                float z = desert.y + R(rnd, -280f, 280f);
                Mesa(root, x, z, R(rnd, 8f, 18f), R(rnd, 6f, 14f));
            }
            yield return null;

            // ---- scattered trees over the whole map ------------------------------
            for (int i = 0; i < 220; i++)
            {
                float x = R(rnd, GameConfig.MinX + 40f, GameConfig.MaxX - 40f);
                float z = R(rnd, GameConfig.MinZ + 40f, GameConfig.MaxZ - 40f);
                float h = Height(x, z);
                if (h > GameConfig.WaterLevel + 1.5f && !NearBuilding(x, z, 5f))
                    Tree(root, x, z, R(rnd, 0.7f, 1.4f), i % 4 == 0);
                if (i % 55 == 0) yield return null;
            }
        }

        // ------------------------------------------------------------------ houses
        static void BuildHouse(Transform root, Vector3 center, float sx, float sz, System.Random rnd, List<Vector3> interiors, float lootBias)
        {
            float gy = Height(center.x, center.z);
            float floorY = Mathf.Max(gy, GameConfig.WaterLevel + 1f) + 0.2f;
            float h = 3.7f;
            var c = new Vector3(center.x, floorY, center.z);
            _footprints.Add(new Vector2(center.x, center.z));
            Material wall = rnd.Next(3) == 0 ? Surf.Plaster : (rnd.Next(2) == 0 ? Surf.Concrete : Surf.Wood);

            Prim.Cube(root, c + new Vector3(0f, 2.5f, 0f), new Vector3(sx, 5f, sz), Surf.Concrete, true).name = "Foundation";
            Prim.Cube(root, c + new Vector3(0f, -0.05f, 0f), new Vector3(sx, 0.30f, sz), Surf.Wood, true).name = "Floor";

            // Roof with an overhang, a ridge and a chimney.
            Prim.Cube(root, c + new Vector3(0f, h, 0f), new Vector3(sx + 0.9f, 0.30f, sz + 0.9f), Surf.Roof, true).name = "Roof";
            Prim.Cube(root, c + new Vector3(0f, h + 0.32f, 0f), new Vector3(sx * 0.55f, 0.34f, sz * 0.55f), Surf.Roof, false).name = "RoofCap";
            Prim.Cube(root, c + new Vector3(-sx * 0.28f, h + 0.9f, sz * 0.22f), new Vector3(0.7f, 1.5f, 0.7f), Surf.Rock, false).name = "Chimney";
            Prim.Cube(root, c + new Vector3(-sx * 0.28f, h + 1.62f, sz * 0.22f), new Vector3(0.95f, 0.16f, 0.95f), Surf.Roof, false).name = "ChimneyCap";

            // Walls (front wall is split around the door).
            float t = 0.40f;
            Prim.Cube(root, c + new Vector3(0f, h / 2f, sz / 2f), new Vector3(sx, h, t), wall).name = "WallBack";
            Prim.Cube(root, c + new Vector3(-sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall).name = "WallLeft";
            Prim.Cube(root, c + new Vector3(sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall).name = "WallRight";

            float gap = 2.25f;
            float segW = (sx - gap) / 2f;
            Prim.Cube(root, c + new Vector3(-sx / 2f + segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall).name = "WallFrontL";
            Prim.Cube(root, c + new Vector3(sx / 2f - segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall).name = "WallFrontR";
            Prim.Cube(root, c + new Vector3(0f, h * 0.89f, -sz / 2f), new Vector3(gap, h * 0.22f, t), wall).name = "Lintel";
            Prim.Cube(root, c + new Vector3(-gap / 2f - 0.12f, 1.75f, -sz / 2f), new Vector3(0.24f, 3.5f, t + 0.1f), Surf.Wood).name = "DoorJambL";
            Prim.Cube(root, c + new Vector3(gap / 2f + 0.12f, 1.75f, -sz / 2f), new Vector3(0.24f, 3.5f, t + 0.1f), Surf.Wood).name = "DoorJambR";

            // Windows: two on the front, one on each side, one at the back.
            float wy = 2.15f;
            Window(root, c + new Vector3(-sx * 0.29f, wy, -sz / 2f - 0.06f), 1.35f, 1.05f, 180f, true);
            Window(root, c + new Vector3(sx * 0.29f, wy, -sz / 2f - 0.06f), 1.35f, 1.05f, 180f, true);
            Window(root, c + new Vector3(-sx / 2f - 0.06f, wy, sz * 0.18f), 1.20f, 1.0f, 270f, true);
            Window(root, c + new Vector3(sx / 2f + 0.06f, wy, -sz * 0.18f), 1.20f, 1.0f, 90f, true);
            Window(root, c + new Vector3(0f, wy, sz / 2f + 0.06f), 1.6f, 1.05f, 0f, true);

            // Porch: slab, posts and a small canopy over the entrance.
            Prim.Cube(root, c + new Vector3(0f, 0.14f, -sz / 2f - 1.1f), new Vector3(sx * 0.62f, 0.28f, 2.4f), Surf.Wood).name = "Porch";
            Prim.Cube(root, c + new Vector3(0f, -0.06f, -sz / 2f - 2.1f), new Vector3(sx * 0.6f, 0.26f, 0.8f), Surf.Concrete, false).name = "Step";
            for (int s = -1; s <= 1; s += 2)
            {
                Prim.Cube(root, c + new Vector3(s * sx * 0.28f, 1.55f, -sz / 2f - 2.1f), new Vector3(0.22f, 3.1f, 0.22f), Surf.Wood).name = "PorchPost";
            }
            Prim.Cube(root, c + new Vector3(0f, h - 0.15f, -sz / 2f - 1.15f), new Vector3(sx * 0.66f, 0.20f, 2.6f), Surf.Roof, false).name = "PorchRoof";

            // Door leaf on its pivot.
            var pivot = new GameObject("Door");
            pivot.transform.SetParent(root, false);
            pivot.transform.position = c + new Vector3(-gap / 2f, 0f, -sz / 2f);
            var leaf = Prim.Cube(pivot.transform, Vector3.zero, new Vector3(gap, h * 0.9f, 0.12f), Surf.Wood);
            leaf.transform.localPosition = new Vector3(gap / 2f, h * 0.47f, 0f);
            pivot.AddComponent<Door>();

            // ---- interior furniture ----------------------------------------
            float iw = sx * 0.5f - 0.8f, id = sz * 0.5f - 0.8f;
            Table(root, c + new Vector3(R(rnd, -iw, iw) * 0.6f, 0f, R(rnd, -id, id) * 0.6f));
            Chair(root, c + new Vector3(R(rnd, -iw, iw), 0f, R(rnd, -id, id)), rnd);
            Chair(root, c + new Vector3(R(rnd, -iw, iw), 0f, R(rnd, -id, id)), rnd);
            Bed(root, c + new Vector3(-sx * 0.5f + 1.2f, 0f, sz * 0.5f - 1.6f), rnd);
            Shelf(root, c + new Vector3(sx * 0.5f - 1.0f, 0f, R(rnd, -id * 0.5f, id * 0.5f)), 90f);
            Crate(root, c + new Vector3(R(rnd, -iw, iw), 0f, R(rnd, -id, id)), 0.6f);
            if (rnd.Next(2) == 0) Crate(root, c + new Vector3(R(rnd, -iw, iw), 0.6f, R(rnd, -id, id)), 0.5f);
            Prim.Cube(root, c + new Vector3(0f, h - 0.55f, 0f), new Vector3(0.28f, 0.28f, 0.28f), Surf.Lamp, false).name = "CeilingLamp";
            Prim.Cube(root, c + new Vector3(0f, h - 0.75f, 0f), new Vector3(0.04f, 0.4f, 0.04f), Surf.Metal, false).name = "LampCord";

            int n = 1 + (int)(lootBias);
            for (int i = 0; i < n; i++)
                interiors.Add(c + new Vector3(R(rnd, -sx / 4f, sx / 4f), 1.0f, R(rnd, -sz / 4f, sz / 4f)));
        }

        static void Window(Transform parent, Vector3 worldPos, float w, float h, float yaw, bool sill)
        {
            var go = new GameObject("Window");
            go.transform.SetParent(parent, false);
            go.transform.position = worldPos;
            go.transform.rotation = Quaternion.Euler(0f, yaw, 0f);
            Prim.Cube(go.transform, Vector3.zero, new Vector3(w, h, 0.06f), Surf.Glass, false).name = "Pane";
            Prim.Cube(go.transform, new Vector3(0f, h * 0.5f, 0.03f), new Vector3(w + 0.18f, 0.11f, 0.14f), Surf.Wood, false).name = "FrameTop";
            if (sill)
                Prim.Cube(go.transform, new Vector3(0f, -h * 0.5f, 0.05f), new Vector3(w + 0.26f, 0.12f, 0.22f), Surf.Wood, false).name = "Sill";
            Prim.Cube(go.transform, new Vector3(-w * 0.5f, 0f, 0.03f), new Vector3(0.10f, h, 0.12f), Surf.Wood, false).name = "FrameL";
            Prim.Cube(go.transform, new Vector3(w * 0.5f, 0f, 0.03f), new Vector3(0.10f, h, 0.12f), Surf.Wood, false).name = "FrameR";
            Prim.Cube(go.transform, new Vector3(0f, 0f, 0.02f), new Vector3(0.06f, h, 0.08f), Surf.Wood, false).name = "Mullion";
        }

        static void Table(Transform root, Vector3 p)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f);
            Prim.Cube(root, p + new Vector3(0f, 0.78f, 0f), new Vector3(1.5f, 0.10f, 0.95f), Surf.Wood, false).name = "TableTop";
            for (int sx = -1; sx <= 1; sx += 2)
                for (int sz = -1; sz <= 1; sz += 2)
                    Prim.Cube(root, p + new Vector3(sx * 0.62f, 0.38f, sz * 0.36f), new Vector3(0.10f, 0.76f, 0.10f), Surf.Wood, false).name = "TableLeg";
            Prim.Cube(root, p + new Vector3(0.35f, 0.95f, 0.10f), new Vector3(0.24f, 0.28f, 0.24f), Surf.Metal, false).name = "TableRadio";
        }

        static void Chair(Transform root, Vector3 p, System.Random rnd)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f);
            var chair = new GameObject("Chair");
            chair.transform.SetParent(root, false);
            chair.transform.position = p;
            chair.transform.rotation = Quaternion.Euler(0f, (float)rnd.NextDouble() * 360f, 0f);
            Prim.Cube(chair.transform, new Vector3(0f, 0.45f, 0f), new Vector3(0.5f, 0.08f, 0.5f), Surf.Wood, false).name = "Seat";
            Prim.Cube(chair.transform, new Vector3(0f, 0.78f, -0.22f), new Vector3(0.5f, 0.60f, 0.08f), Surf.Wood, false).name = "Back";
            for (int sx = -1; sx <= 1; sx += 2)
                for (int sz = -1; sz <= 1; sz += 2)
                    Prim.Cube(chair.transform, new Vector3(sx * 0.20f, 0.22f, sz * 0.20f), new Vector3(0.06f, 0.45f, 0.06f), Surf.Wood, false).name = "Leg";
        }

        static void Bed(Transform root, Vector3 p, System.Random rnd)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f);
            var bed = new GameObject("Bed");
            bed.transform.SetParent(root, false);
            bed.transform.position = p;
            bed.transform.rotation = Quaternion.Euler(0f, rnd.Next(2) == 0 ? 0f : 90f, 0f);
            Prim.Cube(bed.transform, new Vector3(0f, 0.35f, 0f), new Vector3(1.1f, 0.28f, 2.1f), Surf.Wood, false).name = "Frame";
            Prim.Cube(bed.transform, new Vector3(0f, 0.55f, 0f), new Vector3(1.02f, 0.18f, 1.95f), Surf.Tarp, false).name = "Mattress";
            Prim.Cube(bed.transform, new Vector3(0f, 0.66f, 0.72f), new Vector3(0.62f, 0.14f, 0.36f), Prim.Mat(new Color(0.80f, 0.78f, 0.70f), 0.05f, 0f), false).name = "Pillow";
            Prim.Cube(bed.transform, new Vector3(0f, 0.70f, -0.25f), new Vector3(1.02f, 0.10f, 1.1f), Prim.Mat(new Color(0.30f, 0.34f, 0.26f), 0.06f, 0f, "IF_Foliage", 2f), false).name = "Blanket";
        }

        static void Shelf(Transform root, Vector3 p, float yaw)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f);
            var sh = new GameObject("Shelf");
            sh.transform.SetParent(root, false);
            sh.transform.position = p;
            sh.transform.rotation = Quaternion.Euler(0f, yaw, 0f);
            Prim.Cube(sh.transform, new Vector3(0f, 0.9f, 0f), new Vector3(0.34f, 1.8f, 1.7f), Surf.Wood, false).name = "ShelfBody";
            for (int i = 0; i < 3; i++)
                Prim.Cube(sh.transform, new Vector3(0.17f, 0.30f + i * 0.55f, 0f), new Vector3(0.06f, 0.05f, 1.65f), Surf.Metal, false).name = "ShelfBoard";
            Prim.Cube(sh.transform, new Vector3(0.20f, 1.10f, -0.35f), new Vector3(0.18f, 0.24f, 0.24f), Surf.Metal, false).name = "ShelfBox";
        }

        static void Crate(Transform root, Vector3 p, float size)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f) + size * 0.5f;
            float yaw = Random.Range(0f, 90f);
            var crate = Prim.Cube(root, p, new Vector3(size, size, size), Surf.Wood);
            crate.name = "Crate";
            crate.transform.rotation = Quaternion.Euler(0f, yaw, 0f);
            var band = Prim.Cube(root, p + Quaternion.Euler(0f, yaw, 0f) * new Vector3(0f, 0f, size * 0.51f),
                new Vector3(size * 1.02f, size * 0.18f, 0.06f), Surf.Metal, false);
            band.name = "CrateBand";
            band.transform.rotation = crate.transform.rotation;
        }

        // ------------------------------------------------------------------ warehouses
        static void BuildWarehouse(Transform root, Vector3 center, float sx, float sz, System.Random rnd, List<Vector3> interiors)
        {
            float gy = Height(center.x, center.z);
            float floorY = Mathf.Max(gy, GameConfig.WaterLevel + 1f) + 0.2f;
            float h = 5.6f;
            var c = new Vector3(center.x, floorY, center.z);
            _footprints.Add(new Vector2(center.x, center.z));
            Material wall = Surf.Metal;

            Prim.Cube(root, c + new Vector3(0f, -0.08f, 0f), new Vector3(sx + 1.2f, 0.34f, sz + 1.2f), Surf.Concrete, true).name = "Slab";
            Prim.Cube(root, c + new Vector3(0f, h, 0f), new Vector3(sx + 0.5f, 0.34f, sz + 0.5f), Surf.Rust, true).name = "Roof";
            Prim.Cube(root, c + new Vector3(0f, h + 0.28f, 0f), new Vector3(sx * 0.4f, 0.24f, sz * 0.7f), Surf.RustDark, false).name = "RoofRidge";

            float t = 0.5f;
            Prim.Cube(root, c + new Vector3(0f, h / 2f, sz / 2f), new Vector3(sx, h, t), wall).name = "WallBack";
            Prim.Cube(root, c + new Vector3(-sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall).name = "WallLeft";
            Prim.Cube(root, c + new Vector3(sx / 2f, h / 2f, 0f), new Vector3(t, h, sz), wall).name = "WallRight";

            float gap = 4.2f, segW = (sx - gap) / 2f;
            Prim.Cube(root, c + new Vector3(-sx / 2f + segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall).name = "WallFrontL";
            Prim.Cube(root, c + new Vector3(sx / 2f - segW / 2f, h / 2f, -sz / 2f), new Vector3(segW, h, t), wall).name = "WallFrontR";
            Prim.Cube(root, c + new Vector3(0f, h - 0.5f, -sz / 2f), new Vector3(gap, 1.0f, t), Surf.Rust).name = "RollerHeader";
            Prim.Cube(root, c + new Vector3(0f, 0.1f, -sz / 2f - 1.3f), new Vector3(gap + 1.4f, 0.25f, 3.0f), Surf.Concrete).name = "LoadingDock";
            Prim.Cube(root, c + new Vector3(0f, -0.5f, -sz / 2f - 2.7f), new Vector3(gap + 1.4f, 0.9f, 2.0f), Surf.Asphalt, false)
                .transform.localRotation = Quaternion.Euler(-20f, 0f, 0f);

            // High strip windows (glass band on both long walls).
            for (int i = -1; i <= 1; i++)
            {
                Window(root, c + new Vector3(-sx / 2f - 0.08f, 3.9f, i * sz * 0.28f), 1.8f, 1.1f, 270f, false);
                Window(root, c + new Vector3(sx / 2f + 0.08f, 3.9f, i * sz * 0.28f), 1.8f, 1.1f, 90f, false);
            }
            Prim.Cube(root, c + new Vector3(0f, h - 0.02f, sz * 0.15f), new Vector3(sx * 0.35f, 0.10f, 1.6f), Surf.Glass, false).name = "Skylight";

            // Roof vents / ducting.
            for (int i = 0; i < 3; i++)
            {
                Prim.Cube(root, c + new Vector3(R(rnd, -sx * 0.3f, sx * 0.3f), h + 0.6f, R(rnd, -sz * 0.3f, sz * 0.3f)),
                    new Vector3(0.7f, 0.9f, 0.7f), Surf.Metal, false).name = "RoofVent";
            }

            // Interior: shelving rows, crates, barrels, a forklift silhouette.
            for (int i = -1; i <= 1; i++)
            {
                Shelf(root, c + new Vector3(i * sx * 0.26f, 0f, sz * 0.18f), i % 2 == 0 ? 0f : 180f);
                Crate(root, c + new Vector3(i * sx * 0.26f + R(rnd, -1.5f, 1.5f), 0f, -sz * 0.22f), R(rnd, 0.7f, 1.1f));
            }
            for (int i = 0; i < 6; i++)
                Barrel(root, c + new Vector3(R(rnd, -sx * 0.4f, sx * 0.4f), 0f, R(rnd, -sz * 0.4f, sz * 0.4f)));
            Forklift(root, c + new Vector3(sx * 0.3f, 0f, -sz * 0.25f), rnd);
            Prim.Cube(root, c + new Vector3(0f, h - 0.9f, 0f), new Vector3(0.3f, 0.3f, 0.3f), Surf.Lamp, false).name = "WarehouseLamp";

            // Exterior: container yard and barrier fence.
            int containers = 2 + rnd.Next(3);
            for (int i = 0; i < containers; i++)
            {
                float x = center.x + sx * 0.5f + R(rnd, 3f, 14f);
                float z = center.z + R(rnd, -sz * 0.5f, sz * 0.5f);
                Container(root, new Vector3(x, 0f, z), rnd, i % 3 == 2);
                if (i % 3 == 2)
                    Container(root, new Vector3(x, Mathf.Max(Height(x, z), GameConfig.WaterLevel + 1f) + 3.75f, z), rnd, false);
            }
            Fence(root, center + new Vector3(-sx * 0.75f, 0f, -sz * 0.7f), center + new Vector3(sx * 0.75f, 0f, -sz * 0.7f), 8);

            for (int i = 0; i < 3; i++)
                interiors.Add(c + new Vector3(R(rnd, -sx / 3f, sx / 3f), 1.0f, R(rnd, -sz / 3f, sz / 3f)));
        }

        static void Barrel(Transform root, Vector3 p)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f) + 0.45f;
            var b = Prim.Cylinder(root, p, new Vector3(0.58f, 0.45f, 0.58f),
                Random.value > 0.5f ? Surf.Rust : Prim.Mat(new Color(0.25f, 0.35f, 0.28f), 0.3f, 0.4f, "IF_Metal", 2f));
            b.name = "Barrel";
        }

        static void Container(Transform root, Vector3 p, System.Random rnd, bool open)
        {
            p.y = Mathf.Max(p.y, Mathf.Max(Height(p.x, p.z), GameConfig.WaterLevel + 1f) + 1.25f);
            var go = new GameObject("Container");
            go.transform.SetParent(root, false);
            go.transform.position = p;
            go.transform.rotation = Quaternion.Euler(0f, (float)rnd.NextDouble() * 180f, 0f);
            var red = Prim.Mat(new Color(0.45f, 0.20f, 0.16f), 0.3f, 0.35f, "IF_Metal", 2f);
            var blue = Prim.Mat(new Color(0.18f, 0.28f, 0.40f), 0.3f, 0.35f, "IF_Metal", 2f);
            Prim.Cube(go.transform, Vector3.zero, new Vector3(2.5f, 2.5f, 6.0f), rnd.Next(2) == 0 ? red : blue).name = "Box";
            for (int i = -2; i <= 2; i++)
                Prim.Cube(go.transform, new Vector3(0f, 0f, i * 1.15f), new Vector3(2.54f, 2.52f, 0.07f), Surf.RustDark, false).name = "Rib";
            if (open)
                Prim.Cube(go.transform, new Vector3(0f, 0.2f, 3.05f), new Vector3(2.2f, 2.0f, 0.06f), Surf.Rust, false).name = "Door";
        }

        static void Forklift(Transform root, Vector3 p, System.Random rnd)
        {
            p.y = Mathf.Max(p.y, Height(p.x, p.z) + 0.05f);
            var go = new GameObject("Forklift");
            go.transform.SetParent(root, false);
            go.transform.position = p;
            go.transform.rotation = Quaternion.Euler(0f, (float)rnd.NextDouble() * 360f, 0f);
            var yellow = Prim.Mat(new Color(0.72f, 0.55f, 0.12f), 0.3f, 0.3f, "IF_Metal", 2f);
            Prim.Cube(go.transform, new Vector3(0f, 0.55f, 0f), new Vector3(1.1f, 0.8f, 1.7f), yellow).name = "ForkliftBody";
            Prim.Cube(go.transform, new Vector3(0f, 1.25f, -0.45f), new Vector3(0.9f, 0.7f, 0.5f), Surf.Metal, false).name = "ForkliftCage";
            Prim.Cube(go.transform, new Vector3(0f, 1.05f, 0.55f), new Vector3(0.16f, 1.1f, 0.16f), Surf.Metal, false).name = "Mast";
            Prim.Cube(go.transform, new Vector3(0f, 0.35f, 1.05f), new Vector3(0.9f, 0.08f, 0.9f), Surf.Metal, false).name = "Forks";
            for (int sx = -1; sx <= 1; sx += 2)
                Prim.Cylinder(go.transform, new Vector3(sx * 0.55f, 0.32f, 0.45f), new Vector3(0.62f, 0.12f, 0.62f), Surf.Rust, false)
                    .name = "ForkliftWheel";
        }

        // ------------------------------------------------------------------ towers
        static void BuildTower(Transform root, Vector3 center, float h)
        {
            float gy = Height(center.x, center.z);
            var c = new Vector3(center.x, gy, center.z);
            Prim.Cube(root, c + new Vector3(0f, 0.2f, 0f), new Vector3(4.5f, 0.4f, 4.5f), Surf.Concrete).name = "TowerBase";
            for (int sx = -1; sx <= 1; sx += 2)
                for (int sz = -1; sz <= 1; sz += 2)
                    Prim.Cube(root, c + new Vector3(sx * 1.0f, h * 0.5f, sz * 1.0f), new Vector3(0.5f, h, 0.5f), Surf.Wood)
                        .name = "TowerLeg";
            Prim.Cube(root, c + new Vector3(0f, h, 0f), new Vector3(3.6f, 0.35f, 3.6f), Surf.Wood).name = "TowerPlatform";

            // Railing around the platform.
            for (int s = -1; s <= 1; s += 2)
            {
                Prim.Cube(root, c + new Vector3(0f, h + 0.85f, s * 1.75f), new Vector3(3.6f, 0.12f, 0.12f), Surf.Metal, false).name = "Railing";
                Prim.Cube(root, c + new Vector3(s * 1.75f, h + 0.85f, 0f), new Vector3(0.12f, 0.12f, 3.6f), Surf.Metal, false).name = "Railing";
                for (int k = -1; k <= 1; k++)
                {
                    Prim.Cube(root, c + new Vector3(k * 1.55f, h + 0.45f, s * 1.75f), new Vector3(0.1f, 0.9f, 0.1f), Surf.Metal, false).name = "RailPost";
                    Prim.Cube(root, c + new Vector3(s * 1.75f, h + 0.45f, k * 1.55f), new Vector3(0.1f, 0.9f, 0.1f), Surf.Metal, false).name = "RailPost";
                }
            }

            // Ladder up the side.
            for (int i = 0; i < 8; i++)
                Prim.Cube(root, c + new Vector3(-1.0f, 1.1f + i * (h - 1.1f) / 8f, 2.1f), new Vector3(0.8f, 0.08f, 0.10f), Surf.Metal, false)
                    .name = "LadderRung";

            Prim.Cube(root, c + new Vector3(0f, h + 2.4f, 0f), new Vector3(4.2f, 0.28f, 4.2f), Surf.RustDark, false).name = "TowerRoof";
            for (int sx = -1; sx <= 1; sx += 2)
                for (int sz = -1; sz <= 1; sz += 2)
                    Prim.Cube(root, c + new Vector3(sx * 1.9f, h + 1.4f, sz * 1.9f), new Vector3(0.14f, 2.1f, 0.14f), Surf.Wood, false).name = "RoofPost";

            // Sandbag ring at the base + a searchlight on the roof.
            for (int i = 0; i < 10; i++)
            {
                float a = i / 10f * Mathf.PI * 2f;
                Sandbag(root, c + new Vector3(Mathf.Cos(a) * 3.0f, 0f, Mathf.Sin(a) * 3.0f), a * Mathf.Rad2Deg);
                if (i % 3 == 0) Sandbag(root, c + new Vector3(Mathf.Cos(a) * 3.0f, 0.32f, Mathf.Sin(a) * 3.0f), a * Mathf.Rad2Deg);
            }
            Prim.Cylinder(root, c + new Vector3(0f, h + 3.1f, 0f), new Vector3(0.7f, 0.35f, 0.7f), Surf.Metal, false).name = "Searchlight";
            Prim.Cube(root, c + new Vector3(0f, h + 3.3f, 0.35f), new Vector3(0.5f, 0.35f, 0.12f), Surf.Lamp, false).name = "SearchlightLens";
        }

        static void Sandbag(Transform root, Vector3 p, float yaw)
        {
            p.y = Mathf.Max(p.y, Mathf.Max(Height(p.x, p.z), GameConfig.WaterLevel + 1f)) + 0.15f;
            var b = Prim.Cube(root, p, new Vector3(0.72f, 0.30f, 0.42f), Surf.Sandbag, true);
            b.name = "Sandbag";
            b.transform.rotation = Quaternion.Euler(0f, yaw, 0f);
        }

        static void Fence(Transform root, Vector3 a, Vector3 b, int posts)
        {
            for (int i = 0; i <= posts; i++)
            {
                float t = i / (float)posts;
                Vector3 p = Vector3.Lerp(a, b, t);
                p.y = Mathf.Max(Height(p.x, p.z), GameConfig.WaterLevel + 1f);
                Prim.Cube(root, p + Vector3.up * 0.9f, new Vector3(0.12f, 1.8f, 0.12f), Surf.Metal, false).name = "FencePost";
                if (i < posts)
                {
                    Vector3 q = Vector3.Lerp(a, b, (i + 0.5f) / posts);
                    q.y = Mathf.Max(Height(q.x, q.z), GameConfig.WaterLevel + 1f);
                    float len = Vector3.Distance(a, b) / posts;
                    var wire = Prim.Cube(root, q + Vector3.up * 1.5f, new Vector3(0.03f, 0.03f, len), Surf.Metal, false);
                    wire.name = "FenceWire";
                    wire.transform.rotation = Quaternion.LookRotation(b - a);
                    var wire2 = Prim.Cube(root, q + Vector3.up * 0.9f, new Vector3(0.03f, 0.03f, len), Surf.Metal, false);
                    wire2.name = "FenceWire";
                    wire2.transform.rotation = wire.transform.rotation;
                }
            }
        }

        // ------------------------------------------------------------------ vegetation
        static void Tree(Transform root, float x, float z, float scale, bool conifer)
        {
            float gy = Height(x, z);
            var c = new Vector3(x, gy, z);
            Prim.Cube(root, c + new Vector3(0f, 2f * scale, 0f), new Vector3(0.42f * scale, 4f * scale, 0.42f * scale),
                Surf.Bark).name = "Trunk";
            if (conifer)
            {
                float r = 2.1f * scale, y = 3.4f * scale;
                for (int i = 0; i < 4; i++)
                {
                    Prim.Cylinder(root, c + new Vector3(0f, y, 0f), new Vector3(r, 0.9f * scale, r), Surf.Foliage).name = "Canopy";
                    Prim.Cylinder(root, c + new Vector3(0f, y + 0.55f * scale, 0f), new Vector3(r * 0.72f, 0.6f * scale, r * 0.72f), Surf.Foliage).name = "Canopy";
                    y += 1.05f * scale; r *= 0.70f;
                }
            }
            else
            {
                Prim.Cylinder(root, c + new Vector3(0f, 4.6f * scale, 0f), new Vector3(3.4f * scale, 1.5f * scale, 3.4f * scale), Surf.Foliage).name = "Canopy";
                Prim.Sphere(root, c + new Vector3(0.9f * scale, 4.2f * scale, 0.4f * scale), new Vector3(2.2f * scale, 1.6f * scale, 2.2f * scale), Surf.Foliage).name = "Canopy";
                Prim.Sphere(root, c + new Vector3(-0.8f * scale, 4.4f * scale, -0.5f * scale), new Vector3(2.0f * scale, 1.5f * scale, 2.0f * scale), Surf.Foliage).name = "Canopy";
            }
        }

        static void Bush(Transform root, float x, float z, float s)
        {
            float gy = Height(x, z);
            Prim.Sphere(root, new Vector3(x, gy + 0.35f * s, z), new Vector3(1.6f * s, 0.9f * s, 1.6f * s), Surf.Foliage, false).name = "Bush";
            Prim.Sphere(root, new Vector3(x + 0.5f * s, gy + 0.28f * s, z - 0.4f * s), new Vector3(1.1f * s, 0.7f * s, 1.1f * s), Surf.Foliage, false).name = "Bush";
        }

        static void Rock(Transform root, float x, float z, float s)
        {
            float gy = Height(x, z);
            var r = Prim.Sphere(root, new Vector3(x, gy + s * 0.5f, z), new Vector3(s * 2f, s * 1.4f, s * 2f), Surf.Rock);
            r.name = "Rock";
            r.transform.rotation = Quaternion.Euler(Random.Range(-12f, 12f), Random.Range(0f, 360f), Random.Range(-12f, 12f));
        }

        static void Mesa(Transform root, float x, float z, float r, float h)
        {
            float gy = Height(x, z);
            Prim.Cylinder(root, new Vector3(x, gy + h / 2f, z), new Vector3(r * 2f, h / 2f, r * 2f), Surf.Sand).name = "Mesa";
            Prim.Cylinder(root, new Vector3(x, gy + h + 0.2f, z), new Vector3(r * 1.92f, 0.25f, r * 1.92f), Surf.Rock, false).name = "MesaTop";
        }

        // ------------------------------------------------------------------ city props
        static void BuildCityProps(Transform root, System.Random rnd)
        {
            var city = new Vector2(0f, 300f);
            var lampMat = Surf.Metal;

            // Street lamps around the city grid.
            for (int i = 0; i < 22; i++)
            {
                float x = city.x + R(rnd, -300f, 300f);
                float z = city.y + R(rnd, -240f, 240f);
                if (NearBuilding(x, z, 3f)) continue;
                float y = Height(x, z);
                if (y < GameConfig.WaterLevel + 1f) continue;
                var pole = Prim.Cube(root, new Vector3(x, y + 3.2f, z), new Vector3(0.18f, 6.4f, 0.18f), lampMat, false);
                pole.name = "StreetLamp";
                var arm = Prim.Cube(root, new Vector3(x, y + 6.3f, z + 0.55f), new Vector3(0.12f, 0.12f, 1.2f), lampMat, false);
                arm.name = "LampArm";
                Prim.Cube(root, new Vector3(x, y + 6.18f, z + 1.1f), new Vector3(0.42f, 0.22f, 0.62f), Surf.Lamp, false).name = "LampHead";
            }

            // Wrecked cars, concrete barriers and sandbag nests.
            for (int i = 0; i < 10; i++)
            {
                float x = city.x + R(rnd, -300f, 300f);
                float z = city.y + R(rnd, -240f, 240f);
                if (NearBuilding(x, z, 4f)) continue;
                float y = Height(x, z);
                if (y < GameConfig.WaterLevel + 1f) continue;
                Wreck(root, new Vector3(x, y, z), rnd);
            }
            for (int i = 0; i < 16; i++)
            {
                float x = city.x + R(rnd, -310f, 310f);
                float z = city.y + R(rnd, -250f, 250f);
                if (NearBuilding(x, z, 2f)) continue;
                float y = Height(x, z);
                if (y < GameConfig.WaterLevel + 1f) continue;
                var bar = Prim.Cube(root, new Vector3(x, y + 0.55f, z), new Vector3(2.4f, 1.1f, 0.7f), Surf.Concrete, true);
                bar.name = "Barrier";
                bar.transform.rotation = Quaternion.Euler(0f, R(rnd, 0f, 180f), 0f);
                Prim.Cube(bar.transform, new Vector3(0f, 0.62f, 0f), new Vector3(1.0f, 0.10f, 1.02f), Surf.Rust, false).name = "BarrierStripe";
            }
            for (int i = 0; i < 6; i++)
            {
                float x = city.x + R(rnd, -280f, 280f);
                float z = city.y + R(rnd, -220f, 220f);
                float y = Mathf.Max(Height(x, z), GameConfig.WaterLevel + 1f);
                for (int k = 0; k < 5; k++)
                    Sandbag(root, new Vector3(x + k * 0.75f, y, z), 0f);
                for (int k = 0; k < 4; k++)
                    Sandbag(root, new Vector3(x + 0.4f + k * 0.75f, y + 0.30f, z), 0f);
            }
        }

        static void Wreck(Transform root, Vector3 p, System.Random rnd)
        {
            var go = new GameObject("Wreck");
            go.transform.SetParent(root, false);
            go.transform.position = p;
            go.transform.rotation = Quaternion.Euler(R(rnd, -8f, 8f), R(rnd, 0f, 360f), R(rnd, -10f, 10f));
            var burnt = Prim.Mat(new Color(0.16f, 0.14f, 0.13f), 0.15f, 0.25f, "IF_Metal", 3f);
            Prim.Cube(go.transform, new Vector3(0f, 0.62f, 0f), new Vector3(1.9f, 0.7f, 4.2f), burnt).name = "WreckBody";
            Prim.Cube(go.transform, new Vector3(0f, 1.18f, -0.15f), new Vector3(1.7f, 0.55f, 2.1f), burnt, false).name = "WreckCabin";
            Prim.Cube(go.transform, new Vector3(0f, 1.22f, 0.9f), new Vector3(1.6f, 0.45f, 0.08f), Surf.Rust, false).name = "BrokenGlass";
            for (int sx = -1; sx <= 1; sx += 2)
                for (int sz = -1; sz <= 1; sz += 2)
                {
                    var wheel = Prim.Cylinder(go.transform, new Vector3(sx * 0.86f, 0.42f, sz * 1.35f), new Vector3(0.82f, 0.16f, 0.82f), Surf.Rust, false);
                    wheel.name = "Wheel";
                    wheel.transform.localRotation = Quaternion.Euler(0f, 0f, 90f);
                }
        }

        // ------------------------------------------------------------------ base details
        static void BuildBaseDetails(Transform root, System.Random rnd)
        {
            var mil = new Vector2(-650f, -300f);

            // Helipad with an H marking and edge lights.
            float hx = mil.x + 60f, hz = mil.y + 210f;
            float hy = Mathf.Max(Height(hx, hz), GameConfig.WaterLevel + 1f) + 0.1f;
            Prim.Cylinder(root, new Vector3(hx, hy, hz), new Vector3(22f, 0.12f, 22f), Surf.Concrete).name = "Helipad";
            Prim.Cube(root, new Vector3(hx - 1.7f, hy + 0.16f, hz), new Vector3(1.1f, 0.06f, 7f), Surf.Asphalt, false).name = "HelipadH";
            Prim.Cube(root, new Vector3(hx + 1.7f, hy + 0.16f, hz), new Vector3(1.1f, 0.06f, 7f), Surf.Asphalt, false).name = "HelipadH";
            Prim.Cube(root, new Vector3(hx, hy + 0.16f, hz), new Vector3(3.4f, 0.06f, 1.2f), Surf.Asphalt, false).name = "HelipadH";
            for (int i = 0; i < 8; i++)
            {
                float a = i / 8f * Mathf.PI * 2f;
                Prim.Cube(root, new Vector3(hx + Mathf.Cos(a) * 10.4f, hy + 0.2f, hz + Mathf.Sin(a) * 10.4f),
                    new Vector3(0.4f, 0.2f, 0.4f), Surf.Lamp, false).name = "PadLight";
            }

            // Tents.
            for (int i = 0; i < 5; i++)
            {
                float x = mil.x + R(rnd, -150f, 150f);
                float z = mil.y + R(rnd, 120f, 260f);
                Tent(root, new Vector3(x, 0f, z), R(rnd, 3.2f, 4.6f), R(rnd, 5f, 7f));
            }

            // Fuel depot: drums and a tank.
            for (int i = 0; i < 10; i++)
            {
                float x = mil.x - 150f + R(rnd, -12f, 12f);
                float z = mil.y + 60f + R(rnd, -10f, 10f);
                Barrel(root, new Vector3(x, 0f, z));
            }
            float tx = mil.x - 190f, tz = mil.y + 90f;
            float ty = Mathf.Max(Height(tx, tz), GameConfig.WaterLevel + 1f);
            Prim.Cylinder(root, new Vector3(tx, ty + 1.5f, tz), new Vector3(5f, 1.5f, 5f), Surf.Rust).name = "FuelTank";
            Prim.Cylinder(root, new Vector3(tx, ty + 3.1f, tz), new Vector3(5.2f, 0.2f, 5.2f), Surf.Metal, false).name = "FuelTankCap";

            // Antenna mast with guy wires.
            float ax = mil.x + 200f, az = mil.y + 40f;
            float ay = Mathf.Max(Height(ax, az), GameConfig.WaterLevel + 1f);
            Prim.Cube(root, new Vector3(ax, ay + 9f, az), new Vector3(0.3f, 18f, 0.3f), Surf.Metal).name = "Antenna";
            for (int i = 0; i < 3; i++)
            {
                Prim.Cube(root, new Vector3(ax, ay + 6f + i * 5f, az), new Vector3(2.4f, 0.12f, 0.12f), Surf.Metal, false).name = "AntennaArm";
                Prim.Cube(root, new Vector3(ax, ay + 6f + i * 5f, az), new Vector3(0.12f, 0.12f, 2.4f), Surf.Metal, false).name = "AntennaArm";
            }
            Prim.Cube(root, new Vector3(ax, ay + 18.3f, az), new Vector3(0.5f, 0.5f, 0.5f), Surf.Lamp, false).name = "Beacon";
        }

        static void Tent(Transform root, Vector3 p, float width, float length)
        {
            p.y = Mathf.Max(p.y, Mathf.Max(Height(p.x, p.z), GameConfig.WaterLevel + 1f) + 0.05f);
            var go = new GameObject("Tent");
            go.transform.SetParent(root, false);
            go.transform.position = p;
            var canvas = Surf.Tarp;
            Prim.Cube(go.transform, new Vector3(0f, 0.06f, 0f), new Vector3(width, 0.12f, length), canvas, false).name = "TentFloor";
            for (int s = -1; s <= 1; s += 2)
            {
                var side = Prim.Cube(go.transform, new Vector3(s * width * 0.28f, 0.9f, 0f), new Vector3(width * 0.62f, 0.1f, length), canvas, false);
                side.name = "TentRoof";
                side.transform.localRotation = Quaternion.Euler(0f, 0f, s * 38f);
            }
            Prim.Cube(go.transform, new Vector3(0f, 1.45f, 0f), new Vector3(0.10f, 0.10f, length), Surf.Metal, false).name = "TentRidge";
            Prim.Cube(go.transform, new Vector3(0f, 0.75f, -length * 0.5f), new Vector3(width * 0.34f, 1.5f, 0.08f), canvas, false).name = "TentFlap";
        }

        // ------------------------------------------------------------------ roads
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
                    var seg = Prim.Cube(root, mid, new Vector3(9.5f, 0.15f, len + 0.2f), Surf.Asphalt, false);
                    seg.name = "Road";
                    seg.transform.rotation = Quaternion.LookRotation(p - prev);
                    if (i % 3 == 0)
                    {
                        var dash = Prim.Cube(root, mid + Vector3.up * 0.08f, new Vector3(0.35f, 0.02f, 2.4f),
                            Prim.Mat(new Color(0.85f, 0.82f, 0.60f), 0.2f, 0f), false);
                        dash.name = "RoadMark";
                        dash.transform.rotation = seg.transform.rotation;
                    }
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
                new Vector2(0f, -650f),
                new Vector2(320f, 200f),
                new Vector2(-420f, 380f),
                new Vector2(180f, -180f)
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
            Prim.Cube(root, c, new Vector3(14f, 0.6f, 120f), Surf.Concrete).name = "BridgeDeck";
            for (int i = -2; i <= 2; i++)
            {
                Prim.Cube(root, c + new Vector3(0f, -2.5f, i * 22f), new Vector3(3f, 5f, 3f), Surf.Concrete, false).name = "BridgePylon";
            }
            Prim.Cube(root, c + new Vector3(-7f, 1.2f, 0f), new Vector3(0.4f, 1.6f, 120f), Surf.Metal, false).name = "BridgeRail";
            Prim.Cube(root, c + new Vector3(7f, 1.2f, 0f), new Vector3(0.4f, 1.6f, 120f), Surf.Metal, false).name = "BridgeRail";
            for (int i = -5; i <= 5; i++)
            {
                Prim.Cube(root, c + new Vector3(-7f, 0.9f, i * 11f), new Vector3(0.22f, 1.8f, 0.22f), Surf.Metal, false).name = "BridgePost";
                Prim.Cube(root, c + new Vector3(7f, 0.9f, i * 11f), new Vector3(0.22f, 1.8f, 0.22f), Surf.Metal, false).name = "BridgePost";
            }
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
