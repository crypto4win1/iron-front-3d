using System.Collections.Generic;
using System.Text;
using UnityEngine;
using UnityEngine.UI;

namespace IronFront
{
    /// <summary>
    /// Last line of defence for the 3D frame on a phone.
    ///
    /// Device reports kept showing the same thing: the overlay UI and the audio work,
    /// the camera pass produces nothing, so the player sees the battle HUD over a bright
    /// empty surface. Instead of hoping a build setting fixed it, this component proves
    /// whether the camera really drew pixels and then repairs the frame step by step:
    ///
    ///   step 1  solid sky colour, fog off, MSAA off   (pipeline/skybox trouble)
    ///   step 2  camera lifted above the player        (camera stuck inside geometry)
    ///   step 3  every material rebuilt as Unlit/Color (lighting/material trouble)
    ///   finale  an on-screen report the player can photograph
    ///
    /// Every step is logged as [IRON FRONT][GFX] so the next device log names the exact
    /// state instead of guessing. A healthy frame costs one 40x40 render every 20 s.
    /// </summary>
    public class RenderGuard : MonoBehaviour
    {
        // Distinct colours counted in one camera frame. A real frame (sky gradient,
        // ground, props) always has many; a cleared/blank one has one or two.
        const int BlankColours = 5;

        int _stage;
        float _t;
        float _nextCheck = 3f;
        bool _done;
        bool _reportedOk;

        Canvas _reportCanvas;
        Text _report;
        readonly List<string> _history = new List<string>();

        void Update()
        {
            if (GameManager.I == null || GameManager.I.State != MatchState.Playing) return;

            // v72: only judge the frame once the world actually exists. The world build takes
            // several frames, and an early sample sees nothing but sky - the guard used to
            // "repair" a healthy frame mid-build (unlit materials, lifted camera), which is
            // its own way of wrecking a good scene.
            if (GameManager.I.WorldRoot == null || GameManager.I.Player == null) return;

            _t += Time.unscaledDeltaTime;
            if (_t < _nextCheck) return;
            _t = 0f;

            var cam = Camera.main;
            if (cam == null) return;

            int colours;
            Color avg;
            Sample(cam, out colours, out avg);
            string line = "colours=" + colours + " avg=" + avg.ToString("F2") + " stage=" + _stage;
            Log(line);

            // A frame that is "too white" is just as broken as a blank one: white
            // primitives on a blue sky still produce many distinct colours, so the old
            // colours-only test falsely declared "3D OK". Treat a bright average as a
            // broken frame so the repair chain (and the on-screen report) runs.
            bool tooBright = (avg.r + avg.g + avg.b) > 2.1f;
            if (colours > BlankColours && !tooBright)
            {
                if (!_reportedOk)
                {
                    _reportedOk = true;
                    _done = true;
                    Debug.Log("[IRON FRONT][GFX] camera frame is real (" + colours + " colours) - 3D OK");
                }
                _nextCheck = 20f; // keep a cheap heartbeat, never repair a healthy frame
                return;
            }

            switch (_stage)
            {
                case 0:
                    RepairSkyAndPipeline(cam);
                    _nextCheck = 1.5f;
                    break;
                case 1:
                    RepairCameraPlacement(cam);
                    _nextCheck = 1.5f;
                    break;
                case 2:
                    RepairMaterials();
                    _nextCheck = 1.5f;
                    break;
                default:
                    if (!_done)
                    {
                        _done = true;
                        ShowReport(colours, avg);
                    }
                    _nextCheck = 30f;
                    break;
            }
            _stage++;
        }

