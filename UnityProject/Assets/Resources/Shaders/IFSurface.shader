// IRON FRONT 3D - surface shader.
//
// The world used Unity's Standard (PBR) shader on the phone and the whole frame came
// back pale: PBR adds the skybox reflection probe, a specular term and exposure on top
// of a 1.15 sun, which on Mali/GLES3 clipped every surface (including the soldier) to
// near-white. This shader is deliberately simple and bounded:
//
//   final = albedo * (sunColour * wrap(N.L) + ambient)
//
// albedo = texture * tint, lighting is clamped to 1, so nothing can blow out, and the
// same result is produced on every device. Fog comes from Unity's own fog state.
Shader "IronFront/Surface"
{
    Properties
    {
        _Color ("Tint", Color) = (1,1,1,1)
        _MainTex ("Albedo", 2D) = "white" {}
    }

    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" }
        LOD 200

        Pass
        {
            Tags { "LightMode"="ForwardBase" }

            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_fog
            #include "UnityCG.cginc"
            #include "Lighting.cginc"

            sampler2D _MainTex;
            float4 _MainTex_ST;
            fixed4 _Color;
            // Set from Bootstrap every scene load; a plain global keeps the shader free
            // of ambient-mode / probe dependencies.
            fixed4 _IFAmbientColor;

            struct appdata
            {
                float4 vertex : POSITION;
                float3 normal : NORMAL;
                float2 uv : TEXCOORD0;
            };

            struct v2f
            {
                float4 pos : SV_POSITION;
                float2 uv : TEXCOORD0;
                float3 worldNormal : TEXCOORD1;
                UNITY_FOG_COORDS(2)
            };

            v2f vert (appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.uv = TRANSFORM_TEX(v.uv, _MainTex);
                o.worldNormal = UnityObjectToWorldNormal(v.normal);
                UNITY_TRANSFER_FOG(o, o.pos);
                return o;
            }

            fixed4 frag (v2f i) : SV_Target
            {
                fixed4 albedo = tex2D(_MainTex, i.uv) * _Color;

                float3 n = normalize(i.worldNormal);
                float3 l = normalize(_WorldSpaceLightPos0.xyz);
                // Wrapped lambert: the shaded side keeps 30% of the key light, so a
                // soldier never becomes a black cut-out against a bright map.
                float ndl = saturate(dot(n, l) * 0.7 + 0.3);

                fixed3 lit = albedo.rgb * (_LightColor0.rgb * ndl + _IFAmbientColor.rgb);
                fixed4 c = fixed4(saturate(lit), albedo.a);

                UNITY_APPLY_FOG(i.fogCoord, c);
                return c;
            }
            ENDCG
        }

        Pass
        {
            Name "ShadowCaster"
            Tags { "LightMode"="ShadowCaster" }

            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_shadowcaster
            #include "UnityCG.cginc"

            struct v2f
            {
                V2F_SHADOW_CASTER;
            };

            v2f vert (appdata_base v)
            {
                v2f o;
                TRANSFER_SHADOW_CASTER_NORMALOFFSET(o)
                return o;
            }

            float4 frag (v2f i) : SV_Target
            {
                SHADOW_CASTER_FRAGMENT(i)
            }
            ENDCG
        }
    }

    FallBack "Diffuse"
}
