# بناء APK من Unity Build Automation (Unity Cloud) — بلا Unity Hub وبلا ترخيص خاص

هذا المسار يستخدم **Unity Build Automation** (المعروف سابقاً بـUnity Cloud Build) داخل Unity Cloud.
الخدمة تبني مشروع `UnityProject/` على خوادم Unity، و**ترخيص Unity مضمّن في الخدمة**، لذلك:

- لا حاجة إلى `UNITY_LICENSE` أو `UNITY_SERIAL` أو أي سر ترخيص في مستودع GitHub.
- لا حاجة إلى Unity Hub أو Unity Editor على أي جهاز.
- لا حاجة إلى GameCI (workflow `unity-android-build.yml` يبقى موجوداً لكنه يظل متخطّى).

## ما يلزم منك (خطوات الحساب فقط)

كل ما في هذا القسم يحتاج تسجيل دخولك إلى حساب Unity الخاص بك — لا يمكن لأي وكيل تنفيذه نيابةً عنك،
ولا يوجد أي API يمكنه إنشاء الحساب أو ربط GitHub بدون تفويضك.

1. **تفعيل Unity DevOps**: افتح <https://cloud.unity.com> → المؤسسة (Organization) → **DevOps** → **Upgrade Plan**.
   - الحصة المجانية: **200 دقيقة بناء** و2 بناء متزامن و5 GB تخزين (سترتفع إلى 25 GB في 2026).
   - ⚠️ التسجيل في خطة DevOps يجعل الحساب على نموذج **الدفع حسب الاستخدام**، أي أن تجاوز الحصة المجانية
     يُحاسَب عليه، وقد يُطلب منك وسيلة دفع. لا تُكمل أي خطوة مدفوعة قبل أن تقرر ذلك بنفسك.
2. **ربط GitHub**: في Unity Cloud → **Build Automation** → **Connect source control** → **GitHub** →
   ثبّت تطبيق Unity على مستودع `crypto4win1/iron-front-3d` فقط.
3. **إنشاء مشروع**: **New project** → الاسم `Iron Front 3D` → اختر المستودع أعلاه → الفرع الافتراضي
   `unity-urp-migration`.
4. **إنشاء Build Target** لمنصة Android بالإعدادات التالية بالضبط:
   - Target name: `android-apk`
   - Platform: **Android**
   - Branch: **unity-urp-migration**
   - **Project subfolder path: `UnityProject`** ← مهم، لأن `Assets/` و`ProjectSettings/` داخل هذا المجلد.
   - Unity version: **2022.3.20f1** (مطابق تماماً لـ`UnityProject/ProjectSettings/ProjectVersion.txt`).
     أو فعّل **Auto detect Unity version** ليقرأه من الملف نفسه.
   - Builder OS: **Windows 11 24H2** (المنصة الوحيدة غير macOS التي تدعم Android).
   - Distribution/export: **APK** وليس AAB (`ProjectSetup.Configure` يضبط `buildAppBundle = false`).
   - Custom build method: **اتركه فارغاً**. البناء الافتراضي يبني كل المشاهد المفعّلة في
     `EditorBuildSettings.asset` (Loading → MainMenu → MainGame).
   - التوقيع: **Debug keystore** هو الافتراضي عند عدم رفع keystore، وهذا كافٍ للتثبيت التجريبي مباشرة.
     (رفع keystore الإصدار لاحقاً اختياري عبر Signing credentials.)
5. **Service Account للـAPI** (اختياري لكنه يتيح تشغيل البناء وتنزيل APK بدون فتح المتصفح):
   Unity Cloud → **Administration → Service accounts** → أنشئ حساباً بدور Project Admin،
   فيعطيك **Key ID** و**Secret**، ثم من صفحة المشروع انسخ **Organization ID** و**Project ID**،
   ومن إعدادات الـtarget انسخ **build target id**.

## تشغيل البناء

### من اللوحة (الأسهل)
Unity Cloud → DevOps → Build Automation → `Iron Front 3D` → `android-apk` → **Build**.
ثم من صفحة البناء: **Download artifact** لتنزيل ملف APK، و**Log** لقراءة أي خطأ.

### من الطرفية عبر واجهة V2 الرسمية
صدّر الأسرار في بيئتك فقط (لا تضعها في المستودع):

