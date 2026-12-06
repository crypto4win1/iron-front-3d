using System.Collections.Generic;
using UnityEngine;

namespace IronFront
{
    public enum VehicleKind { Jeep = 0, Bike = 1, Boat = 2 }

    /// <summary>
    /// Driveable vehicle (armoured jeep / bike / patrol boat). The visual is a detailed
    /// multi-part model with spinning wheels, headlights, a slope-following chassis and
    /// damage states, while the root transform stays flat for stable driving physics.
    /// </summary>
    public class Vehicle : MonoBehaviour
    {
        public VehicleKind Kind = VehicleKind.Jeep;
        public float MaxSpeed = 22f;
        public float Acceleration = 9f;
        public float TurnSpeed = 70f;
        public int Health = 260;
        public int MaxHealth = 260;
        public Vector3 SeatOffset = new Vector3(0f, 1.8f, 0f);

        public bool Occupied { get; private set; }

        PlayerController _driver;
        float _speed;
        Rigidbody _rb;
        Transform _body;
        readonly List<Transform> _wheels = new List<Transform>();
        readonly List<Light> _lights = new List<Light>();
        float _smokeT;

        public static Vehicle Spawn(Transform parent, Vector3 position, VehicleKind kind)
        {
            var go = new GameObject("Vehicle_" + kind);
            go.transform.SetParent(parent, false);
            go.transform.position = position;
            go.transform.rotation = Quaternion.Euler(0f, Random.Range(0f, 360f), 0f);

            var v = go.AddComponent<Vehicle>();
            v.Kind = kind;
            v.MaxSpeed = kind == VehicleKind.Boat ? 18f : (kind == VehicleKind.Bike ? 27f : 23f);
            v.Acceleration = kind == VehicleKind.Boat ? 6f : 9.5f;
            v.TurnSpeed = kind == VehicleKind.Boat ? 55f : 78f;
            v.MaxHealth = v.Health = kind == VehicleKind.Boat ? 320 : (kind == VehicleKind.Bike ? 120 : 280);
            v.SeatOffset = new Vector3(0f, kind == VehicleKind.Boat ? 2.2f : 1.9f, 0f);

            float length = kind == VehicleKind.Boat ? 6.2f : (kind == VehicleKind.Bike ? 2.3f : 4.4f);
            float width = kind == VehicleKind.Boat ? 2.3f : (kind == VehicleKind.Bike ? 0.8f : 2.1f);
            var col = go.AddComponent<BoxCollider>();
            col.size = new Vector3(width, kind == VehicleKind.Boat ? 1.6f : 1.7f, length);
            col.center = new Vector3(0f, kind == VehicleKind.Boat ? 0.8f : 0.85f, 0f);

            v.Build(kind, length, width);
            return v;
        }

