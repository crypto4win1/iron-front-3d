# IRON FRONT 3D

لعبة تصويب ثلاثية الأبعاد تعمل في المتصفح على الهاتف، مع نسخة APK مبنية من نفس الكود.

## تحميل اللعبة على أندرويد
اذهب إلى **Releases** في هذا المستودع وحمّل `IronFront3D-v41.apk` ثم ثبّته (اسمح بالتثبيت من مصادر غير معروفة).

- الإصدار: v41 — أندرويد 6.0+ — أفقي — 11 ميجابايت — كل الأصول مدمجة وتعمل دون إنترنت.
- الحزمة: `com.ironfront.game`

## تشغيل نسخة الويب
شغّل أي خادم ملفات ثابت من جذر `project/`، مثال:

```bash
cd project && python3 -m http.server 3000
```

ثم افتح `http://localhost:3000`.

## بناء الـAPK
يتطلب JDK 17 وAndroid SDK (build-tools 34، platform android-34):

```bash
export ANDROID_SDK_ROOT=/path/to/android-sdk
export JAVA_HOME=/path/to/jdk17
./apkmod/build.sh
```

ينتج `apkmod/IronFront3D-v41.apk` موقّعًا. مفتاح التوقيع `apkmod/ironfront.jks` غير مرفوع للمستودع: احتفظ بنسخة منه، فبدونه لا يمكن إصدار تحديثات تُثبَّت فوق النسخة الحالية.
