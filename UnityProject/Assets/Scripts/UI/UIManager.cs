using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using UnityEngine.Events;

namespace IronFront
{
    /// <summary>Builds the whole UI at runtime (menu, in-match HUD, results) with the brand palette.</summary>
    public class UIManager : MonoBehaviour
    {
        public static UIManager I;

        Canvas _canvas;
        Font _font;
        RectTransform _menu, _hud, _results, _lobby;
        Image _healthFill, _armorFill;
        Text _ammoText, _aliveText, _toast, _resultTitle, _resultBody, _status, _profile;
        // Pre-match lobby: what the player sees after choosing SOLO/DUO/SQUAD and before
        // the island loads.
        Text _lobbyModeText, _lobbyFightersText, _lobbyMapText, _lobbyCountdown;
        MatchMode _lobbyMode;
        float _lobbyCountdownValue;
        bool _lobbyOpen;
        Text _weaponText, _zoneText;
        readonly Text[] _feed = new Text[4];
        readonly List<string> _feedQueue = new List<string>();
        readonly Image[] _hitmarks = new Image[4];
        Minimap _map;
        float _hitT;
        float _toastT;
        float _esCheck;
        bool _preparing;

        void Awake()
        {
            I = this;
            Build();
        }

        Font F()
        {
            if (_font == null) _font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            return _font;
        }

        RectTransform Stretch(Transform parent, string name)
        {
            var go = new GameObject(name);
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
            rt.offsetMin = Vector2.zero; rt.offsetMax = Vector2.zero;
            return rt;
        }

        Image Panel(Transform parent, string name, Color c)
        {
            var rt = Stretch(parent, name);
            var im = rt.gameObject.AddComponent<Image>();
            im.color = c;
            im.raycastTarget = false;
            return im;
        }

        Text Txt(Transform parent, string s, int size, Color c, Vector2 pos, Vector2 sizeDelta, TextAnchor align = TextAnchor.MiddleCenter)
        {
            var go = new GameObject("txt");
            var rt = go.AddComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0.5f);
            rt.pivot = new Vector2(0.5f, 0.5f);
            rt.anchoredPosition = pos;
            rt.sizeDelta = sizeDelta;
            var t = go.AddComponent<Text>();
            t.text = s; t.font = F(); t.fontSize = size; t.color = c;
            t.alignment = align; t.horizontalOverflow = HorizontalWrapMode.Overflow;
            t.verticalOverflow = VerticalWrapMode.Overflow; t.raycastTarget = false;
            return t;
        }

        Button Btn(Transform parent, string label, Vector2 pos, Vector2 size, Color bg, UnityAction onClick, Color textColor)
        {
            // Raised 3D button: drop shadow, extruded lip, rounded face, gloss and a press
            // animation (UIKit). The click log stays so a device log always proves the tap
            // reached the button, whatever happens to the match afterwards.
            var b = UIKit.Raised(parent, label, pos, size, bg, textColor, F(),
                Mathf.RoundToInt(size.y * 0.40f), () =>
                {
                    Debug.Log("[IRON FRONT][UI] tap '" + label + "' | EventSystem=" +
                              (EventSystem.current != null ? "ok" : "MISSING") + " | state=" +
                              (GameManager.I != null ? GameManager.I.State.ToString() : "no-GameManager"));
                    if (onClick != null) onClick.Invoke();
                });
            return b;
        }