        // ------------------------------------------------------------------ model
        void Build(VehicleKind kind, float length, float width)
        {
            _body = new GameObject("Body").transform;
            _body.SetParent(transform, false);

            var paint = Prim.Mat(kind == VehicleKind.Boat ? new Color(0.22f, 0.33f, 0.26f) : new Color(0.30f, 0.34f, 0.27f),
                0.32f, 0.35f, "IF_Metal", 2f);
            var dark = Prim.Mat(new Color(0.11f, 0.12f, 0.12f), 0.25f, 0.4f, "IF_Metal", 3f);
            var rubber = Prim.Mat(new Color(0.07f, 0.07f, 0.075f), 0.08f, 0f, "IF_Rock", 2f);
            var glass = Prim.Transparent(new Color(0.35f, 0.52f, 0.58f, 0.42f), 0.9f, "IF_Concrete", 1f);
            var rust = Surf.Rust;
            var chrome = Prim.Mat(new Color(0.62f, 0.64f, 0.66f), 0.75f, 0.9f, "IF_Metal", 2f);
            var lamp = Prim.Mat(new Color(1f, 0.92f, 0.65f), 0.85f, 0.1f, null, 1f);

            if (kind == VehicleKind.Jeep)
            {
                Prim.Cube(_body, new Vector3(0f, 0.42f, 0f), new Vector3(width * 0.92f, 0.36f, length * 0.95f), dark, false).name = "Chassis";
                Prim.Cube(_body, new Vector3(0f, 0.72f, -0.15f), new Vector3(width * 0.94f, 0.42f, length * 0.72f), paint, false).name = "Hull";
                Prim.Cube(_body, new Vector3(0f, 0.92f, length * 0.30f), new Vector3(width * 0.88f, 0.30f, length * 0.28f), paint, false).name = "Hood";
                Prim.Cube(_body, new Vector3(0f, 0.95f, length * 0.435f), new Vector3(width * 0.90f, 0.22f, 0.12f), rust, false).name = "Grille";
                Prim.Cube(_body, new Vector3(0f, 0.55f, -length * 0.47f), new Vector3(width * 0.92f, 0.20f, 0.22f), chrome, false).name = "RearBumper";
                Prim.Cube(_body, new Vector3(0f, 1.18f, -0.05f), new Vector3(width * 0.72f, 0.55f, length * 0.30f), paint, false).name = "Cabin";
                Prim.Cube(_body, new Vector3(0f, 1.52f, -0.05f), new Vector3(width * 0.66f, 0.10f, length * 0.28f), dark, false).name = "Roof";

                // Windscreen + side glass.
                var ws = Prim.Cube(_body, new Vector3(0f, 1.44f, length * 0.135f), new Vector3(width * 0.62f, 0.44f, 0.06f), glass, false);
                ws.name = "Windscreen";
                ws.transform.localRotation = Quaternion.Euler(-18f, 0f, 0f);
                Prim.Cube(_body, new Vector3(width * 0.335f, 1.42f, -0.15f), new Vector3(0.05f, 0.34f, length * 0.20f), glass, false).name = "SideGlassR";
                Prim.Cube(_body, new Vector3(-width * 0.335f, 1.42f, -0.15f), new Vector3(0.05f, 0.34f, length * 0.20f), glass, false).name = "SideGlassL";

                // Roll cage, seats, dashboard, steering wheel, spare wheel, jerry can.
                for (int s = -1; s <= 1; s += 2)
                {
                    Prim.Cylinder(_body, new Vector3(s * width * 0.30f, 1.30f, -length * 0.20f), new Vector3(0.09f, 0.36f, 0.09f), chrome, false).name = "RollBar";
                    Prim.Cube(_body, new Vector3(s * 0.42f, 1.10f, -0.10f), new Vector3(0.48f, 0.14f, 0.50f), dark, false).name = "Seat";
                    Prim.Cube(_body, new Vector3(s * 0.42f, 1.34f, -0.33f), new Vector3(0.48f, 0.50f, 0.14f), dark, false).name = "SeatBack";
                }
                Prim.Cube(_body, new Vector3(0f, 1.10f, 0.42f), new Vector3(width * 0.60f, 0.12f, 0.28f), dark, false).name = "Dashboard";
                var wheel = Prim.Cylinder(_body, new Vector3(-0.42f, 1.24f, 0.30f), new Vector3(0.20f, 0.03f, 0.20f), dark, false);
                wheel.name = "SteeringWheel";
                wheel.transform.localRotation = Quaternion.Euler(68f, 0f, 0f);

                Prim.Cylinder(_body, new Vector3(0f, 1.02f, -length * 0.46f), new Vector3(0.52f, 0.10f, 0.52f), rubber, false).name = "SpareWheel";
                Prim.Cube(_body, new Vector3(-0.62f, 1.12f, -length * 0.40f), new Vector3(0.26f, 0.36f, 0.20f), rust, false).name = "JerryCan";
                Prim.Cube(_body, new Vector3(0.55f, 1.62f, -0.05f), new Vector3(0.22f, 0.20f, 0.62f), dark, false).name = "RoofBox";

                // Lights.
                for (int s = -1; s <= 1; s += 2)
                {
                    Prim.Cylinder(_body, new Vector3(s * 0.55f, 0.92f, length * 0.455f), new Vector3(0.16f, 0.03f, 0.16f), lamp, false)
                        .transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
                    var tail = Prim.Cube(_body, new Vector3(s * 0.62f, 0.85f, -length * 0.475f), new Vector3(0.16f, 0.10f, 0.04f),
                        Prim.Mat(new Color(0.7f, 0.12f, 0.10f), 0.6f, 0f), false);
                    tail.name = "TailLight";
                }
                var head = new GameObject("HeadLamp").AddComponent<Light>();
                head.transform.SetParent(_body, false);
                head.transform.localPosition = new Vector3(0f, 1.0f, length * 0.42f);
                head.type = LightType.Spot;
                head.range = 34f; head.spotAngle = 55f; head.intensity = 2.1f;
                head.color = new Color(1f, 0.94f, 0.78f);
                head.shadows = LightShadows.None;
                _lights.Add(head);

                Wheel(new Vector3(-width * 0.50f, 0.46f, length * 0.31f), 0.46f, 0.30f, rubber, chrome);
                Wheel(new Vector3(width * 0.50f, 0.46f, length * 0.31f), 0.46f, 0.30f, rubber, chrome);
                Wheel(new Vector3(-width * 0.50f, 0.46f, -length * 0.31f), 0.46f, 0.30f, rubber, chrome);
                Wheel(new Vector3(width * 0.50f, 0.46f, -length * 0.31f), 0.46f, 0.30f, rubber, chrome);

                // A pintle-mounted machine gun for silhouette.
                Prim.Cube(_body, new Vector3(0f, 1.72f, -0.05f), new Vector3(0.10f, 0.24f, 0.10f), dark, false).name = "Pintle";
                var mg = Prim.Cube(_body, new Vector3(0f, 1.90f, 0.12f), new Vector3(0.10f, 0.12f, 0.78f), dark, false);
                mg.name = "MountedMG";
                Prim.Cylinder(_body, new Vector3(0f, 1.90f, 0.56f), new Vector3(0.03f, 0.16f, 0.03f), chrome, false)
                    .transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
            }
            else if (kind == VehicleKind.Bike)
            {
                Prim.Cube(_body, new Vector3(0f, 0.78f, 0f), new Vector3(0.42f, 0.24f, 1.30f), paint, false).name = "Frame";
                Prim.Cube(_body, new Vector3(0f, 0.94f, 0.18f), new Vector3(0.38f, 0.30f, 0.55f), paint, false).name = "Tank";
                Prim.Cube(_body, new Vector3(0f, 1.02f, -0.36f), new Vector3(0.36f, 0.14f, 0.55f), dark, false).name = "Seat";
                Prim.Cube(_body, new Vector3(0f, 0.62f, 0.06f), new Vector3(0.34f, 0.34f, 0.46f), dark, false).name = "Engine";
                Prim.Cylinder(_body, new Vector3(0f, 1.10f, 0.52f), new Vector3(0.05f, 0.18f, 0.05f), chrome, false).name = "Fork";
                Prim.Cube(_body, new Vector3(0f, 1.22f, 0.58f), new Vector3(0.66f, 0.06f, 0.10f), dark, false).name = "Handlebar";
                Prim.Cube(_body, new Vector3(0f, 0.92f, 0.62f), new Vector3(0.24f, 0.18f, 0.12f), lamp, false).name = "Headlight";
                Prim.Cube(_body, new Vector3(0.22f, 0.72f, -0.40f), new Vector3(0.12f, 0.12f, 0.70f), chrome, false).name = "Exhaust";
                Prim.Cube(_body, new Vector3(0f, 0.92f, -0.62f), new Vector3(0.30f, 0.08f, 0.24f), rust, false).name = "RearRack";

                Wheel(new Vector3(0f, 0.40f, 0.72f), 0.40f, 0.16f, rubber, chrome);
                Wheel(new Vector3(0f, 0.40f, -0.70f), 0.40f, 0.18f, rubber, chrome);
            }
            else
            {
                Prim.Cube(_body, new Vector3(0f, 0.50f, 0f), new Vector3(width * 0.86f, 0.50f, length * 0.78f), paint, false).name = "Hull";
                var bow = Prim.Cube(_body, new Vector3(0f, 0.52f, length * 0.44f), new Vector3(width * 0.55f, 0.44f, length * 0.20f), paint, false);
                bow.name = "Bow";
                Prim.Cube(_body, new Vector3(0f, 0.30f, 0f), new Vector3(width * 0.94f, 0.18f, length * 0.96f), dark, false).name = "Keel";
                Prim.Cube(_body, new Vector3(0f, 0.86f, 0f), new Vector3(width * 0.70f, 0.06f, length * 0.66f), Surf.Wood, false).name = "Deck";
                Prim.Cube(_body, new Vector3(0f, 1.02f, -length * 0.06f), new Vector3(width * 0.52f, 0.34f, length * 0.30f), paint, false).name = "Console";
                var screen = Prim.Cube(_body, new Vector3(0f, 1.28f, length * 0.09f), new Vector3(width * 0.50f, 0.32f, 0.05f), glass, false);
                screen.name = "Windshield";
                screen.transform.localRotation = Quaternion.Euler(-22f, 0f, 0f);
                Prim.Cube(_body, new Vector3(-0.45f, 1.02f, -length * 0.28f), new Vector3(0.50f, 0.16f, 0.50f), dark, false).name = "SeatL";
                Prim.Cube(_body, new Vector3(0.45f, 1.02f, -length * 0.28f), new Vector3(0.50f, 0.16f, 0.50f), dark, false).name = "SeatR";
                Prim.Cube(_body, new Vector3(0f, 1.18f, -length * 0.46f), new Vector3(0.42f, 0.56f, 0.30f), dark, false).name = "Outboard";
                Prim.Cube(_body, new Vector3(0f, 0.72f, -length * 0.50f), new Vector3(0.10f, 0.36f, 0.10f), chrome, false).name = "Shaft";
                Prim.Cube(_body, new Vector3(-width * 0.46f, 0.72f, 0f), new Vector3(0.10f, 0.20f, length * 0.70f), rust, false).name = "RubRailL";
                Prim.Cube(_body, new Vector3(width * 0.46f, 0.72f, 0f), new Vector3(0.10f, 0.20f, length * 0.70f), rust, false).name = "RubRailR";
                Prim.Cube(_body, new Vector3(0f, 0.92f, length * 0.36f), new Vector3(0.30f, 0.22f, 0.16f), lamp, false).name = "NavLight";
            }

        }

