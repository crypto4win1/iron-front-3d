using System;
using System.Collections.Generic;
using System.Reflection;
using UnityEngine;
using UnityEngine.Rendering;

namespace IronFront
{
    /// <summary>
    /// Device-side rendering diagnostics.
    ///
    /// The v63/v67 APK drew the UI over a blank bright screen: the overlay canvas is
    /// composited by the engine, so it survived while the camera pass produced nothing.
    /// This component proves from logcat alone whether the 3D frame is actually there:
    ///
    ///   [IRON FRONT][GFX] pipeline=... renderer=... shaderResources=OK/MISSING
    ///   [IRON FRONT][GFX] camera=... clearFlags=... cullingMask=... position=...
    ///   [IRON FRONT][GFX] renderers=N visible=N
    ///   [IRON FRONT][GFX] RENDER CHECK colours=N (distinct) -> 3D OK / BLANK FRAME
    ///
    /// The render check renders the main camera into a small RenderTexture and counts
    /// distinct pixels: a blank/uncleared frame has one colour, a real frame has many.
    /// </summary>
    public class RenderDiag : MonoBehaviour
    {
        float _t;
        int _passes;
        bool _pipelineLogged;
        static readonly List<string> _nullShaders = new List<string>();

        void Start()
        {
            LogPipeline();
            Invoke("LogScene", 1.5f);
            Invoke("LogScene", 6f);
        }

        void LogPipeline()
        {
            if (_pipelineLogged) return;
            _pipelineLogged = true;

            var rp = GraphicsSettings.currentRenderPipeline;
            var qp = QualitySettings.renderPipeline;
            Debug.Log(string.Format(
                "[IRON FRONT][GFX] pipeline={0} | quality={1} | shaderLevel={2} | device='{3}' | api={4}",
                rp != null ? rp.GetType().Name : "BuiltIn",
                qp != null ? qp.GetType().Name : "BuiltIn",
                SystemInfo.graphicsShaderLevel,
                SystemInfo.graphicsDeviceName,
                SystemInfo.graphicsDeviceType));

            if (rp == null) return;

            try
            {
                // URP renderer data lives in a private list on the pipeline asset.
                var f = rp.GetType().GetField("m_RendererDataList", BindingFlags.Instance | BindingFlags.NonPublic);
                var list = f != null ? f.GetValue(rp) as Array : null;
                int index = 0;
                if (list != null)
                {
                    foreach (var data in list)
                    {
                        string report = DescribeRenderer(data);
                        Debug.Log("[IRON FRONT][GFX] renderer[" + index + "] " + report);
                        index++;
                    }
                }
                else
                {
                    Debug.LogWarning("[IRON FRONT][GFX] could not read the URP renderer data list.");
                }
            }
            catch (Exception e)
            {
                Debug.LogWarning("[IRON FRONT][GFX] renderer introspection failed: " + e.Message);
            }
        }

        /// <summary>
        /// Reports the resources URP needs to finish a frame. Missing shader resources
        /// mean the final blit is skipped and the screen stays blank while the UI draws.
        /// </summary>
        static string DescribeRenderer(object data)
        {
            if (data == null) return "NULL (the pipeline has no renderer)";
            var t = data.GetType();
            _nullShaders.Clear();

            object shaders = null;
            var shadersField = t.GetField("shaders", BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);
            if (shadersField != null) shaders = shadersField.GetValue(data);

            if (shaders != null)
            {
                foreach (var f in shaders.GetType().GetFields(BindingFlags.Instance | BindingFlags.Public))
                {
                    if (f.FieldType != typeof(Shader)) continue;
                    if (f.GetValue(shaders) == null) _nullShaders.Add(f.Name);
                }
            }

            object pp = null;
            var ppField = t.GetField("postProcessData", BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);
            if (ppField != null) pp = ppField.GetValue(data);

            string state = shaders == null
                ? "shaderResources=NULL -> URP CANNOT BLIT (blank frame)"
                : (_nullShaders.Count == 0
                    ? "shaderResources=OK (" + CountShaderFields(shaders) + " shaders)"
                    : "shaderResources=MISSING " + _nullShaders.Count + ": " + string.Join(",", _nullShaders.ToArray()));

            return t.Name + " | " + state + " | postProcessData=" + (pp != null ? "ok" : "NULL");
        }

