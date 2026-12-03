# IRON FRONT 3D — مشروع Unity URP

هذا المجلد يحتوي **مشروع Unity حقيقياً** جاهزاً للفتح في Unity **2022.3.20f1** مع **URP 14.0.8**.
كل البناء يحدث على خوادم GitHub (GameCI) — لا تحتاج جهازاً ولا تثبيت Unity Hub أو Unity Editor.

## STRUCTURE

```
UnityProject/
├── Assets/
│   ├── Scenes/      Loading.unity · MainMenu.unity · MainGame.unity
│   ├── Scripts/     24 سكربت C# (Core, World, Player, Combat, AI, Loot,
│   │                 BattleRoyale, Vehicles, Progression, UI, Performance)
│   ├── Editor/      ProjectSetup.cs (URP + PlayerSettings + buildMethod)
│   ├── Prefabs/     Player · Bot · LootCrate · Door · Vehicle_Jeep · LuckyWheel
│   ├── Materials/   12 مادة URP Lit (أرض، جدران، أسطح، طرق، ماء، أشجار، معدن، ذهب…)
│   ├── Settings/    URP-Asset.asset (UniversalRenderPipelineAsset)
│   │                 + URP-Renderer.asset (UniversalRendererData)
│   ├── Textures/    IF_Ground_Albedo.png · IF_Noise.png · IF_Metal_Grid.png
│   ├── Audio/       IF_Ambient_Loop.wav · IF_Shot_Rifle.wav · IF_Wheel_Tick.wav
│   ├── Models/      IF_LootCrate.obj · IF_Jeep.obj
│   ├── UI/          UI_Crosshair.png · UI_Joystick.png · UI_HudPanel.png
│   └── Resources/Materials/IF_Lit.mat  (المادة الأساسية للعالم، تضمن شادر URP داخل البناء)
├── Packages/manifest.json      URP 14.0.8 + uGUI + وحدات Unity
└── ProjectSettings/            ProjectSettings · GraphicsSettings · QualitySettings ·
                                EditorBuildSettings · TagManager · TimeManager · InputManager
```

## URP — مربوط فعلياً

| الملف | الوظيفة |
|---|---|
| `Assets/Settings/URP-Asset.asset` | `UniversalRenderPipelineAsset` (GUID `348835b0bfafc307ffd3fb78aebf2bc6`) |
| `Assets/Settings/URP-Renderer.asset` | `UniversalRendererData` (GUID `1625ae9c9c3eb2118c02e989b686b01c`) |
| `ProjectSettings/GraphicsSettings.asset` | `m_CustomRenderPipeline` يشير إلى URP Asset، وشادر URP Lit داخل Always Included Shaders |
| `ProjectSettings/QualitySettings.asset` | 3 مستويات (Low/Medium/High) وكلها `customRenderPipeline` = URP Asset |

إعدادات الهاتف: MSAA 4x، Render Scale 0.9، ظل اتجاهي 1024px بمسافة 110م، HDR مغلق،
V-Sync مغلق، هدف 60 FPS، Landscape، IL2CPP + ARM64، minSdk 24، targetSdk تلقائي،
الاسم `IRON FRONT 3D`، الحزمة `com.ironfront.game`، versionCode 62.

`Assets/Editor/ProjectSetup.cs` يعمل `[InitializeOnLoad]` وأيضاً قبل كل بناء CI:
يعيد إنشاء URP Asset/Renderer إذا كانا ناقصين، يربطهما بـ GraphicsSettings وكل مستويات
الجودة، يصلح أي مادة فقدت شادر URP، يضبط PlayerSettings وبناء المشاهد، ثم يبني APK.
لذلك لا يمكن أن يبقى URP «ملفاً غير مرتبط» حتى لو فُقد أحد الملفات.

## المشاهد

| المشهد | المحتوى |
|---|---|
| `Loading.unity` | كاميرا + شمس + `LoadingScreen` (ينتقل إلى MainMenu) |
| `MainMenu.unity` | كاميرا + شمس + هدف كاميرا اللوبي |
| `MainGame.unity` | كاميرا + شمس + مراسي العالم `WorldAnchors` (MapRoot, PlayerSpawn, BotsRoot, LootRoot, VehiclesRoot) + `SpawnMarker` |

العالم نفسه (تضاريس، بحيرات، مدينة، قاعدة عسكرية، غابة، صحراء، جسر، منازل بأبواب حقيقية،
أشجار/صخور/هضاب، طرق، مركبات، غنائم، 49 Bot، منطقة آمنة، دروبات، عجلة الحظ) يُبنى
إجرائياً بشكل حتمي من `MapGenerator.Build(root, 1337)` عند بدء المباراة، لذلك الحجم
المستودعي صغير والبناء متكرر النتيجة.

## البناء السحابي

`.github/workflows/unity-android-build.yml`:

1. **validate** — `python3 tools/unity/validate_project.py` (فحص ثابت بلا Unity) + كشف الترخيص.
2. **unity-apk** — GameCI: `projectPath: UnityProject`، `buildMethod:
   IronFront.EditorTools.ProjectSetup.BuildAndroidApk`، الناتج **`Builds/IronFront3D.apk`**،
   يُرفع كـ Artifact باسم `IronFront3D-unity-apk` ويُرفق بالإصدار.
   يُشترط وجود `lib/arm64-v8a/libil2cpp.so` و`assets/bin/Data` وإلا يفشل البناء —
   أي أنه لا يمكن اعتبار ملف آخر «بناء Unity».

**بدون ترخيص**: تُتخطى مهمة `unity-apk` (لا تفشل) ولا يُنتج Unity أي APK.
للتشغيل: Settings → Secrets → Actions، أضف `UNITY_LICENSE` (ملف `.ulf`)،
أو `UNITY_SERIAL` + `UNITY_EMAIL` + `UNITY_PASSWORD`، ثم:

- Actions → **Unity Android Build** → Run workflow، أو
- أي push يلمس `UnityProject/**`.

`KEYSTORE_BASE64` / `KEYSTORE_PASSWORD` / `KEY_ALIAS` / `KEY_PASSWORD` تُستخدم لتوقيع APK.

## APK القديم

بناء HTML/WebView القديم من `project/` ما زال في workflow منفصل:
`.github/workflows/apk.yml`. لا يُحتسب أبداً كبناء Unity.

## أدوات محلية (اختيارية للمراجعة فقط)

```bash
python3 tools/unity/generate_assets.py   # يعيد توليد المشاهد/المواد/الإعدادات (حتمي)
python3 tools/unity/generate_media.py    # يعيد توليد الصور/الصوت/المجسمات
python3 tools/unity/validate_project.py  # فحص المشروع كاملاً بلا Unity
```
