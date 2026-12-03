using UnityEngine;

namespace IronFront
{
    /// <summary>Tiny helpers for building the world from primitives at runtime.</summary>
    public static class Prim
    {
        static Shader _lit;
        static Shader Lit
        {
            get
            {
                if (_lit == null)
                {
                    bool urp = UnityEngine.Rendering.GraphicsSettings.currentRenderPipeline != null;
                    _lit = urp ? Shader.Find("Universal Render Pipeline/Lit") : Shader.Find("Standard");
                    if (_lit == null) _lit = Shader.Find("Universal Render Pipeline/Lit");
                    if (_lit == null) _lit = Shader.Find("Standard");
                }
                return _lit;
            }
        }

        static Material _base;

        /// <summary>
        /// Base material authored in Assets/Resources/Materials/IF_Lit.mat. Using a real
        /// asset keeps the URP Lit shader inside the build (it can never be stripped).
        /// </summary>
        static Material Base()
        {
            if (_base == null) _base = Resources.Load<Material>("Materials/IF_Lit");
            return _base;
        }

        public static Material Mat(Color c)
        {
            var b = Base();
            if (b != null && b.shader != null)
            {
                var copy = new Material(b.shader);
                copy.CopyPropertiesFromMaterial(b);
                copy.color = c;
                if (copy.HasProperty("_BaseColor")) copy.SetColor("_BaseColor", c);
                return copy;
            }
            var m = new Material(Lit);
            m.color = c;
            if (m.HasProperty("_BaseColor")) m.SetColor("_BaseColor", c);
            return m;
        }

        public static GameObject Cube(Transform parent, Vector3 pos, Vector3 scale, Color color, bool collider = true)
        {
            var go = GameObject.CreatePrimitive(PrimitiveType.Cube);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;
            var r = go.GetComponent<Renderer>();
            if (r != null) r.sharedMaterial = Mat(color);
            if (!collider)
            {
                var col = go.GetComponent<Collider>();
                if (col != null) Object.Destroy(col);
            }
            return go;
        }

        public static GameObject Cylinder(Transform parent, Vector3 pos, Vector3 scale, Color color, bool collider = true)
        {
            var go = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;
            var r = go.GetComponent<Renderer>();
            if (r != null) r.sharedMaterial = Mat(color);
            if (!collider)
            {
                var col = go.GetComponent<Collider>();
                if (col != null) Object.Destroy(col);
            }
            return go;
        }

        public static GameObject Sphere(Transform parent, Vector3 pos, Vector3 scale, Color color, bool collider = true)
        {
            var go = GameObject.CreatePrimitive(PrimitiveType.Sphere);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = scale;
            var r = go.GetComponent<Renderer>();
            if (r != null) r.sharedMaterial = Mat(color);
            if (!collider)
            {
                var col = go.GetComponent<Collider>();
                if (col != null) Object.Destroy(col);
            }
            return go;
        }

        public static void SetLayerRecursive(GameObject go, int layer)
        {
            go.layer = layer;
            foreach (Transform t in go.transform) SetLayerRecursive(t.gameObject, layer);
        }
    }
}
