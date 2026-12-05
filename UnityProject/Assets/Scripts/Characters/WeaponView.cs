using UnityEngine;

namespace IronFront
{
    /// <summary>Builds the weapon the soldier carries (rifle / SMG / sniper silhouette).</summary>
    public class WeaponView : MonoBehaviour
    {
        public Transform Muzzle;

        public static WeaponView Attach(Transform wrist, WeaponType type, Color body)
        {
            if (wrist == null) return null;
            var go = new GameObject("Weapon");
            go.transform.SetParent(wrist, false);
            go.transform.localPosition = new Vector3(0f, -0.045f, 0.06f);
            // Barrel points along the wrist's +Z; the animator aims the wrist itself.
            var v = go.AddComponent<WeaponView>();
            v.Build(type, body);
            return v;
        }

        void Build(WeaponType type, Color body)
        {
            var metal = Prim.Mat(body, 0.6f, 0.8f, "IF_Metal", 2f);
            var dark = Prim.Mat(new Color(0.09f, 0.09f, 0.10f), 0.35f, 0.4f, null, 1f);
            var wood = Prim.Mat(new Color(0.33f, 0.23f, 0.14f), 0.25f, 0f, "IF_Wood", 2f);

            bool pistol = type == WeaponType.Pistol;
            bool sniper = type == WeaponType.Sniper;
            bool shotgun = type == WeaponType.Shotgun;
            float len = pistol ? 0.22f : (sniper ? 0.72f : (shotgun ? 0.60f : 0.48f));

            Prim.Cube(transform, new Vector3(0f, 0.02f, 0.10f), new Vector3(0.065f, 0.09f, len), metal, false).name = "Receiver";
            var barrel = Prim.Cylinder(transform, new Vector3(0f, 0.045f, 0.10f + len * 0.62f),
                new Vector3(pistol ? 0.03f : 0.028f, len * 0.30f, pistol ? 0.03f : 0.028f), dark, false);
            barrel.name = "Barrel";
            barrel.transform.localRotation = Quaternion.Euler(90f, 0f, 0f);

            if (!pistol)
            {
                Prim.Cube(transform, new Vector3(0f, -0.02f, -len * 0.42f), new Vector3(0.06f, 0.09f, len * 0.42f),
                    shotgun ? wood : metal, false).name = "Stock";
                Prim.Cube(transform, new Vector3(0f, -0.11f, 0.02f), new Vector3(0.055f, 0.15f, 0.09f), dark, false)
                    .name = "Magazine";
                var grip = Prim.Cube(transform, new Vector3(0f, -0.09f, -0.10f), new Vector3(0.05f, 0.13f, 0.06f), dark, false);
                grip.name = "Grip";
                grip.transform.localRotation = Quaternion.Euler(18f, 0f, 0f);
                Prim.Cube(transform, new Vector3(0f, 0.095f, 0.02f), new Vector3(0.045f, 0.035f, 0.20f), dark, false).name = "Rail";
            }
            if (sniper)
            {
                var scope = Prim.Cylinder(transform, new Vector3(0f, 0.14f, 0.05f), new Vector3(0.055f, 0.16f, 0.055f), dark, false);
                scope.name = "Scope";
                scope.transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
                Prim.Cube(transform, new Vector3(0f, 0.10f, 0.05f), new Vector3(0.03f, 0.07f, 0.10f), metal, false).name = "ScopeMount";
            }
            if (shotgun)
                Prim.Cube(transform, new Vector3(0f, -0.02f, len * 0.45f), new Vector3(0.05f, 0.05f, 0.22f), wood, false).name = "Pump";

            var m = new GameObject("Muzzle");
            m.transform.SetParent(transform, false);
            m.transform.localPosition = new Vector3(0f, 0.045f, 0.10f + len * 0.92f);
            Muzzle = m.transform;
        }
    }
}
