# تقرير إنشاء مشروع Unity URP — IRON FRONT 3D

> هذا التقرير يصف ما هو موجود فعلياً في الفرع `unity-urp-migration` بعد التنفيذ،
> ويفرّق بصراحة بين ما تم التحقق منه وما لم يُختبر.

## 1) هل تم إنشاء مشروع Unity URP حقيقي؟

**نعم** — ليس مجلدات فارغة. المشروع في `UnityProject/` ويحتوي:

| العنصر | العدد | الملفات |
|---|---|---|
| مشاهد | 3 | `Loading.unity`, `MainMenu.unity`, `MainGame.unity` |
| سكربتات C# | 24 | Core, World, Player, Combat, AI, Loot, BattleRoyale, Vehicles, Progression, UI, Performance + Editor |
| Prefabs | 6 | `Player`, `Bot`, `LootCrate`, `Door`, `Vehicle_Jeep`, `LuckyWheel` |
| مواد URP Lit | 13 | 12 مادة عالم + `Resources/Materials/IF_Lit.mat` |
| صور textures | 6 | PNG حقيقية (أرضية، ضوضاء، معدن، صليب تصويب، عصا تحكم، لوحة HUD) |
| ملفات صوت | 3 | WAV حقيقية (محيط، طلقة، عجلة) |
| مجسمات | 2 | OBJ (`IF_LootCrate`, `IF_Jeep`) |
| ProjectSettings | 7 | ProjectSettings, GraphicsSettings, QualitySettings, EditorBuildSettings, TagManager, TimeManager, InputManager |
| Package manifest | 1 | URP 14.0.8 + uGUI + وحدات Unity |

كل ملف `.cs` / `.mat` / `.prefab` / `.unity` / `.asset` له `.meta` بـ GUID ثابت، وكل
مرجع GUID أو `fileID` داخل المشاهد والـPrefabs والمواد والإعدادات تم التحقق من أنه يُحل
إلى ملف موجود (`40 فحصاً ناجحاً، 0 خطأ`)، وكل ملفات المشاهد/الـPrefabs تُحلَّل كـYAML بنجاح.

## 2) إصدار Unity

`2022.3.20f1` (LTS) مع **URP 14.0.8**.
`ProjectVersion.txt`، و`manifest.json`، و`env.UNITY_VERSION` في الـworkflow، وGameCI
كلها على نفس الإصدار.

## 3) هل تم إعداد URP وربطه بالمشروع؟

**نعم، وبربط فعلي بالـGUID وليس ملفات يتيمة:**

- `UniversalRenderPipelineAsset`: `Assets/Settings/URP-Asset.asset`
  (GUID `348835b0bfafc307ffd3fb78aebf2bc6`)
- `UniversalRendererData`: `Assets/Settings/URP-Renderer.asset`
  (GUID `1625ae9c9c3eb2118c02e989b686b01c`)، والـPipeline Asset يشير إليه.