        /// <summary>
        /// Guarantees exactly one working EventSystem with a pointer module, parented to
        /// the persistent GameRoot.
        ///
        /// This is the v67 root-cause fix for "the menu renders but tapping SOLO does
        /// nothing": the EventSystem used to be created as a plain root object, so it was
        /// not part of the DontDestroyOnLoad GameRoot that owns the canvas. Any scene
        /// change could take it away from the canvas; the canvas kept drawing (it lives in
        /// GameRoot) while no pointer module existed to translate a tap into a Button
        /// click, so every button silently stopped answering. Keeping it under GameRoot,
        /// plus the self-heal in Update, makes that state impossible.
        ///
        /// Touch-only game: navigation events stay off, so the module never reads the
        /// "Submit"/"Cancel"/"Horizontal" axes (a missing axis there throws inside
        /// Process() and kills pointer input, which is what froze the v63 menu).
        /// </summary>
        public static EventSystem EnsureEventSystem(Transform owner)
        {
            var es = EventSystem.current;
            if (es == null) es = FindObjectOfType<EventSystem>();

            if (es != null)
            {
                if (es.GetComponent<BaseInputModule>() == null) es.gameObject.AddComponent<StandaloneInputModule>();
                if (!es.gameObject.activeSelf) es.gameObject.SetActive(true);
                es.sendNavigationEvents = false;
                if (owner != null && es.transform.parent != owner) es.transform.SetParent(owner, false);
                return es;
            }

            var go = new GameObject("EventSystem");
            if (owner != null) go.transform.SetParent(owner, false);
            es = go.AddComponent<EventSystem>();
            go.AddComponent<StandaloneInputModule>();
            es.sendNavigationEvents = false;
            Debug.Log("[IRON FRONT][UI] EventSystem created under '" +
                      (owner != null ? owner.name : "scene root") + "' (persistent).");
            return es;
        }

        void Build()
        {
            var go = new GameObject("UICanvas");
            go.transform.SetParent(transform, false);
            _canvas = go.AddComponent<Canvas>();
            _canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            _canvas.sortingOrder = 5;
            var cs = go.AddComponent<CanvasScaler>();
            cs.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            cs.referenceResolution = new Vector2(1920f, 1080f);
            cs.matchWidthOrHeight = 0.5f;
            go.AddComponent<GraphicRaycaster>();

            EnsureEventSystem(transform);

            BuildMenu();
            BuildLobby();
            BuildHud();
            BuildResults();
            ShowMenu();
        }

