using UnityEngine;
using UnityEngine.Rendering;

namespace IronFront
{
    /// <summary>Colour/build description of one humanoid soldier.</summary>
    public struct RigLook
    {
        public Color Uniform, Vest, Helmet, Skin, Glove, Boot, Visor, Weapon;
        public float Build;
        public bool Backpack;

        public static RigLook Player()
        {
            return new RigLook
            {
                Uniform = new Color(0.26f, 0.34f, 0.23f),
                Vest = new Color(0.15f, 0.19f, 0.14f),
                Helmet = new Color(0.21f, 0.27f, 0.19f),
                Skin = new Color(0.72f, 0.55f, 0.42f),
                Glove = new Color(0.10f, 0.10f, 0.10f),
                Boot = new Color(0.13f, 0.12f, 0.10f),
                Visor = new Color(1f, 0.82f, 0.32f),
                Weapon = new Color(0.16f, 0.17f, 0.18f),
                Build = 1f,
                Backpack = true
            };
        }

        public static RigLook Enemy(int variant)
        {
            var l = Player();
            if (variant % 3 == 0)
            {
                l.Uniform = new Color(0.40f, 0.26f, 0.19f);
                l.Vest = new Color(0.22f, 0.16f, 0.13f);
                l.Helmet = new Color(0.30f, 0.20f, 0.15f);
                l.Visor = new Color(1f, 0.35f, 0.25f);
            }
            else if (variant % 3 == 1)
            {
                l.Uniform = new Color(0.33f, 0.30f, 0.24f);
                l.Vest = new Color(0.20f, 0.19f, 0.17f);
                l.Helmet = new Color(0.24f, 0.22f, 0.19f);
                l.Visor = new Color(1f, 0.30f, 0.20f);
            }
            else
            {
                l.Uniform = new Color(0.31f, 0.24f, 0.24f);
                l.Vest = new Color(0.19f, 0.15f, 0.15f);
                l.Helmet = new Color(0.22f, 0.18f, 0.18f);
                l.Visor = new Color(1f, 0.40f, 0.22f);
            }
            l.Skin = Color.Lerp(new Color(0.55f, 0.40f, 0.30f), new Color(0.80f, 0.65f, 0.50f), (variant % 5) / 4f);
            l.Build = 0.94f + (variant % 4) * 0.035f;
            l.Backpack = variant % 2 == 0;
            return l;
        }

        public static RigLook Ally(int variant)
        {
            var l = Player();
            l.Uniform = new Color(0.23f, 0.31f, 0.38f);
            l.Vest = new Color(0.13f, 0.17f, 0.21f);
            l.Helmet = new Color(0.18f, 0.24f, 0.30f);
            l.Visor = new Color(0.35f, 0.85f, 1f);
            l.Build = 0.96f + (variant % 3) * 0.03f;
            return l;
        }
    }

    /// <summary>
    /// A real articulated soldier: pelvis, spine, chest, neck, head, clavicle/upper arm/
    /// forearm/hand and hip/thigh/shin/foot bones whose pivots sit exactly on the joints,
    /// so limbs rotate like a human instead of a sliding block. Built from primitives at
    /// runtime (works in an APK with no imported art, no bake step, no Rigidbody cost).
    ///
    /// Licensed art hook: if a rigged prefab exists at Resources/Characters/&lt;name&gt; it is
    /// used instead, scaled to the same height, with its bones looked up by name and its
    /// Animator driven through the standard parameter names (Speed, Aiming, Firing,
    /// Reload, Dead, Crouch). Drop the FBX + Animator Controller there and the whole
    /// game switches to the imported character with no code change.
    /// </summary>
    public class HumanoidRig : MonoBehaviour
    {
        public Transform Pelvis, Spine, Chest, Neck, Head;
        public Transform ShoulderL, ElbowL, WristL;
        public Transform ShoulderR, ElbowR, WristR;
        public Transform HipL, KneeL, AnkleL;
        public Transform HipR, KneeR, AnkleR;

        public Transform Muzzle;
        public WeaponView Weapon;

        public bool Authored;
        public Animator AuthoredAnimator;
        public float Height = 1.82f;

        public RigLook Look;

        Transform _root;
        Transform _body; // everything the pose leans/bobs (not the legs' world anchor)

        Material _uniform, _vest, _helmet, _skin, _glove, _boot, _visor, _metal;

        // ------------------------------------------------------------------ factory
        public static HumanoidRig Create(Transform parent, RigLook look, string resourceName)
        {
            HumanoidRig authored;
            if (TryBuildAuthored(parent, resourceName, out authored)) return authored;
            return Build(parent, look);
        }

