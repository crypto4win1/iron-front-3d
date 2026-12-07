# بناء APK من Unity Build Automation (Unity Cloud) — بلا Unity Hub وبلا ترخيص خاص

هذا المسار يستخدم **Unity Build Automation** (المعروف سابقاً بـUnity Cloud Build) داخل Unity Cloud.
الخدمة تبني مشروع `UnityProject/` على خوادم Unity، و**ترخيص Unity مضمّن في الخدمة**، لذلك:

- لا حاجة إلى `UNITY_LICENSE` أو `UNITY_SERIAL` أو أي سر ترخيص في مستودع GitHub.
- لا حاجة إلى Unity Hub أو Unity Editor على أي جهاز.
- لا حاجة إلى GameCI (workflow `unity-android-build.yml` يبقى موجوداً لكنه يظل متخطّى).

## ربط Unity Cloud بـGitHub — المراحل بالتفصيل

الربط يتم في **اتجاه واحد**: Unity Cloud يقرأ المستودع من GitHub ويبني منه. GitHub لا يحتاج أي مفتاح
من Unity، وUnity لا يدفع شيئاً إلى GitHub — لذلك كل الأسرار (Service account) تبقى في GitHub فقط.

### المرحلة 0 — جهّز الطرفين قبل أي ربط

| البند | القيمة في هذا المشروع |
|---|---|
| المستودع | `crypto4win1/iron-front-3d` (عام) |
| الفرع الذي يُبنى | **`main`** |
| مجلد مشروع Unity داخل المستودع | **`UnityProject`** |
| إصدار Unity | `UnityProject/ProjectSettings/ProjectVersion.txt` = **2022.3.20f1** |
| الناتج | **APK** (لا AAB) |
| المشاهد | Loading → MainMenu → MainGame (مفعّلة في `EditorBuildSettings.asset`) |

تحقق من المجلد قبل الربط: يجب أن يوجد داخل `UnityProject/` كلٌّ من `Assets/` و`ProjectSettings/`
و`Packages/manifest.json`. لو ربطت الجذر بدل `UnityProject` سيفشل البناء برسالة أن المشروع غير موجود.

### المرحلة 1 — ربط حساب GitHub بـUnity Cloud (OAuth واحد)

1. سجّل الدخول إلى <https://cloud.unity.com> بالحساب الذي تريد البناء عليه.
2. أنشئ **Organization** إن لم تكن موجودة (Administration → Organizations → New).
3. **Administration → Integrations → GitHub → Connect** (أو من داخل Build Automation:
   **Connect source control → GitHub**).
4. ستُفتح صفحة GitHub لتفويض تطبيق **Unity Cloud** (GitHub App). اختر:
   - **Only select repositories** ← `crypto4win1/iron-front-3d` فقط (أفضل من «All repositories»).
   - أكمل **Install & Authorize**.
5. ارجع إلى Unity Cloud؛ يجب أن يظهر المستودع في قائمة المصادر. إن لم يظهر: أعد الربط وتأكد أنك
   ربطت المستودع بالحساب/المنظمة نفسها التي ستدفع البناء (المالك في GitHub ≠ المالك في Unity؟
   Unity يطلب صلاحية **Admin** على المستودع لتفعيل الـwebhook).

> ما يفعله هذا الربط فعلياً: يثبّت webhook على المستودع ليبدأ Unity البناء تلقائياً عند الدفع (اختياري)،
> ويمنح Unity صلاحية قراءة الكود والـcommit الذي سيُبنى.

### المرحلة 2 — أنشئ المشروع داخل Build Automation

1. **DevOps → Build Automation → New project**.
2. الاسم: `Iron Front 3D`.
3. Source control: **GitHub** ← المستودع `crypto4win1/iron-front-3d`.
4. Default branch: **`main`**.
5. احفظ. ستأخذ من هذه الصفحة **Project ID** (يظهر في الرابط أو في `Settings`).

### المرحلة 3 — أنشئ Build Target (هنا تقع معظم الأخطاء)

**Add build target → Android**، ثم املأ الحقول:

| الحقل | القيمة | لماذا |
|---|---|---|
| Target name | `android-apk` | يصبح `UBA_TARGET_ID` |
| Platform | Android | — |
| Branch | **`main`** | كل إصلاحات v72 مدفوعة إليه |
| **Project subfolder** | **`UnityProject`** | `Assets/` و`ProjectSettings/` داخل هذا المجلد |
| Unity version | **2022.3.20f1** (أو فعّل Auto detect) | مطابق لـ`ProjectVersion.txt`؛ أي إصدار 2022.3.x آخر يعمل لكن Unity سيرقّي المشروع |
| Builder OS | **Windows** (Windows 11) | macOS أغلى ولا يلزم |
| Build type | **APK** | التثبيت المباشر على الهاتف |
| Custom build method | **فارغ** | البناء الافتراضي يبني كل المشاهد المفعّلة |
| Keystore | **Debug / auto** | كافٍ للتجربة؛ رفع keystore إصدار لاحقاً اختياري |
| Auto-build | **مُعطَّل** (يفضّل) | لا تُهدر دقائق مجانية مع كل push؛ شغّل يدوياً |

6. بعد الحفظ انسخ **build target id** من الرابط/الإعدادات (عادة `android-apk`).

