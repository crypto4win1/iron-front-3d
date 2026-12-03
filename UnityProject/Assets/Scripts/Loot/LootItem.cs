using UnityEngine;

namespace IronFront
{
    public enum LootType { Medkit, Ammo, Armor, Weapon, Grenades, Intel, Coins }

    /// <summary>A lootable pickup that applies its effect to the player on contact or USE.</summary>
    public class LootItem : MonoBehaviour
    {
        public LootType Type;

        public static Color ColorFor(LootType t)
        {
            switch (t)
            {
                case LootType.Medkit: return new Color(0.2f, 0.8f, 0.35f);
                case LootType.Ammo: return new Color(0.85f, 0.75f, 0.2f);
                case LootType.Armor: return new Color(0.25f, 0.5f, 0.9f);
                case LootType.Weapon: return new Color(0.9f, 0.5f, 0.15f);
                case LootType.Grenades: return new Color(0.2f, 0.5f, 0.2f);
                case LootType.Intel: return new Color(0.6f, 0.3f, 0.8f);
                default: return new Color(1f, 0.85f, 0.3f);
            }
        }

        public static LootItem Create(Transform parent, Vector3 pos, LootType type)
        {
            var go = Prim.Cube(parent, pos, Vector3.one * 0.55f, ColorFor(type), true);
            go.name = "Loot_" + type;
            var col = go.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;
            var li = go.AddComponent<LootItem>();
            li.Type = type;
            return li;
        }

        void OnTriggerEnter(Collider other)
        {
            var p = other.GetComponent<PlayerController>();
            if (p != null) Collect(p);
        }

        public void Collect(PlayerController p)
        {
            if (p == null) return;
            switch (Type)
            {
                case LootType.Medkit: p.Heal(40); break;
                case LootType.Armor: p.AddArmor(50); break;
                case LootType.Coins: SaveSystem.AddCoins(10); break;
                default: break;
            }
            Destroy(gameObject);
        }
    }
}
