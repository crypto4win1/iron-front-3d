using UnityEngine;

namespace IronFront
{
    /// <summary>7-phase shrinking play zone with out-of-zone damage and a ground ring.</summary>
    public class SafeZone : MonoBehaviour
    {
        public float Radius = 1600f;
        public Vector3 Center = new Vector3(0f, 0f, -200f);

        LineRenderer _ring;
        int _phase;
        float _phaseT;
        float _phaseDur;
        float _hudT;
        float _dmgAcc;

        void Start()
        {
            _phaseDur = GameConfig.SafeZoneBaseMinutes * 60f / GameConfig.SafeZonePhases;
            BuildRing();
        }

        void BuildRing()
        {
            var go = new GameObject("Ring");
            go.transform.SetParent(transform, false);
            _ring = go.AddComponent<LineRenderer>();
            _ring.loop = true;
            _ring.positionCount = 96;
            _ring.startWidth = 2.5f;
            _ring.endWidth = 2.5f;
            _ring.material = Prim.Mat(new Color(0.25f, 0.8f, 1f, 0.55f));
            UpdateRing();
        }

        void UpdateRing()
        {
            if (_ring == null) return;
            for (int i = 0; i < _ring.positionCount; i++)
            {
                float a = (float)i / _ring.positionCount * Mathf.PI * 2f;
                var p = Center + new Vector3(Mathf.Cos(a), 0f, Mathf.Sin(a)) * Radius;
                p.y = MapGenerator.Height(p.x, p.z) + 1.5f;
                _ring.SetPosition(i, p);
            }
        }

        public int Phase { get { return _phase + 1; } }
        public float PhaseRemaining { get { return Mathf.Max(0f, _phaseDur - _phaseT); } }

        void Update()
        {
            if (GameManager.I == null || GameManager.I.State != MatchState.Playing) return;

            _hudT -= Time.deltaTime;
            if (_hudT <= 0f)
            {
                _hudT = 0.25f;
                if (UIManager.I != null)
                {
                    UIManager.I.SetZone(Phase, PhaseRemaining);
                    UIManager.I.SetZoneRing(Center, Radius);
                }
            }

            _phaseT += Time.deltaTime;
            if (_phaseT >= _phaseDur && _phase < GameConfig.SafeZonePhases)
            {
                _phaseT = 0f;
                _phase++;
                Radius *= 0.72f;
                UpdateRing();
            }

            var p = GameManager.I.Player;
            if (p != null && p.IsAlive)
            {
                float d = Vector2.Distance(new Vector2(p.transform.position.x, p.transform.position.z),
                                           new Vector2(Center.x, Center.z));
                if (d > Radius)
                {
                    _dmgAcc += GameConfig.ZoneDamagePerSecond * Time.deltaTime;
                    if (_dmgAcc >= 1f)
                    {
                        int dmg = Mathf.FloorToInt(_dmgAcc);
                        _dmgAcc -= dmg;
                        p.TakeDamage(dmg);
                    }
                }
            }
        }
    }
}
