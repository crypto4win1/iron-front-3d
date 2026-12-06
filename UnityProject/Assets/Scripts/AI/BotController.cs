using UnityEngine;

namespace IronFront
{
    public enum BotState { Patrol, Alert, Engage, Reposition, Dead }

    /// <summary>
    /// Enemy soldier AI with four states and real perception:
    ///   Patrol      – walks a seeded patrol circuit, weapon lowered
    ///   Alert       – heard a shot / took damage: moves to the last known position
    ///   Engage      – has line of sight: keeps a combat distance, strafes, fires bursts
    ///   Reposition  – breaks the line of sight, flanks, then re-engages
    /// It also avoids obstacles and deep water with cheap whisker raycasts, and drives a
    /// full humanoid rig (gait, aim, recoil, death) instead of sliding a box around.
    /// </summary>
    public class BotController : MonoBehaviour
    {
        public int Health = 100;
        public int MaxHealth = 100;
        public float Speed = 4.4f;
        public float FireRange = 85f;
        public float Accuracy = 0.55f;
        public string Callsign = "HOSTILE";
        public BotState State = BotState.Patrol;
        public bool KilledByPlayer;

        public HumanoidRig Rig;
        public HumanoidAnimator Anim;

        Transform _player;
        PlayerController _playerScript;
        Vector3 _home, _wander, _lastKnown, _aim, _avoid;
        float _stateT, _fireCd, _burst, _perceptionT, _avoidT, _deadT, _footT;
        float _strafe = 1f, _strafeT, _speedNow;
        int _variant;
        bool _dead;
        CapsuleCollider _col;
        Renderer[] _renderers;
        float _lodT;

        public void Configure(int variant)
        {
            _variant = variant;
            Accuracy = 0.40f + (variant % 6) * 0.055f;
            Speed = 4.0f + (variant % 4) * 0.35f;
            Callsign = "HOSTILE-" + (variant + 1).ToString("00");
            MaxHealth = Health = 100;
        }

        void Start()
        {
            _home = transform.position;
            _wander = _home;
            _col = GetComponent<CapsuleCollider>();
            if (!BotManager.All.Contains(this)) BotManager.All.Add(this);
            _seedPhase();
            PickWander();
            Rig = HumanoidRig.Create(transform, RigLook.Enemy(_variant), "Characters/Soldier_Enemy");
            Anim = HumanoidAnimator.Attach(Rig);
            if (Anim != null) Anim.GroundY = transform.position.y;
            _renderers = Rig != null ? Rig.GetComponentsInChildren<Renderer>() : null;
            _perceptionT = Random.Range(0f, 0.3f);
            Debug.Log("[IRON FRONT][AI] " + Callsign + " online at " + transform.position.ToString("F0"));
        }

        void _seedPhase()
        {
            _strafeT = Random.Range(1f, 3f);
            _strafe = Random.value > 0.5f ? 1f : -1f;
            _stateT = Random.Range(0f, 1f);
        }

        void PickWander()
        {
            Vector3 p = _home + new Vector3(Random.Range(-70f, 70f), 0f, Random.Range(-70f, 70f));
            p.x = Mathf.Clamp(p.x, GameConfig.MinX + 40f, GameConfig.MaxX - 40f);
            p.z = Mathf.Clamp(p.z, GameConfig.MinZ + 40f, GameConfig.MaxZ - 40f);
            p.y = Mathf.Max(MapGenerator.Height(p.x, p.z), GameConfig.WaterLevel + 1f);
            _wander = p;
        }

