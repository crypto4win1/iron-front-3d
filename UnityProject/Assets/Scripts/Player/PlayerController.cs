using UnityEngine;

namespace IronFront
{
    /// <summary>Player movement: walk/run/sprint, jump, crouch, prone, swim clamp, interact, health.</summary>
    [RequireComponent(typeof(CharacterController))]
    public class PlayerController : MonoBehaviour
    {
        public float Walk = 4.5f, Run = 7f, Sprint = 9.5f, Jump = 7f, Gravity = -20f;
        public int Health = 100, Armor = 0;
        public bool IsAlive = true;

        public Vehicle CurrentVehicle { get; private set; }
        public bool InVehicle { get { return CurrentVehicle != null; } }

        CharacterController _cc;
        float _vy;
        bool _crouch, _prone;
        GameObject _visual;

        void Awake()
        {
            _cc = GetComponent<CharacterController>();
            _cc.height = 1.8f;
            _cc.radius = 0.35f;
            _cc.center = new Vector3(0f, 0.9f, 0f);
            _cc.slopeLimit = 50f;
            _cc.stepOffset = 0.5f;

            _visual = Prim.Cube(null, transform.position, new Vector3(0.7f, 1.6f, 0.5f), new Color(0.22f, 0.5f, 0.24f), false);
            _visual.name = "PlayerVisual";
            _visual.transform.SetParent(transform, false);
            _visual.transform.localPosition = new Vector3(0f, 0.9f, 0f);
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
        }

        void Update()
        {
            if (!IsAlive || InVehicle) return;
            var inp = MobileInput.I;

            Vector2 mv = inp != null ? inp.Move : Vector2.zero;
            float kx = Input.GetAxisRaw("Horizontal"), kz = Input.GetAxisRaw("Vertical");
            if (Mathf.Abs(kx) + Mathf.Abs(kz) > 0.01f) mv = new Vector2(kx, kz);

            var cam = Camera.main;
            Vector3 fwd = cam != null ? cam.transform.forward : Vector3.forward; fwd.y = 0f; fwd.Normalize();
            Vector3 right = cam != null ? cam.transform.right : Vector3.right; right.y = 0f; right.Normalize();
            Vector3 dir = fwd * mv.y + right * mv.x;
            if (dir.sqrMagnitude > 1f) dir.Normalize();

            float speed = Run;
            if (inp != null && inp.SprintHeld) speed = Sprint;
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
            float targetH = _prone ? 0.6f : (_crouch ? 1.1f : 1.8f);
            _cc.height = Mathf.Lerp(_cc.height, targetH, Time.deltaTime * 10f);
            _cc.center = new Vector3(0f, _cc.height / 2f, 0f);
            if (_visual != null) _visual.transform.localPosition = new Vector3(0f, _cc.height * 0.5f, 0f);

            bool interact = false;
            if (inp != null)
            {
                if (inp.InteractPressed) { interact = true; inp.ConsumeInteract(); }
                if (inp.VehiclePressed)
                {
                    inp.ConsumeVehicle();
                    if (InVehicle) CurrentVehicle.Exit();
                    else interact = true;
                }
            }
            if (Input.GetKeyDown(KeyCode.E)) interact = true;
            if (interact) DoInteract();

            if (transform.position.y < -60f)
                transform.position = new Vector3(0f, MapGenerator.Height(0f, 0f) + 3f, 0f);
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
            if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor);
            if (Health <= 0) Die();
        }

        public void Heal(int amount) { Health = Mathf.Min(100, Health + amount); if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor); }
        public void AddArmor(int amount) { Armor = Mathf.Min(100, Armor + amount); if (UIManager.I != null) UIManager.I.SetHealth(Health, Armor); }

        void Die()
        {
            IsAlive = false;
            if (GameManager.I != null) GameManager.I.EndMatch(false);
        }
    }
}
