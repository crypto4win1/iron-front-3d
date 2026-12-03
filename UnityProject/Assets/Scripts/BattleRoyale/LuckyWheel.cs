using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Field lucky wheel with 14 segments. Always faces the camera (billboard), spins
    /// for 2.6s over 3.4 turns, then grants the prize it lands on.
    /// </summary>
    public class LuckyWheel : MonoBehaviour
    {
        Transform _disc;
        Camera _cam;
        bool _spinning;
        float _spinT;
        float _startAngle;
        int _result;

        static readonly string[] Prizes =
        {
            "HEALTH", "ARMOR", "WEAPON", "VEST III", "GRENADES", "MAGNET", "FIRE",
            "SPEED", "DROP", "BACKPACK", "COINS", "RARE", "LEGENDARY", "JACKPOT"
        };

        void Start()
        {
            Build();
        }

        void Build()
        {
            var player = GameManager.I != null ? GameManager.I.Player : null;
            Vector3 basePos = player != null ? player.transform.position : Vector3.zero;
            Vector3 pos = basePos + new Vector3(0f, 0f, GameConfig.WheelSpawnDistance);
            pos.x = Mathf.Clamp(pos.x, GameConfig.MinX + 20f, GameConfig.MaxX - 20f);
            pos.z = Mathf.Clamp(pos.z, GameConfig.MinZ + 20f, GameConfig.MaxZ - 20f);
            pos.y = Mathf.Max(MapGenerator.Height(pos.x, pos.z), GameConfig.WaterLevel + 1f) + 3f;
            transform.position = pos;

            _disc = new GameObject("Disc").transform;
            _disc.SetParent(transform, false);

            // Frame ring
            Prim.Cylinder(_disc, Vector3.zero, new Vector3(6.4f, 0.15f, 6.4f), new Color(0.12f, 0.14f, 0.18f), false);
            // Hub
            Prim.Cylinder(_disc, new Vector3(0f, 0.2f, 0f), new Vector3(0.9f, 0.3f, 0.9f), GameConfig.Gold, false);
            // Segments
            for (int i = 0; i < GameConfig.WheelSegments; i++)
            {
                float a = (float)i / GameConfig.WheelSegments * Mathf.PI * 2f;
                float hue = (float)i / GameConfig.WheelSegments;
                var col = Color.HSVToRGB(hue, 0.6f, 0.95f);
                var p = new Vector3(Mathf.Cos(a), 0.05f, Mathf.Sin(a)) * 2.4f;
                var seg = Prim.Cube(_disc, p, new Vector3(0.9f, 0.1f, 1.4f), col, false);
                seg.transform.localRotation = Quaternion.Euler(0f, -a * Mathf.Rad2Deg, 0f);
            }
            // Pointer
            Prim.Cube(_disc, new Vector3(0f, 0.4f, 3.2f), new Vector3(0.5f, 0.3f, 1f), GameConfig.Red, false).name = "Pointer";
        }

        void Update()
        {
            if (_cam == null) _cam = Camera.main;

            // Billboard: always face the camera so it is readable from any side.
            if (_cam != null)
                transform.rotation = Quaternion.LookRotation(transform.position - _cam.transform.position, Vector3.up);

            if (!_spinning) return;
            _spinT += Time.deltaTime;
            float t = Mathf.Clamp01(_spinT / GameConfig.WheelSpinSeconds);
            float eased = 1f - Mathf.Pow(1f - t, 3f);
            float angle = _startAngle + GameConfig.WheelRotations * 360f * eased;
            if (_disc != null) _disc.localRotation = Quaternion.Euler(0f, 0f, angle);

            if (t >= 1f)
            {
                _spinning = false;
                Award(_result);
            }
        }

        public bool IsSpinning => _spinning;

        public void Spin()
        {
            if (_spinning) return;
            _spinning = true;
            _spinT = 0f;
            _startAngle = 0f;
            _result = Random.Range(0, GameConfig.WheelSegments);
        }

        void Award(int index)
        {
            var player = GameManager.I != null ? GameManager.I.Player : null;
            string prize = Prizes[Mathf.Clamp(index, 0, Prizes.Length - 1)];
            switch (prize)
            {
                case "HEALTH": if (player != null) player.Heal(40); break;
                case "ARMOR": if (player != null) player.AddArmor(50); break;
                case "COINS": SaveSystem.AddCoins(50); break;
                case "LEGENDARY":
                case "RARE":
                case "JACKPOT": SaveSystem.AddCoins(150); break;
                default: SaveSystem.AddCoins(20); break;
            }
            if (UIManager.I != null) UIManager.I.Toast("WHEEL: " + prize);
        }
    }
}
