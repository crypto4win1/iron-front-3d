using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

namespace IronFront
{
    /// <summary>
    /// North-up tactical minimap: the player in the centre, nearby hostile soldiers as red
    /// blips, and the play-zone ring shown when it is smaller than the map view. Blips are
    /// pooled Images and refresh at ~7 Hz, so the 49 enemies never cost a frame.
    /// </summary>
    public class Minimap : MonoBehaviour
    {
        public float Range = 220f;     // metres shown from the centre to the edge
        public RectTransform Area;

        float _size;
        float _t;
        Image _player;
        Image _zoneRing;
        readonly List<Image> _blips = new List<Image>();

        public static Minimap Create(Transform parent, Vector2 pos, float size)
        {
            var go = new GameObject("Minimap");
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(1f, 1f);
            rt.pivot = new Vector2(0.5f, 0.5f);
            rt.anchoredPosition = pos;
            rt.sizeDelta = new Vector2(size, size);

            go.AddComponent<RectMask2D>();
            var bg = go.AddComponent<Image>();
            bg.color = new Color(0.02f, 0.06f, 0.09f, 0.66f);
            bg.sprite = UIKit.Round;
            bg.type = Image.Type.Sliced;
            bg.raycastTarget = false;

            // Thin border, so the map reads as a panel over the world.
            var border = new Color(0.25f, 0.62f, 0.78f, 0.55f);
            for (int i = 0; i < 4; i++)
            {
                var bgo = new GameObject("Border" + i);
                var brt = bgo.AddComponent<RectTransform>();
                brt.SetParent(rt, false);
                brt.anchorMin = brt.anchorMax = new Vector2(0.5f, 0.5f);
                brt.sizeDelta = i < 2 ? new Vector2(size, 3f) : new Vector2(3f, size);
                brt.anchoredPosition = i == 0 ? new Vector2(0f, size * 0.5f)
                                    : i == 1 ? new Vector2(0f, -size * 0.5f)
                                    : i == 2 ? new Vector2(-size * 0.5f, 0f)
                                    : new Vector2(size * 0.5f, 0f);
                var im = bgo.AddComponent<Image>();
                im.color = border;
                im.raycastTarget = false;
            }

            var mm = go.AddComponent<Minimap>();
            mm.Area = rt;
            mm._size = size;

            // Play-zone ring (an outline-ish disc that shrinks with the zone).
            mm._zoneRing = Dot(rt, new Color(0.28f, 0.78f, 1f, 0.16f), size);
            mm._zoneRing.sprite = UIKit.Circle;
            mm._zoneRing.transform.SetAsFirstSibling();
            mm._zoneRing.gameObject.SetActive(false);

            mm._player = Dot(rt, GameConfig.Gold, 9f);
            return mm;
        }

        /// <summary>Updates the play-zone ring (world centre + radius).</summary>
        public void SetZone(Vector3 center, float radius)
        {
            if (_zoneRing == null || GameManager.I == null || GameManager.I.Player == null) return;
            Vector3 p = GameManager.I.Player.transform.position;
            float scale = _size * 0.5f / Mathf.Max(1f, Range);
            _zoneRing.gameObject.SetActive(true);
            _zoneRing.rectTransform.sizeDelta = new Vector2(radius * 2f * scale, radius * 2f * scale);
            _zoneRing.rectTransform.anchoredPosition = new Vector2((center.x - p.x) * scale, (center.z - p.z) * scale);
        }

        static Image Dot(RectTransform parent, Color color, float size)
        {
            var go = new GameObject("Blip");
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
            rt.sizeDelta = new Vector2(size, size);
            var im = go.AddComponent<Image>();
            im.color = color;
            im.sprite = UIKit.Circle;
            im.raycastTarget = false;
            return im;
        }

        void Update()
        {
            _t -= Time.deltaTime;
            if (_t > 0f) return;
            _t = 0.14f;
            Refresh();
        }

        void Refresh()
        {
            if (GameManager.I == null || GameManager.I.Player == null)
            {
                if (_player != null) _player.enabled = false;
                if (_zoneRing != null) _zoneRing.gameObject.SetActive(false);
                for (int i = 0; i < _blips.Count; i++) _blips[i].gameObject.SetActive(false);
                return;
            }
            if (_player != null) _player.enabled = true;
            if (_zoneRing != null) _zoneRing.gameObject.SetActive(true);

            var p = GameManager.I.Player.transform.position;
            float scale = _size * 0.5f / Mathf.Max(1f, Range);

            int used = 0;
            var all = BotManager.All;
            for (int i = 0; i < all.Count; i++)
            {
                var bot = all[i];
                if (bot == null) continue;
                float dx = bot.transform.position.x - p.x;
                float dz = bot.transform.position.z - p.z;
                if (Mathf.Abs(dx) > Range || Mathf.Abs(dz) > Range) continue;

                Image dot = used < _blips.Count ? _blips[used] : NewBlip();
                dot.gameObject.SetActive(true);
                dot.rectTransform.anchoredPosition = new Vector2(dx * scale, dz * scale);
                dot.color = bot.State == BotState.Engage
                    ? new Color(1f, 0.28f, 0.22f, 1f)
                    : new Color(0.92f, 0.55f, 0.30f, 0.85f);
                used++;
            }
            for (int i = used; i < _blips.Count; i++)
                _blips[i].gameObject.SetActive(false);
        }

        Image NewBlip()
        {
            var dot = Dot(Area, new Color(0.9f, 0.3f, 0.2f, 0.9f), 6f);
            dot.transform.SetSiblingIndex(1);
            _blips.Add(dot);
            return dot;
        }
    }
}