        void BuildMenu()
        {
            var p = Panel(_canvas.transform, "Menu", GameConfig.Navy);
            _menu = p.rectTransform;

            var muted = new Color(0.62f, 0.70f, 0.80f);
            var gold = GameConfig.Gold;

            // ---- left half: identity ------------------------------------------------
            var hero = Panel(_menu, "Hero", new Color(0.043f, 0.071f, 0.118f, 1f));
            hero.rectTransform.anchorMin = new Vector2(0f, 0f);
            hero.rectTransform.anchorMax = new Vector2(0.60f, 1f);
            hero.rectTransform.offsetMin = Vector2.zero;
            hero.rectTransform.offsetMax = Vector2.zero;

            // Warm light behind the title so the panel reads as depth, not a flat sheet.
            var glow = Panel(hero.rectTransform, "Glow", new Color(0.94f, 0.66f, 0.20f, 0.085f));
            glow.rectTransform.anchorMin = new Vector2(-0.35f, 0.22f);
            glow.rectTransform.anchorMax = new Vector2(1.15f, 1.25f);
            glow.rectTransform.offsetMin = Vector2.zero;
            glow.rectTransform.offsetMax = Vector2.zero;

            _profile = Txt(hero.rectTransform, "", 26, muted, new Vector2(0f, 400f), new Vector2(980f, 40f), TextAnchor.MiddleLeft);

            var title = Txt(hero.rectTransform, "IRON FRONT", 116, Color.white, new Vector2(0f, 215f), new Vector2(1000f, 150f), TextAnchor.MiddleLeft);
            title.fontStyle = FontStyle.Bold;
            var title3d = Txt(hero.rectTransform, "3D", 116, gold, new Vector2(470f, 215f), new Vector2(220f, 150f), TextAnchor.MiddleLeft);
            title3d.fontStyle = FontStyle.Bold;

            Txt(hero.rectTransform, "BATTLE ROYALE", 46, gold, new Vector2(0f, 110f), new Vector2(1000f, 60f), TextAnchor.MiddleLeft);
            Txt(hero.rectTransform, "50 FIGHTERS  ·  ONE SURVIVOR  ·  OFFLINE READY", 28, muted,
                new Vector2(0f, 40f), new Vector2(1000f, 40f), TextAnchor.MiddleLeft);

            var div = Panel(hero.rectTransform, "Divider", new Color(0.85f, 0.62f, 0.18f, 0.55f));
            div.rectTransform.anchorMin = div.rectTransform.anchorMax = new Vector2(0.5f, 0.5f);
            div.rectTransform.sizeDelta = new Vector2(620f, 3f);
            div.rectTransform.anchoredPosition = new Vector2(-70f, -20f);

            Txt(hero.rectTransform, "·  HUMANOID SOLDIERS, FULL COMBAT ANIMATION", 28, muted,
                new Vector2(0f, -80f), new Vector2(980f, 36f), TextAnchor.MiddleLeft);
            Txt(hero.rectTransform, "·  TEXTURED 3D WORLD, HOUSES, VEHICLES, LOOT", 28, muted,
                new Vector2(0f, -128f), new Vector2(980f, 36f), TextAnchor.MiddleLeft);
            Txt(hero.rectTransform, "·  TACTICAL HUD, MINIMAP, SAFE ZONE, KILL FEED", 28, muted,
                new Vector2(0f, -176f), new Vector2(980f, 36f), TextAnchor.MiddleLeft);

            // ---- right half: deploy panel ------------------------------------------
            var side = Panel(_menu, "Side", new Color(0.058f, 0.090f, 0.145f, 1f));
            side.rectTransform.anchorMin = new Vector2(0.60f, 0f);
            side.rectTransform.anchorMax = new Vector2(1f, 1f);
            side.rectTransform.offsetMin = Vector2.zero;
            side.rectTransform.offsetMax = Vector2.zero;

            // A gold hairline separates the two halves.
            var seam = Panel(_menu, "Seam", new Color(0.85f, 0.62f, 0.18f, 0.45f));
            seam.rectTransform.anchorMin = seam.rectTransform.anchorMax = new Vector2(0.60f, 0.5f);
            seam.rectTransform.sizeDelta = new Vector2(2f, 1080f);
            seam.rectTransform.anchoredPosition = Vector2.zero;

            Txt(side.rectTransform, "DEPLOY", 44, gold, new Vector2(0f, 372f), new Vector2(640f, 56f));
            Txt(side.rectTransform, "CHOOSE YOUR MODE", 24, muted, new Vector2(0f, 322f), new Vector2(640f, 36f));

            Btn(side.rectTransform, "SOLO", new Vector2(0f, 196f), new Vector2(560f, 116f), gold, () => StartMode(MatchMode.Solo), GameConfig.Navy);
            Txt(side.rectTransform, "1 VS 49  ·  LAST PLAYER STANDING", 24, muted, new Vector2(0f, 128f), new Vector2(600f, 30f));

            Btn(side.rectTransform, "DUO", new Vector2(0f, 44f), new Vector2(560f, 116f), GameConfig.Blue, () => StartMode(MatchMode.Duo), Color.white);
            Txt(side.rectTransform, "2 VS 48  ·  BOTS FILL THE LOBBY", 24, muted, new Vector2(0f, -24f), new Vector2(600f, 30f));

            Btn(side.rectTransform, "SQUAD", new Vector2(0f, -108f), new Vector2(560f, 116f), GameConfig.Blue, () => StartMode(MatchMode.Squad), Color.white);
            Txt(side.rectTransform, "4 VS 46  ·  BOTS FILL THE LOBBY", 24, muted, new Vector2(0f, -176f), new Vector2(600f, 30f));

            _status = Txt(side.rectTransform, "", 26, GameConfig.LightGold, new Vector2(0f, -256f), new Vector2(640f, 40f));
            Txt(side.rectTransform, "TAP A MODE TO DEPLOY  ·  NO INTERNET NEEDED", 22, muted,
                new Vector2(0f, -312f), new Vector2(640f, 32f));
            Txt(side.rectTransform, "v" + GameConfig.VersionCode + "  ·  " + GraphicsLine(), 20, muted,
                new Vector2(0f, -372f), new Vector2(640f, 30f));
        }