        void Update()
        {
            float dt = Mathf.Min(Time.deltaTime, 0.05f);

            if (_dead)
            {
                _deadT += dt;
                if (Anim != null) Anim.GroundY = transform.position.y;
                if (_deadT > 7f) Destroy(gameObject);
                return;
            }

            // Distance culling: a soldier beyond 190 m is not drawn at all. The CPU rig
            // update is already throttled, this removes his ~50 renderers from the frame.
            _lodT -= dt;
            if (_lodT <= 0f)
            {
                _lodT = 0.45f;
                var cam = Camera.main;
                if (cam != null && _renderers != null && _renderers.Length > 0)
                {
                    float d = Vector3.Distance(cam.transform.position, transform.position);
                    bool show = d < 190f;
                    for (int i = 0; i < _renderers.Length; i++)
                        if (_renderers[i] != null && _renderers[i].enabled != show) _renderers[i].enabled = show;
                }
            }

            if (_playerScript == null && GameManager.I != null) _playerScript = GameManager.I.Player;
            if (_playerScript != null) _player = _playerScript.transform;

            _perceptionT -= dt;
            if (_perceptionT <= 0f)
            {
                _perceptionT = 0.25f + Random.value * 0.1f;
                Perceive();
            }

            _fireCd -= dt;
            _stateT -= dt;
            _strafeT -= dt;
            if (_strafeT <= 0f) { _strafe = -_strafe; _strafeT = Random.Range(1.4f, 3.2f); }

            Vector3 move = Vector3.zero;
            float wantSpeed = 0f;

            switch (State)
            {
                case BotState.Patrol:
                    move = _wander - transform.position;
                    wantSpeed = 0.55f;
                    if (new Vector2(move.x, move.z).sqrMagnitude < 25f) PickWander();
                    if (InWater(_wander)) PickWander();
                    break;

                case BotState.Alert:
                    move = _lastKnown - transform.position;
                    wantSpeed = 1f;
                    if (new Vector2(move.x, move.z).sqrMagnitude < 16f || _stateT <= 0f)
                        State = BotState.Patrol;
                    break;

                case BotState.Engage:
                    wantSpeed = CombatMove(out move);
                    break;

                case BotState.Reposition:
                    move = _wander - transform.position;
                    wantSpeed = 1f;
                    if (_stateT <= 0f || new Vector2(move.x, move.z).sqrMagnitude < 9f)
                    {
                        State = BotState.Engage;
                        _stateT = 3f;
                    }
                    break;
            }

            if (State != BotState.Dead && move.sqrMagnitude > 0.01f)
                Move(move, wantSpeed, dt);

            if (State == BotState.Engage && _player != null && !_dead)
            {
                Face(_player.position, dt, 10f);
                AimAndFire(dt);
            }
            else if (State == BotState.Alert)
            {
                Face(_lastKnown, dt, 6f);
            }

            UpdateAnimator(dt);
        }

        // ------------------------------------------------------------------ perception
        void Perceive()
        {
            if (_player == null || _playerScript == null || !_playerScript.IsAlive) { if (State == BotState.Engage) State = BotState.Patrol; return; }

            Vector3 me = transform.position + Vector3.up * 1.45f;
            Vector3 them = _player.position + Vector3.up * 1.25f;
            float dist = Vector3.Distance(transform.position, _player.position);
            if (dist > FireRange * 1.15f)
            {
                if (State == BotState.Engage) { _lastKnown = _player.position; State = BotState.Alert; _stateT = 4f; }
                return;
            }

            Vector3 to = them - me;
            float angle = Vector3.Angle(transform.forward, new Vector3(to.x, 0f, to.z));
            bool close = dist < 22f;
            if (!close && angle > 95f) return;

            bool los = true;
            if (Physics.Linecast(me + to.normalized * 0.55f, them, out var hit, ~0, QueryTriggerInteraction.Ignore))
            {
                // Clear line of sight only when the first thing hit is the player himself.
                los = hit.collider.GetComponentInParent<PlayerController>() != null;
            }

            if (los)
            {
                _lastKnown = _player.position;
                if (State != BotState.Engage && State != BotState.Reposition)
                {
                    State = BotState.Engage;
                    _stateT = 3f;
                    Debug.Log("[IRON FRONT][AI] " + Callsign + " engaged the player at " + Mathf.RoundToInt(dist) + " m");
                }
            }
            else if (dist < 30f && State == BotState.Patrol)
            {
                _lastKnown = _player.position;
                State = BotState.Alert;
                _stateT = 4f;
            }
        }

        static bool InWater(Vector3 p) { return MapGenerator.Height(p.x, p.z) < GameConfig.WaterLevel + 0.4f; }

