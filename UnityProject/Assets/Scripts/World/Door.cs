using System.Collections;
using UnityEngine;

namespace IronFront
{
    /// <summary>A hinged door that swings open/closed and blocks passage when closed.</summary>
    public class Door : MonoBehaviour
    {
        public float OpenAngle = 100f;
        public bool IsOpen { get; private set; }

        Quaternion _closed;
        Coroutine _swing;

        void Start()
        {
            _closed = transform.localRotation;
        }

        public void Interact() => Toggle();

        public void Toggle()
        {
            IsOpen = !IsOpen;
            if (_swing != null) StopCoroutine(_swing);
            _swing = StartCoroutine(Swing(IsOpen ? OpenAngle : 0f));
        }

        IEnumerator Swing(float target)
        {
            var from = transform.localRotation;
            var to = _closed * Quaternion.Euler(0f, target, 0f);
            float t = 0f;
            while (t < 1f)
            {
                t += Time.deltaTime * 3f;
                transform.localRotation = Quaternion.Slerp(from, to, Mathf.Clamp01(t));
                yield return null;
            }
            transform.localRotation = to;
        }
    }
}