        /// <summary>Names the graphics backend on the lobby, so a device report is self-describing.</summary>
        static string GraphicsLine()
        {
            string api = SystemInfo.graphicsDeviceType.ToString();
            string pipeline = UnityEngine.Rendering.GraphicsSettings.currentRenderPipeline != null ? "URP" : "BUILT-IN";
            return pipeline + " · " + api;
        }

        void BuildHud()
        {
            _hud = Stretch(_canvas.transform, "Hud");

            _aliveText = Txt(_hud, "ALIVE: 50", 34, Color.white, new Vector2(-800f, 470f), new Vector2(400f, 50f), TextAnchor.MiddleLeft);
            _aliveText.rectTransform.anchorMin = _aliveText.rectTransform.anchorMax = new Vector2(0f, 1f);
            _aliveText.rectTransform.pivot = new Vector2(0f, 1f);
            _aliveText.rectTransform.anchoredPosition = new Vector2(40f, -24f);

            // Health bar
            var hb = Panel(_hud, "HealthBg", new Color(0f, 0f, 0f, 0.45f));
            hb.rectTransform.anchorMin = hb.rectTransform.anchorMax = new Vector2(0f, 1f);
            hb.rectTransform.pivot = new Vector2(0f, 1f);
            hb.rectTransform.anchoredPosition = new Vector2(40f, -80f);
            hb.rectTransform.sizeDelta = new Vector2(360f, 30f);

            var hf = Panel(hb.rectTransform, "HealthFill", GameConfig.Green);
            hf.rectTransform.anchorMin = Vector2.zero; hf.rectTransform.anchorMax = Vector2.one;
            hf.rectTransform.offsetMin = new Vector2(2f, 2f); hf.rectTransform.offsetMax = new Vector2(-2f, -2f);
            hf.sprite = UIKit.Round;  // a Filled Image needs a sprite, otherwise it draws nothing
            hf.type = Image.Type.Filled; hf.fillMethod = Image.FillMethod.Horizontal; hf.fillAmount = 1f;
            _healthFill = hf;

            var ab = Panel(_hud, "ArmorBg", new Color(0f, 0f, 0f, 0.45f));
            ab.rectTransform.anchorMin = ab.rectTransform.anchorMax = new Vector2(0f, 1f);
            ab.rectTransform.pivot = new Vector2(0f, 1f);
            ab.rectTransform.anchoredPosition = new Vector2(40f, -120f);
            ab.rectTransform.sizeDelta = new Vector2(360f, 22f);

            var af = Panel(ab.rectTransform, "ArmorFill", new Color(0.25f, 0.5f, 0.9f));
            af.rectTransform.anchorMin = Vector2.zero; af.rectTransform.anchorMax = Vector2.one;
            af.rectTransform.offsetMin = new Vector2(2f, 2f); af.rectTransform.offsetMax = new Vector2(-2f, -2f);
            af.sprite = UIKit.Round;
            af.type = Image.Type.Filled; af.fillMethod = Image.FillMethod.Horizontal; af.fillAmount = 0f;
            _armorFill = af;

            _ammoText = Txt(_hud, "30 / 30", 40, GameConfig.Gold, new Vector2(800f, -470f), new Vector2(300f, 60f), TextAnchor.MiddleRight);
            _ammoText.rectTransform.anchorMin = _ammoText.rectTransform.anchorMax = new Vector2(1f, 0f);
            _ammoText.rectTransform.pivot = new Vector2(1f, 0f);
            _ammoText.rectTransform.anchoredPosition = new Vector2(-40f, 28f);

            // Crosshair
            var ch = Panel(_hud, "Crosshair", new Color(1f, 1f, 1f, 0.85f));
            ch.rectTransform.sizeDelta = new Vector2(6f, 6f);
            ch.raycastTarget = false;

            _toast = Txt(_hud, "", 30, GameConfig.LightGold, new Vector2(0f, 330f), new Vector2(1200f, 60f));
            _toast.canvasRenderer.SetAlpha(0f);

            // Weapon name above the ammo counter.
            _weaponText = Txt(_hud, "", 26, new Color(0.86f, 0.91f, 0.96f),
                new Vector2(800f, -516f), new Vector2(360f, 40f), TextAnchor.MiddleRight);
            _weaponText.rectTransform.anchorMin = _weaponText.rectTransform.anchorMax = new Vector2(1f, 0f);
            _weaponText.rectTransform.pivot = new Vector2(1f, 0f);
            _weaponText.rectTransform.anchoredPosition = new Vector2(-40f, 92f);

            // Play-zone phase and countdown, top centre.
            _zoneText = Txt(_hud, "ZONE 1", 28, new Color(0.62f, 0.88f, 1f),
                new Vector2(0f, 498f), new Vector2(760f, 44f));

            // Kill feed: newest line first, under the alive counter.
            for (int i = 0; i < _feed.Length; i++)
            {
                _feed[i] = Txt(_hud, "", 24, new Color(1f, 0.86f, 0.55f),
                    new Vector2(-790f, 412f - i * 34f), new Vector2(720f, 30f), TextAnchor.MiddleLeft);
                _feed[i].rectTransform.anchorMin = _feed[i].rectTransform.anchorMax = new Vector2(0f, 1f);
                _feed[i].rectTransform.pivot = new Vector2(0f, 1f);
                _feed[i].rectTransform.anchoredPosition = new Vector2(40f, -74f - i * 34f);
            }

            // Tactical minimap, top-right.
            _map = Minimap.Create(_hud, new Vector2(-205f, -195f), 300f);

            // Hit marker: four ticks around the crosshair.
            for (int i = 0; i < 4; i++)
            {
                var hm = Panel(_hud, "Hitmark" + i, new Color(1f, 1f, 1f, 0f));
                hm.rectTransform.anchorMin = hm.rectTransform.anchorMax = new Vector2(0.5f, 0.5f);
                hm.rectTransform.sizeDelta = new Vector2(16f, 3f);
                hm.rectTransform.anchoredPosition = new Vector2(i < 2 ? -13f : 13f, i % 2 == 0 ? 13f : -13f);
                hm.rectTransform.localRotation = Quaternion.Euler(0f, 0f, i % 2 == 0 ? 45f : -45f);
                _hitmarks[i] = hm;
            }
        }