- `GraphicsSettings.asset`: `m_CustomRenderPipeline` = الـURP Asset. شادر
  `Universal Render Pipeline/Lit` **أُزيل** من **Always Included Shaders** (commit 974780b)
  بعد أن تسبّب في 2,359,296 متغير شادر (فشل Build #1). ملاحظة: `Shader.Find("Universal Render Pipeline/Lit")`
  في وقت التشغيل قد يفشل إذا لم يُضمَّن الشادر elsewhere (خطر معروف، 1 تحذير في validate).
- `QualitySettings.asset`: 3 مستويات (Low / Medium / High) وكل مستوى
  `customRenderPipeline` = نفس الـURP Asset.
- إعدادات الهاتف: MSAA 4x، Render Scale 0.9، ظل 1024px / 110م، HDR مغلق، V-Sync 0،
  60 FPS، Landscape.
- `Assets/Editor/ProjectSetup.cs` يعيد بناء/ربط URP تلقائياً عند فتح المشروع وقبل كل
  بناء CI، ويصلح أي مادة فقدت شادر URP.

## 4) هل تم إنشاء المشاهد والسكربتات؟

**نعم.** المشاهد الثلاثة موجودة في `EditorBuildSettings` بالترتيب
`Loading → MainMenu → MainGame`، وكل مشهد فيه كاميرا + شمس.
`MainGame.unity` يحتوي `WorldAnchors` (MapRoot, PlayerSpawn, BotsRoot, LootRoot,
VehiclesRoot) و`SpawnMarker`.

العالم التفصيلي (تضاريس 120×100 قطعة، ماء، مدينة 26 مبنى، قاعدة عسكرية 12 مستودعاً
و6 أبراج، غابة 380 شجرة، صحراء 140 صخرة و14 هضبة، طرق، جسر، منازل بأبواب قابلة
للفتح، مركبات، غنائم) **يُبنى إجرائياً وبشكل حتمي** من
`MapGenerator.Build(root, seed=1337)` عند بدء المباراة — وليس هندسة مخبوزة داخل ملف
المشهد. هذا خيار مقصود: مشهد قابل للتعديل + عالم متكرر النتيجة وحجم مستودع صغير.

الأنظمة المنقولة من v61: Battle Royale، 50 مقاتلاً (اللاعب + 49 Bot)، SOLO/DUO/SQUAD،
5 مناطق، أسلحة (6 أنواع، خانتان، تبديل/تعبئة)، غنائم (7 أنواع)، مركبات (Jeep/Bike/Boat
مع دخول/خروج وقيادة)، منطقة آمنة 7 مراحل، 4 دروبات (55–80 ثم 100–150)، عجلة حظ
14 قطاعاً، حفظ JSON محلي مع نسخة احتياطية وإصلاح تلف، تقدم (60 مرحلة، 3 فصول، عملات،
XP)، HUD، أزرار الهاتف (FIRE/AIM/ZOOM/JUMP/R/RELOAD/SWAP/USE/CRCH/PRNE/BOMB/RUN/RIDE)،
كاميرا كتف مع تصويب وتكبير، جلوس/انبطاح، وأداء تكيفي.

## 5) هل GitHub Actions جاهز؟

**نعم** — `.github/workflows/unity-android-build.yml`:

- مهمة `validate`: تشغيل `tools/unity/validate_project.py` (فحص ثابت لا يحتاج Unity)
  + كشف الترخيص.
- مهمة `unity-apk`: GameCI مع
  `projectPath: UnityProject`،
  `buildMethod: IronFront.EditorTools.ProjectSetup.BuildAndroidApk`،
  `androidExportType: androidPackage`، توقيع بالمفتاح الموجود في الأسرار.
- الناتج: **`Builds/IronFront3D.apk`**، يُرفع كـArtifact باسم `IronFront3D-unity-apk`
  ويُرفق بـGitHub Release عند وجود وسم.
- تحقق آلي أن الملف بناء Unity حقيقي: يجب أن يحوي `lib/arm64-v8a/libil2cpp.so`
  و`assets/bin/Data`، وإلا يفشل البناء. لذلك لا يمكن أن يُحتسب APK القديم كبناء Unity.
- بناء APK القديم من `project/` ما زال في workflow منفصل `apk.yml` فقط.

## 6) هل توجد أخطاء أو ملفات ناقصة؟

**لا أخطاء في الفحص الثابت** (39 نجاح / 1 تحذير (URP Lit خارج Always Included) / 0 خطأ)، وفيها:
وجود المجلدات والمحتوى، صحة `manifest.json`، صحة `ProjectVersion`، وجود وربط URP،
وجود المشاهد الثلاثة، **تحليل YAML فعلي لكل ملفات المشاهد والـPrefabs والمواد والإعدادات**،
وجود الـ24 سكربت مع GUID، وجود الـPrefabs، صلاحية ملفات PNG/WAV، وحلّ كل مراجع GUID/fileID.

هذا الفحص يعمل فعلياً في CI (مهمة `validate`) ونجح على `unity-urp-migration` و`main`
في التشغيلين `47010825688` و`47010829092`.

**ما لم يُختبر (بصراحة):**

1. **تُرجمت سكربتات C# بنجاح** في Build #1 (`AssetDatabase: script compilation time: 20.653741s`,
   `Tundra build success, 386 items`) — لا `error CS`. Player/IL2CPP/Gradle نجحت في Build #2.
2. **لم تُفتح ملفات المشهد/الـPrefab داخل Unity Editor** — بُنيت بصيغة Unity YAML
   وتم التحقق من تماسك GUIDs/fileIDs، لكن فتحها فعلياً يحتاج Unity.
3. **FPS الحقيقي على هاتف غير مقيس** — إعدادات 60 FPS والجودة التكيفية مضبوطة في
   الكود والإعدادات فقط.

## 7) هل تم بناء APK فعلياً من Unity؟

**نعم — Build #2 نجح** (Unity Cloud Build Automation، target `android-apk`).

- Build #1: C# compile نجح (20.65s، 386 items)، فشل في Player بسبب URP/Lit shader variants (2,359,296).
- إصلاح: حذف URP/Lit من Always Included Shaders (commit `974780b`).
- Build #2: Succeeded. APK = 20.43 MiB (21,421,735 bytes)، SHA256 `02e2208b...7866b`.
- التحقق: `lib/arm64-v8a/libil2cpp.so` (30.5 MB) + `assets/bin/Data` موجودان.
- رابط Unity Cloud: https://cloud.unity.com/organizations/11270744752452/projects/1daa3e59-d145-4bc5-ad8f-835c6deaf771/cloud-build/buildtargets/android-apk/builds/2/artifacts
- رابط تنزيل (ZIP مؤقت): https://uploadkb.com/download7079.html

GameCI (`unity-android-build.yml`) ما زال يحتاج ترخيص Unity (لم يُشغَّل).
