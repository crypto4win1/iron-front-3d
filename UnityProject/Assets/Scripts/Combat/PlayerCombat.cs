using UnityEngine;
using UnityEngine.EventSystems;

namespace IronFront
{
    /// <summary>
    /// Hitscan combat: fire, reload, weapon swap, grenades. The weapon lives in the
    /// soldier's hands (HumanoidRig), the muzzle flashes, and every round draws a tracer
    /// and a real impact, so shooting always reads on screen.
    /// </summary>
    public class PlayerCombat : MonoBehaviour
    {
        WeaponDefinition[] _weapons;
        int[] _mag;
        int _cur;
        float _cd;
        bool _reloading;
        float _reloadT;
        Camera _cam;
        PlayerController _pc;

        void Start()
        {
            _pc = GetComponent<PlayerController>();
            _weapons = WeaponLibrary.All();
            _mag = new int[_weapons.Length];
            for (int i = 0; i < _mag.Length; i++) _mag[i] = _weapons[i].MagSize;
            // Start with the rifle + pistol loadout but keep the full roster available.
            _cur = 0;
            if (UIManager.I != null && _weapons.Length > 0)
            {
                UIManager.I.SetAmmo(_mag[0], _weapons[0].MagSize);
                UIManager.I.SetWeapon(_weapons[0].Name);
            }
        }

        void Update()
        {
            if (GameManager.I != null && GameManager.I.State != MatchState.Playing) return;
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
            // Only the explicit FIRE hold button fires on a touch device. Input.GetMouseButton(0)
            // is true for the whole duration of ANY touch on mobile, so using it here made the
            // soldier shoot automatically whenever the player tapped any UI button.
            bool fire = mi != null && mi.FireHeld;
            if (!Application.isMobilePlatform && Input.GetMouseButton(0))
            {
                // Desktop convenience: a left click fires, but never while the cursor is over UI.
                var es = EventSystem.current;
                if (es == null || !es.IsPointerOverGameObject()) fire = true;
            }
            if (fire && !_reloading) TryFire();
        }

        void TryFire()
        {
            if (_cd > 0f || _weapons == null || _weapons.Length == 0) return;
            var w = _weapons[_cur];

            // Inside a vehicle the driver can still fire from the seat.
            Camera cam = _cam;
            if (cam == null) return;

            if (_mag[_cur] <= 0) { Reload(); return; }

            _cd = w.FireInterval;
            _mag[_cur]--;
            if (UIManager.I != null) UIManager.I.SetAmmo(_mag[_cur], w.MagSize);

            Vector3 o = cam.transform.position;
            Vector3 d = cam.transform.forward;
            Vector3 end = o + d * w.Range;
            if (RaycastSkipPlayer(o, d, w.Range, out var hit))
            {
                end = hit.point;
                var bot = hit.collider.GetComponentInParent<BotController>();
                if (bot != null)
                {
                    bot.TakeDamage(Mathf.RoundToInt(w.Damage), transform.position, true);
                    CombatFX.Flesh(hit.point, new Color(0.75f, 0.16f, 0.12f));
                    if (UIManager.I != null) UIManager.I.Hitmark();
                }
                else
                {
                    CombatFX.Impact(hit.point, hit.normal);
                }
            }

            // Tracer from the actual muzzle when the weapon is visible in the hands.
            Vector3 from = o;
            if (_pc != null && _pc.Rig != null && _pc.Rig.Muzzle != null)
                from = _pc.Rig.Muzzle.position;
            CombatFX.Tracer(from, end, new Color(1f, 0.90f, 0.55f), 0.05f);
            Sound.Shot(from);
            if (_pc != null) _pc.NotifyFired();
        }

        /// <summary>
        /// Raycast that ignores the shooter's own capsule. The third-person camera sits
        /// behind the soldier, so a steep look-down ray would otherwise stop on his head.
        /// </summary>
        static bool RaycastSkipPlayer(Vector3 origin, Vector3 dir, float range, out RaycastHit best)
        {
            best = default;
            float nearest = float.MaxValue;
            var hits = Physics.RaycastAll(origin, dir, range, ~0, QueryTriggerInteraction.Ignore);
            for (int i = 0; i < hits.Length; i++)
            {
                if (hits[i].collider == null) continue;
                if (hits[i].collider.GetComponentInParent<PlayerController>() != null) continue;
                if (hits[i].distance < nearest) { nearest = hits[i].distance; best = hits[i]; }
            }
            return best.collider != null;
        }

        void Reload()
        {
            if (_weapons == null || _weapons.Length == 0) return;
            var w = _weapons[_cur];
            if (_mag[_cur] >= w.MagSize || _reloading) return;
            _reloading = true;
            _reloadT = w.ReloadSeconds;
            if (_pc != null) _pc.NotifyReload(w.ReloadSeconds);
        }

        void Swap()
        {
            if (_weapons == null || _weapons.Length == 0) return;
            _cur = (_cur + 1) % _weapons.Length;
            _reloading = false;
            if (UIManager.I != null)
            {
                UIManager.I.SetAmmo(_mag[_cur], _weapons[_cur].MagSize);
                UIManager.I.SetWeapon(_weapons[_cur].Name);
            }
            RebuildWeaponVisual();
            Debug.Log("[IRON FRONT][COMBAT] weapon -> " + _weapons[_cur].Name);
        }

        void RebuildWeaponVisual()
        {
            if (_pc == null || _pc.Rig == null || _pc.Rig.WristR == null || _pc.Rig.Authored) return;
            if (_pc.Rig.Weapon != null) Destroy(_pc.Rig.Weapon.gameObject);
            _pc.Rig.Weapon = WeaponView.Attach(_pc.Rig.WristR, _weapons[_cur].Type, _pc.Rig.Look.Weapon);
            if (_pc.Rig.Weapon != null) _pc.Rig.Muzzle = _pc.Rig.Weapon.Muzzle;
        }

        void ThrowGrenade()
        {
            var cam = _cam != null ? _cam : Camera.main;
            if (cam == null) return;
            var g = Prim.Sphere(null, cam.transform.position + cam.transform.forward * 1.2f, Vector3.one * 0.28f,
                new Color(0.20f, 0.30f, 0.16f));
            g.name = "Grenade";
            var rb = g.AddComponent<Rigidbody>();
            rb.velocity = cam.transform.forward * 19f + Vector3.up * 3f;
            var fuse = g.AddComponent<Grenade>();
            fuse.Arm(3f);
        }
    }
}
