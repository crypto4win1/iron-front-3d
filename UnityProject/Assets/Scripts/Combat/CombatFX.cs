using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Pooled combat effects with no per-shot allocations once warm: tracers, muzzle
    /// flashes, impact dust, blood puffs and grenade blasts. Everything is a plain
    /// primitive with a timer, which keeps the effect cost flat on a phone.
    /// </summary>
    public class CombatFX : MonoBehaviour
    {
        static CombatFX _i;

        class TracerLine
        {
            public LineRenderer Line;
            public float Life;
            public float MaxLife;
        }

        class Puff
        {
            public GameObject Go;
            public float Life;
            public float MaxLife;
            public Vector3 StartScale;
            public Vector3 EndScale;
        }

        class Flash
        {
            public GameObject Go;
            public float Life;
        }

        readonly List<TracerLine> _tracers = new List<TracerLine>();
        readonly List<Puff> _puffs = new List<Puff>();
        readonly List<Flash> _flashes = new List<Flash>();
        Transform _root;

        public static CombatFX I
        {
            get
            {
                if (_i != null) return _i;
                var go = GameObject.Find("CombatFX");
                if (go == null) go = new GameObject("CombatFX");
                _i = go.GetComponent<CombatFX>();
                if (_i == null) _i = go.AddComponent<CombatFX>();
                return _i;
            }
        }

        void Awake()
        {
            if (_i != null && _i != this) { Destroy(gameObject); return; }
            _i = this;
            _root = transform;
        }

        /// <summary>A bright bullet line that fades for 70 ms.</summary>
        public static void Tracer(Vector3 a, Vector3 b, Color color, float width = 0.045f)
        {
            var fx = I;
            TracerLine t = null;
            for (int i = 0; i < fx._tracers.Count; i++)
                if (fx._tracers[i].Life <= 0f) { t = fx._tracers[i]; break; }

            if (t == null)
            {
                if (fx._tracers.Count >= 12) return;
                var go = new GameObject("Tracer");
                go.transform.SetParent(fx._root, false);
                var lr = go.AddComponent<LineRenderer>();
                lr.positionCount = 2;
                lr.useWorldSpace = true;
                lr.numCapVertices = 2;
                lr.material = Prim.Mat(color, 0.9f, 0f, null, 1f);
                lr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                lr.receiveShadows = false;
                t = new TracerLine { Line = lr };
                fx._tracers.Add(t);
            }

            t.Line.startWidth = width;
            t.Line.endWidth = width * 0.45f;
            t.Line.startColor = color;
            t.Line.endColor = new Color(color.r, color.g, color.b, 0.15f);
            t.Line.SetPosition(0, a);
            t.Line.SetPosition(1, b);
            t.Line.enabled = true;
            t.MaxLife = t.Life = 0.07f;
        }

        /// <summary>Muzzle flash: a small glowing star at the barrel plus its smoke.</summary>
        public static void Muzzle(Transform muzzle, Color tint)
        {
            if (muzzle == null) return;
            var fx = I;
            Flash flash = null;
            for (int i = 0; i < fx._flashes.Count; i++)
                if (fx._flashes[i].Life <= 0f) { flash = fx._flashes[i]; break; }

            if (flash == null)
            {
                if (fx._flashes.Count >= 14) return;
                var go = Prim.Sphere(null, Vector3.zero, Vector3.one * 0.22f,
                    Prim.Mat(new Color(1f, 0.82f, 0.42f), 0.95f, 0f), false);
                go.name = "MuzzleFlash";
                go.transform.SetParent(fx._root, false);
                flash = new Flash { Go = go };
                fx._flashes.Add(flash);
            }

            flash.Go.transform.position = muzzle.position + muzzle.forward * 0.08f;
            flash.Go.transform.localScale = Vector3.one * Random.Range(0.16f, 0.26f);
            flash.Go.SetActive(true);
            flash.Life = 0.055f;

            fx.PuffAt(muzzle.position + muzzle.forward * 0.12f, 0.12f, 0.28f, 0.18f,
                new Color(0.85f, 0.80f, 0.70f, 1f));
        }

        /// <summary>Dust/stone splash where a bullet lands.</summary>
        public static void Impact(Vector3 point, Vector3 normal)
        {
            var fx = I;
            fx.PuffAt(point + normal * 0.05f, 0.10f, 0.42f, 0.34f, new Color(0.62f, 0.57f, 0.47f, 1f));
            fx.PuffAt(point + normal * 0.05f, 0.06f, 0.20f, 0.16f, new Color(0.90f, 0.80f, 0.55f, 1f));
        }

        /// <summary>Hit feedback on a soldier.</summary>
        public static void Flesh(Vector3 point, Color color)
        {
            I.PuffAt(point, 0.09f, 0.30f, 0.28f, new Color(color.r * 0.6f, color.g * 0.25f, color.b * 0.2f, 1f));
        }

        /// <summary>Grenade / vehicle explosion.</summary>
        public static void Explosion(Vector3 point, float radius)
        {
            var fx = I;
            fx.PuffAt(point, radius * 0.45f, radius * 1.5f, 0.55f, new Color(1f, 0.72f, 0.28f, 1f));
            fx.PuffAt(point, radius * 0.3f, radius * 1.1f, 0.8f, new Color(0.35f, 0.33f, 0.30f, 1f));
            for (int i = 0; i < 5; i++)
            {
                Vector3 dir = Random.onUnitSphere; dir.y = Mathf.Abs(dir.y) * 0.7f;
                fx.PuffAt(point + dir * radius * 0.18f, 0.10f, radius * 0.35f, 0.4f,
                    new Color(0.95f, 0.55f, 0.20f, 1f));
            }
        }

        void PuffAt(Vector3 pos, float from, float to, float life, Color color)
        {
            Puff p = null;
            for (int i = 0; i < _puffs.Count; i++)
                if (_puffs[i].Life <= 0f) { p = _puffs[i]; break; }

            if (p == null)
            {
                if (_puffs.Count >= 40) return;
                var go = Prim.Sphere(null, pos, Vector3.one, Prim.Mat(color, 0.05f, 0f), false);
                go.name = "Puff";
                go.transform.SetParent(_root, false);
                var r = go.GetComponent<Renderer>();
                if (r != null) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                p = new Puff { Go = go };
                _puffs.Add(p);
            }

            p.Go.transform.position = pos;
            p.StartScale = Vector3.one * from;
            p.EndScale = Vector3.one * to;
            p.Go.transform.localScale = p.StartScale;
            p.Go.SetActive(true);
            p.MaxLife = p.Life = life;
        }

        void Update()
        {
            float dt = Time.deltaTime;

            for (int i = 0; i < _tracers.Count; i++)
            {
                var t = _tracers[i];
                if (t.Life <= 0f) continue;
                t.Life -= dt;
                if (t.Life <= 0f) { t.Line.enabled = false; continue; }
                float k = t.Life / Mathf.Max(0.001f, t.MaxLife);
                var c = t.Line.startColor;
                t.Line.startColor = new Color(c.r, c.g, c.b, k);
            }

            for (int i = 0; i < _flashes.Count; i++)
            {
                var f = _flashes[i];
                if (f.Life <= 0f) continue;
                f.Life -= dt;
                if (f.Life <= 0f && f.Go != null) f.Go.SetActive(false);
            }

            for (int i = 0; i < _puffs.Count; i++)
            {
                var p = _puffs[i];
                if (p.Life <= 0f) continue;
                p.Life -= dt;
                if (p.Life <= 0f) { if (p.Go != null) p.Go.SetActive(false); continue; }
                float k = 1f - (p.Life / Mathf.Max(0.001f, p.MaxLife));
                p.Go.transform.localScale = Vector3.Lerp(p.StartScale, p.EndScale, k);
            }
        }
    }
}
