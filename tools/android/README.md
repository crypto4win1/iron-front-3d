# توقيع APK بعيدًا عن Unity Cloud Build

## المشكلة
Unity Cloud Build (UBA) يوقّع كل بناء APK بمفتاح debug جديد (شهادة مختلفة في
كل بناء). أندرويد يسمح بالتثبيت فوق نسخة موجودة فقط إذا كان **مفتاح التوقيع
نفسه**. لذلك كل بناء جديد كان يظهر عند المستخدم:

```
IRON FRONT 3D — Application non installée
```

## الحل
`ironfront-release.keystore` هو مفتاح الإصدار **الدائم** للعبة:
- alias: `ironfront`
- store/key password: `ironfront2026`
- SHA-256 للشهادة: `fb6c26480e3d68abe9de0566ec…` (شغّل `sign_apk.sh` لطباعته كاملًا)

كل APK يُنشر يجب أن يمرّ على `sign_apk.sh` بعد تنزيله من artifact البناء:

```bash
tools/android/sign_apk.sh IronFront3D-raw.apk IronFront3D.apk
```

بعد ذلك يُرفع كأصل (asset) في GitHub Release. النتيجة: كل التحديثات القادمة
تُثبَّت فوق النسخة المثبتة *بنفس هذا المفتاح* بدون حذف.

## ملاحظة
الـ keystore مرفوع في المستودع بشفافية لأن فقدانه يعني أن كل تحديث سيتطلب من
المستخدمي حذف اللعبة وإعادة تثبيتها. لا تستخدم هذا المفتاح لتطبيق آخر، ولا
تغيّره بعد اليوم.
