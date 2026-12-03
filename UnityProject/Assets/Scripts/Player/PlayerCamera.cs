using UnityEngine;

namespace IronFront
{
    /// <summary>PUBG-like third-person camera: smooth follow, look control, toggle zoom, wall collision.</summary>
    public class PlayerCamera : MonoBehaviour
    {
        public Transform Target;
        public float Distance = 5.5f;
        public float Height = 2.2f;
        public float Yaw;
        public float Pitch = 12f;

        Camera _cam;
        float _fov = 65f;

        void Awake()
        {
            _cam = GetComponent<Camera>();
        }

        void LateUpdate()
        {
            if (Target == null) return;
            var mi = MobileInput.I;
            bool zoom = false;
            if (mi != null)
            {
                Vector2 look = mi.ConsumeLook();
                Yaw += look.x;
                Pitch = Mathf.Clamp(Pitch - look.y, -35f, 70f);
                zoom = mi.ZoomActive;
            }
            if (Input.GetMouseButton(1))
            {
                Yaw += Input.GetAxis("Mouse X") * 3f;
                Pitch = Mathf.Clamp(Pitch - Input.GetAxis("Mouse Y") * 3f, -35f, 70f);
            }

            float dist = zoom ? 2.6f : Distance;
            Quaternion rot = Quaternion.Euler(Pitch, Yaw, 0f);
            Vector3 pivot = Target.position + Vector3.up * Height;
            Vector3 desired = pivot - rot * Vector3.forward * dist;

            if (Physics.Linecast(pivot, desired, out var hit))
                desired = hit.point + hit.normal * 0.3f;

            transform.position = Vector3.Lerp(transform.position, desired, Time.deltaTime * 14f);
            Vector3 lookDir = pivot - transform.position;
            if (lookDir.sqrMagnitude > 0.001f)
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(lookDir), Time.deltaTime * 16f);

            float targetFov = zoom ? 34f : 65f;
            _fov = Mathf.Lerp(_fov, targetFov, Time.deltaTime * 10f);
            if (_cam != null) _cam.fieldOfView = _fov;
        }
    }
}
