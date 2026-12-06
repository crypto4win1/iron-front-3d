using UnityEngine;
using UnityEngine.Rendering;

namespace IronFront
{
    /// <summary>
    /// Pins the game to Unity's built-in render pipeline before the first scene loads.
    ///
    /// Why this exists (v71): v70 only cleared GraphicsSettings.m_CustomRenderPipeline, but
    /// every quality level in QualitySettings.asset still carried the URP asset as its
    /// per-level override. The quality override wins over the GraphicsSettings default, so the
    /// device kept reporting pipeline=UniversalRenderPipelineAsset, kept drawing no frame at all
    /// (the GRAPHICS REPORT sampled one black colour over 10758 live renderers, even after the
    /// guard forced a solid sky colour) while UI and audio worked perfectly.
    ///
    /// Clearing the per-level override in the asset is the real fix; this runtime pass is the
    /// belt to that suspenders, because it cannot be undone by a serialized override and it
    /// survives a project upgrade that re-links URP. Built-in has no Blit/Resolve step, which is
    /// the stage that silently produced nothing on Mali-G76/GLES3.
    /// </summary>
    public static class BuiltInPipeline
    {
        public static bool Forced { get; private set; }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        static void AutoForce()
        {
            Force();
        }

        /// <summary>Clears every pipeline slot (quality levels + GraphicsSettings default), in place.</summary>
        public static void Force()
        {
            try
            {
                string before = Describe();

                // QualitySettings.renderPipeline applies to the *current* level, so walk them all.
                int current = QualitySettings.GetQualityLevel();
                int levels = QualitySettings.names != null ? QualitySettings.names.Length : 0;
                for (int i = 0; i < levels; i++)
                {
                    QualitySettings.SetQualityLevel(i, false);
                    QualitySettings.renderPipeline = null;
                }
                QualitySettings.SetQualityLevel(current, false);

                GraphicsSettings.defaultRenderPipeline = null;
                GraphicsSettings.useScriptableRenderPipelineBatching = false;
                Forced = true;

                Debug.Log("[IRON FRONT][GFX] pipeline forced to BuiltIn (levels=" + levels +
                          ") before=" + before + " after=" + Describe());
            }
            catch (System.Exception e)
            {
                Debug.LogWarning("[IRON FRONT][GFX] pipeline reset failed: " + e.Message);
            }
        }

        public static string Describe()
        {
            var effective = GraphicsSettings.currentRenderPipeline;
            return "effective=" + (effective != null ? effective.GetType().Name : "BuiltIn") +
                   " quality=" + (QualitySettings.renderPipeline != null
                       ? QualitySettings.renderPipeline.GetType().Name : "BuiltIn") +
                   " default=" + (GraphicsSettings.defaultRenderPipeline != null
                       ? GraphicsSettings.defaultRenderPipeline.GetType().Name : "BuiltIn");
        }
    }
}
