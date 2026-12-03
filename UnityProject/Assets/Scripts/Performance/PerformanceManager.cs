using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Adaptive quality: caps to 60 FPS, drops to 30 when the device is struggling,
    /// and steps the quality level down as measured FPS falls.
    /// </summary>
    public class PerformanceManager : MonoBehaviour
    {
        float _t;
        int _frames;
        int _quality;

        void Start()
        {
            _quality = SaveSystem.Data != null ? SaveSystem.Data.quality : 1;
            Apply();
        }

        void Apply()
        {
            int count = QualitySettings.names != null ? QualitySettings.names.Length : 0;
            if (count <= 0) return;
            int max = count - 1;
            int level = _quality == 0 ? 0 : (_quality == 2 ? Mathf.Min(2, max) : Mathf.Min(1, max));
            level = Mathf.Clamp(level, 0, max);
            QualitySettings.SetQualityLevel(level, true);
            Application.targetFrameRate = _quality == 0 ? 30 : 60;
        }

        void Update()
        {
            _frames++;
            _t += Time.unscaledDeltaTime;
            if (_t >= 1f)
            {
                float fps = _frames / _t;
                _frames = 0;
                _t = 0f;
                if (fps < 40f && _quality > 0)
                {
                    _quality--;
                    Apply();
                }
            }
        }
    }
}