        void BuildResults()
        {
            var p = Panel(_canvas.transform, "Results", new Color(0.02f, 0.04f, 0.07f, 0.92f));
            _results = p.rectTransform;
            _resultTitle = Txt(_results, "VICTORY", 90, GameConfig.Gold, new Vector2(0f, 180f), new Vector2(1400f, 140f));
            _resultBody = Txt(_results, "", 34, Color.white, new Vector2(0f, 20f), new Vector2(1400f, 200f));
            Btn(_results, "RETURN TO MENU", new Vector2(0f, -220f), new Vector2(640f, 110f), GameConfig.Gold, BackToLobby, GameConfig.Navy);
        }

        /// <summary>
        /// SOLO/DUO/SQUAD no longer drop the player straight onto the island: they open the
        /// battle lobby, which names the mode, the squad, the map and the drop, and counts
        /// down 6 seconds (or DEPLOY NOW). Only the lobby can request the match.
        /// </summary>
        void StartMode(MatchMode mode)
        {
            Debug.Log("[IRON FRONT][UI] StartMode(" + mode + ") -> battle lobby.");
            OpenLobby(mode);
        }

        void BuildLobby()
        {
            var p = Panel(_canvas.transform, "Lobby", new Color(0.035f, 0.055f, 0.090f, 1f));
            _lobby = p.rectTransform;

            var gold = GameConfig.Gold;
            var muted = new Color(0.62f, 0.70f, 0.80f);

            // Warm glow behind the header, the same identity as the main menu.
            var glow = Panel(_lobby, "Glow", new Color(0.94f, 0.66f, 0.20f, 0.07f));
            glow.rectTransform.anchorMin = new Vector2(-0.1f, 0.60f);
            glow.rectTransform.anchorMax = new Vector2(1.1f, 1.15f);
            glow.rectTransform.offsetMin = Vector2.zero;
            glow.rectTransform.offsetMax = Vector2.zero;

            var title = Txt(_lobby, "BATTLE LOBBY", 76, gold, new Vector2(0f, 386f), new Vector2(1500f, 100f));
            title.fontStyle = FontStyle.Bold;
            Txt(_lobby, "MATCHMAKING COMPLETE  ·  50 FIGHTERS READY  ·  1 SURVIVOR", 28, muted,
                new Vector2(0f, 322f), new Vector2(1500f, 40f));

            var card = Panel(_lobby, "Card", new Color(0.058f, 0.090f, 0.145f, 1f));
            card.rectTransform.anchorMin = card.rectTransform.anchorMax = new Vector2(0.5f, 0.5f);
            card.rectTransform.sizeDelta = new Vector2(1000f, 340f);
            card.rectTransform.anchoredPosition = new Vector2(0f, 40f);

            var seam = Panel(card.rectTransform, "Seam", new Color(0.85f, 0.62f, 0.18f, 0.55f));
            seam.rectTransform.anchorMin = seam.rectTransform.anchorMax = new Vector2(0.5f, 0.5f);
            seam.rectTransform.sizeDelta = new Vector2(860f, 3f);
            seam.rectTransform.anchoredPosition = new Vector2(0f, 60f);

            _lobbyModeText = Txt(card.rectTransform, "", 52, gold, new Vector2(0f, 110f), new Vector2(900f, 64f));
            _lobbyModeText.fontStyle = FontStyle.Bold;

            _lobbyFightersText = Txt(card.rectTransform, "", 30, Color.white, new Vector2(0f, 24f), new Vector2(900f, 40f));
            _lobbyMapText = Txt(card.rectTransform, "", 26, muted, new Vector2(0f, -28f), new Vector2(900f, 36f));
            Txt(card.rectTransform, "LOADOUT  RIFLE + PISTOL   ·   DROP  PLAYER'S CHOICE   ·   OFFLINE",
                24, new Color(0.62f, 0.88f, 1f), new Vector2(0f, -90f), new Vector2(900f, 34f));

            _lobbyCountdown = Txt(_lobby, "", 40, GameConfig.LightGold,
                new Vector2(0f, -176f), new Vector2(900f, 56f));

            Btn(_lobby, "DEPLOY NOW", new Vector2(0f, -282f), new Vector2(620f, 112f), gold, LaunchLobbyMatch, GameConfig.Navy);
            Btn(_lobby, "BACK", new Vector2(0f, -392f), new Vector2(320f, 74f), GameConfig.Blue, CloseLobby, Color.white);

            Txt(_lobby, "v" + GameConfig.VersionCode + "  ·  " + GraphicsLine(), 20, muted,
                new Vector2(0f, -474f), new Vector2(900f, 30f));

            _lobby.gameObject.SetActive(false);
        }

