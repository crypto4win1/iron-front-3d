using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Player movement and presence: walk/run/sprint, jump, crouch, prone, swim clamp,
    /// interaction and health. The body is a full humanoid rig (see HumanoidRig) driven
    /// by the procedural animator, and the aim point is what the camera is looking at,
    /// so the soldier visibly shoulders the rifle and tracks where the player aims.
    /// </summary>
    [RequireComponent(typeof(CharacterController))]
    public class PlayerController : MonoBehaviour
    {
        public float Walk = 4.5f, Run = 7f, Sprint = 9.5f, Jump = 7f, Gravity = -20f;
        public int Health = 100, Armor = 0;
        public bool IsAlive = true;

        public HumanoidRig Rig;
        public HumanoidAnimator Anim;
        public Vector3 AimPoint;

        public Vehicle CurrentVehicle { get; private set; }
        public bool InVehicle { get { return CurrentVehicle != null; } }
        public bool Crouched { get { return _crouch; } }
        public bool Prone { get { return _prone; } }

        CharacterController _cc;
        float _vy;
        bool _crouch, _prone;
        float _sinceShot = 99f;

        void Awake()
        {
            _cc = GetComponent<CharacterController>();
            _cc.height = 1.8f;
            _cc.radius = 0.34f;
            _cc.center = new Vector3(0f, 0.9f, 0f);
            _cc.slopeLimit = 52f;
            _cc.stepOffset = 0.5f;

            Rig = HumanoidRig.Create(transform, RigLook.Player(), "Characters/Soldier_Player");
            Anim = HumanoidAnimator.Attach(Rig);
            if (Anim != null) Anim.GroundY = transform.position.y;
            Debug.Log("[IRON FRONT][CHAR] player rig ready | authored=" + (Rig != null && Rig.Authored) +
                      " | bones=" + (Rig != null && Rig.Head != null ? "humanoid" : "none"));
        }

        public void EnterVehicle(Vehicle v)
        {
            CurrentVehicle = v;
            gameObject.SetActive(false);
        }

        public void ExitVehicle(Vector3 position)
        {
            CurrentVehicle = null;
            transform.position = position;
            gameObject.SetActive(true);
            if (Anim != null) { Anim.GroundY = position.y; }
        }

        void Update()
        {
            if (!IsAlive || InVehicle) return;
            var inp = MobileInput.I;
            _sinceShot += Time.deltaTime;

            Vector2 mv = inp != null ? inp.Move : Vector2.zero;
            float kx = Input.GetAxisRaw("Horizontal"), kz = Input.GetAxisRaw("Vertical");
            if (Mathf.Abs(kx) + Mathf.Abs(kz) > 0.01f) mv = new Vector2(kx, kz);

            var cam = Camera.main;
            Vector3 fwd = cam != null ? cam.transform.forward : Vector3.forward; fwd.y = 0f; fwd.Normalize();
            Vector3 right = cam != null ? cam.transform.right : Vector3.right; right.y = 0f; right.Normalize();
            Vector3 dir = fwd * mv.y + right * mv.x;
            if (dir.sqrMagnitude > 1f) dir.Normalize();

            bool sprint = inp != null && inp.SprintHeld;
            float speed = sprint ? Sprint : Run;
            if (_crouch) speed *= 0.5f;
            if (_prone) speed *= 0.35f;

            if (_cc.isGrounded && _vy < 0f) _vy = -2f;
            _vy += Gravity * Time.deltaTime;

            bool jump = false;
            if (inp != null) { jump = inp.JumpPressed; if (jump) inp.ConsumeJump(); }
            if (Input.GetKeyDown(KeyCode.Space)) jump = true;
            if (_cc.isGrounded && jump) _vy = Jump;

            _cc.Move((dir * speed + Vector3.up * _vy) * Time.deltaTime);

            if (transform.position.y < GameConfig.WaterLevel + 0.6f)
            {
                var p = transform.position;
                p.y = Mathf.Lerp(p.y, GameConfig.WaterLevel + 0.6f, 0.15f);
                transform.position = p;
            }

            if (inp != null)
            {
                if (inp.CrouchPressed) { inp.ConsumeCrouch(); _crouch = !_crouch; if (_crouch) _prone = false; }
                if (inp.PronePressed) { inp.ConsumeProne(); _prone = !_prone; if (_prone) _crouch = false; }
            }
            float targetH = _prone ? 0.6f : (_crouch ? 1.15f : 1.8f);
            _cc.height = Mathf.Lerp(_cc.height, targetH, Time.deltaTime * 10f);
            _cc.center = new Vector3(0f, _cc.height / 2f, 0f);

            // Turn the soldier (and the rifle) toward where the camera looks while firing.
            bool fireHeld = (inp != null && inp.FireHeld) || Input.GetMouseButton(0);
            UpdateAim(cam, fireHeld);
            if (!fireHeld && dir.sqrMagnitude > 0.02f)
            {
                var look = Quaternion.LookRotation(dir.normalized, Vector3.up);
                transform.rotation = Quaternion.Slerp(transform.rotation, look, Time.deltaTime * 9f);
            }
            UpdateVisual(inp, dir, speed, sprint, fireHeld, targetH);

            bool interact = false;
            if (inp != null)
            {
                if (inp.InteractPressed) { interact = true; inp.ConsumeInteract(); }
                if (inp.VehiclePressed)
                {
                    inp.ConsumeVehicle();
                    if (InVehicle && CurrentVehicle != null) CurrentVehicle.Exit();
                    else interact = true;
                }
            }
            if (Input.GetKeyDown(KeyCode.E)) interact = true;
            if (interact) DoInteract();

            if (transform.position.y < -60f)
                transform.position = new Vector3(0f, MapGenerator.Height(0f, 0f) + 3f, 0f);
        }

        /// <summary>The aim point is the first thing under the centre of the screen.</summary>
        void UpdateAim(Camera cam, bool firing)
        {
            if (cam == null) { AimPoint = transform.position + transform.forward * 25f; return; }
            Vector3 o = cam.transform.position;
            Vector3 d = cam.transform.forward;
            AimPoint = o + d * 120f;
            var hits = Physics.RaycastAll(o, d, 220f, ~0, QueryTriggerInteraction.Ignore);
            float nearest = float.MaxValue;
            for (int i = 0; i < hits.Length; i++)
            {
                if (hits[i].collider == null) continue;
                if (hits[i].collider.GetComponentInParent<PlayerController>() != null) continue;
                if (hits[i].distance < nearest) { nearest = hits[i].distance; AimPoint = hits[i].point; }
            }

            // Face the aim direction while engaging, otherwise face the movement direction.
            Vector3 flat = AimPoint - transform.position; flat.y = 0f;
            if (firing && flat.sqrMagnitude > 0.5f)
            {
                var look = Quaternion.LookRotation(flat.normalized, Vector3.up);
                transform.rotation = Quaternion.Slerp(transform.rotation, look, Time.deltaTime * 12f);
            }
        }

        void UpdateVisual(MobileInput inp, Vector3 dir, float speed, bool sprint, bool firing, float targetH)
        {
            if (Anim == null) return;
            float moveSpeed = dir.magnitude * speed;
            Anim.Speed01 = Mathf.MoveTowards(Anim.Speed01, Mathf.Clamp01(moveSpeed / Sprint), Time.deltaTime * 6f);
            Anim.Sprinting = sprint && !_crouch && !_prone;
            Anim.Aiming = firing || _sinceShot < 0.35f;
            Anim.AimPoint = AimPoint;
            Anim.Crouched = _crouch;
            Anim.Prone = _prone;
            Anim.Grounded = _cc.isGrounded;
            Anim.GroundY = MapGenerator.Height(transform.position.x, transform.position.z);
            if (_prone) Anim.GroundY = transform.position.y;
        }

        /// <summary>Called by PlayerCombat so the rifle kicks and the muzzle flashes.</summary>
        public void NotifyFired()
        {
            _sinceShot = 0f;
            if (Anim != null) Anim.Fire();
        }

        public void NotifyReload(float seconds)
        {
            if (Anim != null) Anim.Reload(seconds);
        }

        void DoInteract()
        {
            Vehicle vehicle = null; float bv = 5.5f;
            foreach (var v in FindObjectsOfType<Vehicle>())
            {
                if (v == null || v.Occupied) continue;
                float dv = Vector3.Distance(transform.position, v.transform.position);
                if (dv < bv) { bv = dv; vehicle = v; }
            }
            if (vehicle != null && vehicle.TryEnter(this)) return;

            LuckyWheel wheel = null; float bw = 7f;
            foreach (var w in FindObjectsOfType<LuckyWheel>())
            {
                float dd = Vector3.Distance(transform.position, w.transform.position);
                if (dd < bw) { bw = dd; wheel = w; }
            }
            if (wheel != null) { wheel.Spin(); return; }

            Door best = null; float bd = 3f;
            foreach (var d in FindObjectsOfType<Door>())
            {
                float dd = Vector3.Distance(transform.position, d.transform.position);
                if (dd < bd) { bd = dd; best = d; }
            }
            if (best != null) { best.Interact(); return; }

            LootItem loot = null; float bl = 3f;
            foreach (var l in FindObjectsOfType<LootItem>())
            {
                float dd = Vector3.Distance(transform.position, l.transform.position);
                if (dd < bl) { bl = dd; loot = l; }
            }
            if (loot != null) loot.Collect(this);
        }

        public void TakeDamage(int dmg)
        {
            if (!IsAlive) return;
            if (Armor > 0) { int a = Mathf.Min(Armor, dmg); Armor -= a; dmg -= a; }
            Health -= dmg;
            if (Anim != null) Anim.Hit();
            if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor);
            if (Health <= 0) Die();
        }

        public void Heal(int amount) { Health = Mathf.Min(100, Health + amount); if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor); }
        public void AddArmor(int amount) { Armor = Mathf.Min(100, Armor + amount); if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor); }

        void Die()
        {
            IsAlive = false;
            if (Anim != null) Anim.Die();
            if (GameManager.I != null) GameManager.I.EndMatch(false);
        }
    }
}
