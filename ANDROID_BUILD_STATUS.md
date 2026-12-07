> ### ⛔ v72 — الكود جاهز على `main`، والبناء متوقف بحجب الفواتير في Unity Cloud
>
> | البند | القيمة |
> |---|---|
> | الالتزام | `50da8df` (الكود) + `526848f` (تشخيص الـworkflow) |
> | تشغيل الـworkflow | 47723748962 (فشل) |
> | رسالة Unity Cloud | `POST …/builds → HTTP 500: {"detail":"Billing denied request. errorCannotStartBuild for orgForeignKey"}` |
>
> **الإصلاح المصدری (v72):** كل سطح كان يُرسم بشيدر `Standard` (PBR) الذي يضيف انعكاس السماء
> والتعرّض على الشمس 1.15، فصار العالم والجندي أبيض باهت على Mali. الآن اللعبة ترسم بشيدراتها
> الخاصة: `IronFront/Surface` (نسيج × لون × (شمس + إضاءة محيطة) بحد أقصى 1)،
> `IronFront/SurfaceBlend` للزجاج والماء، و`IronFront/Sky` سماء متدرجة بلا تعرّض. الضباب يبدأ من
> 260م حتى لا يُغسل اللاعب. وأُضيف **BATTLE LOBBY** (الوضع/السكواد/الخريطة/50 مقاتل/عدّاد 6 ثوانٍ/
> `DEPLOY NOW`/`BACK`) قبل نزول الجزيرة، ولا تبدأ المباراة إلا منه. `RenderGuard` لا يفحص الإطار
> إلا بعد بناء العالم ولا يعطّل كاميرا اللاعب إن كانت في مكانها.
>
> **لماذا لا يوجد APK جديد:** Unity Build Automation يرفض بدء أي بناء:
> `Billing denied request. errorCannotStartBuild`. هذا قرار فواتير/اشتراك على منظمة Unity Cloud،
> وليس خطأ في المشروع. وبيئة العمل هنا بلا Unity Editor وبلا رخصة لـGameCI.
>
> **المطلوب لاستئناف البناء:** تفعيل خطة Unity Cloud Build/Build Automation للمنظمة (أو تجديد
> الدفع)، ثم تشغيل `Unity Cloud Build (Build Automation)` من صفحة Actions. البديل: إضافة
> `UNITY_LICENSE` (أو `UNITY_EMAIL` + `UNITY_PASSWORD`) كـSecret ليعمل `Unity Android Build` (GameCI).
>
> ### ✅ Unity Build #18 (v70) — إزالة URP من مسار الرسم
>
> | البند | القيمة |
> |---|---|
> | Target / Build | `android-apk` / **#18** (commit `1777a32`) |
> | الناتج | `IronFront3D.apk` — 29,754,892 بايت |
> | SHA256 | `29122e087a7415dc0220845cc7ea317cf1736cc6dc28de382b00ea94d70a3b02` |
> | رابط دائم | https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk |
> | تشغيل الـworkflow | https://github.com/crypto4win1/iron-front-3d/actions/runs/47598470622 |
>
> **دليل الجهاز (v69):** `frame colours=1 avg=RGBA(0,0,0)` + `renderers=10758` + `pipeline=UniversalRenderPipelineAsset`
> + `api=OpenGLES3 gpu=Mali-G76 MC4` ⇒ URP لا يُصيّر إطاراً إطلاقاً (ولا حتى لون التفريغ).
>
> **الإصلاح (v70):** `m_CustomRenderPipeline: {fileID: 0}` (Built-in)، شيدر Standard في Always Included
> (مؤكد داخل APK في `Resources/unity_builtin_extra`)، تجاهل `IF_Lit` خارج URP، وإطفاء MSAA/HDR.
> تقرير الرسومات يعرض الآن اسم شيدر الإضاءة.
>
> **ملاحظة:** حجم الـAPK زاد إلى 29.8MB لأن متغييرات شيدر Standard تُبنى الآن داخله.
>
> ### ✅ Unity Build #17 (v69) — إصلاح الشاشة البيضاء + لوبي DEPLOY
>
> | البند | القيمة |
> |---|---|
> | Target / Build | `android-apk` / **#17** (commit `dbcb981`) |
> | الناتج | `IronFront3D.apk` — 23,845,952 بايت |
> | SHA256 | `d5e4acf5f3e7eb0397c87b6be18b4190653999977884f677ddf70ecaa7022585` |
> | رابط دائم | https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk |
> | تشغيل الـworkflow | https://github.com/crypto4win1/iron-front-3d/actions/runs/47596491994 |
>
> **التشخيص:** فحصتُ محتوى APK الحقيقي: كل الشيدرات المطلوبة (`URP/Lit`, `Skybox/Procedural`, `CoreBlit`,
> `UI/Default`, `Unlit/Color`) وكل الأسماء النسيجية (`IF_Grass` … `Materials/IF_Lit`) موجودة داخل
> `assets/bin/Data`. إذن لا شيء ناقص من الأصول — ما يضيع هو **صورة الكاميرا**، لا الواجهة. السبب المرجّح:
> بناء Android بقائمة الرسوم الافتراضية (Vulkan أولاً) مع URP.
>
> **الإصلاح:** `m_BuildTargetGraphicsAPIs` في `ProjectSettings.asset` تفرض `OpenGLES3` (`0b000000`،
> `m_Automatic: 0`)، و`mobileMTRendering.Android: 0`.
> **حارس إطار**: `RenderGuard.cs` يقرأ صورة الكاميرا فعلياً كل بضع ثوانٍ ويصلح السماء/موضع الكاميرا/المواد،
> ثم يعرض تقريراً على الشاشة إن بقي الإطار فارغاً.
> **واجهة**: أشرطة الصحة/الدرع (كانت `Filled` بلا Sprite = غير مرئية) وعصا التحكم أصبحت مرئية، ولوبي جديد
> من لوحتين مع بطاقات SOLO/DUO/SQUAD وسطر إصدار يوضح خط الرسوم.
>
> **ما لم يُختبر:** لا جهاز أندرويد ولا `adb` ولا `/dev/kvm` هنا، فالتشغيل الفعلي غير ممكن — التحقق المتاح:
> نجاح البناء #17 + وجود سلاسل اللوبي والحارس داخل APK + عمل رابط التحميل. جرّب النسخة وأرسل لقطة شاشة
> لتقرير الرسومات إن ظهرت.
>
> ### ✅ Unity Build Automation — Build #16 (نجح، 2026-12-06) — نسخة v68: جنود Humanoid + واجهة مباراة كاملة
>
> | البند | القيمة |
> |---|---|
> | Target / Build | `android-apk` / **#16** |
> | الفرع / المصدر | `main` عند `cfddc5d` |
> | Unity / Builder | 2022.3.62f3 / Windows 11 24H2 |
> | الناتج | `IronFront3D.apk` — 24,619,516 بايت |
> | SHA256 | `f0f3a797e442e64071a9c10b898591cbf666cafaacb3ad7e6e8ec4546c11f3e0` |
> | التحقق | `lib/arm64-v8a/libil2cpp.so` (30.78 MB) + `libunity.so` + `assets/bin/Data` + `global-metadata.dat` ✅ |
> | تشغيل الـworkflow | https://github.com/crypto4win1/iron-front-3d/actions/runs/47589816349 |
> | الـArtifact | `IronFront3D-unity-cloud-apk` في نفس التشغيل |
> | ملف جاهز | `download/IronFront3D-v68-battle-royale.apk` في مساحة العمل |
>
> **ما تغيّر في هذه النسخة (v68):**
> - **شخصيات Humanoid حقيقية**: هيكل عظمي كامل (حوض، عمود فقري، صدر، رقبة، رأس، كتف/مرفق/كف،
>   ورك/ركبة/قدم) مع مشي/جري/ركوع/زحف/تصويب بيدين/ارتداد/تعبئة/إصابة/سقوط، وتثبيت الأقدام على الأرض.
> - **ذكاء أعداء**: حالات دورية → إنذار → اشتباك → التفاف، مع خط رؤية، نيران متقطعة، مناورة جانبية،
>   تفادي عوائق وماء، وLOD (تحديث أبطأ ورسم يتوقف بعد 190 متراً).
> - **بيئة**: نوافذ مؤطرة وشرفات وأثاث داخلي، مستودعات بأرصفة تحميل وحاويات، أبراج مراقبة،
>   مهبط طائرات، خيام، مستودع وقود، أعمدة إنارة، سيارات محطمة، غابات متعددة الطبقات، طرق بعلامات.
> - **مركبات**: جيب/دراجة/قارب مفصّلة، عجلات تدور، ميل الهيكل مع الأرض، أضواء، انفجار عند التدمير.
> - **واجهة المباراة**: خريطة مصغرة، عدّاد المنطقة، سجل قتل، اسم السلاح، علامة إصابة، صوت إطلاق 3D.
> - **إصلاحات أساسية**: بندقية اللاعب لا تصطدم بجسمه في التصويب/الرماية، تثبيت نصوص الواجهة على الحواف.
>
> **سجل البناء:** #13 فشل (`CS0102` تسمية `Tracer`)، #14 فشل (`Light.angle`)، #15 نجح (الشخصيات + البيئة
> + الواجهة)، #16 نجح (الإصلاحات النهائية). الأخطاء قُرِئت آلياً عبر `uba.py log` وworkflow
> `Unity Cloud Build Log` بدون فتح لوحة Unity.
>
> **لم يُختبر على جهاز أندرويد** (لا جهاز في هذه البيئة). المطلوب: حذف النسخة القديمة أولاً (توقيع مختلف)،
> ثم تثبيت هذا الملف، والتأكد أن أول شاشة هي اللوبي وأن `logcat` يظهر `[IRON FRONT][CHAR] player rig ready`.
>
> ### ✅ Unity Build Automation — Build #12 (نجح، 2026-12-05) — أول APK يحتوي إصلاح اللوبي
>
> | البند | القيمة |
> |---|---|
> | Target / Build | `android-apk` / **#12** |
> | الفرع / المصدر | `main` عند `2f74c32` (يتضمن `5f596fc` و`8b21d81` = إصلاح اللوبي كاملاً) |
> | Unity / Builder | 2022.3.62f3 / Windows 11 24H2 |
> | الناتج | `IronFront3D.apk` — 24,510,125 بايت |
> | SHA256 | `412750f2d53153752e634dc878ace0b9188ebfcc8d0f88495d7a36beb840e232` |
> | التحقق | `lib/arm64-v8a/libil2cpp.so` (30.6 MB) + `libunity.so` + `assets/bin/Data` ✅ |
> | تشغيل الـworkflow | https://github.com/crypto4win1/iron-front-3d/actions/runs/47467726903 |
> | الـArtifact | `IronFront3D-unity-cloud-apk` في نفس التشغيل |
>
> **إصلاحات مسار الأتمتة (`tools/unity/uba.py` + `unity-cloud-build.yml`):**
> - `--timeout` كان يُمرَّر بعد اسم الأمر الفرعي فيرفضه argparse → نُقل قبل `build`.
> - رد إنشاء البناء في V2 يأتي كقائمة عنصر واحد → كان السكربت يظنه فاشلاً بينما البناء بدأ فعلاً.
> - تنزيل الـArtifact كان يستخدم المسار الكامل بدل اسم الملف ويرفض 303 → الآن يُقرأ جسم الـ303
>   (`download_link`) ويُجرَّب كل ملف `.apk` في البناء باسمه المجرد.
> - صار الـworkflow يقبل `build_number` لمتابعة بناء قائم وتنزيله بدل إهدار بناء جديد.
>
> **لم يُختبر على جهاز بعد:** لا جهاز أندرويد في هذه البيئة. المطلوب من المستخدم: تثبيت APK،
> ثم التأكد أن أول ما يظهر **اللوبي** (SOLO/DUO/SQUAD + `v68`) لا مباراة ولا شاشة بيضاء.
>
> ### v68 — السبب الجذري الثالث: الواجهة تُرسم فوق شاشة بيضاء (لا رسومات ولا عالم)
>
> الصورة المرسلة من الجهاز أظهرت HUD اللعبة (ALIVE: 50، أزرار FIRE/AIM/RUN ...) فوق خلفية بيضاء تماماً:
> أي أن **الـ Canvas (ScreenSpaceOverlay) كان يُركَّب بواسطة المحرك** بينما **كاميرا URP لم تُنتج إطاراً**.
> اللوحة لا تعتمد على الكاميرا، لذلك بقيت ظاهرة وحدها.
>
> **السبب الجذري:** ملف `Assets/Settings/URP-Renderer.asset` كُتب يدوياً بلا كتلة `shaders:` ولا
> `postProcessData`. هذه الموارد يملؤها محرر Unity تلقائياً (`ResourceReloader`) **في المحرر فقط**، ولا يوجد
> أي كود يملؤها في بناء Player. مع `m_IntermediateTextureMode: 1` (Always) يرسم URP المشهد في نسيج وسيط
> ثم ينفّذ Blit أخير إلى الشاشة عبر `blitPS` — وبما أنه `null` في الـ APK، لم يصل أي بكسل إلى الشاشة.
> لا استثناء ولا خطأ في السجل: شاشة فاضية (بيضاء) + واجهة تعمل. هذا يفسّر أيضاً لماذا لم يُصلح v66/v67 المشكلة.
>
> **الإصلاح:**
> - `URP-Renderer.asset` أُعيد كتابته بكل موارد URP 14 المطلوبة: `shaders` (blitPS, copyDepthPS, samplingPS,
>   stencilDeferredPS, fallbackErrorPS, materialErrorPS, coreBlitPS, coreBlitColorAndDepthPS, cameraMotionVector,
>   objectMotionVector) و`postProcessData` و`xrSystemData` و`debugShaders` — بنفس GUIDات حزمة URP 14.0.8.
> - `m_IntermediateTextureMode: 0` (Auto) و`m_RenderScale: 1` و`m_MSAA: 2` في `URP-Asset.asset` — لا نسيج وسيط
>   ولا Blit إجباري عندما لا يوجد Post-processing.
> - `Assets/Editor/ProjectSetup.cs`: قبل كل بناء يتحقق `NeedsRepair()` من وجود `postProcessData` وكل Shader في
>   `shaders`، وإذا كان أي منها `null` يُعاد إنشاء الأصل من `CreateInstance<UniversalRendererData>()` (يملأ
>   المحرر الموارد تلقائياً) — فلا يمكن أن يُشحن أصل نصف مهيأ مرة أخرى.
> - `URP Lit` أُضيف إلى Always Included Shaders (المادة موجودة أصلاً في `Resources/Materials/IF_Lit.mat`).
>
> **تشخيص مضمّن جديد (`RenderDiag.cs` على GameRoot) — يثبت الحالة من logcat:**
> | الوسم | ماذا يثبت |
> |---|---|
> | `[IRON FRONT][GFX] pipeline=UniversalRenderPipelineAsset \| shaderLevel=.. \| device='..'` | أي خط أنابيب فعّال على الجهاز |
> | `[IRON FRONT][GFX] renderer[0] UniversalRendererData \| shaderResources=OK (N shaders) \| postProcessData=ok` | أن موارد URP مكتملة (أو `MISSING` مع أسماء الناقص) |
> | `[IRON FRONT][GFX] camera ready \| clear=Skybox \| skybox=Skybox/Procedural \| culling=0xFFFFFFFF` | إعداد الكاميرا |
> | `[IRON FRONT][GFX] renderers=.. visible=.. \| camera=.. \| pos=.. \| fov=..` | هل يوجد مجسم داخل مخروط الرؤية |
> | `[IRON FRONT][GFX] RENDER CHECK colours=N -> 3D OK / BLANK FRAME` | **دليل فعلي**: الكاميرا تُصيَّر إلى RenderTexture ويُعدّ عدد الألوان المختلفة |
>
> **تحسينات الرسومات (v68):**
> - 12 خامة إجرائية 512×512 (`tools/unity/gen_textures.py` → `Assets/Resources/Textures`): عشب، تراب، رمل،
>   خرسانة، جبس، قرميد، خشب، معدن، صدأ، أسفلت، صخر، أوراق شجر، لحاء — كلها tileable مع `.meta` وGUID ثابت.
> - `Prim` أصبح مكتبة مواد كاملة (`Smoothness`/`Metallic`/`Tiling` لكل سطح) + `Surf` (لوحة أسطح موحّدة)،
>   والماء شفاف فعلياً (Blend/`_SURFACE_TYPE_TRANSPARENT`/RenderQueue Transparent).
> - `MapGenerator` يستخدم الأسطح الحقيقية للأرض والطرق والمباني والأشجار والصخور والجسر والمركبات.
> - سماء Procedural Skybox + ضباب جوي يطابق الأفق + إضاءة ثلاثية الاتجاه (Trilight) + شمس مرجعية.
> - أزرار ثلاثية الأبعاد (`UIKit`): ظل + حافة سفلية بارزة + وجه مستدير 9-slice + لمعة علوية + أنيميشن ضغط،
>   للقائمة (SOLO/DUO/SQUAD) ولأزرار اللعب (FIRE/AIM/JUMP/RUN ...).
>
> **لم يُبنَ ولم يُختبر:** لا Unity Editor ولا جهاز ولا مفاتيح UBA في هذه البيئة. المطلوب: Build على Unity Cloud
> (target `android-apk`، APK، Debug keystore) من آخر commit، ثم:
> `adb logcat -s Unity | grep -E "IRON FRONT.*(GFX|STARTUP)"` — يجب أن يظهر `RENDER CHECK ... 3D OK`.

