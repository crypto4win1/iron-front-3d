namespace IronFront
{
    public enum WeaponType { Rifle, Pistol, Shotgun, Sniper, Plasma }

    [System.Serializable]
    public class WeaponDefinition
    {
        public string Name;
        public WeaponType Type;
        public float Damage;
        public float Rpm;
        public int MagSize;
        public float Range;
        public float ReloadSeconds;

        public WeaponDefinition(string name, WeaponType type, float damage, float rpm, int mag, float range, float reload)
        {
            Name = name; Type = type; Damage = damage; Rpm = rpm; MagSize = mag; Range = range; ReloadSeconds = reload;
        }

        public float FireInterval => 60f / (Rpm <= 0f ? 1f : Rpm);
    }

    /// <summary>Static weapon roster matching the original 11-input weapon system (6 archetypes).</summary>
    public static class WeaponLibrary
    {
        public static WeaponDefinition[] All()
        {
            return new[]
            {
                new WeaponDefinition("AR-61", WeaponType.Rifle, 24f, 600f, 30, 220f, 2.0f),
                new WeaponDefinition("P9", WeaponType.Pistol, 18f, 320f, 15, 120f, 1.4f),
                new WeaponDefinition("M12 Shotgun", WeaponType.Shotgun, 48f, 75f, 8, 60f, 3.0f),
                new WeaponDefinition("AWM", WeaponType.Sniper, 85f, 45f, 5, 420f, 2.6f),
                new WeaponDefinition("SMG-9", WeaponType.Rifle, 14f, 820f, 35, 150f, 1.8f),
                new WeaponDefinition("Plasma-X", WeaponType.Plasma, 60f, 130f, 10, 200f, 2.2f),
            };
        }

        public static WeaponDefinition[] DefaultLoadout() => new[] { All()[0], All()[1] };
    }
}
