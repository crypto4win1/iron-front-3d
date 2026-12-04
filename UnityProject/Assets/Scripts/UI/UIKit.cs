using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;

namespace IronFront
{
    /// <summary>
    /// UI building blocks for the "3D" button look: procedurally generated rounded
    /// sprites (so no textures are needed in the APK), a soft drop shadow, a darker
    /// bottom lip and a top gloss highlight, plus a press animation that sinks the
    /// button into its own shadow. Menu buttons and the in-match controls share it.
    /// </summary>
    public static class UIKit
    {
        static Sprite _round, _pill, _circle, _gradient;

        static Sprite RoundedSprite(int radius)
        {
            const int size = 64;
            var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
            tex.wrapMode = TextureWrapMode.Clamp;
            tex.filterMode = FilterMode.Bilinear;
            var px = new Color32[size * size];
            float r = radius;
            float half = size * 0.5f;
            for (int y = 0; y < size; y++)
            {
                for (int x = 0; x < size; x++)
                {
                    float dx = Mathf.Max(Mathf.Abs(x + 0.5f - half) - (half - r), 0f);
                    float dy = Mathf.Max(Mathf.Abs(y + 0.5f - half) - (half - r), 0f);
                    float d = Mathf.Sqrt(dx * dx + dy * dy);
                    float a = Mathf.Clamp01(r - d + 0.5f);
                    px[y * size + x] = new Color32(255, 255, 255, (byte)Mathf.RoundToInt(a * 255f));
                }
            }
            tex.SetPixels32(px);
            tex.Apply(false, false);
            var border = new Vector4(radius, radius, radius, radius);
            return Sprite.Create(tex, new Rect(0, 0, size, size), new Vector2(0.5f, 0.5f), 100f, 0,
                                 SpriteMeshType.FullRect, border);
        }

        /// <summary>Rounded rectangle, 9-sliced so it keeps its corners at any size.</summary>
        public static Sprite Round
        {
            get { if (_round == null) _round = RoundedSprite(16); return _round; }
        }

        /// <summary>Fully round (pill / circle) rectangle.</summary>
        public static Sprite Pill
        {
            get { if (_pill == null) _pill = RoundedSprite(32); return _pill; }
        }

        public static Sprite Circle { get { return Pill; } }

        /// <summary>Vertical white gradient (opaque on top, transparent at the bottom).</summary>
        public static Sprite GradientV
        {
            get
            {
                if (_gradient != null) return _gradient;
                const int h = 64;
                var tex = new Texture2D(4, h, TextureFormat.RGBA32, false);
                tex.wrapMode = TextureWrapMode.Clamp;
                for (int y = 0; y < h; y++)
                {
                    float t = (float)y / (h - 1);
                    float a = Mathf.Lerp(1f, 0f, t);
                    for (int x = 0; x < 4; x++) tex.SetPixel(x, y, new Color(1f, 1f, 1f, a));
                }
                tex.Apply(false, false);
                _gradient = Sprite.Create(tex, new Rect(0, 0, 4, h), new Vector2(0.5f, 0.5f), 100f);
                return _gradient;
            }
        }

        public static Color Darken(Color c, float amount)
        {
            return new Color(c.r * (1f - amount), c.g * (1f - amount), c.b * (1f - amount), c.a);
        }

        public static Color Lighten(Color c, float amount)
        {
            return new Color(Mathf.Lerp(c.r, 1f, amount), Mathf.Lerp(c.g, 1f, amount),
                             Mathf.Lerp(c.b, 1f, amount), c.a);
        }

        static Image Raw(Transform parent, string name, Vector2 pos, Vector2 size, Sprite sprite, Color color)
        {
            var go = new GameObject(name);
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
            rt.pivot = new Vector2(0.5f, 0.5f);
            rt.anchoredPosition = pos;
            rt.sizeDelta = size;
            var im = go.AddComponent<Image>();
            im.sprite = sprite;
            im.type = sprite != null && sprite.border.sqrMagnitude > 0f ? Image.Type.Sliced : Image.Type.Simple;
            im.color = color;
            im.raycastTarget = false;
            return im;
        }

