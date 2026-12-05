using UnityEngine;

namespace IronFront
{
    /// <summary>
    /// Drives a <see cref="HumanoidRig"/>. Two paths:
    ///  * procedural: every bone is posed from a gait cycle plus combat poses (idle, walk,
    ///    run, crouch, crawl, aim, fire recoil, reload, flinch, death). No animation clips,
    ///    no bake step, works on any phone.
    ///  * authored: when a licensed rigged prefab is present, the standard Animator
    ///    parameters (Speed, MoveX, MoveZ, Aiming, Firing, Reload, Dead, Crouch) are set.
    /// </summary>
    public class HumanoidAnimator : MonoBehaviour
    {
        public HumanoidRig Rig;

        [Header("State (set by the controller / AI)")]
        public float Speed01;          // 0 = still, 1 = full run
        public bool Sprinting;
        public bool Aiming;
        public bool Crouched;
        public bool Prone;
        public bool Dead;
        public bool Grounded = true;
        public Vector3 AimPoint;
        public float GroundY;
        public int FrameSkip; // 0 = every frame, >0 = animate every (n+1)th frame (distance LOD)

        int _frame;

        float _phase;
        float _recoil;
        float _flinch;
        float _deathT;
        float _reloadT;
        float _breath;
        float _aimBlend;
        float _crouchBlend;
        float _proneBlend;
        float _walkBlend;
        float _idleSeed;
        float _lastAimTime = -10f;

        public static HumanoidAnimator Attach(HumanoidRig rig)
        {
            if (rig == null) return null;
            var a = rig.GetComponent<HumanoidAnimator>();
            if (a == null) a = rig.gameObject.AddComponent<HumanoidAnimator>();
            a.Rig = rig;
            a._idleSeed = Random.value * 6.28f;
            return a;
        }

        public void Fire()
        {
            _recoil = 1f;
            _lastAimTime = Time.time;
            if (Rig != null && Rig.AuthoredAnimator != null && Rig.Authored)
                Rig.AuthoredAnimator.SetTrigger("Firing");
            if (Rig != null && Rig.Muzzle != null)
                CombatFX.Muzzle(Rig.Muzzle, Rig.Look.Visor);
        }

        public void Hit()
        {
            _flinch = 1f;
            if (Rig != null && Rig.Authored && Rig.AuthoredAnimator != null)
                Rig.AuthoredAnimator.SetTrigger("Hit");
        }

        public void Reload(float seconds)
        {
            _reloadT = Mathf.Max(0.2f, seconds);
            if (Rig != null && Rig.Authored && Rig.AuthoredAnimator != null)
                Rig.AuthoredAnimator.SetTrigger("Reload");
        }

        public void Die()
        {
            Dead = true;
            _deathT = 0f;
            if (Rig != null && Rig.Authored && Rig.AuthoredAnimator != null)
                Rig.AuthoredAnimator.SetBool("Dead", true);
        }

        public bool IsReloading { get { return _reloadT > 0.02f; } }

