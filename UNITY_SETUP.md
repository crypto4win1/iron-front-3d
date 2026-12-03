# إعداد Unity — سحابي بالكامل (بدون كمبيوتر)

> **لا تحتاج** تثبيت Unity Hub أو Unity Editor، ولا Android Studio، ولا SDK/NDK، ولا تشغيل أي أمر.
> كل البناء يحدث على خوادم GitHub عبر `.github/workflows/unity-android-build.yml`.

## ما هو موجود في المستودع الآن

| العنصر | المسار |
|---|---|
| مشروع Unity URP (22 ملف C#) | `UnityProject/` |
| إصدار Unity المطلوب | `UnityProject/ProjectSettings/ProjectVersion.txt` → `2022.3.20f1` |
| URP | `UnityProject/Packages/manifest.json` → `com.unity.render-pipelines.universal 14.0.8` |
| نقطة بناء CI | `IronFront.EditorTools.ProjectSetup.BuildAndroidApk` |
| مخرجات البناء | `IronFront3D.apk` (APK وليس AAB) |

## كيف يعمل البناء السحابي

1. أي تحديث لملفات `UnityProject/` أو `project/` على `main` يشغّل الـworkflow تلقائياً.
2. يمكن تشغيله يدوياً من: **Actions → Unity Android Build → Run workflow**.
3. `preflight` يفحص وجود مشروع Unity ووجود أسرار الترخيص.
4. `unity-apk` (يحتاج ترخيص) يبني APK الخاص بـUnity.
5. `android-apk` ينتج دائماً APK موقّعاً قابلاً للتثبيت على الهاتف ويحفظه كـArtifact.

## ترخيص Unity — الوضع الحالي

الأسرار الموجودة في المستودع الآن **لا تتضمّن ترخيص Unity** (فقط مفاتيح التوقيع: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`).

Unity لا يبدأ البناء في CI دون ترخيص مملوك لحسابك. هذه ليست مشكلة في الكود، ولا يمكن ولا يجوز تجاوزها.
عند إضافة الأسرار يصبح بناء Unity يعمل تلقائياً بلا أي تغيير آخر في المشروع.

### المسار السحابي الأول (مفضّل من الهاتف): Unity Cloud Build / Unity Build Automation
1. من متصفح الهاتف: `https://cloud.unity.com` وسجّل الدخول (حساب Unity مجاني).
2. اربط المستودع `crypto4win1/iron-front-3d` واختر المجلد `UnityProject`.
3. اختر Android كهدف والنسخة `2022.3.20f1`.
4. ابدأ البناء من لوحة التحكم، وحمّل APK من نفس الصفحة.

هذا المسار يعمل بالكامل من الهاتف ولا يحتاج أي تثبيت محلي.

### المسار السحابي الثاني: GameCI على GitHub Actions
أضف الأسرار من: **Settings → Secrets and variables → Actions → New repository secret**

| السر | القيمة |
|---|---|
| `UNITY_LICENSE` | محتوى ملف ترخيص Unity (`.ulf`) الخاص بحسابك |
| `UNITY_EMAIL` | بريد حساب Unity |
| `UNITY_PASSWORD` | كلمة مرور حساب Unity (أو كلمة مرور الترخيص) |

بديل لحسابات Plus/Pro: `UNITY_SERIAL` + `UNITY_EMAIL` + `UNITY_PASSWORD`.

لا تُكتب أي كلمة مرور أو ترخيص داخل ملفات المشروع ولا في المحادثة — الأسرار فقط.

## لماذا لا يوجد APK من Unity بعد

سجل آخر تشغيل حقيقي (`Actions → Unity Android Build`) انتهى عند هذه الرسالة من GameCI:

```
Missing Unity License File and no Serial was found
```

أي أن الكود لم يُترجم بعد لأن Unity لم يبدأ أصلاً. بعد إضافة السر يتغيّر هذا مباشرة، وتظهر أخطاء الترجمة إن وُجدت ويتم إصلاحها من السجلات.

## ما تحصل عليه الآن دون أي ترخيص

`android-apk` في نفس الـworkflow ينتج APK حقيقياً موقّعاً (نفس مسار الإصدارات `v41…v61`) ويعمل على الهاتف مباشرة:

- آخر إصدار: `https://github.com/crypto4win1/iron-front-3d/releases/latest/download/IronFront3D.apk`
- Artifact لكل تشغيل: صفحة التشغيل في تبويب Actions.