# حالة بناء Android (سحابي)

آخر تحديث: 2026-12-04 — كل ما هنا يُنفَّذ على خوادم GitHub أو Unity Cloud فقط.

> ### v67 — السبب الجذري الثاني: القائمة تُرسم ولا تستجيب للَّمس
>
> فحص كامل لمسار `Loading → MainMenu → SOLO` أثبت أن **البناء سليم** (المشاهد الثلاثة موجودة ومفعّلة في
> `EditorBuildSettings.asset`، أزرار SOLO/DUO/SQUAD مربوطة عبر `Button.onClick.AddListener`، ولا لوحة شفافة
> تحجب اللمس، و`activeInputHandler = 0` أي Input Manager القديم ليعمل `StandaloneInputModule`).
>
> **الخلل:** كان `EventSystem` يُنشأ كـ GameObject جذري مستقل، لا كابنٍ لـ `GameRoot` المحمي بـ `DontDestroyOnLoad`،
> بينما `UICanvas` نفسه ابن لـ `GameRoot`. أي تحميل مشهد بوضع `Single` (Loading ← MainMenu) قد يُسقط ذلك
> الـ EventSystem، فتبقى اللوحة **تُرسم** (لأنها في GameRoot) بينما **لا يوجد أي Pointer Input Module** يحوّل
> اللمسة إلى `Button.onClick`. النتيجة الحرفية لما رآه المستخدم: القائمة ظاهرة، والضغط على SOLO لا يفعل شيئاً،
> بلا استثناء وبلا سطر في السجل — ولهذا لم يُصلحه إصلاح `InputManager.asset` في v66.
>
> **الإصلاح في `Assets/Scripts/UI/UIManager.cs`:**
> - `UIManager.EnsureEventSystem(Transform owner)` — نقطة واحدة تضمن وجود EventSystem واحد سليم مع
>   `StandaloneInputModule`، وتُنشئه **تحت GameRoot** (أي داخل مشهد DontDestroyOnLoad) فيصبح بنفس عمر اللوحة.
> - إعادة تأكيده عند **كل** تغيير مشهد (`GameManager.OnSceneLoaded`) وكل ثانيتين في `UIManager.Update`
>   (إن اختفى → يُعاد إنشاؤه مع `Debug.LogWarning`).
> - `MobileInput` يستخدم نفس الدالة بدل نسخته الخاصة — EventSystem واحد فقط.
>
> **تشخيص مضمّن (logcat):**
> | الوسم | ماذا يثبت |
> |---|---|
> | `[IRON FRONT][BOOT] build scenes (3): Loading MainMenu MainGame` | أن مشهد المعركة فعلاً داخل الـ APK |
> | `[IRON FRONT][INPUT] down XxY \| EventSystem=ok/MISSING \| hits=N \| top=...` | أن اللمسة وصلت الشاشة، وهل أصابت زراً |
> | `[IRON FRONT][UI] tap 'SOLO' \| EventSystem=ok \| state=Menu` | أن `Button.onClick` اشتغل فعلاً |
> | `[IRON FRONT][UI] StartMode(Solo) requested.` | أن المعالج انتقل لبدء المباراة |
> | `[IRON FRONT][FLOW] loading 'MainGame' ... → scene 'MainGame' ready in N ms` | أن تحميل المشهد بدأ واكتمل |
> | `[IRON FRONT][STARTUP] >> stage` + `stage N ms (total M ms)` | مهلة كل مرحلة من بناء المباراة |
> | `[IRON FRONT][STARTUP] ===== routine exit after N ms \| lastStage=...` | آخر مرحلة دخلها البناء حتى لو حصل استثناء (finally) |
> | `[IRON FRONT][EXC] ...` | أي استثناء غير ملتقط مع الـ stack trace |
>
> **إضافات أخرى في v67:**
> - `StartMode` يطبع ويُظهر `STARTING SOLO MATCH...` تحت الأزرار فوراً — تغذية راجعة بدل "لم يحدث شيء".
> - `GameManager.LoadScene` أصبح `LoadSceneAsync` بسجل بداية/نهاية، و**أُزيل** المسار الذي كان يبني العالم
>   داخل مشهد القائمة إذا كان `MainGame` مفقوداً (كان يمكن أن يُنتج "مباراة" بلا مشهد معركة).
> - `StartMatchRoutine` محاط بـ `try/finally` فتُصفَّر `_starting` دائماً، والـ watchdog (45 ثانية) يذكر `lastStage`.
> - `GameConfig` → `VersionCode 67` / `VersionName 67.0` ونص القائمة `v67`.
>
> **الخطوة التالية:** Build جديد على Unity Cloud من آخر commit على `unity-urp-migration` (target `android-apk`،
> APK لا AAB، Debug keystore)، ثم على الجهاز:
> `adb logcat -s Unity | grep "IRON FRONT"` — وإن ظهر `[INPUT] ... EventSystem=MISSING` أو `hits=0` فهذا يحدد
> السبب بدقة في ثانية واحدة.
>
> **لم يُختبر على جهاز:** لا يوجد Unity Editor ولا جهاز أندرويد ولا مفاتيح Unity Build Automation في هذه البيئة،
> لذلك لا يُدّعى أن الإصلاح مُثبَت — الدليل الوحيد المتاح هو المراجعة الساكنة + الفحص الآلي (39 فحصاً).