        void LateUpdate()
        {
            if (Rig == null) return;
            if (FrameSkip > 0 && ((_frame++ + GetInstanceID()) % (FrameSkip + 1)) != 0) return;
            float dt = Mathf.Min(Time.deltaTime * (FrameSkip + 1), 0.1f);

            if (Rig.Authored)
            {
                var an = Rig.AuthoredAnimator;
                if (an != null)
                {
                    an.SetFloat("Speed", Speed01);
                    an.SetBool("Aiming", Aiming || Time.time - _lastAimTime < 1.2f);
                    an.SetBool("Crouch", Crouched);
                    an.SetBool("Dead", Dead);
                }
                return;
            }

            _reloadT = Mathf.Max(0f, _reloadT - dt);
            _recoil = Mathf.Max(0f, _recoil - dt * 6f);
            _flinch = Mathf.Max(0f, _flinch - dt * 3.2f);
            _breath += dt * 1.6f;

            float wantAim = (Aiming || Time.time - _lastAimTime < 1.1f) ? 1f : 0f;
            _aimBlend = Mathf.MoveTowards(_aimBlend, wantAim, dt * 7f);
            _crouchBlend = Mathf.MoveTowards(_crouchBlend, Crouched ? 1f : 0f, dt * 8f);
            _proneBlend = Mathf.MoveTowards(_proneBlend, Prone ? 1f : 0f, dt * 5f);
            _walkBlend = Mathf.MoveTowards(_walkBlend, Mathf.Clamp01(Speed01), dt * 6f);

            if (Dead) { DeathPose(dt); return; }

            float speed = Mathf.Clamp01(Speed01);
            float stride = Mathf.Lerp(9.5f, 13.5f, Sprinting ? 1f : speed) * Mathf.Lerp(0.45f, 1f, speed);
            _phase += dt * stride * Mathf.Lerp(0.55f, 1f, speed);
            if (_phase > 1000f) _phase -= 1000f;

            ResetPose();

            float amp = Mathf.Lerp(3f, 34f, speed) * (1f - _aimBlend * 0.55f)
                        * (1f - _crouchBlend * 0.35f) * (1f - _proneBlend * 0.8f);
            float s = Mathf.Sin(_phase);
            float c = Mathf.Cos(_phase);

            // ---- legs -------------------------------------------------------
            float kneeBase = Mathf.Lerp(4f, 14f, speed) + _crouchBlend * 40f + _proneBlend * 62f;
            Rig.HipL.localRotation = Quaternion.Euler(-s * amp - _crouchBlend * 34f - _proneBlend * 74f, 0f, -2f);
            Rig.HipR.localRotation = Quaternion.Euler(s * amp - _crouchBlend * 34f - _proneBlend * 74f, 0f, 2f);
            float bendL = kneeBase + Mathf.Max(0f, -Mathf.Sin(_phase + 0.9f)) * Mathf.Lerp(8f, 52f, speed);
            float bendR = kneeBase + Mathf.Max(0f, Mathf.Sin(_phase + 0.9f)) * Mathf.Lerp(8f, 52f, speed);
            Rig.KneeL.localRotation = Quaternion.Euler(bendL, 0f, 0f);
            Rig.KneeR.localRotation = Quaternion.Euler(bendR, 0f, 0f);
            Rig.AnkleL.localRotation = Quaternion.Euler(-bendL * 0.55f + s * 8f * speed + 4f, 0f, 0f);
            Rig.AnkleR.localRotation = Quaternion.Euler(-bendR * 0.55f - s * 8f * speed + 4f, 0f, 0f);

            // ---- pelvis / torso -------------------------------------------
            float drop = _crouchBlend * 0.24f + _proneBlend * 0.46f;
            Rig.Pelvis.localPosition = new Vector3(c * 0.018f * speed, 0.98f - drop + Mathf.Abs(s) * 0.018f * speed, 0f);
            Rig.Pelvis.localRotation = Quaternion.Euler(0f, -c * 7f * speed * (1f - _aimBlend * 0.7f), c * 3f * speed);

            float lean = Mathf.Lerp(2f, 9f, speed) + _crouchBlend * 10f - _recoil * 3f;
            Rig.Spine.localRotation = Quaternion.Euler(lean * 0.45f + _proneBlend * 25f, c * 6f * speed * 0.4f, 0f);
            Rig.Chest.localRotation = Quaternion.Euler(lean * 0.55f + _recoil * 5f - _flinch * 12f + _proneBlend * 30f,
                                                        -c * 8f * speed * 0.5f + _flinch * 9f, 0f);

            // ---- arms (locomotion swing or weapon grip) ---------------------
            float armAmp = Mathf.Lerp(2f, 26f, speed) * (1f - _aimBlend);
            float elbowRest = Mathf.Lerp(6f, 24f, speed);

            if (_aimBlend > 0.01f)
            {
                AimDirection(out float yaw, out float pitch);
                Rig.Chest.localRotation *= Quaternion.Euler(-pitch * 0.25f, yaw * 0.55f, 0f);

                Rig.ShoulderR.localRotation = Quaternion.Euler(-(82f + pitch) - _recoil * 9f, 8f, 4f);
                Rig.ElbowR.localRotation = Quaternion.Euler(-18f - _recoil * 6f, 0f, 0f);
                Rig.ShoulderL.localRotation = Quaternion.Euler(-66f, -6f, -26f);
                Rig.ElbowL.localRotation = Quaternion.Euler(-74f, 0f, 18f);
                AimWeapon();
            }
            else
            {
                Rig.ShoulderL.localRotation = Quaternion.Euler(s * armAmp - 4f, 0f, -8f);
                Rig.ShoulderR.localRotation = Quaternion.Euler(-s * armAmp, 0f, 8f);
                Rig.ElbowL.localRotation = Quaternion.Euler(-elbowRest, 0f, 0f);
                Rig.ElbowR.localRotation = Quaternion.Euler(-elbowRest - 12f, 0f, 0f);
                Rig.WristR.localRotation = Quaternion.Euler(24f, 0f, 0f);
                Rig.WristL.localRotation = Quaternion.Euler(-6f, 0f, 0f);
            }

            if (_reloadT > 0f)
            {
                float k = Mathf.Sin(Mathf.Clamp01(_reloadT / 0.9f) * Mathf.PI);
                Rig.ShoulderL.localRotation = Quaternion.Euler(-74f, 6f, -20f) * Quaternion.Euler(0f, 0f, -18f * k);
                Rig.ElbowL.localRotation = Quaternion.Euler(-96f * k - 40f, 0f, 0f);
                Rig.Chest.localRotation *= Quaternion.Euler(6f * k, 4f * k, 0f);
            }

            // ---- head: looks where the weapon points ----------------------
            HeadLook();

            // ---- ground contact -------------------------------------------
            if (Grounded && !Prone)
            {
                Rig.Pelvis.localPosition += new Vector3(0f, Mathf.Abs(s) * 0.02f * speed, 0f);
                Rig.AlignToGround(GroundY, dt);
            }
        }