        void Wheel(Vector3 pos, float radius, float width, Material rubber, Material hub)
        {
            var pivot = new GameObject("Wheel");
            pivot.transform.SetParent(_body, false);
            pivot.transform.localPosition = pos;
            pivot.transform.localRotation = Quaternion.Euler(0f, 0f, 90f);
            var tyre = Prim.Cylinder(pivot.transform, Vector3.zero, new Vector3(radius * 2f, width * 0.5f, radius * 2f), rubber, false);
            tyre.name = "Tyre";
            var cap = Prim.Cylinder(pivot.transform, Vector3.zero, new Vector3(radius * 0.9f, width * 0.55f, radius * 0.9f), hub, false);
            cap.name = "Hub";
            _wheels.Add(pivot.transform);
        }

        // ------------------------------------------------------------------ driving
        void Awake()
        {
            _rb = GetComponent<Rigidbody>();
            if (_rb != null) { _rb.isKinematic = true; _rb.useGravity = false; }
        }

        public bool TryEnter(PlayerController p)
        {
            if (Occupied || p == null || !p.IsAlive) return false;
            Occupied = true;
            _driver = p;
            p.EnterVehicle(this);
            PlayerCameraRig(9.5f, 3.4f);
            for (int i = 0; i < _lights.Count; i++) if (_lights[i] != null) _lights[i].enabled = true;
            Debug.Log("[IRON FRONT][VEHICLE] entered " + Kind + " (health " + Health + ")");
            return true;
        }

