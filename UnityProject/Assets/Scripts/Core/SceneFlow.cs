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
            Debug.Log("[IRON FRONT][FLOW] Loading screen start | next='" + NextScene +
                      "' | canLoad=" + Application.CanStreamedLevelBeLoaded(NextScene) +
                      " | scenes=" + GameManager.BuildSceneList());

            float t = 0f;
            while (t < MinSeconds)
            {
                t += Time.unscaledDeltaTime;
                yield return null;
            }

            if (!Application.CanStreamedLevelBeLoaded(NextScene))
            {
                Debug.LogError("[IRON FRONT][FLOW] Loading screen: '" + NextScene + "' is not in this build. Available: " +
                               GameManager.BuildSceneList());
                yield break;
            }

            Debug.Log("[IRON FRONT][FLOW] Loading screen -> LoadScene('" + NextScene + "')");
            SceneManager.LoadScene(NextScene);
        }
    }
}
