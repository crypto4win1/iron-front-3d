using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;

namespace IronFront
{
    /// <summary>
    /// On-screen mobile controls built at runtime with uGUI: a virtual joystick,
    /// a look pad, and a cluster of hold/toggle action buttons. Also exposes
    /// momentary flags consumed by gameplay scripts.
    /// </summary>
    public class MobileInput : MonoBehaviour
    {
        public static MobileInput I;

        public Vector2 Move { get; private set; }
        public bool FireHeld, AimHeld, SprintHeld;
        public bool ZoomActive;

        public bool JumpPressed, CrouchPressed, PronePressed, InteractPressed, ReloadPressed, SwapPressed, GrenadePressed, VehiclePressed;

        Vector2 _look;
        bool _enabled;
        GameObject _controls;
        VirtualJoystick _joy;
        Font _font;

        void Awake()
        {
            I = this;
            BuildUI();
            Enable(false);
        }

        void Update()
        {
            Move = _enabled && _joy != null ? _joy.Value : Vector2.zero;
        }

        public void AddLook(Vector2 d) { if (_enabled) _look += d * 0.12f; }
        public Vector2 ConsumeLook() { var l = _look; _look = Vector2.zero; return l; }
        public void ConsumeJump() { JumpPressed = false; }
        public void ConsumeCrouch() { CrouchPressed = false; }
        public void ConsumeProne() { PronePressed = false; }
        public void ConsumeInteract() { InteractPressed = false; }
        public void ConsumeReload() { ReloadPressed = false; }
        public void ConsumeSwap() { SwapPressed = false; }
        public void ConsumeGrenade() { GrenadePressed = false; }
        public void ConsumeVehicle() { VehiclePressed = false; }

        public void Enable(bool on)
        {
            _enabled = on;
            FireHeld = AimHeld = SprintHeld = false;
            JumpPressed = CrouchPressed = PronePressed = InteractPressed = false;
            ReloadPressed = SwapPressed = GrenadePressed = VehiclePressed = false;
            if (!on) Move = Vector2.zero;
            if (_controls != null) _controls.SetActive(on);
        }

        Font F()
        {
            if (_font == null) _font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            return _font;
        }

        RectTransform Rt(Transform parent, string name, Vector2 aMin, Vector2 aMax, Vector2 pivot, Vector2 pos, Vector2 size)
        {
            var go = new GameObject(name);
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = aMin; rt.anchorMax = aMax; rt.pivot = pivot;
            rt.anchoredPosition = pos; rt.sizeDelta = size;
            return rt;
        }

        Image Img(RectTransform rt, Color c)
        {
            var im = rt.gameObject.AddComponent<Image>();
            im.color = c;
            return im;
        }