        static bool TryBuildAuthored(Transform parent, string resourceName, out HumanoidRig rig)
        {
            rig = null;
            if (string.IsNullOrEmpty(resourceName)) return false;
            var prefab = Resources.Load<GameObject>(resourceName);
            if (prefab == null) return false;

            var go = Instantiate(prefab);
            go.name = "Humanoid_Authored";
            go.transform.SetParent(parent, false);

            // Normalise to the same height as the procedural soldier so gameplay
            // measurements (capsule, muzzle height, camera) stay valid.
            var renderers = go.GetComponentsInChildren<Renderer>();
            float top = 0f, bottom = float.MaxValue;
            foreach (var r in renderers)
            {
                if (r == null) continue;
                top = Mathf.Max(top, r.bounds.max.y);
                bottom = Mathf.Min(bottom, r.bounds.min.y);
            }
            if (renderers.Length == 0 || top - bottom < 0.01f)
            {
                Debug.LogWarning("[IRON FRONT][CHAR] authored prefab '" + resourceName + "' has no renderers.");
                Destroy(go);
                return false;
            }
            float scale = 1.82f / (top - bottom);
            go.transform.localScale = Vector3.one * scale;

            var r2 = go.AddComponent<HumanoidRig>();
            r2.Authored = true;
            r2.Height = 1.82f;
            r2._root = go.transform;
            r2.Head = FindBone(go.transform, "Head");
            r2.Chest = FindBone(go.transform, "Chest") ?? FindBone(go.transform, "Spine2");
            r2.WristR = FindBone(go.transform, "RightHand");
            r2.AuthoredAnimator = go.GetComponent<Animator>();
            if (r2.AuthoredAnimator == null) r2.AuthoredAnimator = go.AddComponent<Animator>();
            if (r2.WristR != null)
            {
                r2.Weapon = WeaponView.Attach(r2.WristR, WeaponType.Rifle, new Color(0.16f, 0.17f, 0.18f));
                if (r2.Weapon != null) r2.Muzzle = r2.Weapon.Muzzle;
            }
            Debug.Log("[IRON FRONT][CHAR] licensed prefab in use: Resources/" + resourceName +
                      " (scale " + scale.ToString("F2") + ")");
            rig = r2;
            return true;
        }

        static Transform FindBone(Transform root, string name)
        {
            foreach (var t in root.GetComponentsInChildren<Transform>())
            {
                string n = t.name;
                if (n == name || n.EndsWith(":" + name) || n.EndsWith("_" + name)) return t;
            }
            return null;
        }

        public static HumanoidRig Build(Transform parent, RigLook look)
        {
            var go = new GameObject("Humanoid");
            go.transform.SetParent(parent, false);
            var rig = go.AddComponent<HumanoidRig>();
            rig.Look = look;
            rig._root = go.transform;
            go.transform.localScale = Vector3.one * look.Build;

            rig._uniform = Prim.Mat(look.Uniform, 0.10f, 0f, "IF_Foliage", 2.5f);
            rig._vest = Prim.Mat(look.Vest, 0.14f, 0.05f, "IF_Foliage", 4f);
            rig._helmet = Prim.Mat(look.Helmet, 0.28f, 0.25f, "IF_Metal", 2f);
            rig._skin = Prim.Mat(look.Skin, 0.22f, 0f, null, 1f);
            rig._glove = Prim.Mat(look.Glove, 0.12f, 0f, null, 1f);
            rig._boot = Prim.Mat(look.Boot, 0.20f, 0.05f, "IF_Rock", 1.5f);
            rig._visor = Prim.Mat(look.Visor, 0.85f, 0.4f, null, 1f);
            rig._metal = Prim.Mat(look.Weapon, 0.55f, 0.75f, "IF_Metal", 2f);

            rig.BuildBody();
            rig.BuildArms();
            rig.BuildLegs();
            rig.Weapon = WeaponView.Attach(rig.WristR, WeaponType.Rifle, look.Weapon);
            if (rig.Weapon != null) rig.Muzzle = rig.Weapon.Muzzle;
            rig.NameParts();
            return rig;
        }

        // ------------------------------------------------------------------ helpers
        Transform Pivot(Transform p, string n, Vector3 pos)
        {
            var g = new GameObject(n);
            g.transform.SetParent(p, false);
            g.transform.localPosition = pos;
            return g.transform;
        }