        // ------------------------------------------------------------------ movement
        float CombatMove(out Vector3 dir)
        {
            Vector3 to = _player.position - transform.position; to.y = 0f;
            float dist = to.magnitude;
            dir = Vector3.zero;
            if (dist < 0.1f) return 0f;

            Vector3 forward = to.normalized;
            Vector3 side = Vector3.Cross(Vector3.up, forward) * _strafe;
            float speed = 0.35f;

            if (dist > 42f) { dir = forward; speed = 0.85f; }
            else if (dist < 13f) { dir = -forward + side * 0.4f; speed = 0.75f; }
            else { dir = side * 0.85f + forward * (dist > 30f ? 0.5f : -0.1f); speed = 0.4f; }

            // Low health: break contact and look for a flank instead of standing still.
            if (Health < 42 && _stateT <= 0f)
            {
                Vector3 away = -forward * 18f + side * 22f;
                _wander = ClampedGround(transform.position + away);
                State = BotState.Reposition;
                _stateT = Random.Range(2.2f, 3.8f);
            }
            return speed;
        }

        void Move(Vector3 dir, float speed01, float dt)
        {
            dir.y = 0f;
            if (dir.sqrMagnitude < 0.001f) return;
            dir.Normalize();

            // Whiskers: steer around walls, rocks and water without a navmesh.
            _avoidT -= dt;
            if (_avoidT <= 0f)
            {
                _avoidT = 0.2f;
                if (Physics.SphereCast(transform.position + Vector3.up * 0.9f, 0.35f, dir, out var hit, 1.6f,
                        ~0, QueryTriggerInteraction.Ignore))
                {
                    Vector3 n = hit.normal; n.y = 0f;
                    _avoid = n.sqrMagnitude > 0.01f ? n.normalized : Vector3.Cross(Vector3.up, dir);
                }
                else _avoid = Vector3.zero;
            }
            if (_avoid.sqrMagnitude > 0.1f) dir = (dir + _avoid * 1.2f).normalized;

            Vector3 next = transform.position + dir * (Speed * Mathf.Clamp01(speed01)) * dt;
            float ground = MapGenerator.Height(next.x, next.z);
            if (ground < GameConfig.WaterLevel + 0.45f)
            {
                // Back out of the water instead of wading into it.
                next = transform.position - dir * Speed * dt * 0.6f;
                ground = MapGenerator.Height(next.x, next.z);
            }

            next.x = Mathf.Clamp(next.x, GameConfig.MinX + 30f, GameConfig.MaxX - 30f);
            next.z = Mathf.Clamp(next.z, GameConfig.MinZ + 30f, GameConfig.MaxZ - 30f);
            next.y = Mathf.Max(ground, GameConfig.WaterLevel + 0.35f);

            Vector3 delta = next - transform.position;
            transform.position = next;
            _speedNow = Mathf.Lerp(_speedNow, delta.magnitude / Mathf.Max(0.0001f, dt), 8f * dt);
            if (delta.sqrMagnitude > 0.0001f) Face(next, dt, 7f);
        }

        void Face(Vector3 target, float dt, float rate)
        {
            Vector3 d = target - transform.position; d.y = 0f;
            if (d.sqrMagnitude < 0.04f) return;
            var look = Quaternion.LookRotation(d.normalized, Vector3.up);
            transform.rotation = Quaternion.Slerp(transform.rotation, look, Mathf.Clamp01(dt * rate));
        }

        static Vector3 ClampedGround(Vector3 p)
        {
            p.x = Mathf.Clamp(p.x, GameConfig.MinX + 40f, GameConfig.MaxX - 40f);
            p.z = Mathf.Clamp(p.z, GameConfig.MinZ + 40f, GameConfig.MaxZ - 40f);
            p.y = Mathf.Max(MapGenerator.Height(p.x, p.z), GameConfig.WaterLevel + 1f);
            return p;
        }

        // ------------------------------------------------------------------ combat
        void AimAndFire(float dt)
        {
            _aim = _player.position + Vector3.up * 1.25f;
            if (_stateT <= 0f) { State = BotState.Reposition; _stateT = Random.Range(1.6f, 3f); _wander = ClampedGround(transform.position + transform.right * Random.Range(-18f, 18f)); return; }

            if (_fireCd > 0f) return;

            if (_burst > 0f)
            {
                _burst -= 1f;
                Shoot();
                _fireCd = Random.Range(0.11f, 0.17f);
                if (_burst <= 0f) _fireCd = Random.Range(0.55f, 1.15f);
            }
            else
            {
                _burst = Random.Range(3f, 6f);
                _fireCd = Random.Range(0.15f, 0.5f);
            }
        }