        void Label(RectTransform parent, string s, float size, Color col)
        {
            var rt = Rt(parent, "txt", Vector2.zero, Vector2.one, new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
            var t = rt.gameObject.AddComponent<Text>();
            t.text = s; t.font = F(); t.fontSize = Mathf.RoundToInt(size);
            t.color = col; t.alignment = TextAnchor.MiddleCenter; t.raycastTarget = false;
        }

        HoldButton Btn(string name, string label, Vector2 anchor, Vector2 pos, Vector2 size, Color col, out Button button)
        {
            // Round 3D button: shadow, darker lip, face, gloss and a press animation, so
            // the controls read as physical keys instead of flat squares.
            var sh = Rt(_controls.transform, name + "_sh", anchor, anchor, new Vector2(0.5f, 0.5f),
                        pos + new Vector2(0f, -8f), size + new Vector2(10f, 10f));
            var shIm = Img(sh, new Color(0f, 0f, 0f, 0.35f));
            shIm.sprite = UIKit.Circle;
            shIm.raycastTarget = false;

            var lip = Rt(_controls.transform, name + "_lip", anchor, anchor, new Vector2(0.5f, 0.5f),
                         pos + new Vector2(0f, -5f), size);
            var lipIm = Img(lip, UIKit.Darken(col, 0.5f));
            lipIm.sprite = UIKit.Circle;
            lipIm.raycastTarget = false;

            var rt = Rt(_controls.transform, name, anchor, anchor, new Vector2(0.5f, 0.5f), pos, size);
            var im = Img(rt, col);
            im.sprite = UIKit.Circle;
            im.type = Image.Type.Simple;

            button = rt.gameObject.AddComponent<Button>();
            button.targetGraphic = im;

            var gloss = Rt(rt, "gloss", new Vector2(0f, 0.62f), new Vector2(1f, 1f),
                           new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
            var glossIm = Img(gloss, new Color(1f, 1f, 1f, 0.16f));
            glossIm.sprite = UIKit.Circle;
            glossIm.raycastTarget = false;
            glossIm.rectTransform.offsetMin = new Vector2(6f, 2f);
            glossIm.rectTransform.offsetMax = new Vector2(-6f, -6f);

            Label(rt, label, Mathf.Min(size.x, size.y) * 0.30f, Color.white);
            var press = rt.gameObject.AddComponent<Press3D>();
            press.depth = 4f;
            return rt.gameObject.AddComponent<HoldButton>();
        }

        void BuildUI()
        {
            _controls = new GameObject("MobileControls");
            _controls.transform.SetParent(transform, false);
            var canvas = _controls.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            canvas.sortingOrder = 20;
            var scaler = _controls.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.referenceResolution = new Vector2(1920f, 1080f);
            scaler.matchWidthOrHeight = 0.5f;
            _controls.AddComponent<GraphicRaycaster>();

            // One shared, persistent EventSystem for every runtime canvas (menu + controls).
            UIManager.EnsureEventSystem(transform);

            // Joystick (bottom-left)
            var joyRt = Rt(_controls.transform, "Joystick", Vector2.zero, Vector2.zero, new Vector2(0.5f, 0.5f), new Vector2(240f, 240f), new Vector2(250f, 250f));
            Img(joyRt, new Color(0.04f, 0.07f, 0.11f, 0.42f));
            var knobRt = Rt(joyRt, "Knob", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), Vector2.zero, new Vector2(110f, 110f));
            Img(knobRt, new Color(0.90f, 0.94f, 1f, 0.62f));
            _joy = joyRt.gameObject.AddComponent<VirtualJoystick>();
            _joy.knob = knobRt;
            _joy.radius = 95f;

            // Look pad (right side, behind buttons)
            var lookRt = Rt(_controls.transform, "LookPad", new Vector2(0.45f, 0.05f), Vector2.one, new Vector2(0.5f, 0.5f), Vector2.zero, Vector2.zero);
            Img(lookRt, new Color(0f, 0f, 0f, 0f));
            var look = lookRt.gameObject.AddComponent<LookPad>();
            look.OnLook = AddLook;

            var gold = GameConfig.Gold;
            var red = GameConfig.Red;
            var blue = GameConfig.Blue;

            // Fire (hold)
            var fire = Btn("Fire", "FIRE", new Vector2(1f, 0f), new Vector2(-150f, 170f), new Vector2(160f, 160f), red, out _);
            fire.OnDown = () => FireHeld = true;
            fire.OnUp = () => FireHeld = false;

            // Aim (hold)
            var aim = Btn("Aim", "AIM", new Vector2(1f, 0f), new Vector2(-320f, 150f), new Vector2(115f, 115f), gold, out _);
            aim.OnDown = () => AimHeld = true;
            aim.OnUp = () => AimHeld = false;

            // Zoom (toggle)
            var zoom = Btn("Zoom", "ZOOM", new Vector2(1f, 0f), new Vector2(-320f, 290f), new Vector2(95f, 95f), blue, out _);
            zoom.gameObject.GetComponent<Button>().onClick.AddListener(() => ZoomActive = !ZoomActive);

            // Jump
            var jump = Btn("Jump", "JUMP", new Vector2(1f, 0f), new Vector2(-150f, 350f), new Vector2(105f, 105f), blue, out _);
            jump.OnDown = () => JumpPressed = true;

            // Reload / Swap
            var reload = Btn("Reload", "R", new Vector2(1f, 0f), new Vector2(-440f, 150f), new Vector2(95f, 95f), blue, out _);
            reload.OnDown = () => ReloadPressed = true;
            var swap = Btn("Swap", "SWAP", new Vector2(1f, 0f), new Vector2(-440f, 270f), new Vector2(95f, 95f), blue, out _);
            swap.OnDown = () => SwapPressed = true;

            // Interact
            var inter = Btn("Interact", "USE", new Vector2(1f, 0f), new Vector2(-440f, 30f), new Vector2(100f, 80f), gold, out _);
            inter.OnDown = () => InteractPressed = true;

            // Crouch / Prone
            var crouch = Btn("Crouch", "CRCH", new Vector2(1f, 0f), new Vector2(-550f, 285f), new Vector2(85f, 85f), blue, out _);
            crouch.OnDown = () => CrouchPressed = true;
            var prone = Btn("Prone", "PRNE", new Vector2(1f, 0f), new Vector2(-550f, 185f), new Vector2(85f, 85f), blue, out _);
            prone.OnDown = () => PronePressed = true;

            // Grenade
            var gren = Btn("Grenade", "BOMB", new Vector2(1f, 0f), new Vector2(-550f, 85f), new Vector2(85f, 85f), red, out _);
            gren.OnDown = () => GrenadePressed = true;

            // Vehicle enter/exit (RIDE)
            var ride = Btn("Vehicle", "RIDE", new Vector2(1f, 0f), new Vector2(-660f, 170f), new Vector2(110f, 110f), new Color(0.35f, 0.35f, 0.45f), out _);
            ride.OnDown = () => VehiclePressed = true;

            // Sprint (hold, near joystick)
            var sprint = Btn("Sprint", "RUN", Vector2.zero, new Vector2(440f, 110f), new Vector2(95f, 95f), new Color(0.2f, 0.55f, 0.3f), out _);
            sprint.OnDown = () => SprintHeld = true;
            sprint.OnUp = () => SprintHeld = false;
        }
    }

