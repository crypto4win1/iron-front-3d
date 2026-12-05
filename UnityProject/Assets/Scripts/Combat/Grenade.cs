using UnityEngine;

namespace IronFront
{
    /// <summary>Simple fused grenade: bounces, then damages bots and the player nearby.</summary>
    public class Grenade : MonoBehaviour
    {
        float _fuse = 3f;

        public void Arm(float seconds) { _fuse = seconds; }

        void Update()
        {
            _fuse -= Time.deltaTime;
            if (_fuse > 0f) return;
            CombatFX.Explosion(transform.position, 5.5f);
            foreach (var b in FindObjectsOfType<BotController>())
                if (b != null && Vector3.Distance(b.transform.position, transform.position) < 7f)
                    b.TakeDamage(Mathf.RoundToInt(90f * (1f - Vector3.Distance(b.transform.position, transform.position) / 7f) + 10f));
            var pc = GameManager.I != null ? GameManager.I.Player : null;
            if (pc != null && Vector3.Distance(pc.transform.position, transform.position) < 6f)
                pc.TakeDamage(40);
            Destroy(gameObject);
        }
    }
}