> **v66 (ROOT CAUSE of the frozen menu — الإدخال/المحاور):** الـ APK الحقيقي المُختبَر (v63) كان يُظهر القائمة ثم لا يستجيب لأي لمس.
> السبب الجذري: `ProjectSettings/InputManager.asset` كان يحتوي 7 محاور فقط، بلا `Submit` ولا `Cancel`،
> وبإعدادات خاطئة (`Horizontal`/`Vertical` بـ `invert: 1` و`positiveButton: Horizontal`، و`Mouse Y` على `axis: 0`).
> بعد أول لمسة يختار `StandaloneInputModule` الزر كـ selected، وفي الإطار التالي يستدعي `Input.GetButtonDown("Submit")`
> فيرمي `ArgumentException` داخل `Process()`، فيُجهَض معالجة المؤشر قبل `ProcessMouseEvent()` كل إطار → قائمة "معلّقة".
> الإصلاح:
> - `InputManager.asset` أُعيد إلى مجموعة المحاور القياسية الكاملة (11 محوراً: Horizontal/Vertical/Fire1-3/Jump/Mouse X-Y-ScrollWheel/Submit/Cancel).
> - `EventSystem.sendNavigationEvents = false` في `UIManager` و`MobileInput` — لعبة لمس فقط، فلا يمكن لأي محور ناقص أن يقتل إدخال المؤشر مرة أخرى.
> - `GameManager.StartMatch`: حماية من البدء المزدوج + إخفاء القائمة فوراً وطباعة "Generating world..." (بدل شاشة تبدو معلّقة) + watchdog 45 ثانية يعيد للقائمة بدل شاشة ميتة.
> - `GameConfig` → `VersionCode 66` / `VersionName 66.0`، ونص القائمة `v66`.
> requires a new Unity Cloud build (Build #6) to produce a new APK (v66).
>
> **v66 — سجلات توقيت لكل مرحلة (logcat):** أُضيفت قياسات زمنية حتى يُعرف سبب أي تجمّد مستقبلاً من السجل مباشرةً،
> لا بالتخمين. كل مرحلة تطبع سطراً واحداً بالوسم `[IRON FRONT][STARTUP]` مع زمنها الصافي والزمن التراكمي:
> `toast-ui → first-frame → clear-world → world-root → map-build → player → camera → loot → bots → safe-zone → drops → lucky-wheel → second-frame → hud → mobile-input`،
> ثم سطر ختامي `===== StartMatch done in N ms | interiors=… | spawn=…`.
> وداخل بناء الخريطة (`[IRON FRONT][MAP]`): `terrain → water → regions → roads → bridge → vehicles` + `build done in N ms`.
> وسبب التخطي يُسجَّل أيضاً: إذا نُقر زر أثناء بناء جارٍ تُطبع `StartMatch ignored: a match start is already running (N ms in)`.
> **الخطوة التالية:** بناء جديد (Build #6) من آخر commit على `unity-urp-migration`، ثم عند أول تجمّد:
> `adb logcat -s Unity | grep "IRON FRONT"` — آخر سطر مطبوع يحدد المرحلة المتوقفة بالضبط.
>
> **v64 (freeze/perf fix):** بعد Build #4 (v63) الذي نجح but froze on menu/start، تم إصلاح أسباب التجمّد:
> - `Prim.Mat` يُخزّن Material مؤقتاً حسب اللون (آلاف Materials → dozens) (أكبر سبب).
> - `BotManager` يُنشئ 49 bot على عدة frames (coroutine).
> - `LootManager.SpawnRoutine` coroutine.
> - `UIManager.Panel` يضبط `raycastTarget=false` (حتى لا تحجب الأزرار).
> - `PerformanceManager` حماية من `QualitySettings` فارغة.
> - requires a new Unity Cloud build (Build #5) to produce a new APK (v64).
>
> **v65 (compile fix):** Build #5 (v64) فشل في ترجمة C# بسبب `Prim.cs`: `key = ...` بدون إعلان متغير (CS0103). الإصلاح: `int key = ...`. تم также bump إلى v65. requires a new Unity Cloud build (Build #6) to produce a new APK (v65).

> **مسار البناء الموصى به الآن: Unity Build Automation (Unity Cloud)** — ترخيص Unity مضمّن في الخدمة
> فلا حاجة لأي سر ترخيص. الإعدادات خطوة بخطوة في [`UNITY_BUILD_AUTOMATION.md`](UNITY_BUILD_AUTOMATION.md)،
> والتشغيل/التنزيل عبر `python3 tools/unity/uba.py`.
> **شُغِّل وأنتج APK:** Build #1 (فشل: shader variants) → إصلاح → **Build #2 (نجاح)**. Target `android-apk`، branch `unity-urp-migration`، Unity 2022.3.62f3 (closest)، Builder OS Windows 11 24H2.

## 1) مشروع Unity URP

| البند | الحالة |
|---|---|
| مشروع Unity في المستودع | ✅ `UnityProject/` — 24 سكربت C# + 3 مشاهد + 6 Prefabs + 13 مادة + URP Asset/Renderer + 7 ملفات ProjectSettings |
| إصدار Unity / URP | `2022.3.20f1` / URP `14.0.8` |
| ربط URP | ✅ `GraphicsSettings` + كل مستويات `QualitySettings` تشير إلى `Assets/Settings/URP-Asset.asset` |
| Workflow البناء | ✅ `.github/workflows/unity-android-build.yml` (push + workflow_dispatch + release) |
| فحص المشروع بلا Unity | ✅ مهمة `validate` تشغّل `tools/unity/validate_project.py` (40 فحصاً) |
| المخرج | `Builds/IronFront3D.apk` — APK وليس AAB (`androidExportType: androidPackage`) |
| تحويل C# إلى APK | ✅ **Build #2 نجح** (Unity Cloud Build Automation) — C# compile 20.65s (386 items)، Player/IL2CPP/Gradle OK |
| رسالة السجل الحقيقية | Build #1: `Universal Render Pipeline/Lit has too many Shader variants (2359296)` — أُصلح (commit 974780b). Build #2: Succeeded. |

الأسرار الحالية في المستودع: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` فقط.
لا يوجد `UNITY_LICENSE` / `UNITY_SERIAL` / `UNITY_EMAIL` / `UNITY_PASSWORD`.

Unity لا يمكن تفعيله في CI دون ترخيص يملكه صاحب الحساب، ولا يجوز تجاوزه تقنياً أو قانونياً.
بمجرد إضافة `UNITY_LICENSE` (أو `UNITY_SERIAL`+`UNITY_EMAIL`+`UNITY_PASSWORD`) تعمل مهمة
`unity-apk` تلقائياً، وتظهر أخطاء الترجمة إن وُجدت ويتم إصلاحها من سجلات التشغيل.

تحقق البناء الآلي يرفض أي ملف لا يحتوي `lib/arm64-v8a/libil2cpp.so` و`assets/bin/Data`،
أي أن بناء Unity لا يمكن الخلط بينه وبين بناء HTML القديم.

## 4) Unity Build Automation — Build #2 (SUCCESS)

| البند | القيمة |
|---|---|
| Build # | 2 |
| Target | `android-apk` |
| Branch | `unity-urp-migration` (commit `974780b`) |
| Unity | 2022.3.62f3 (closest لـ 2022.3.20f1) |
| Builder OS | Windows 11 24H2 |
| Output | APK (ليس AAB) — `IronFront3D.apk` |
| الحجم | 20.43 MiB (21,421,735 bytes) |
| SHA256 | `02e2208b647e06ff447e550a8e1f29d35d4af9911825fa48cd99c6984177866b` |
| التحقق | ✅ `lib/arm64-v8a/libil2cpp.so` (30.5 MB) + `assets/bin/Data` موجودان |
| رابط تنزيل (مؤقت) | https://uploadkb.com/download7079.html (ZIP يحتوي APK) |
| رابط Unity Cloud | https://cloud.unity.com/organizations/11270744752452/projects/1daa3e59-d145-4bc5-ad8f-835c6deaf771/cloud-build/buildtargets/android-apk/builds/2/artifacts |

## 5) Unity Build Automation — Build #3 (FAILED → fixed)

- **Build #3** (target `android-apk`، branch `unity-urp-migration`، commit `87a66dc`): فشل في **ترجمة C#**:
  `Assets/Scripts/World/MapGenerator.cs(30,26): error CS0103: The name 'StartCoroutine' does not exist in the current context`.
  - السبب: `MapGenerator` فئة `static` (ليست MonoBehaviour) فـ `StartCoroutine` غير متوفر внутриها. السطر كان `yield return StartCoroutine(BuildRegions(...))`.
  - الإصلاح (commit جديد): `yield return BuildRegions(...)` — `BuildRegions` هي `IEnumerator` بالفعل.
  - إضافياً: `ProjectSettings/InputManager.asset` — `snap: 1000` (تجاوز byte) → `0` لمحاور Fire1/Jump (تحذير `Failed to convert 1000 to an unsigned 8 bit int`).
  - لا توجد أخطاء ترجمة أخرى في Build #3 (المترجم توقف عند first error، لكن لا أخطاء أخرى مذكورة).
- **الإجراء التالي:** إعادة تشغيل Unity Cloud Build #4 (target `android-apk`، branch `unity-urp-migration`، commit الجديد) من Unity Dashboard، ثم إرسال Artifacts URL/ZIP للوكيل → استخراج APK → التحقق SHA256 + libil2cpp/assets → رفع إلى GitHub Release v63 → تحديث الوثائق → push.

## 2) APK القابل للتثبيت الآن (بدون ترخيص Unity)

البناء القديم من `project/` يعمل في workflow **منفصل**: `.github/workflows/apk.yml`
(لم يعد جزءاً من workflow الـUnity):

- الحزمة: `com.ironfront.game`
- التوقيع: `apksigner` (مفتاح من أسرار المستودع)
- التحميل الدائم (النسخة القديمة HTML): `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk` (قبل v62)

هذا APK تشغيله حقيقي على الهاتف، لكنه **ليس** ناتج مشروع Unity — هو نسخة اللعبة الحالية
معدّة كتطبيق Android.

### APK реально Unity (v62) — متوفر الآن (يُستبدل بـ v63 بعد إعادة البناء)

> **v63 (fix freeze):** تم دفع إصلاح (commit 87a66dc) إلى `main` و `unity-urp-migration`:
> - تحويل `MapGenerator.Build` إلى coroutine (yield) لمنع تجمّد الخيط الرئيسي.
> - `GameManager.StartMatch` became a coroutine + "Loading world..." toast.
> - أزرار UI: النص كـ child (إصلاح ظهور تسمية SOLO/DUO/SQUAD).
> - requires a new Unity Cloud build (Build #3) to produce a new APK.

- **رابط تنزيل دائم (Unity Build #2):** `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk`
  (يُحلّ الآن إلى release `v62` — 20.43 MiB، SHA256 `02e2208b647e06ff447e550a8e1f29d35d4af9911825fa48cd99c6984177866b`)
- Release: https://github.com/crypto4win1/iron-front-3d/releases/tag/v62
- التوقيع: Unity Debug keystore (للاختبار)

## 3) التحقق

- محلياً: `python3 tools/unity/validate_project.py` → 40 نجاح / 0 خطأ.
- في CI: مهمة `validate` تعيد نفس الفحص في كل push يلمس `UnityProject/**` أو `tools/unity/**`.
- لا يمكن التحقق من ترجمة C# أو من فتح المشاهد داخل Unity Editor دون ترخيص Unity أو
  دون حساب Unity Cloud؛ سيحدث ذلك في أول بناء حقيقي (Unity Build Automation أو `unity-apk` بعد إضافة الترخيص).

## 4) اللوبي أولاً — لا مباراة دون طلب صريح (v68)

الشاشة التي أرسلها المستخدم من الجهاز أظهرت **HUD المباراة** (ALIVE: 50، FIRE/AIM/RUN ... مع كلمة FIGHT!)
فوق خلفية بيضاء، أي أن التطبيق دخل مباراة مباشرة بلا لوبي. التغيير التالي يجعل ذلك مستحيلاً بالتصميم:

- `GameManager.RequestMatch(mode)` هي **المدخل الوحيد** لأي مباراة، وتُنادي عليها أزرار اللوبي فقط.
- `_matchRequested` يبقى `false` حتى يضغط اللاعب SOLO/DUO/SQUAD؛ وفي `Start()` و`OnSceneLoaded`
  إذا حُمّل مشهد `MainGame` بلا طلب صريح → `ReopenLobby()` يعيد اللاعب إلى اللوبي (مع سجل تحذير).
- `StartMatch` نفسه يرفض العمل بلا طلب لوبي، بدل بدء عالم فوق شاشة فارغة.
- أثناء بناء العالم تُعرض **شاشة اللوبي مع سطر تقدّم** (`PREPARING BATTLE · MAP BUILD ...`)، ولا يظهر
  الـ HUD إلا بعد اكتمال العالم (كان يظهر قبل ذلك فوق مشهد فارغ).
- اللوبي يعرض بطاقة اللاعب (الاسم/المستوى/العملات/عدد القتلات) من `SaveSystem`، وسطر تلميح الإطلاق، ورقم الإصدار.
- `LoadingScreen`: إن تعذّر تحميل `MainMenu` يُعرض لوبي وقت التشغيل بدل شاشة تحميل ميتة.
- **لا يزال غير مبني على جهاز:** لا ترخيص Unity ولا جهاز في هذه البيئة؛ يلزم بناء APK جديد للتحقق من
  `[IRON FRONT][FLOW]` في logcat (يجب ألا يظهر أي `StartMatch` قبل ضغط زر المود).

## 5) v71 — إصلاح جذر المشكلة (تجاوز الجودة للـpipeline)

- تقرير الجهاز من v70 طبع `pipeline=UniversalRenderPipelineAsset` و`lit shader=Universal Render Pipeline/Lit`
  رغم أن v70 أزال URP من `GraphicsSettings.asset`. السبب: كل مستوى جودة في `QualitySettings.asset` كان لا يزال
  يحمل `customRenderPipeline` يشير إلى أصل URP، و**تجاوز الجودة يتقدّم على الافتراضي**.
- v71: `customRenderPipeline: {fileID: 0}` في المستويات الثلاثة (Low/Medium/High) + سكربت `BuiltInPipeline.cs`
  يفرض Built-in وقت التشغيل قبل تحميل المشهد (ويعيد الفرض في خطوة الإصلاح الأولى داخل `RenderGuard`).
- تقرير الرسومات يعرض `pipelines=effective/quality/default` و`screen=WxH msaa=`، وتقرير اللوبي يعرض BUILT-IN.
- `validate_project.py` صار يفشل إن عاد أي مستوى جودة لربط URP (40 فحصاً، 0 أخطاء).
- البناء والتحقق من الإطار على جهاز حقيقي يظل خارج هذه البيئة (لا جهاز، لا `adb`، لا `/dev/kvm`).