    /// <summary>Press/release hooks used for hold buttons.</summary>
    public class HoldButton : MonoBehaviour, IPointerDownHandler, IPointerUpHandler
    {
        public System.Action OnDown, OnUp;
        public void OnPointerDown(PointerEventData e) { OnDown?.Invoke(); }
        public void OnPointerUp(PointerEventData e) { OnUp?.Invoke(); }
    }

    /// <summary>Drag joystick returning a clamped [-1,1] vector.</summary>
    public class VirtualJoystick : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
    {
        public RectTransform knob;
        public float radius = 95f;
        public Vector2 Value { get; private set; }

        public void OnPointerDown(PointerEventData e) { OnDrag(e); }

        public void OnDrag(PointerEventData e)
        {
            var rt = (RectTransform)transform;
            if (RectTransformUtility.ScreenPointToLocalPointInRectangle(rt, e.position, e.pressEventCamera, out var lp))
            {
                Vector2 v = Vector2.ClampMagnitude(lp / radius, 1f);
                Value = v;
                if (knob != null) knob.anchoredPosition = v * radius;
            }
        }

        public void OnPointerUp(PointerEventData e)
        {
            Value = Vector2.zero;
            if (knob != null) knob.anchoredPosition = Vector2.zero;
        }
    }

    /// <summary>Reports drag deltas for camera look.</summary>
    public class LookPad : MonoBehaviour, IDragHandler
    {
        public System.Action<Vector2> OnLook;
        public void OnDrag(PointerEventData e) { OnLook?.Invoke(e.delta); }
    }
}