        public void Exit()
        {
            if (!Occupied) return;
            var p = _driver;
            Occupied = false;
            _driver = null;
            _speed = 0f;
            for (int i = 0; i < _lights.Count; i++) if (_lights[i] != null) _lights[i].enabled = false;
            if (p != null)
            {
                Vector3 drop = transform.position + transform.right * 2.4f + Vector3.up * 1.4f;
                drop.y = Mathf.Max(MapGenerator.Height(drop.x, drop.z), GameConfig.WaterLevel + 1f) + 0.3f;
                p.ExitVehicle(drop);
                PlayerCameraRig(5.5f, 2.2f, p.transform);
                Debug.Log("[IRON FRONT][VEHICLE] exited " + Kind);
            }
        }

        void PlayerCameraRig(float distance, float height, Transform target = null)
        {
            var cam = Camera.main;
            if (cam == null) return;
            var rig = cam.GetComponent<PlayerCamera>();
            if (rig == null) return;
            rig.Distance = distance;
            rig.Height = height;
            rig.Target = target != null ? target : transform;
        }

        public void TakeDamage(int dmg)
        {
            if (Health <= 0) return;
            Health -= dmg;
            CombatFX.Impact(transform.position + Vector3.up * Random.Range(0.7f, 1.4f), Vector3.up);
            if (Health <= 0) Explode();
        }