        GameObject Box(Transform p, string n, Vector3 pos, Vector3 scale, Material m, bool shadow = true)
        {
            var g = Prim.Cube(p, pos, scale, m, false);
            g.name = n;
            SetShadow(g, shadow);
            return g;
        }

        GameObject Round(Transform p, string n, Vector3 pos, Vector3 scale, Material m)
        {
            var g = Prim.Sphere(p, pos, scale, m, false);
            g.name = n;
            SetShadow(g, true);
            return g;
        }

        GameObject Tube(Transform p, string n, Vector3 pos, float len, float width, Material m)
        {
            var g = Prim.Cylinder(p, pos, new Vector3(width, len * 0.5f, width), m, false);
            g.name = n;
            SetShadow(g, true);
            return g;
        }

        static void SetShadow(GameObject g, bool on)
        {
            var r = g.GetComponent<Renderer>();
            if (r == null) return;
            r.shadowCastingMode = on ? ShadowCastingMode.On : ShadowCastingMode.Off;
            r.receiveShadows = on;
        }

        void NameParts()
        {
            // Named for the render diagnostics / future tooling.
            if (Head != null) Head.name = "Bone_Head";
            if (WristR != null) WristR.name = "Bone_RightHand";
        }

        // ------------------------------------------------------------------ body
        void BuildBody()
        {
            // Pelvis sits at hip height; the root itself is at the feet on the ground.
            Pelvis = Pivot(_root, "Bone_Pelvis", new Vector3(0f, 0.98f, 0f));
            Box(Pelvis, "Pelvis", new Vector3(0f, 0f, 0f), new Vector3(0.40f, 0.24f, 0.27f), _uniform);
            Box(Pelvis, "Belt", new Vector3(0f, 0.10f, 0f), new Vector3(0.43f, 0.09f, 0.29f), _vest);
            Box(Pelvis, "BeltBuckle", new Vector3(0f, 0.10f, 0.15f), new Vector3(0.09f, 0.07f, 0.03f), _metal);
            Box(Pelvis, "HipPouchL", new Vector3(-0.21f, -0.02f, 0.05f), new Vector3(0.10f, 0.15f, 0.13f), _vest);
            Box(Pelvis, "HipPouchR", new Vector3(0.21f, -0.02f, 0.05f), new Vector3(0.10f, 0.15f, 0.13f), _vest);

            Spine = Pivot(Pelvis, "Bone_Spine", new Vector3(0f, 0.13f, 0f));
            Box(Spine, "Abdomen", new Vector3(0f, 0f, 0f), new Vector3(0.36f, 0.20f, 0.24f), _uniform);
            Box(Spine, "Webbing", new Vector3(0f, 0.02f, 0.12f), new Vector3(0.34f, 0.16f, 0.03f), _vest);

            Chest = Pivot(Spine, "Bone_Chest", new Vector3(0f, 0.17f, 0f));
            Box(Chest, "Chest", new Vector3(0f, 0.03f, 0f), new Vector3(0.45f, 0.28f, 0.27f), _uniform);
            Box(Chest, "ArmourPlate", new Vector3(0f, 0.04f, 0.02f), new Vector3(0.48f, 0.24f, 0.31f), _vest);
            Box(Chest, "PlateFront", new Vector3(0f, 0.05f, 0.17f), new Vector3(0.30f, 0.18f, 0.05f), _metal);
            Box(Chest, "StrapL", new Vector3(-0.13f, 0.05f, 0.165f), new Vector3(0.06f, 0.24f, 0.02f), _vest);
            Box(Chest, "StrapR", new Vector3(0.13f, 0.05f, 0.165f), new Vector3(0.06f, 0.24f, 0.02f), _vest);
            Box(Chest, "MagPouchL", new Vector3(-0.14f, -0.10f, 0.15f), new Vector3(0.12f, 0.11f, 0.07f), _vest);
            Box(Chest, "MagPouchR", new Vector3(0.14f, -0.10f, 0.15f), new Vector3(0.12f, 0.11f, 0.07f), _vest);
            Round(Chest, "ShoulderPadL", new Vector3(-0.25f, 0.11f, 0f), new Vector3(0.21f, 0.16f, 0.24f), _vest);
            Round(Chest, "ShoulderPadR", new Vector3(0.25f, 0.11f, 0f), new Vector3(0.21f, 0.16f, 0.24f), _vest);
            if (Look.Backpack)
            {
                Box(Chest, "Backpack", new Vector3(0f, 0.02f, -0.22f), new Vector3(0.34f, 0.38f, 0.16f), _vest);
                Box(Chest, "BackpackLid", new Vector3(0f, 0.22f, -0.22f), new Vector3(0.32f, 0.06f, 0.15f), _uniform);
                Box(Chest, "Radio", new Vector3(0.10f, 0.24f, -0.20f), new Vector3(0.06f, 0.18f, 0.06f), _metal);
            }

            Neck = Pivot(Chest, "Bone_Neck", new Vector3(0f, 0.18f, 0f));
            Tube(Neck, "Neck", new Vector3(0f, 0.03f, 0f), 0.10f, 0.11f, _skin);

            Head = Pivot(Neck, "Bone_Head", new Vector3(0f, 0.09f, 0f));
            Round(Head, "Skull", new Vector3(0f, 0.10f, 0.005f), new Vector3(0.21f, 0.24f, 0.22f), _skin);
            Box(Head, "Jaw", new Vector3(0f, 0.02f, 0.03f), new Vector3(0.16f, 0.08f, 0.17f), _skin);
            Round(Head, "HelmetDome", new Vector3(0f, 0.19f, -0.005f), new Vector3(0.27f, 0.22f, 0.29f), _helmet);
            Box(Head, "HelmetRim", new Vector3(0f, 0.11f, 0f), new Vector3(0.28f, 0.04f, 0.30f), _helmet);
            Box(Head, "Visor", new Vector3(0f, 0.10f, 0.115f), new Vector3(0.19f, 0.055f, 0.03f), _visor);
            Box(Head, "GoggleMount", new Vector3(0f, 0.20f, 0.115f), new Vector3(0.10f, 0.06f, 0.05f), _metal);
            Box(Head, "ChinStrap", new Vector3(0f, 0.02f, 0.02f), new Vector3(0.05f, 0.09f, 0.19f), _vest);
        }

