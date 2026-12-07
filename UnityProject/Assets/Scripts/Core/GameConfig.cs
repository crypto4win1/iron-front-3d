using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Central, immutable game configuration mirroring the original v61 build.
    /// All gameplay systems read their tunables from here so balance stays in one place.
    /// </summary>
    public static class GameConfig
    {
        public const string ProductName = "IRON FRONT 3D";
        public const string PackageId = "com.ironfront.game";
        public const int VersionCode = 73;
        public const string VersionName = "73.0";

        // Match
        public const int TotalFighters = 50;
        public const int BotCount = 49;

        // Map (meters)
        public const float MinX = -1200f;
        public const float MaxX = 1200f;
        public const float MinZ = -1200f;
        public const float MaxZ = 800f;
        public const float MapWidth = MaxX - MinX;   // 2400
        public const float MapDepth = MaxZ - MinZ;   // 2000 (playable area ~3.84 km²)
        // Set to 5 to widen the battlefield to 5x the original area.
        public const float AreaScale = 1f;

        public const float WaterLevel = 0f;

        // Drops
        public const int MatchDrops = 4;
        public const float FirstDropMin = 55f, FirstDropMax = 80f;
        public const float NextDropMin = 100f, NextDropMax = 150f;

        // Safe zone
        public const int SafeZonePhases = 7;
        public const float SafeZoneBaseMinutes = 7f;
        public const float SafeZoneFinalSeconds = 120f;
        public const float ZoneDamagePerSecond = 1.5f;

        // Progression
        public const int Stages = 60;
        public const int Chapters = 3;
        public const int StagesPerChapter = 20;

        // Lucky wheel
        public const int WheelSegments = 14;
        public const float WheelSpinSeconds = 2.6f;
        public const float WheelRotations = 3.4f;
        public const float WheelSpawnDistance = 11f;
        public const float WheelHintInterval = 30f;

        // Combat
        public const int MaxWeapons = 2;
        public const int MaxBackpack = 30;

        // Brand colours
        public static readonly Color Navy = new Color32(0x0b, 0x12, 0x20, 0xff);
        public static readonly Color DarkBlue = new Color32(0x0d, 0x21, 0x35, 0xff);
        public static readonly Color Blue = new Color32(0x14, 0x34, 0x50, 0xff);
        public static readonly Color Gold = new Color32(0xff, 0xd5, 0x4a, 0xff);
        public static readonly Color LightGold = new Color32(0xff, 0xe8, 0x9a, 0xff);
        public static readonly Color Red = new Color32(0xff, 0x3b, 0x30, 0xff);
        public static readonly Color Green = new Color32(0x2f, 0x8f, 0x5a, 0xff);
    }

    public enum MatchMode { Solo = 0, Duo = 1, Squad = 2 }
    public enum MatchState { Boot, Menu, Lobby, Playing, Results }
}
