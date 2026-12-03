using UnityEngine;

namespace IronFront
{
    /// <summary>Hitscan combat: fire, reload, weapon swap, tracers, grenades. Two-weapon limit.</summary>
    public class PlayerCombat : MonoBehaviour
    {
        WeaponDefinition[] _weapons;
        int[] _mag;
        int _cur;
        float _cd;
        bool _reloading;
        float _reloadT;
        Camera _cam;
        LineRenderer _tracer;
        float _tracerT;
        Transform _gun;

        void Start()
        {
            _weapons = WeaponLibrary.DefaultLoadout();
            _mag = new int[_weapons.Length];
            for (int i = 0; i < _mag.Length; i++) _mag[i] = _weapons[i].MagSize;
            MakeTracer();
            if (UIManager.I != null && _weapons.Length > 0) UIManager.I.SetAmmo(_mag[0], _weapons[0].MagSize);
        }

        void MakeTracer()
        {
            var t = new GameObject("Tracer");
            t.transform.SetParent(transform, false);
            _tracer = t.AddComponent<LineRenderer>();
            _tracer.positionCount = 2;
            _tracer.startWidth = 0.05f;
            _tracer.endWidth = 0.05f;
            _tracer.material = Prim.Mat(GameConfig.Gold);
            _tracer.enabled = false;
        }

        void EnsureGun()
        {
            if (_gun != null || _weapons == null || _weapons.Length == 0) return;
            var cam = Camera.main;
            if (cam == null) return;
            var go = Prim.Cube(cam.transform, Vector3.zero, new Vector3(0.12f, 0.14f, 0.7f), new Color(0.15f, 0.15f, 0.18f), false);
            go.name = "Gun";
            _gun = go.transform;
            _gun.localPosition = new Vector3(0.28f, -0.24f, 0.6f);
            _gun.localRotation = Quaternion.identity;
        }

        void Update()
        {
            if (GameManager.I != null && GameManager.I.State != MatchState.Playing) return;
            EnsureGun();
            if (_cam == null) _cam = Camera.main;
            var mi = MobileInput.I;

            if (mi != null)
            {
                if (mi.ReloadPressed) { mi.ConsumeReload(); Reload(); }
                if (mi.SwapPressed) { mi.ConsumeSwap(); Swap(); }
                if (mi.GrenadePressed) { mi.ConsumeGrenade(); ThrowGrenade(); }
            }

            if (_reloading)
            {
                _reloadT -= Time.deltaTime;
                if (_reloadT <= 0f)
                {
                    _reloading = false;
                    _mag[_cur] = _weapons[_cur].MagSize;
                    if (UIManager.I != null) UIManager.I.SetAmmo(_mag[_cur], _weapons[_cur].MagSize);
                }
            }

            _cd -= Time.deltaTime;
            bool fire = (mi != null && mi.FireHeld) || Input.GetMouseButton(0);
            if (fire) TryFire();

            if (_tracerT > 0f)
            {
                _tracerT -= Time.deltaTime;
                if (_tracerT <= 0f && _tracer != null) _tracer.enabled = false;
            }
        }

        void TryFire()
        {
            if (_reloading || _cd > 0f || _weapons == null || _weapons.Length == 0) return;
            var w = _weapons[_cur];
            if (_mag[_cur] <= 0) { Reload(); return; }

            _cd = w.FireInterval;
            _mag[_cur]--;
            if (UIManager.I != null) UIManager.I.SetAmmo(_mag[_cur], w.MagSize);
            if (_cam == null) return;

            Vector3 o = _cam.transform.position;
            Vector3 d = _cam.transform.forward;
            Vector3 end = o + d * w.Range;
            if (Physics.Raycast(o, d, out var hit, w.Range))
            {
                end = hit.point;
                var bot = hit.collider.GetComponentInParent<BotController>();
                if (bot != null) bot.TakeDamage(Mathf.RoundToInt(w.Damage));
            }
            ShowTracer(o, end);
        }

        void ShowTracer(Vector3 a, Vector3 b)
        {
            if (_tracer == null) return;
            _tracer.SetPosition(0, a);
            _tracer.SetPosition(1, b);
            _tracer.enabled = true;
            _tracerT = 0.05f;
        }

        void Reload()
        {
            var w = _weapons[_cur];
            if (_mag[_cur] >= w.MagSize) return;
            _reloading = true;
            _reloadT = w.ReloadSeconds;
        }

        void Swap()
        {
            _cur = (_cur + 1) % _weapons.Length;
            if (UIManager.I != null) UIManager.I.SetAmmo(_mag[_cur], _weapons[_cur].MagSize);
        }

        void ThrowGrenade()
        {
            if (_cam == null) return;
            var g = Prim.Sphere(null, _cam.transform.position + _cam.transform.forward * 1.2f, Vector3.one * 0.5f, new Color(0.2f, 0.45f, 0.15f));
            g.name = "Grenade";
            var rb = g.AddComponent<Rigidbody>();
            rb.velocity = _cam.transform.forward * 20f;
            Object.Destroy(g, 3f);
        }
    }
}