        static int CountShaderFields(object shaders)
        {
            int n = 0;
            foreach (var f in shaders.GetType().GetFields(BindingFlags.Instance | BindingFlags.Public))
                if (f.FieldType == typeof(Shader)) n++;
            return n;
        }

        void LogScene()
        {
            var cam = Camera.main;
            int renderers = 0, visible = 0;
            var all = UnityEngine.Object.FindObjectsOfType<Renderer>();
            for (int i = 0; i < all.Length; i++)
            {
                var r = all[i];
                if (r == null || !r.enabled || !r.gameObject.activeInHierarchy) continue;
                renderers++;
                if (cam == null) continue;
                var planes = GeometryUtility.CalculateFrustumPlanes(cam);
                if (GeometryUtility.TestPlanesAABB(planes, r.bounds)) visible++;
            }

            Debug.Log(string.Format(
                "[IRON FRONT][GFX] renderers={0} visible={1} | camera={2} | clearFlags={3} | bg={4} | culling=0x{5:X} | pos={6} | fov={7}",
                renderers, visible,
                cam != null ? cam.name : "NONE",
                cam != null ? cam.clearFlags.ToString() : "-",
                cam != null ? cam.backgroundColor.ToString() : "-",
                cam != null ? cam.cullingMask : 0,
                cam != null ? cam.transform.position.ToString("F1") : "-",
                cam != null ? cam.fieldOfView : 0f));

            if (cam == null)
            {
                Debug.LogError("[IRON FRONT][GFX] no camera in the scene: nothing can be drawn.");
                return;
            }
            if (renderers == 0 || visible == 0)
            {
                Debug.LogError("[IRON FRONT][GFX] no renderer inside the camera frustum (world missing or camera misplaced).");
            }

            RenderCheck(cam);
        }

        /// <summary>
        /// Renders the camera once into a tiny RenderTexture and counts distinct colours:
        /// that is a real proof that the camera pass produced pixels, not a guess.
        /// </summary>
        void RenderCheck(Camera cam)
        {
            if (cam == null) return;
            RenderTexture rt = null;
            RenderTexture previous = cam.targetTexture;
            try
            {
                rt = RenderTexture.GetTemporary(64, 64, 24, RenderTextureFormat.ARGB32);
                cam.targetTexture = rt;
                cam.Render();

                var prev = RenderTexture.active;
                RenderTexture.active = rt;
                var tex = new Texture2D(64, 64, TextureFormat.RGB24, false);
                tex.ReadPixels(new Rect(0, 0, 64, 64), 0, 0);
                tex.Apply(false);

                var pixels = tex.GetPixels32();
                var seen = new HashSet<int>();
                for (int i = 0; i < pixels.Length; i++)
                {
                    var p = pixels[i];
                    seen.Add((p.r << 16) | (p.g << 8) | p.b);
                }

                UnityEngine.Object.Destroy(tex);
                RenderTexture.active = prev;

                Debug.Log(string.Format(
                    "[IRON FRONT][GFX] RENDER CHECK colours={0} -> {1}",
                    seen.Count, seen.Count > 3 ? "3D OK" : "BLANK FRAME (camera drew nothing)"));
            }
            catch (Exception e)
            {
                Debug.LogWarning("[IRON FRONT][GFX] render check failed: " + e.Message);
            }
            finally
            {
                cam.targetTexture = previous;
                if (rt != null) RenderTexture.ReleaseTemporary(rt);
            }
        }

        void Update()
        {
            _t += Time.unscaledDeltaTime;
            if (_passes == 0 && _t > 12f)
            {
                _passes = 1;
                LogScene();
            }
        }
    }
}
