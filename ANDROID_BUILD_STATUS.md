# حالة بناء Android (سحابي)

آخر تحديث: 2026-12-03 — كل ما هنا يُنفَّذ على خوادم GitHub فقط.

## 1) مشروع Unity URP

| البند | الحالة |
|---|---|
| مشروع Unity في المستودع | ✅ `UnityProject/` (22 ملف C# + Editor + URP 14.0.8 + Unity 2022.3.20f1) |
| Workflow البناء | ✅ `.github/workflows/unity-android-build.yml` (push + workflow_dispatch + release) |
| المخرج | `IronFront3D.apk` — APK وليس AAB (`androidExportType: androidPackage`) |
| تحويل C# إلى APK | ❌ لم يحدث بعد — **Unity لم يبدأ البناء لعدم وجود ترخيص** |
| رسالة السجل الحقيقية | `Missing Unity License File and no Serial was found` |

الأسرار الحالية في المستودع: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` فقط.
لا يوجد `UNITY_LICENSE` / `UNITY_SERIAL` / `UNITY_EMAIL` / `UNITY_PASSWORD`.

Unity لا يمكن تفعيله في CI دون ترخيص يملكه صاحب الحساب، ولا يجوز تجاوزه تقنياً أو قانونياً.
بمجرد إضافة `UNITY_LICENSE` (أو `UNITY_SERIAL`+`UNITY_EMAIL`+`UNITY_PASSWORD`) تصبح مهمة `unity-apk`
تعمل تلقائياً، وتظهر أخطاء الترجمة إن وُجدت ويتم إصلاحها من سجلات التشغيل.

## 2) APK القابل للتثبيت الآن (بدون ترخيص Unity)

نفس الـworkflow يحتوي مهمة `android-apk` التي تبني APK موقّعاً من `project/` عبر Android SDK على الـrunner:

- الحزمة: `com.ironfront.game`
- التوقيع: `apksigner` (مفتاح من أسرار المستودع)
- التحميل الدائم: `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk`

هذا APK تشغيله حقيقي على الهاتف، لكنه **ليس** ناتج مشروع Unity — هو نسخة اللعبة الحالية معدّة كتطبيق Android.

## 3) التحقق من الصحة داخل الـworkflow

كل تشغيل يتحقق آلياً من: وجود الملف، الحزمة `com.ironfront.game`، حجم منطقي (> 1MB)، وتوقيع صالح عبر
`apksigner verify`، ويُظهر النتيجة في ملخص التشغيل (Summary).
