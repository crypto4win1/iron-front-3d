using UnityEngine;

namespace IronFront
{
    public enum VehicleKind { Jeep = 0, Bike = 1, Boat = 2 }

    /// <summary>
    /// Driveable vehicle (jeep / bike / boat) matching the original v61 vehicle set:
    /// enter with USE or RIDE, throttle with the joystick, exit with RIDE, ground/water
    /// clamping, armour, and a camera that pulls back while driving.
    /// </summary>
    public class Vehicle : MonoBehaviour
    {
        public VehicleKind Kind = VehicleKind.Jeep;
        public float MaxSpeed = 22f;
        public float Acceleration = 9f;
        public float TurnSpeed = 70f;
        public int Health = 260;
        public Vector3 SeatOffset = new Vector3(0f, 1.8f, 0f);

        public bool Occupied { get; private set; }

        PlayerController _driver;
        float _speed;
        Rigidbody _rb;

        void Awake()
        {
            _rb = GetComponent<Rigidbody>();
            if (_rb != null) { _rb.isKinematic = true; _rb.useGravity = false; }
        }

        public static Vehicle Spawn(Transform parent, Vector3 position, VehicleKind kind)
        {
            var go = new GameObject("Vehicle_" + kind);
            go.transform.SetParent(parent, false);
            go.transform.position = position;

            bool boat = kind == VehicleKind.Boat;
            float length = boat ? 5.5f : (kind == VehicleKind.Bike ? 2.4f : 4.2f);
            float width = boat ? 2.2f : (kind == VehicleKind.Bike ? 0.7f : 2.0f);

            Prim.Cube(go.transform, new Vector3(0f, 0.75f, 0f), new Vector3(width, 0.7f, length),
                boat ? new Color(0.20f, 0.40f, 0.55f) : new Color(0.28f, 0.32f, 0.30f), false);
            Prim.Cube(go.transform, new Vector3(0f, 1.30f, -length * 0.08f),
                new Vector3(width * 0.85f, 0.7f, length * 0.42f), new Color(0.16f, 0.18f, 0.20f), false);

            var col = go.AddComponent<BoxCollider>();
            col.size = new Vector3(width, 1.7f, length);
            col.center = new Vector3(0f, 0.85f, 0f);

            var v = go.AddComponent<Vehicle>();
            v.Kind = kind;
            v.MaxSpeed = boat ? 17f : (kind == VehicleKind.Bike ? 26f : 22f);
            v.Acceleration = boat ? 6f : 9f;
            v.TurnSpeed = boat ? 55f : 75f;
            v.Health = boat ? 320 : (kind == VehicleKind.Bike ? 120 : 260);
            v.SeatOffset = new Vector3(0f, 1.8f, 0f);
            return v;
        }

        public bool TryEnter(PlayerController p)
        {
            if (Occupied || p == null || !p.IsAlive) return false;
            Occupied = true;
            _driver = p;
            p.EnterVehicle(this);
            PlayerCameraRig(8.5f, 3.2f);
            return true;
        }

        public void Exit()
        {
            if (!Occupied) return;
            var p = _driver;
            Occupied = false;
            _driver = null;
            _speed = 0f;
            if (p != null)
            {
                Vector3 drop = transform.position + transform.right * 2.2f + Vector3.up * 1.2f;
                drop.y = Mathf.Max(MapGenerator.Height(drop.x, drop.z), GameConfig.WaterLevel + 1f) + 0.2f;
                p.ExitVehicle(drop);
                PlayerCameraRig(5.5f, 2.2f, p.transform);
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

        void Update()
        {
            if (!Occupied) return;
            var mi = MobileInput.I;
            if (mi == null) return;

            if (mi.VehiclePressed) { mi.ConsumeVehicle(); Exit(); return; }

            Vector2 mv = mi.Move;
            float throttle = Mathf.Clamp(mv.y, -1f, 1f);
            float steer = Mathf.Clamp(mv.x, -1f, 1f);

            _speed = Mathf.MoveTowards(_speed, throttle * MaxSpeed, Acceleration * Time.deltaTime);
            float grip = Mathf.Clamp01(Mathf.Abs(_speed) / 5f + 0.25f);
            transform.Rotate(0f, steer * TurnSpeed * Time.deltaTime * grip, 0f);

            Vector3 next = transform.position + transform.forward * _speed * Time.deltaTime;
            float groundY = MapGenerator.Height(next.x, next.z);
            if (Kind == VehicleKind.Boat)
                next.y = Mathf.Lerp(next.y, GameConfig.WaterLevel + 0.25f, Time.deltaTime * 3f);
            else
                next.y = Mathf.Max(groundY, GameConfig.WaterLevel + 0.4f) + 0.05f;

            next.x = Mathf.Clamp(next.x, GameConfig.MinX + 10f, GameConfig.MaxX - 10f);
            next.z = Mathf.Clamp(next.z, GameConfig.MinZ + 10f, GameConfig.MaxZ - 10f);
            transform.position = next;
        }
    }
}