        void ResetPose()
        {
            Rig.Spine.localRotation = Quaternion.identity;
            Rig.Chest.localRotation = Quaternion.identity;
            Rig.Neck.localRotation = Quaternion.identity;
            Rig.Head.localRotation = Quaternion.identity;
            Rig.ShoulderL.localRotation = Quaternion.Euler(0f, 0f, -6f);
            Rig.ShoulderR.localRotation = Quaternion.Euler(0f, 0f, 6f);
            Rig.ElbowL.localRotation = Quaternion.identity;
            Rig.ElbowR.localRotation = Quaternion.identity;
            Rig.WristL.localRotation = Quaternion.identity;
            Rig.WristR.localRotation = Quaternion.identity;
            Rig.HipL.localRotation = Quaternion.identity;
            Rig.HipR.localRotation = Quaternion.identity;
            Rig.KneeL.localRotation = Quaternion.identity;
            Rig.KneeR.localRotation = Quaternion.identity;
            Rig.AnkleL.localRotation = Quaternion.identity;
            Rig.AnkleR.localRotation = Quaternion.identity;
        }

        void AimDirection(out float yaw, out float pitch)
        {
            Vector3 dir = AimPoint - Rig.ChestPosition;
            if (dir.sqrMagnitude < 0.01f) dir = Rig.transform.forward;
            dir.Normalize();
            Vector3 local = Rig.transform.InverseTransformDirection(dir);
            yaw = Mathf.Clamp(Mathf.Atan2(local.x, local.z) * Mathf.Rad2Deg, -75f, 75f);
            pitch = Mathf.Clamp(-Mathf.Asin(Mathf.Clamp(local.y, -1f, 1f)) * Mathf.Rad2Deg, -55f, 55f);
        }

        void AimWeapon()
        {
            if (Rig.WristR == null) return;
            Vector3 dir = AimPoint - Rig.WristR.position;
            if (dir.sqrMagnitude < 0.01f) return;
            Rig.WristR.rotation = Quaternion.LookRotation(dir.normalized, Vector3.up);
            if (Rig.Muzzle != null)
            {
                Vector3 m = Rig.Muzzle.position;
                Vector3 look = AimPoint - m;
                if (look.sqrMagnitude > 0.01f)
                    Rig.Muzzle.rotation = Quaternion.LookRotation(look.normalized, Vector3.up);
            }
        }

        void HeadLook()
        {
            if (Rig.Head == null) return;
            Vector3 target = (Time.time - _lastAimTime < 2.5f || Aiming) ? AimPoint : Rig.ChestPosition + Rig.transform.forward * 12f;
            Vector3 dir = target - Rig.Head.position;
            if (dir.sqrMagnitude < 0.04f) return;
            var look = Quaternion.LookRotation(dir.normalized, Vector3.up);
            Rig.Head.rotation = Quaternion.Slerp(Rig.Head.rotation, look, 0.28f);
        }

        void DeathPose(float dt)
        {
            _deathT = Mathf.Min(1f, _deathT + dt * 1.35f);
            float k = _deathT * _deathT;

            ResetPose();
            Rig.Head.localRotation = Quaternion.Euler(18f * k, 26f * k, 0f);
            Rig.Chest.localRotation = Quaternion.Euler(-10f * k, 8f * k, 0f);
            Rig.HipL.localRotation = Quaternion.Euler(-24f * k, 0f, -6f * k);
            Rig.HipR.localRotation = Quaternion.Euler(-14f * k, 0f, 6f * k);
            Rig.KneeL.localRotation = Quaternion.Euler(46f * k, 0f, 0f);
            Rig.KneeR.localRotation = Quaternion.Euler(24f * k, 0f, 0f);
            Rig.ShoulderL.localRotation = Quaternion.Euler(-14f * k, 0f, -54f * k);
            Rig.ShoulderR.localRotation = Quaternion.Euler(-8f * k, 0f, 58f * k);
            Rig.ElbowL.localRotation = Quaternion.Euler(-24f * k, 0f, 0f);
            Rig.ElbowR.localRotation = Quaternion.Euler(-18f * k, 0f, 0f);
            Rig.Pelvis.localPosition = new Vector3(0f, 0.98f - 0.80f * k, 0.06f * k);
            // The whole body tips flat on its back.
            Rig.transform.localRotation = Quaternion.Euler(-88f * k, Rig.transform.localRotation.eulerAngles.y, 0f);
            Rig.transform.localPosition = new Vector3(0f, 0.12f * k, -0.55f * k);
        }
    }
}