        void Explode()
        {
            if (Occupied) Exit();
            CombatFX.Explosion(transform.position + Vector3.up * 1f, 6f);
            var pc = GameManager.I != null ? GameManager.I.Player : null;
            if (pc != null && Vector3.Distance(pc.transform.position, transform.position) < 7f)
                pc.TakeDamage(55);
            Debug.Log("[IRON FRONT][VEHICLE] " + Kind + " destroyed.");
            Destroy(gameObject);
        }

        void Update()
        {
            if (!Occupied) return;
            var mi = MobileInput.I;
            if (mi == null) return;

            if (mi.VehiclePressed) { mi.ConsumeVehicle(); Exit(); return; }

            Vector2 mv = mi.Move;
            float throttle = Mathf.Clamp(mv.y, -1f, 1f);
            float steer = Mathf.Clamp(mv.x, -1f, 1f);

            float maxSpeed = MaxSpeed * (Health < MaxHealth * 0.35f ? 0.7f : 1f);
            _speed = Mathf.MoveTowards(_speed, throttle * maxSpeed, Acceleration * Time.deltaTime);
            float grip = Mathf.Clamp01(Mathf.Abs(_speed) / 5f + 0.25f);
            transform.Rotate(0f, steer * TurnSpeed * Time.deltaTime * grip, 0f);

            Vector3 next = transform.position + transform.forward * _speed * Time.deltaTime;
            float groundY = MapGenerator.Height(next.x, next.z);
            if (Kind == VehicleKind.Boat)
            {
                next.y = Mathf.Lerp(next.y, GameConfig.WaterLevel + 0.30f, Time.deltaTime * 3f);
                if (groundY > GameConfig.WaterLevel - 0.5f && Mathf.Abs(_speed) > 2f)
                    _speed *= 0.85f; // beaching kills the run
            }
            else
                next.y = Mathf.Max(groundY, GameConfig.WaterLevel + 0.4f) + 0.05f;

            next.x = Mathf.Clamp(next.x, GameConfig.MinX + 10f, GameConfig.MaxX - 10f);
            next.z = Mathf.Clamp(next.z, GameConfig.MinZ + 10f, GameConfig.MaxZ - 10f);
            transform.position = next;

            // Wheels roll, chassis follows the slope.
            float spin = -_speed * Time.deltaTime * 120f;
            for (int i = 0; i < _wheels.Count; i++)
                if (_wheels[i] != null) _wheels[i].Rotate(0f, spin, 0f);

            if (_body != null && Kind != VehicleKind.Boat)
            {
                float hf = MapGenerator.Height(next.x + transform.forward.x * 1.7f, next.z + transform.forward.z * 1.7f);
                float hb = MapGenerator.Height(next.x - transform.forward.x * 1.7f, next.z - transform.forward.z * 1.7f);
                float pitch = -Mathf.Atan2(hf - hb, 3.4f) * Mathf.Rad2Deg;
                _body.localRotation = Quaternion.Slerp(_body.localRotation, Quaternion.Euler(pitch * 0.75f, 0f, steer * -4f),
                    Time.deltaTime * 6f);
                _body.localPosition = new Vector3(0f, 0f, 0f);
            }

            if (Health < MaxHealth * 0.4f && Mathf.Abs(_speed) > 1f)
            {
                _smokeT -= Time.deltaTime;
                if (_smokeT <= 0f)
                {
                    _smokeT = 0.12f;
                    CombatFX.Impact(transform.position + Vector3.up * 0.9f - transform.forward * 1.8f, Vector3.up);
                }
            }
        }
    }
}
