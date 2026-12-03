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

        public static Material Mat(Color c)
        {
            var m = new Material(Lit) { color = c };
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