        /// <summary>Renders the camera into a tiny texture and counts its distinct colours.</summary>
        static void Sample(Camera cam, out int colours, out Color average)
        {
            colours = 0;
            average = Color.black;
            RenderTexture rt = null;
            var previous = cam.targetTexture;
            try
            {
                rt = RenderTexture.GetTemporary(40, 40, 24, RenderTextureFormat.ARGB32);
                cam.targetTexture = rt;
                cam.Render();

                var prev = RenderTexture.active;
                RenderTexture.active = rt;
                var tex = new Texture2D(40, 40, TextureFormat.RGB24, false);
                tex.ReadPixels(new Rect(0, 0, 40, 40), 0, 0);
                tex.Apply(false);

                var px = tex.GetPixels32();
                var seen = new HashSet<int>();
                float r = 0f, g = 0f, b = 0f;
                for (int i = 0; i < px.Length; i++)
                {
                    var p = px[i];
                    // Quantise slightly so GPU dithering does not fake a detailed frame.
                    seen.Add(((p.r >> 3) << 10) | ((p.g >> 3) << 5) | (p.b >> 3));
                    r += p.r / 255f; g += p.g / 255f; b += p.b / 255f;
                }
                float n = Mathf.Max(1, px.Length);
                average = new Color(r / n, g / n, b / n, 1f);
                colours = seen.Count;

                Object.Destroy(tex);
                RenderTexture.active = prev;
            }
            catch (System.Exception e)
            {
                Debug.LogWarning("[IRON FRONT][GFX] frame sample failed: " + e.Message);
            }
            finally
            {
                cam.targetTexture = previous;
                if (rt != null) RenderTexture.ReleaseTemporary(rt);
            }
        }

        /// <summary>Step 1: a real sky colour, no fog, no MSAA - removes the whole skybox class of blank frames.</summary>
        void RepairSkyAndPipeline(Camera cam)
        {
            // The quality-level pipeline override can survive a serialized edit; clear every
            // slot again here so this step really lands on the built-in pipeline.
            BuiltInPipeline.Force();
            RenderSettings.skybox = null;
            RenderSettings.fog = false;
            QualitySettings.antiAliasing = 0;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = new Color(0.32f, 0.55f, 0.86f, 1f);
            cam.cullingMask = ~0;
            cam.enabled = true;
            cam.allowHDR = false;
            Log("repair 1: solid sky, fog off, MSAA off, clear=" + cam.clearFlags);
        }

        /// <summary>Step 2: a third-person camera can end up inside a wall; look at the world from above instead.</summary>
        void RepairCameraPlacement(Camera cam)
        {
            var player = GameManager.I != null ? GameManager.I.Player : null;
            if (player == null)
            {
                Log("repair 2: no player transform to frame");
                return;
            }

            // The rig is doing its job when the camera sits behind the player; only take it
            // over when the camera really is somewhere else (inside geometry, at the origin).
            Vector3 p = player.transform.position;
            if (Vector3.Distance(cam.transform.position, p) < 30f)
            {
                Log("repair 2 skipped: camera is " + Vector3.Distance(cam.transform.position, p).ToString("F1") +
                    " m from the player, placement is fine");
                return;
            }

            var rig = cam.GetComponent<PlayerCamera>();
            if (rig != null) rig.enabled = false;

            cam.transform.position = p + new Vector3(0f, 42f, -26f);
            cam.transform.rotation = Quaternion.LookRotation((p + Vector3.up * 2f) - cam.transform.position);
            Log("repair 2: camera lifted above the player | player=" + p.ToString("F1"));
        }

        /// <summary>Step 3: rebuild every visible material with the unlit shader, which cannot be affected by lights, probes or the pipeline.</summary>
        void RepairMaterials()
        {
            var shader = Shader.Find("Unlit/Color");
            if (shader == null) shader = Shader.Find("Sprites/Default");
            if (shader == null) shader = Shader.Find("Universal Render Pipeline/Unlit");
            if (shader == null)
            {
                Log("repair 3: no unlit shader available");
                return;
            }

            int swapped = 0;
            var renderers = Object.FindObjectsOfType<Renderer>();
            for (int i = 0; i < renderers.Length; i++)
            {
                var r = renderers[i];
                if (r == null) continue;
                var mats = r.materials;
                for (int m = 0; m < mats.Length; m++)
                {
                    var old = mats[m];
                    if (old == null) continue;
                    Color c = Color.gray;
                    if (old.HasProperty("_BaseColor")) c = old.GetColor("_BaseColor");
                    else if (old.HasProperty("_Color")) c = old.GetColor("_Color");
                    if (c.r + c.g + c.b < 0.06f) c = new Color(0.55f, 0.55f, 0.55f, 1f); // never swap to near-black
                    var fresh = new Material(shader) { color = c };
                    mats[m] = fresh;
                    swapped++;
                }
                r.materials = mats;
            }
            Log("repair 3: " + swapped + " materials switched to " + shader.name + " on " + renderers.Length + " renderers");
        }

