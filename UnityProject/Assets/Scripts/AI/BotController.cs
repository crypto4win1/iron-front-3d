using UnityEngine;

namespace IronFront
{
    /// <summary>Lightweight bot: wanders, closes on the player when nearby, and shoots.</summary>
    public class BotController : MonoBehaviour
    {
        public int Health = 100;
        public float Speed = 3.2f;

        Transform _player;
        Vector3 _wanderTarget;
        float _wanderT;
        float _fireCd;
        bool _dead;

        void Start()
        {
            _player = (GameManager.I != null && GameManager.I.Player != null) ? GameManager.I.Player.transform : null;
            PickWander();
        }

        void PickWander()
        {
            _wanderTarget = transform.position + new Vector3(Random.Range(-40f, 40f), 0f, Random.Range(-40f, 40f));
            _wanderT = Random.Range(3f, 7f);
        }

        void Update()
        {
            if (_dead) return;
            if (_player == null && GameManager.I != null && GameManager.I.Player != null)
                _player = GameManager.I.Player.transform;

            Vector3 target;
            bool chase = false;
            if (_player != null)
            {
                float dist = Vector3.Distance(transform.position, _player.position);
                chase = dist < 70f;
                target = chase ? _player.position : _wanderTarget;
                if (chase && dist < 55f) Shoot(dist);
            }
            else target = _wanderTarget;

            _wanderT -= Time.deltaTime;
            if (!chase && _wanderT <= 0f) PickWander();

            Vector3 dir = target - transform.position; dir.y = 0f;
            if (dir.sqrMagnitude > 0.5f)
            {
                dir.Normalize();
                Vector3 next = transform.position + dir * Speed * Time.deltaTime;
                next.y = MapGenerator.Height(next.x, next.z) + 1f;
                transform.position = next;
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(dir), Time.deltaTime * 6f);
            }
        }

        void Shoot(float dist)
        {
            _fireCd -= Time.deltaTime;
            if (_fireCd > 0f) return;
            _fireCd = Random.Range(0.6f, 1.6f);
            if (_player == null) return;
            var pc = _player.GetComponent<PlayerController>();
            if (pc != null && pc.IsAlive && Random.value < 0.5f) pc.TakeDamage(Mathf.RoundToInt(Random.Range(3f, 9f)));
        }

        public void TakeDamage(int dmg)
        {
            if (_dead) return;
            Health -= dmg;
            if (Health <= 0f) Die();
        }

        void Die()
        {
            _dead = true;
            if (GameManager.I != null) GameManager.I.NotifyBotDead();
            Destroy(gameObject);
        }
    }
}
