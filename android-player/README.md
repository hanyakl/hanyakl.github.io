# مشغل رسالة خير — Android Media3

هذا مشروع Android Studio مستقل يحتوي مشغلًا أصليًا مبنيًا على AndroidX Media3 1.4.1.

## التشغيل
1. افتح مجلد `android-player` في Android Studio.
2. استخدم JDK 17 وثبّت Android SDK Platform 35.
3. نفّذ Gradle Sync ثم Run لبناء التطبيق.

## تجربة المشغل مباشرة
يمكن لصق رابط HTTPS داخل حقل الرابط في واجهة التطبيق ثم الضغط على «تشغيل الرابط». يدعم Media3 روابط MP4 وبث HLS بصيغة M3U8.

## تمرير رابط من تطبيق رسالة خير
افتح النشاط مع:
- `media_url`: رابط HTTPS مباشر لملف MP4 أو بث HLS بصيغة M3U8.
- `media_title`: اسم القناة أو الفيديو (اختياري).

مثال Kotlin:
```kotlin
val intent = Intent(context, MainActivity::class.java).apply {
    putExtra("media_url", streamUrl)
    putExtra("media_title", "اسم القناة")
}
context.startActivity(intent)
```

المشغل لا يتضمن روابط بث أو مكتبة محتوى. يجب استخدام مصادر تملك حق بثها وتسمح بالتشغيل المباشر. هذا المشروع نموذج مشغل مستقل ولا يغيّر APK الحالي تلقائيًا.
