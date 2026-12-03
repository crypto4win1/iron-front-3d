# دليل البناء السحابي (بدون كمبيوتر)

كل خطوات البناء تحدث على GitHub. لا يُطلب منك تثبيت Unity أو Android Studio أو SDK/NDK/JDK،
ولا تشغيل أي أمر، ولا تعديل أي ملف محلياً.

## التشغيل التلقائي

أي `push` يعدّل `UnityProject/**` أو `project/**` أو `apkmod/**` على `main` يشغّل:

`.github/workflows/unity-android-build.yml`

## التشغيل اليدوي من الهاتف

1. افتح: `https://github.com/crypto4win1/iron-front-3d/actions`
2. اختر **Unity Android Build** → **Run workflow**
3. اختر الفرع `main` واضغط **Run workflow**
4. (اختياري) في `release_tag` اكتب وسم إصدار موجود مثل `v61` لإرفاق APK به.

## ما ينتجه التشغيل

| المهمة | المخرج | الشرط |
|---|---|---|
| `unity-apk` | `IronFront3D-unity-apk` (Artifact) | وجود ترخيص Unity في الأسرار |
| `android-apk` | `IronFront3D-apk` (Artifact) + مرفق بالإصدار عند تحديد وسم | دائماً |

## تنزيل APK على الهاتف

- من الـArtifact: صفحة التشغيل → قسم **Artifacts** → `IronFront3D-apk` (يتطلب تسجيل الدخول).
- رابط مباشر دائم: `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk`

## بيئة البناء السحابية

| المكوّن | كيف يُوفَّر |
|---|---|
| Unity Editor 2022.3.20f1 | صورة `game-ci/unity-builder@v4` |
| Unity Android Build Support | صورة GameCI (مدمج) |
| Android SDK / Build-Tools 34.0.0 | `sdkmanager` على الـrunner |
| JDK | `actions/setup-java` → Temurin 17 |
| NDK / Gradle | تُدار داخل صورة GameCI أثناء تصدير APK |
| التوقيع | `KEYSTORE_BASE64` + كلمات المرور من أسرار المستودع |

## الأخطاء الشائعة

- **`Missing Unity License File and no Serial was found`**: أضف `UNITY_LICENSE` (أو `UNITY_SERIAL`+`UNITY_EMAIL`+`UNITY_PASSWORD`) في Settings → Secrets. لا يوجد تجاوز لهذا.
- **`APK not produced`**: خطأ ترجمة في C# — اقرأ خطوة `Build Android APK` في السجل وأصلح الملف المذكور.
- **`KEYSTORE_BASE64` غير مضاف**: يُنشأ مفتاح مؤقت ويُبنى APK موقّع، لكن التحديثات لاحقاً تحتاج نفس المفتاح.
