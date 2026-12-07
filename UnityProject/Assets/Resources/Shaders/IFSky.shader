// IRON FRONT 3D - gradient sky.
//
// Skybox/Procedural applies exposure and atmospheric scattering; on the phone that
// produced a near-white sky that the camera also used for ambient and reflection, which
// is what pushed the whole frame to pale. This sky is three authored colours and no
// exposure: the frame always starts under a blue gradient.
Shader "IronFront/Sky"
{
    Properties
    {
        _Zenith ("Zenith", Color) = (0.17, 0.36, 0.66, 1)
        _Horizon ("Horizon", Color) = (0.72, 0.80, 0.88, 1)
        _Ground ("Ground", Color) = (0.30, 0.30, 0.28, 1)
    }

    SubShader
    {
        Tags { "Queue"="Background" "RenderType"="Background" "PreviewType"="Skybox" }
        Cull Off
        ZWrite Off

        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"

            fixed4 _Zenith;
            fixed4 _Horizon;
            fixed4 _Ground;

            struct appdata
            {
                float4 vertex : POSITION;
            };

            struct v2f
            {
                float4 pos : SV_POSITION;
                float3 dir : TEXCOORD0;
            };

            v2f vert (appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.dir = v.vertex.xyz;
                return o;
            }

            fixed4 frag (v2f i) : SV_Target
            {
                float3 d = normalize(i.dir);
                float up = saturate(d.y);
                fixed3 sky = lerp(_Horizon.rgb, _Zenith.rgb, pow(up, 0.55));
                fixed3 gnd = lerp(_Horizon.rgb, _Ground.rgb, saturate(-d.y * 3.0));
                return fixed4(d.y >= 0.0 ? sky : gnd, 1.0);
            }
            ENDCG
        }
    }

    FallBack Off
}