        // ------------------------------------------------------------------ arms
        void BuildArms()
        {
            ShoulderL = Pivot(Chest, "Bone_ShoulderL", new Vector3(-0.27f, 0.10f, 0f));
            ShoulderL.localRotation = Quaternion.Euler(0f, 0f, -6f);
            Tube(ShoulderL, "UpperArmL", new Vector3(0f, -0.15f, 0f), 0.30f, 0.115f, _uniform);
            Round(ShoulderL, "ElbowPadL", new Vector3(0f, -0.30f, 0f), new Vector3(0.13f, 0.12f, 0.13f), _vest);
            ElbowL = Pivot(ShoulderL, "Bone_ElbowL", new Vector3(0f, -0.30f, 0f));
            Tube(ElbowL, "ForearmL", new Vector3(0f, -0.14f, 0f), 0.28f, 0.10f, _uniform);
            Box(ElbowL, "BracerL", new Vector3(0f, -0.20f, 0.04f), new Vector3(0.12f, 0.13f, 0.13f), _vest);
            WristL = Pivot(ElbowL, "Bone_HandL", new Vector3(0f, -0.28f, 0f));
            Box(WristL, "GloveL", new Vector3(0f, -0.035f, 0.02f), new Vector3(0.09f, 0.10f, 0.14f), _glove);
            Box(WristL, "ThumbL", new Vector3(-0.045f, -0.03f, 0.06f), new Vector3(0.035f, 0.06f, 0.08f), _glove);

            ShoulderR = Pivot(Chest, "Bone_ShoulderR", new Vector3(0.27f, 0.10f, 0f));
            ShoulderR.localRotation = Quaternion.Euler(0f, 0f, 6f);
            Tube(ShoulderR, "UpperArmR", new Vector3(0f, -0.15f, 0f), 0.30f, 0.115f, _uniform);
            Round(ShoulderR, "ElbowPadR", new Vector3(0f, -0.30f, 0f), new Vector3(0.13f, 0.12f, 0.13f), _vest);
            ElbowR = Pivot(ShoulderR, "Bone_ElbowR", new Vector3(0f, -0.30f, 0f));
            Tube(ElbowR, "ForearmR", new Vector3(0f, -0.14f, 0f), 0.28f, 0.10f, _uniform);
            Box(ElbowR, "BracerR", new Vector3(0f, -0.20f, 0.04f), new Vector3(0.12f, 0.13f, 0.13f), _vest);
            WristR = Pivot(ElbowR, "Bone_HandR", new Vector3(0f, -0.28f, 0f));
            Box(WristR, "GloveR", new Vector3(0f, -0.035f, 0.02f), new Vector3(0.09f, 0.10f, 0.14f), _glove);
        }

