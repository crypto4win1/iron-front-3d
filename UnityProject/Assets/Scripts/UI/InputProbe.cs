using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;

namespace IronFront
{
    /// <summary>
    /// Logs every finger-down with the UI element it actually hit.
    ///
    /// It answers, from a device log alone, the question that "tapping SOLO does
    /// nothing" leaves open: did the touch reach the canvas at all, and which object
    /// received it. "hits=0" means nothing on the canvas accepted the point (no
    /// EventSystem, no Graphic, or a full-screen blocker); "top=btn_SOLO" proves the
    /// button was hit and the break is further down the flow.
    /// </summary>
    public class InputProbe : MonoBehaviour
    {
        readonly List<RaycastResult> _hits = new List<RaycastResult>();

        void Update()
        {
            Vector2 pos = Vector2.zero;
            bool down = false;

            if (Input.touchCount > 0)
            {
                Touch t = Input.GetTouch(0);
                if (t.phase == TouchPhase.Began) { down = true; pos = t.position; }
            }
            else if (Input.GetMouseButtonDown(0))
            {
                down = true;
                pos = Input.mousePosition;
            }

            if (!down) return;

            var es = EventSystem.current;
            string top = "none";
            int count = 0;

            if (es != null)
            {
                var data = new PointerEventData(es) { position = pos };
                _hits.Clear();
                es.RaycastAll(data, _hits);
                count = _hits.Count;
                if (count > 0 && _hits[0].gameObject != null) top = _hits[0].gameObject.name;
            }

            Debug.Log(string.Format("[IRON FRONT][INPUT] down {0}x{1} | EventSystem={2} | hits={3} | top={4}",
                Mathf.RoundToInt(pos.x), Mathf.RoundToInt(pos.y),
                es != null ? "ok" : "MISSING", count, top));
        }
    }
}