        void OpenLobby(MatchMode mode)
        {
            if (_lobby == null) { if (GameManager.I != null) GameManager.I.RequestMatch(mode); return; }

            _lobbyMode = mode;
            _lobbyOpen = true;
            _lobbyCountdownValue = 6f;

            string modeName = mode == MatchMode.Solo ? "SOLO" : mode == MatchMode.Duo ? "DUO" : "SQUAD";
            string squad = mode == MatchMode.Solo ? "1 IN YOUR TEAM" : mode == MatchMode.Duo ? "2 IN YOUR TEAM" : "4 IN YOUR TEAM";
            if (_lobbyModeText != null) _lobbyModeText.text = modeName + "  ·  BATTLE ROYALE";
            if (_lobbyFightersText != null)
                _lobbyFightersText.text = "50 / 50 FIGHTERS  ·  " + squad + "  ·  " + GameConfig.BotCount + " BOTS";
            if (_lobbyMapText != null)
                _lobbyMapText.text = "MAP  IRON FRONT ISLAND  ·  SEED " +
                    (GameManager.I != null ? GameManager.I.WorldSeed : 1337) + "  ·  3.8 KM²  ·  7 ZONE PHASES";
            if (_lobbyCountdown != null) _lobbyCountdown.text = "DEPLOYING IN 6…";

            _lobby.gameObject.SetActive(true);
            if (_menu != null) _menu.gameObject.SetActive(false);
            if (_hud != null) _hud.gameObject.SetActive(false);
            if (_results != null) _results.gameObject.SetActive(false);
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            Debug.Log("[IRON FRONT][UI] battle lobby opened | mode=" + mode);
        }