        void Shoot()
        {
            if (_player == null) return;
            Vector3 from = Rig != null ? Rig.MuzzlePosition : transform.position + Vector3.up * 1.4f;
            Vector3 target = _player.position + Vector3.up * Random.Range(0.9f, 1.6f);
            float dist = Vector3.Distance(from, target);
            float spread = Mathf.Lerp(0.6f, 6.5f, Mathf.Clamp01(dist / FireRange)) * (1f - Accuracy * 0.5f);
            Vector3 dir = ((target - from).normalized +
                           Random.insideUnitSphere * Mathf.Tan(spread * Mathf.Deg2Rad)).normalized;

            Vector3 end = from + dir * Mathf.Min(FireRange, dist + 12f);
            bool hitPlayer = false;
            bool worldHit = false;
            if (Physics.Raycast(from, dir, out var hit, FireRange, ~0, QueryTriggerInteraction.Ignore))
            {
                if (hit.collider.GetComponentInParent<PlayerController>() != null)
                {
                    end = hit.point;
                    hitPlayer = true;
                }
                else if (hit.collider.GetComponentInParent<BotController>() == null)
                {
                    end = hit.point;
                    worldHit = true;
                }
                else
                {
                    // Do not shoot through squadmates: the round is wasted.
                    return;
                }
            }

            if (Anim != null) Anim.Fire();
            Sound.Shot(from, 0.55f);
            CombatFX.Tracer(from, end, new Color(1f, 0.62f, 0.25f), 0.04f);
            if (worldHit) CombatFX.Impact(end, -dir);

            if (hitPlayer && _playerScript != null && _playerScript.IsAlive)
            {
                Vector3 chest = _player.position + Vector3.up * 1.35f;
                CombatFX.Flesh(chest, new Color(0.7f, 0.15f, 0.12f));
                if (_playerScript.InVehicle && _playerScript.CurrentVehicle != null)
                    _playerScript.CurrentVehicle.TakeDamage(Mathf.RoundToInt(Random.Range(4f, 11f)));
                else
                    _playerScript.TakeDamage(Mathf.RoundToInt(Random.Range(3f, 9f)));
            }
            else if (Random.value < 0.25f)
            {
                // Crack of a near miss so incoming fire always reads as incoming fire.
                CombatFX.Impact(_player.position + Random.insideUnitSphere * 1.6f + Vector3.up * 0.4f, Vector3.up);
            }
        }

        public void TakeDamage(int dmg) { TakeDamage(dmg, _player != null ? _player.position : transform.position); }

        public void TakeDamage(int dmg, Vector3 from, bool byPlayer = false)
        {
            if (_dead) return;
            if (byPlayer) KilledByPlayer = true;
            Health -= dmg;
            if (Anim != null) Anim.Hit();
            _lastKnown = from;
            if (State == BotState.Patrol || State == BotState.Alert)
            {
                State = BotState.Engage;
                _stateT = 3f;
            }
            if (Health <= 0) Die();
        }

        void Die()
        {
            if (_dead) return;
            _dead = true;
            State = BotState.Dead;
            if (Anim != null) { Anim.Dead = true; Anim.Speed01 = 0f; }
            if (_col != null) _col.enabled = false;
            CombatFX.Flesh(transform.position + Vector3.up * 1.1f, new Color(0.7f, 0.15f, 0.12f));
            if (GameManager.I != null) GameManager.I.NotifyBotDead(KilledByPlayer ? Callsign : null);
            Debug.Log("[IRON FRONT][AI] " + Callsign + " eliminated");
        }

        void OnDestroy()
        {
            BotManager.All.Remove(this);
        }

        void UpdateAnimator(float dt)
        {
            if (Anim == null) return;
            float speed01 = Mathf.Clamp01(_speedNow / Mathf.Max(1f, Speed));
            Anim.Speed01 = Mathf.MoveTowards(Anim.Speed01, speed01, dt * 5f);
            Anim.Aiming = State == BotState.Engage && _player != null;
            Anim.AimPoint = _aim;
            Anim.Grounded = true;
            Anim.GroundY = transform.position.y;

            // LOD: soldiers far from the camera animate at a lower rate.
            var cam = Camera.main;
            float dist = cam != null ? Vector3.Distance(cam.transform.position, transform.position) : 0f;
            Anim.FrameSkip = dist > 160f ? 4 : (dist > 85f ? 2 : 0);
        }
    }
}