### المرحلة 4 — Service Account (حتى يشغّل GitHub البناء بدون متصفح)

1. **Administration → Service accounts → New key**.
2. الدور: **Project Admin** على مشروع `Iron Front 3D` (أو Build Automation: Build + Read).
3. انسخ **Key ID** و**Secret** فوراً (الـSecret لا يُعرض مرة ثانية).
4. اجمع أيضاً **Organization ID** (Administration → Organization settings) و**Project ID** (المرحلة 2).

### المرحلة 5 — ضع المعرّفات الخمسة كأسرار في GitHub

Settings → Secrets and variables → **Actions** → New repository secret:

| اسم السر | من أين |
|---|---|
| `UBA_KEY_ID` | المرحلة 4 |
| `UBA_SECRET` | المرحلة 4 |
| `UBA_ORG_ID` | Administration → Organization settings |
| `UBA_PROJECT_ID` | صفحة المشروع في Build Automation |
| `UBA_TARGET_ID` | المرحلة 3 — **مشتق من اسم الـtarget** (مثلاً `android-apk`) |

لا تُكتب هذه القيم في أي ملف داخل المستودع. الـworkflow يتحقق من وجودها أولاً ويطبع رسالة واضحة
إن نقص أحدها بدل أن يفشل بغموض.

#### `UBA_TARGET_ID` — كيف تعرفه بالضبط

`UBA_TARGET_ID` **ليس معرّفاً عشوائياً ولا UUID**، بل يُشتق آلياً من اسم الـtarget وقت إنشائه
(توثيق Unity: «the build target's ID, which the service derives from the target's name when it is
created»): حروف صغيرة، والمسافات والرموز تتحول إلى شرطات. لذلك target اسمه `android-apk`
يكون معرّفه `android-apk`، و`My Android Build` يصبح `my-android-build`.

لوحة Unity Cloud لا تُظهر هذا الحقل دائماً كنص قابل للنسخ، لذا تحقّق منه عبر الـAPI بعد وضع
الأسرار الأربعة الأولى:

```bash
curl -s -u "$UBA_KEY_ID:$UBA_SECRET" \
  "https://build-automation.services.api.unity.com/v2/orgs/$UBA_ORG_ID/projects/$UBA_PROJECT_ID/buildtargets" \
  | python3 -m json.tool | grep -E '"name"|"buildtargetid"|"guid"'
```

كل عنصر في الناتج يحمل `"name"` (الاسم المعروض) و`"buildtargetid"` (القيمة التي تُوضع في السر).
البديل المحلي: `python3 tools/unity/uba.py targets` بعد تصدير نفس المتغيّرات.

### المرحلة 6 — شغّل البناء

**من اللوحة:** DevOps → Build Automation → `Iron Front 3D` → `android-apk` → **Build**.

**من GitHub:** Actions → **Unity Cloud Build (Build Automation)** → Run workflow → الفرع `main`.

**من أي طرفية** (بعد تصدير الأسرار الخمسة كمتغيّرات بيئة):

```bash
python3 tools/unity/uba.py targets          # يتأكد من الـtarget والفرع
python3 tools/unity/uba.py build --branch main --wait --out Builds/IronFront3D.apk
```

### المرحلة 7 — تحقّق من أن الناتج بناء Unity حقيقي

```bash
unzip -l Builds/IronFront3D.apk | grep -E 'lib/arm64-v8a/libil2cpp\.so|assets/bin/Data'
sha256sum Builds/IronFront3D.apk
```

ثم ثبّته على الهاتف: احذف النسخة القديمة أولاً (توقيع debug مختلف)، وتأكد من `adb logcat -s Unity`.

### أخطاء الربط الشائعة ومعناها

| الرسالة | السبب | الحل |
|---|---|---|
| `Billing denied request. errorCannotStartBuild` | المنظمة بلا حصة/وسيلة دفع صالحة | استخدم منظمة جديدة (200 دقيقة Windows مجانية) أو فعّل الفواتير |
| `Project not found` / لا مجلد `Assets` | Project subfolder خطأ | اضبطه على `UnityProject` |
| `Unable to checkout commit` | الفرع في الـtarget ليس فيه الكوميت | اضبط الفرع على `main` |
| فشل ترجمة `error CS` | كود لا يُترجم | `python3 tools/unity/uba.py log --build N` |
| بناء يتوقف بلا ناتج | حصة الدقائق المجانية انتهت | اللوحة تُظهر الاستخدام في Billing |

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
   `main`.
4. **إنشاء Build Target** لمنصة Android بالإعدادات التالية بالضبط:
   - Target name: `android-apk`
   - Platform: **Android**
   - Branch: **main**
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
python3 tools/unity/uba.py build --branch main --wait
python3 tools/unity/uba.py build --wait --out Builds/IronFront3D.apk  # بناء + انتظار + تنزيل APK
```

### من GitHub فقط (بدون جهازك)

`.github/workflows/unity-cloud-build.yml` يشغّل نفس السكربت على خوادم GitHub:

1. أضف الأسرار الخمسة في Settings → Secrets and variables → Actions:
   `UBA_KEY_ID`, `UBA_SECRET`, `UBA_ORG_ID`, `UBA_PROJECT_ID`, `UBA_TARGET_ID`.
2. Actions → **Unity Cloud Build (Build Automation)** → **Run workflow** → الفرع `main`.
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