        /// <summary>Final fallback: put the numbers on screen so one screenshot explains the device.</summary>
        void ShowReport(int colours, Color avg)
        {
            if (_reportCanvas == null)
            {
                var go = new GameObject("GfxReport");
                go.transform.SetParent(transform, false);
                _reportCanvas = go.AddComponent<Canvas>();
                _reportCanvas.renderMode = RenderMode.ScreenSpaceOverlay;
                _reportCanvas.sortingOrder = 90;
                var scaler = go.AddComponent<CanvasScaler>();
                scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
                scaler.referenceResolution = new Vector2(1920f, 1080f);

                var bg = new GameObject("bg").AddComponent<Image>();
                bg.transform.SetParent(go.transform, false);
                bg.color = new Color(0f, 0f, 0f, 0.72f);
                var brt = bg.rectTransform;
                brt.anchorMin = brt.anchorMax = new Vector2(0f, 1f);
                brt.pivot = new Vector2(0f, 1f);
                brt.sizeDelta = new Vector2(1080f, 300f);
                brt.anchoredPosition = new Vector2(24f, -24f);

                var tgo = new GameObject("txt");
                var trt = tgo.AddComponent<RectTransform>();
                trt.SetParent(bg.transform, false);
                trt.anchorMin = Vector2.zero; trt.anchorMax = Vector2.one;
                trt.offsetMin = new Vector2(18f, 14f); trt.offsetMax = new Vector2(-18f, -14f);
                _report = tgo.AddComponent<Text>();
                _report.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
                _report.fontSize = 22;
                _report.color = Color.white;
                _report.alignment = TextAnchor.UpperLeft;
                _report.horizontalOverflow = HorizontalWrapMode.Wrap;
            }

            var cam = Camera.main;
            var sb = new StringBuilder();
            sb.AppendLine("GRAPHICS REPORT - v" + GameConfig.VersionCode);
            sb.AppendLine("frame colours=" + colours + "  avg=" + avg.ToString("F2"));
            sb.AppendLine("api=" + SystemInfo.graphicsDeviceType + "  gpu=" + SystemInfo.graphicsDeviceName);
            sb.AppendLine("pipeline=" + (UnityEngine.Rendering.GraphicsSettings.currentRenderPipeline != null
                ? UnityEngine.Rendering.GraphicsSettings.currentRenderPipeline.GetType().Name : "BuiltIn"));
            sb.AppendLine("pipelines=" + BuiltInPipeline.Describe());
            sb.AppendLine("screen=" + Screen.width + "x" + Screen.height + "  msaa=" + QualitySettings.antiAliasing +
                          "  cam=" + (cam != null && cam.enabled ? "on" : "off"));
            sb.AppendLine("camera=" + (cam != null ? cam.transform.position.ToString("F1") : "none") +
                          "  fov=" + (cam != null ? cam.fieldOfView.ToString("F0") : "-"));
            sb.AppendLine("lit shader=" + (Prim.Lit != null ? Prim.Lit.name : "NONE"));
            sb.AppendLine("renderers=" + Object.FindObjectsOfType<Renderer>().Length +
                          "  scene=" + UnityEngine.SceneManagement.SceneManager.GetActiveScene().name);
            for (int i = 0; i < _history.Count && i < 4; i++) sb.AppendLine(_history[_history.Count - 1 - i]);
            sb.AppendLine("send this screen to support - it names the exact failure.");
            _report.text = sb.ToString();
            Log("report shown on screen");
        }

        static void Log(string message)
        {
            Debug.Log("[IRON FRONT][GFX] " + message);
        }
    }
}