        void LaunchLobbyMatch()
        {
            if (!_lobbyOpen) return;
            _lobbyOpen = false;

            if (_lobbyCountdown != null) _lobbyCountdown.text = "DEPLOYING…";

            if (GameManager.I == null)
            {
                Debug.LogError("[IRON FRONT][UI] deploy aborted: GameManager.I is null.");
                ShowMenu();
                return;
            }

            Debug.Log("[IRON FRONT][UI] battle lobby deploy confirmed | mode=" + _lobbyMode);
            if (_lobby != null) _lobby.gameObject.SetActive(false);
            if (_menu != null) _menu.gameObject.SetActive(true);
            if (_status != null) _status.text = "DEPLOYING TO THE ISLAND…";

            GameManager.I.RequestMatch(_lobbyMode);
        }

        void CloseLobby()
        {
            if (_lobbyCountdown != null) _lobbyCountdown.text = "";
            _lobbyOpen = false;
            ShowMenu();
        }

        void BackToLobby()
        {
            if (GameManager.I != null) GameManager.I.BackToLobby();
            else ShowMenu();
        }

        public void ShowMenu()
        {
            _preparing = false;
            _lobbyOpen = false;
            if (_lobby != null) _lobby.gameObject.SetActive(false);
            if (_status != null) _status.text = "";
            if (_menu != null) _menu.gameObject.SetActive(true);
            if (_hud != null) _hud.gameObject.SetActive(false);
            if (_results != null) _results.gameObject.SetActive(false);
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            RefreshProfile();
        }

        /// <summary>
        /// Keeps the lobby on screen while the match world is built. The battle HUD is
        /// NOT shown until the world exists, so a slow start can never look like a
        /// frozen white screen with controls on it.
        /// </summary>
        public void ShowPreparing(string message)
        {
            _preparing = true;
            _lobbyOpen = false;
            if (_lobby != null) _lobby.gameObject.SetActive(false);
            if (_menu != null) _menu.gameObject.SetActive(true);
            if (_hud != null) _hud.gameObject.SetActive(false);
            if (_results != null) _results.gameObject.SetActive(false);
            if (MobileInput.I != null) MobileInput.I.Enable(false);
            if (_status != null) _status.text = message;
        }

        /// <summary>Progress line for the preparing lobby, one word per world build stage.</summary>
        public void SetPreparingStage(string stage)
        {
            if (!_preparing || _status == null) return;
            _status.text = "PREPARING BATTLE · " + (stage ?? "").ToUpperInvariant().Replace('-', ' ');
        }

        void RefreshProfile()
        {
            if (_profile == null) return;
            SaveSystem.Load();
            var d = SaveSystem.Data;
            _profile.text = d != null
                ? d.playerName + "  ·  LEVEL " + d.level + "  ·  " + d.coins + " COINS  ·  " + d.kills + " KILLS"
                : "";
        }

        public void ShowHud()
        {
            _preparing = false;
            _lobbyOpen = false;
            if (_lobby != null) _lobby.gameObject.SetActive(false);
            if (_menu != null) _menu.gameObject.SetActive(false);
            if (_hud != null) _hud.gameObject.SetActive(true);
            if (_results != null) _results.gameObject.SetActive(false);
        }

