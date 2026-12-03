using System;
using System.IO;
using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Serializable player profile. Mirrors the original localStorage object "D".
    /// </summary>
    [Serializable]
    public class SaveData
    {
        public int version = 1;
        public string playerName = "Player";
        public int coins;
        public int xp;
        public int level = 1;
        public int stage = 1;
        public int kills;
        public int headshots;
        public int streak;
        public int selectedCharacter;
        public int selectedMap;
        public int difficulty = 1;
        public int quality = 1;          // 0 low, 1 medium, 2 high
        public int language = 0;         // 0 ar, 1 en
        public float musicVolume = 0.7f;
        public float sfxVolume = 0.8f;
        public float uiSize = 1f;
        public bool fps30;
        public bool fullscreen = true;
        public int weather = 0;          // 0 auto, 1 clear, 2 rain, 3 fog
        public int timeOfDay = 0;        // 0 day, 1 sunset, 2 night
        public string[] weapons = new string[0];
        public string[] skins = new string[0];
        public string[] characters = new string[0];
        public string[] achievements = new string[0];
        public int[] stars = new int[GameConfig.Stages];
        public int[] upgrades = new int[6]; // hp, damage, speed, stamina, reload, armor
        public string dailyRewardDate = "";
    }

    /// <summary>
    /// Robust local persistence: JSON file in persistentDataPath with PlayerPrefs fallback
    /// and corruption protection (corrupt file is renamed, not silently lost).
    /// </summary>
    public static class SaveSystem
    {
        static string PathFile => Path.Combine(Application.persistentDataPath, "ironfront_save.json");
        public static SaveData Data { get; private set; }

        public static void Load()
        {
            if (Data != null) return;
            try
            {
                if (File.Exists(PathFile))
                {
                    string json = File.ReadAllText(PathFile);
                    Data = JsonUtility.FromJson<SaveData>(json);
                }
            }
            catch (Exception e)
            {
                Debug.LogWarning("Save load failed, starting fresh: " + e.Message);
                try { File.Copy(PathFile, PathFile + ".corrupt", true); } catch { }
                Data = null;
            }

            if (Data == null)
            {
                string pp = PlayerPrefs.GetString("ironfront_save", "");
                if (!string.IsNullOrEmpty(pp))
                {
                    try { Data = JsonUtility.FromJson<SaveData>(pp); } catch { Data = null; }
                }
            }

            if (Data == null) Data = new SaveData();
            if (Data.stars == null || Data.stars.Length != GameConfig.Stages)
            {
                var s = new int[GameConfig.Stages];
                if (Data.stars != null) Array.Copy(Data.stars, s, Mathf.Min(Data.stars.Length, s.Length));
                Data.stars = s;
            }
        }

        public static void Save()
        {
            if (Data == null) return;
            try
            {
                string json = JsonUtility.ToJson(Data, true);
                File.WriteAllText(PathFile, json);
                PlayerPrefs.SetString("ironfront_save", json);
                PlayerPrefs.Save();
            }
            catch (Exception e)
            {
                Debug.LogWarning("Save write failed: " + e.Message);
            }
        }

        public static void AddCoins(int amount) { Load(); Data.coins += amount; Save(); }
        public static void AddXp(int amount) { Load(); Data.xp += amount; Save(); }
        public static void RecordKill(bool headshot) { Load(); Data.kills++; if (headshot) Data.headshots++; Save(); }
    }
}