        // ------------------------------------------------------------------ legs
        void BuildLegs()
        {
            HipL = Pivot(Pelvis, "Bone_HipL", new Vector3(-0.13f, -0.10f, 0f));
            Tube(HipL, "ThighL", new Vector3(0f, -0.20f, 0f), 0.40f, 0.155f, _uniform);
            Box(HipL, "ThighPouchL", new Vector3(-0.10f, -0.22f, 0.02f), new Vector3(0.08f, 0.14f, 0.12f), _vest);
            KneeL = Pivot(HipL, "Bone_KneeL", new Vector3(0f, -0.40f, 0f));
            Round(KneeL, "KneePadL", new Vector3(0f, 0.01f, 0.06f), new Vector3(0.15f, 0.14f, 0.13f), _vest);
            Tube(KneeL, "ShinL", new Vector3(0f, -0.20f, 0f), 0.40f, 0.13f, _uniform);
            Box(KneeL, "ShinGuardL", new Vector3(0f, -0.22f, 0.05f), new Vector3(0.13f, 0.20f, 0.07f), _vest);
            AnkleL = Pivot(KneeL, "Bone_AnkleL", new Vector3(0f, -0.40f, 0f));
            Box(AnkleL, "BootL", new Vector3(0f, -0.045f, 0.05f), new Vector3(0.17f, 0.13f, 0.30f), _boot);
            Box(AnkleL, "BootToeL", new Vector3(0f, -0.06f, 0.19f), new Vector3(0.15f, 0.09f, 0.09f), _boot);

            HipR = Pivot(Pelvis, "Bone_HipR", new Vector3(0.13f, -0.10f, 0f));
            Tube(HipR, "ThighR", new Vector3(0f, -0.20f, 0f), 0.40f, 0.155f, _uniform);
            Box(HipR, "HolsterR", new Vector3(0.11f, -0.20f, 0.02f), new Vector3(0.08f, 0.16f, 0.10f), _vest);
            KneeR = Pivot(HipR, "Bone_KneeR", new Vector3(0f, -0.40f, 0f));
            Round(KneeR, "KneePadR", new Vector3(0f, 0.01f, 0.06f), new Vector3(0.15f, 0.14f, 0.13f), _vest);
            Tube(KneeR, "ShinR", new Vector3(0f, -0.20f, 0f), 0.40f, 0.13f, _uniform);
            Box(KneeR, "ShinGuardR", new Vector3(0f, -0.22f, 0.05f), new Vector3(0.13f, 0.20f, 0.07f), _vest);
            AnkleR = Pivot(KneeR, "Bone_AnkleR", new Vector3(0f, -0.40f, 0f));
            Box(AnkleR, "BootR", new Vector3(0f, -0.045f, 0.05f), new Vector3(0.17f, 0.13f, 0.30f), _boot);
            Box(AnkleR, "BootToeR", new Vector3(0f, -0.06f, 0.19f), new Vector3(0.15f, 0.09f, 0.09f), _boot);
        }

        // ------------------------------------------------------------------ queries
        public Vector3 HeadPosition { get { return Head != null ? Head.position : transform.position + Vector3.up * 1.7f; } }
        public Vector3 ChestPosition { get { return Chest != null ? Chest.position : transform.position + Vector3.up * 1.35f; } }
        public Vector3 MuzzlePosition { get { return Muzzle != null ? Muzzle.position : ChestPosition; } }

        /// <summary>Lowest point of the boots, used to plant the feet on the terrain.</summary>
        public float FootHeight
        {
            get
            {
                float y = float.MaxValue;
                if (AnkleL != null) y = Mathf.Min(y, AnkleL.position.y - 0.115f);
                if (AnkleR != null) y = Mathf.Min(y, AnkleR.position.y - 0.115f);
                return y;
            }
        }

        /// <summary>Shifts the whole visual so the boots rest on the ground (no floating).</summary>
        public void AlignToGround(float groundY, float dt)
        {
            if (Authored || _root == null || AnkleL == null || AnkleR == null) return;
            float delta = groundY - FootHeight;
            if (Mathf.Abs(delta) < 0.02f) return;
            var p = _root.localPosition;
            p.y = Mathf.Lerp(p.y, p.y + delta, Mathf.Clamp01(dt * 12f));
            _root.localPosition = p;
        }

        void LateUpdate()
        {
            if (Authored || _root == null) return;
            // Remove accumulated numeric drift from the pose springs.
            if (float.IsNaN(_root.localPosition.y)) _root.localPosition = Vector3.zero;
        }
    }
}