        /// <summary>
        /// Builds a raised 3D button: shadow, extruded lip, rounded face, gloss and a
        /// press animation. Returns the Button on the face.
        /// </summary>
        public static Button Raised(Transform parent, string label, Vector2 pos, Vector2 size,
                                    Color face, Color text, Font font, int fontSize,
                                    UnityEngine.Events.UnityAction onClick)
        {
            // Depth: the shadow sits behind the lip, the lip behind the face.
            Raw(parent, "shadow_" + label, pos + new Vector2(0f, -14f), size + new Vector2(10f, 10f),
                Round, new Color(0f, 0f, 0f, 0.45f));
            Raw(parent, "lip_" + label, pos + new Vector2(0f, -8f), size,
                Round, Darken(face, 0.55f));

            var go = new GameObject("btn_" + label);
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
            rt.pivot = new Vector2(0.5f, 0.5f);
            rt.anchoredPosition = pos;
            rt.sizeDelta = size;

            var im = go.AddComponent<Image>();
            im.sprite = Round;
            im.type = Image.Type.Sliced;
            im.color = face;

            var b = go.AddComponent<Button>();
            b.targetGraphic = im;
            b.transition = Selectable.Transition.ColorTint;
            var colors = b.colors;
            colors.normalColor = Color.white;
            colors.highlightedColor = new Color(1.06f, 1.06f, 1.06f, 1f);
            colors.pressedColor = new Color(0.82f, 0.82f, 0.82f, 1f);
            colors.selectedColor = Color.white;
            colors.fadeDuration = 0.06f;
            b.colors = colors;
            b.interactable = true;

            // Top gloss: a soft highlight fading down the upper half of the face.
            var gloss = Raw(rt, "gloss", new Vector2(0f, size.y * 0.22f), new Vector2(size.x - 12f, size.y * 0.5f),
                GradientV, new Color(1f, 1f, 1f, 0.20f));
            gloss.rectTransform.anchorMin = new Vector2(0f, 0.5f);
            gloss.rectTransform.anchorMax = new Vector2(1f, 1f);
            gloss.rectTransform.offsetMin = new Vector2(8f, -2f);
            gloss.rectTransform.offsetMax = new Vector2(-8f, -6f);

            // Label with its own shadow for legibility on any background. A Text and an
            // Image cannot share one GameObject (only one CanvasRenderer exists), so the
            // shadow lives in its own rect-only container.
            var shadowGo = new GameObject("txtShadow");
            var shadowRt = shadowGo.AddComponent<RectTransform>();
            shadowRt.SetParent(rt, false);
            shadowRt.anchorMin = Vector2.zero;
            shadowRt.anchorMax = Vector2.one;
            shadowRt.offsetMin = new Vector2(0f, -3f);
            shadowRt.offsetMax = new Vector2(0f, -3f);
            AddText(shadowRt, label, new Color(0f, 0f, 0f, 0.55f), font, fontSize);

            var tgo = new GameObject("txt");
            var trt = tgo.AddComponent<RectTransform>();
            trt.SetParent(rt, false);
            trt.anchorMin = Vector2.zero; trt.anchorMax = Vector2.one;
            trt.offsetMin = Vector2.zero; trt.offsetMax = Vector2.zero;
            var t = tgo.AddComponent<Text>();
            t.text = label; t.font = font; t.fontSize = fontSize;
            t.color = text; t.alignment = TextAnchor.MiddleCenter;
            t.horizontalOverflow = HorizontalWrapMode.Overflow;
            t.verticalOverflow = VerticalWrapMode.Overflow;
            t.raycastTarget = false;
            t.fontStyle = FontStyle.Bold;

            var press = go.AddComponent<Press3D>();
            press.depth = 6f;

            if (onClick != null) b.onClick.AddListener(onClick);
            return b;
        }

        static void AddText(RectTransform rt, string label, Color color, Font font, int size)
        {
            var t = rt.gameObject.AddComponent<Text>();
            t.text = label; t.font = font; t.fontSize = size;
            t.color = color; t.alignment = TextAnchor.MiddleCenter;
            t.fontStyle = FontStyle.Bold;
            t.horizontalOverflow = HorizontalWrapMode.Overflow;
            t.verticalOverflow = VerticalWrapMode.Overflow;
            t.raycastTarget = false;
        }
    }

    /// <summary>Sinks a button into its shadow while the finger is on it.</summary>
    public class Press3D : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IPointerExitHandler
    {
        public float depth = 6f;

        RectTransform _rt;
        Vector2 _home;
        bool _down;

        void Awake()
        {
            _rt = (RectTransform)transform;
            _home = _rt.anchoredPosition;
        }

        void OnDisable()
        {
            if (_down) Restore();
        }

        public void OnPointerDown(PointerEventData e) { _down = true; Apply(); }
        public void OnPointerUp(PointerEventData e) { _down = false; Restore(); }
        public void OnPointerExit(PointerEventData e) { if (_down) { _down = false; Restore(); } }

        void Apply()
        {
            _rt.anchoredPosition = _home + new Vector2(0f, -depth * 0.6f);
            _rt.localScale = new Vector3(0.985f, 0.965f, 1f);
        }

        void Restore()
        {
            _rt.anchoredPosition = _home;
            _rt.localScale = Vector3.one;
        }
    }
}
