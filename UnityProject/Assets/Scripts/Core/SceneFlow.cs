using System.Collections;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace IronFront
{
    /// <summary>Played by Assets/Scenes/Loading.unity: waits, then opens the lobby.</summary>
    public class LoadingScreen : MonoBehaviour
    {
        public string NextScene = "MainMenu";
        public float MinSeconds = 1.2f;

        IEnumerator Start()
        {
            Application.targetFrameRate = 60;
            Screen.orientation = ScreenOrientation.LandscapeLeft;
            float t = 0f;
            while (t < MinSeconds)
            {
                t += Time.unscaledDeltaTime;
                yield return null;
            }
            if (Application.CanStreamedLevelBeLoaded(NextScene)) SceneManager.LoadScene(NextScene);
            else Debug.LogWarning("[IRON FRONT] Scene not in build settings: " + NextScene);
        }
    }
}
