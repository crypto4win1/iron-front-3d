using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Small pooled 3D audio layer. Clips live in Assets/Resources/Audio so they are always
    /// inside the APK. Shots are positioned in the world (bots sound further away), the
    /// ambience loops quietly under the match, and everything degrades to silence instead
    /// of throwing if a clip is missing.
    /// </summary>
    public class Sound : MonoBehaviour
    {
        static Sound _i;

        AudioClip _shot, _ambient;
        AudioSource[] _pool;
        AudioSource _ambientSource;
        int _next;

        public static Sound I
        {
            get
            {
                if (_i != null) return _i;
                var go = GameObject.Find("GameRoot");
                if (go == null) go = new GameObject("Sound");
                _i = go.GetComponent<Sound>();
                if (_i == null) _i = go.AddComponent<Sound>();
                return _i;
            }
        }

        void Awake()
        {
            if (_i != null && _i != this) { Destroy(this); return; }
            _i = this;

            _shot = Resources.Load<AudioClip>("Audio/IF_Shot_Rifle");
            _ambient = Resources.Load<AudioClip>("Audio/IF_Ambient_Loop");
            if (_shot == null) Debug.LogWarning("[IRON FRONT][AUDIO] rifle clip missing (Resources/Audio/IF_Shot_Rifle)");
            if (_ambient == null) Debug.LogWarning("[IRON FRONT][AUDIO] ambient clip missing (Resources/Audio/IF_Ambient_Loop)");

            _pool = new AudioSource[12];
            for (int i = 0; i < _pool.Length; i++)
            {
                // Each source needs its own transform, otherwise every shot would move
                // the whole pool (and the previously playing shot) to the new position.
                var host = new GameObject("ShotVoice" + i);
                host.transform.SetParent(transform, false);
                var src = host.AddComponent<AudioSource>();
                src.playOnAwake = false;
                src.spatialBlend = 1f;
                src.rolloffMode = AudioRolloffMode.Linear;
                src.minDistance = 4f;
                src.maxDistance = 140f;
                src.dopplerLevel = 0f;
                _pool[i] = src;
            }

            _ambientSource = gameObject.AddComponent<AudioSource>();
            _ambientSource.playOnAwake = false;
            _ambientSource.loop = true;
            _ambientSource.spatialBlend = 0f;
            _ambientSource.volume = 0.18f;
            _ambientSource.clip = _ambient;
        }

        static float Sfx { get { return SaveSystem.Data != null ? Mathf.Clamp01(SaveSystem.Data.sfxVolume) : 0.8f; } }

        public static void Shot(Vector3 position, float volume = 0.85f)
        {
            var s = I;
            if (s._shot == null || s._pool == null) return;
            var src = s._pool[s._next];
            s._next = (s._next + 1) % s._pool.Length;
            src.transform.position = position;
            src.pitch = Random.Range(0.94f, 1.06f);
            src.volume = Mathf.Clamp01(volume * Sfx);
            src.PlayOneShot(s._shot);
        }

        public static void Ambient(bool on)
        {
            var s = I;
            if (s._ambientSource == null || s._ambient == null) return;
            if (on && !s._ambientSource.isPlaying) s._ambientSource.Play();
            if (!on && s._ambientSource.isPlaying) s._ambientSource.Stop();
        }
    }
}