```bash
export UBA_KEY_ID=...      # Key ID من Service account
export UBA_SECRET=...      # Secret
export UBA_ORG_ID=...      # Organization ID
export UBA_PROJECT_ID=...  # Build Automation project id
export UBA_TARGET_ID=android-apk
```

```bash
python3 tools/unity/uba.py targets                                  # تأكيد الإعدادات
python3 tools/unity/uba.py build --branch unity-urp-migration --wait
python3 tools/unity/uba.py build --wait --out Builds/IronFront3D.apk  # بناء + انتظار + تنزيل APK
```

### من GitHub فقط (بدون جهازك)

`.github/workflows/unity-cloud-build.yml` يشغّل نفس السكربت على خوادم GitHub:

1. أضف الأسرار الخمسة في Settings → Secrets and variables → Actions:
   `UBA_KEY_ID`, `UBA_SECRET`, `UBA_ORG_ID`, `UBA_PROJECT_ID`, `UBA_TARGET_ID`.
2. Actions → **Unity Cloud Build (Build Automation)** → **Run workflow** → الفرع `unity-urp-migration`.
3. التشغيل ينشئ البناء في Unity Cloud، ينتظر نتيجته، يتحقق من الـAPK، ويرفعه كـArtifact
   باسم `IronFront3D-unity-cloud-apk` مع رابط تنزيل دائم على GitHub.

`tools/unity/uba.py` يستخدم `https://build-automation.services.api.unity.com/v2` بمصادقة Basic
(Key ID + Secret) كما توثق Unity، ويطبع رقم البناء وحالته، وينزّل الـAPK ثم يتحقق داخلياً من
وجود `lib/arm64-v8a/libil2cpp.so` و`assets/bin/Data` (أي أنه بناء Unity حقيقي وليس ملفاً آخر).
سكربت الأتمتة هذا **لا يغطي** إنشاء الـtarget ولا ربط GitHub — هذان يحتاجان تفويضك من اللوحة.

## قراءة أخطاء ترجمة C# (بدون فتح اللوحة)
`uba.py` يستطيع الآن جلب سجل البناء كاملاً عبر V2 API:

```bash
python3 tools/unity/uba.py show --build 14   # ملخص البناء JSON
python3 tools/unity/uba.py log  --build 14   # السجل الكامل (error CS تظهر هنا)
```

نقطة `/log` تعيد تحويلاً إلى رابط موقّع يرفض ترويسة المصادقة، لذلك السكربت يقرأ الـredirect
بدون ترويسة ثم يفكّ ضغط gzip/zip تلقائياً. يوجد أيضاً workflow جاهز:
**Actions → Unity Cloud Build Log → Run workflow** مع رقم البناء، ويطبع الملخص والسجل في صفحة
التشغيل (`.github/workflows/unity-build-log.yml`).

خطوات الإصلاح:

1. `python3 tools/unity/uba.py log --build N` أو شغّل workflow السجل وابحث عن `error CS`.
2. أصلح الأسطر `Assets/...cs(line,col): error CSxxxx:` في نفس الفرع ثم `git push`.
3. أعد تشغيل workflow **Unity Cloud Build (Build Automation)** حتى ينجح البناء.

البناء الناجح ينتج `IronFront3D.apk` كـArtifact في Unity Cloud؛ رابط التنزيل المباشر يظهر في صفحة
البناء (زر Download artifact) ويُنزَّل محلياً أيضاً بـ`uba.py download --build N --out Builds/IronFront3D.apk`.

## الحالة الحالية
**Build #12 نجح** (2026-12-05، target `android-apk`، فرع `main` عند `2f74c32`): أنتج `IronFront3D.apk`
بحجم 24,510,125 بايت وSHA256 `412750f2d53153752e634dc878ace0b9188ebfcc8d0f88495d7a36beb840e232`،
ويحتوي `lib/arm64-v8a/libil2cpp.so` و`assets/bin/Data`. الأسرار الخمسة (`UBA_*`) مضافة في GitHub،
فيكفي تشغيل workflow **Unity Cloud Build (Build Automation)** ثم تنزيل
`IronFront3D-unity-cloud-apk` من صفحة التشغيل (أو `python3 tools/unity/uba.py download --build 12`).
لم يُختبر الـAPK على جهاز أندرويد بعد.