        public void ShowResults(bool win)
        {
            if (_results != null) _results.gameObject.SetActive(true);
            if (_hud != null) _hud.gameObject.SetActive(false);
            if (_resultTitle != null) { _resultTitle.text = win ? "VICTORY" : "DEFEAT"; _resultTitle.color = win ? GameConfig.Gold : GameConfig.Red; }
            if (_resultBody != null) _resultBody.text = win
                ? "Winner winner. +200 coins, +120 XP. Survived " + Mathf.RoundToInt(GameManager.I != null ? GameManager.I.MatchTime : 0f) + "s."
                : "You were eliminated. Try again.";
        }

        public void SetHealth(int hp, int armor)
        {
            if (_healthFill != null) _healthFill.fillAmount = Mathf.Clamp01(hp / 100f);
            if (_armorFill != null) _armorFill.fillAmount = Mathf.Clamp01(armor / 100f);
        }

        public void SetAmmo(int cur, int mag)
        {
            if (_ammoText != null) _ammoText.text = cur + " / " + mag;
        }

        public void RefreshAlive(int alive)
        {
            if (_aliveText != null) _aliveText.text = "ALIVE: " + alive;
        }

        public void SetWeapon(string weapon)
        {
            if (_weaponText != null) _weaponText.text = weapon;
        }

        public void SetZone(int phase, float secondsRemaining)
        {
            if (_zoneText == null) return;
            int s = Mathf.Max(0, Mathf.CeilToInt(secondsRemaining));
            _zoneText.text = "ZONE " + phase + "  ·  " + (s / 60).ToString("00") + ":" + (s % 60).ToString("00");
        }

        public void SetZoneRing(Vector3 center, float radius)
        {
            if (_map != null) _map.SetZone(center, radius);
        }

        public void KillFeed(string line)
        {
            if (string.IsNullOrEmpty(line)) return;
            _feedQueue.Insert(0, line);
            while (_feedQueue.Count > _feed.Length) _feedQueue.RemoveAt(_feedQueue.Count - 1);
            for (int i = 0; i < _feed.Length; i++)
                if (_feed[i] != null) _feed[i].text = i < _feedQueue.Count ? _feedQueue[i] : "";
        }

        public void Hitmark() { _hitT = 0.22f; }

        public void Toast(string msg)
        {
            if (_toast == null) return;
            _toast.text = msg;
            _toastT = 2.5f;
            _toast.canvasRenderer.SetAlpha(1f);
        }

        void Update()
        {
            // The battle lobby counts down with unscaled time, so a pause or a slow frame
            // can never hold the player on it.
            if (_lobbyOpen)
            {
                _lobbyCountdownValue -= Time.unscaledDeltaTime;
                int seconds = Mathf.Max(0, Mathf.CeilToInt(_lobbyCountdownValue));
                if (_lobbyCountdown != null)
                    _lobbyCountdown.text = seconds > 0 ? "DEPLOYING IN " + seconds + "…" : "DEPLOYING NOW";
                if (_lobbyCountdownValue <= 0f) LaunchLobbyMatch();
            }

            // Self-heal: the canvas can only answer a tap while an EventSystem exists.
            _esCheck += Time.unscaledDeltaTime;
            if (_esCheck >= 2f)
            {
                _esCheck = 0f;
                if (EventSystem.current == null)
                {
                    Debug.LogWarning("[IRON FRONT][UI] EventSystem is missing at runtime; recreating it.");
                    EnsureEventSystem(transform);
                }
            }

            if (_hitT > 0f)
            {
                _hitT -= Time.deltaTime;
                float a = Mathf.Clamp01(_hitT / 0.22f);
                for (int i = 0; i < _hitmarks.Length; i++)
                    if (_hitmarks[i] != null) _hitmarks[i].color = new Color(1f, 1f, 1f, a);
            }

            if (_toastT > 0f && _toast != null)
            {
                _toastT -= Time.deltaTime;
                float a = Mathf.Clamp01(_toastT / 0.6f);
                _toast.canvasRenderer.SetAlpha(a);
            }
        }
    }
}
