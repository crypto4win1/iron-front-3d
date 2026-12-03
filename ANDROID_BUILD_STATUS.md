# حالة بناء Android (سحابي)

آخر تحديث: 2026-12-03 — كل ما هنا يُنفَّذ على خوادم GitHub أو Unity Cloud فقط.

> **مسار البناء الموصى به الآن: Unity Build Automation (Unity Cloud)** — ترخيص Unity مضمّن في الخدمة
> فلا حاجة لأي سر ترخيص. الإعدادات خطوة بخطوة في [`UNITY_BUILD_AUTOMATION.md`](UNITY_BUILD_AUTOMATION.md)،
> والتشغيل/التنزيل عبر `python3 tools/unity/uba.py`.
> هذا المسار لم يُشغَّل بعد لأنه يحتاج تفويض حساب Unity Cloud (ربط GitHub + Service Account).

## 1) مشروع Unity URP

| البند | الحالة |
|---|---|
| مشروع Unity في المستودع | ✅ `UnityProject/` — 24 سكربت C# + 3 مشاهد + 6 Prefabs + 13 مادة + URP Asset/Renderer + 7 ملفات ProjectSettings |
| إصدار Unity / URP | `2022.3.20f1` / URP `14.0.8` |
| ربط URP | ✅ `GraphicsSettings` + كل مستويات `QualitySettings` تشير إلى `Assets/Settings/URP-Asset.asset` |
| Workflow البناء | ✅ `.github/workflows/unity-android-build.yml` (push + workflow_dispatch + release) |
| فحص المشروع بلا Unity | ✅ مهمة `validate` تشغّل `tools/unity/validate_project.py` (40 فحصاً) |
| المخرج | `Builds/IronFront3D.apk` — APK وليس AAB (`androidExportType: androidPackage`) |
| تحويل C# إلى APK | ❌ لم يحدث بعد — **Unity لم يبدأ البناء لعدم وجود ترخيص** (GameCI) أو حساب Unity Cloud (Build Automation) |
| رسالة السجل الحقيقية | `Missing Unity License File and no Serial was found` (تشغيل سابق) |

الأسرار الحالية في المستودع: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` فقط.
لا يوجد `UNITY_LICENSE` / `UNITY_SERIAL` / `UNITY_EMAIL` / `UNITY_PASSWORD`.

Unity لا يمكن تفعيله في CI دون ترخيص يملكه صاحب الحساب، ولا يجوز تجاوزه تقنياً أو قانونياً.
بمجرد إضافة `UNITY_LICENSE` (أو `UNITY_SERIAL`+`UNITY_EMAIL`+`UNITY_PASSWORD`) تعمل مهمة
`unity-apk` تلقائياً، وتظهر أخطاء الترجمة إن وُجدت ويتم إصلاحها من سجلات التشغيل.

تحقق البناء الآلي يرفض أي ملف لا يحتوي `lib/arm64-v8a/libil2cpp.so` و`assets/bin/Data`،
أي أن بناء Unity لا يمكن الخلط بينه وبين بناء HTML القديم.

## 2) APK القابل للتثبيت الآن (بدون ترخيص Unity)

البناء القديم من `project/` يعمل في workflow **منفصل**: `.github/workflows/apk.yml`
(لم يعد جزءاً من workflow الـUnity):

- الحزمة: `com.ironfront.game`
- التوقيع: `apksigner` (مفتاح من أسرار المستودع)
- التحميل الدائم: `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk`

هذا APK تشغيله حقيقي على الهاتف، لكنه **ليس** ناتج مشروع Unity — هو نسخة اللعبة الحالية
معدّة كتطبيق Android.

## 3) التحقق

- محلياً: `python3 tools/unity/validate_project.py` → 40 نجاح / 0 خطأ.
- في CI: مهمة `validate` تعيد نفس الفحص في كل push يلمس `UnityProject/**` أو `tools/unity/**`.
- لا يمكن التحقق من ترجمة C# أو من فتح المشاهد داخل Unity Editor دون ترخيص Unity أو
  دون حساب Unity Cloud؛ سيحدث ذلك في أول بناء حقيقي (Unity Build Automation أو `unity-apk` بعد إضافة الترخيص).
