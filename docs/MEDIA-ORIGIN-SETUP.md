# إعداد مكتبة الفيديو في رسالة خير

## التخزين المعتمد

مسار R2 والكود الخاص بالبث الداخلي جاهزان، لكن فحص النشر الأخير أظهر أن تهيئة الـBucket لم تُفعّل لأن رمز Cloudflare الحالي لا يملك صلاحية R2. لذلك لا تعتبر R2 متصلًا فعليًا ولا ترفع ملفات قبل إنشاء Bucket باسم `resalet-khair-media` ونجاح خطوة التحقق. يحاول GitHub Actions إنشاء الـBucket تلقائيًا بعد منح رمز Cloudflare صلاحية R2 Storage Read & Edit؛ وإذا لم تتوفر الصلاحية يستمر النشر على التخزين القديم.

خطة R2 المجانية القياسية تشمل 10 GB-month تخزين، ومليون عملية Class A، و10 ملايين عملية Class B شهريًا، مع نقل بيانات خارجية بلا رسوم. الاستخدام الذي يتجاوز الحدود المجانية قد يُحاسب وفق أسعار Cloudflare؛ راقب الاستهلاك قبل رفع مكتبة كبيرة.

## رفع ملفات الفيديو

ارفع الملفات المرخّصة أو المملوكة إلى Bucket `resalet-khair-media` مع الالتزام بمسارات المفاتيح التالية:

- `media/cave/video.mp4`
- `media/mary/video.mp4`
- `media/egypt/video.mp4`
- `media/yusuf/video.mp4`
- `media/qamar/video.mp4`

لا يوجد حد 50 MB للملف الواحد كما في إعداد Supabase السابق. يدعم R2 ملفات كبيرة وعمليات multipart، لكن إجمالي التخزين المجاني المشترك هو 10 GB-month فقط. استخدم MP4 مع H.264/AAC لضمان تشغيل واسع على الهواتف، واضبط Content-Type على `video/mp4`.

## المشغّل الداخلي

المسار `/api/media/{id}/sources` يفحص وجود الملف في R2. عند وجوده، يعرض رابط المشغّل الداخلي `/api/media/{id}/stream`. مسار البث يدعم HEAD وطلبات Range الجزئية حتى يتمكن مشغّل الهاتف من التنقل داخل الفيديو دون تنزيل الملف كاملًا.

## النسخ الاحتياطية

يمكن إضافة أصلين HTTPS احتياطيين عبر متغيرات Worker السرية `MEDIA_ORIGIN_2` و`MEDIA_ORIGIN_3`. يجب أن تكون النسخ مطابقة لمسارات الملفات أعلاه. لم يتم تهيئة مصدرين احتياطيين مستقلين بعد.

## الأمان والتراخيص

- لا ترفع إلا محتوى تملك حق استضافته أو لديك ترخيص واضح لتوزيعه.
- لا تضع مفاتيح R2 السرية في المتصفح أو متغيرات `NEXT_PUBLIC_`.
- لا تعتبر أي عنوان متاحًا للمشاهدة قبل نجاح فحص المصدر وتجربة التشغيل من الهاتف.

## النسخ التلقائي من Google Drive إلى R2

أُضيف سير عمل GitHub Actions باسم **Sync Google Drive media to Resalet Khair R2**. يعمل يدويًا عند الطلب، ومجدولًا يوميًا الساعة 03:30 UTC. يستخدم وضع `copy` فقط؛ لا يحذف ملفات Drive ولا يحذف ملفات R2 الموجودة.

### تنظيم مجلد Google Drive

أنشئ مجلدًا مخصصًا باسم `Resalet-Khair-Media` واجعل داخله المجلدات التالية، مع وضع الملفات التي تملك حق توزيعها فقط:

```text
Resalet-Khair-Media/
  cave/video.mp4
  mary/video.mp4
  egypt/video.mp4
  yusuf/video.mp4
  qamar/video.mp4
```

عند النسخ تصبح مفاتيح R2:
- `media/cave/video.mp4`
- `media/mary/video.mp4`
- `media/egypt/video.mp4`
- `media/yusuf/video.mp4`
- `media/qamar/video.mp4`

### تفعيل R2 قبل أول مزامنة

افتح لوحة Cloudflare R2 وأنشئ Bucket باسم `resalet-khair-media` في منطقة APAC، أو امنح سر `CLOUDFLARE_API_TOKEN` الحالي صلاحية R2 Storage Read & Edit ثم أعد تشغيل نشر Cloudflare. يجب أن تظهر خطوة **Verify R2 binding is active** بنتيجة success لا skipped. بعد ذلك أنشئ S3 API credentials للـBucket بصلاحية Object Read & Write، وستستخدمها في السرّين التاليين.

### أسرار GitHub المطلوبة مرة واحدة

في المستودع `hanyakl/hanyakl.github.io` افتح **Settings → Secrets and variables → Actions → New repository secret** وأضف:

- `GOOGLE_DRIVE_CLIENT_ID`: معرّف OAuth Client من Google Cloud.
- `GOOGLE_DRIVE_CLIENT_SECRET`: سر OAuth Client.
- `GOOGLE_DRIVE_REFRESH_TOKEN`: رمز تحديث OAuth لحساب Google الذي يملك المجلد.
- `GOOGLE_DRIVE_FOLDER_ID`: معرّف مجلد `Resalet-Khair-Media` من رابط Drive.
- `R2_ACCESS_KEY_ID`: معرّف مفتاح R2 S3.
- `R2_SECRET_ACCESS_KEY`: السر المقابل لمفتاح R2.
- `CLOUDFLARE_ACCOUNT_ID`: الموجود مسبقًا ضمن أسرار النشر.

أنشئ OAuth Client من نوع Desktop في Google Cloud، فعّل Google Drive API، وامنح الصلاحية للقراءة فقط. استخرج Refresh Token باستخدام rclone OAuth على جهازك؛ لا ترسل كلمة مرور Google أو رموز OAuth في المحادثة. أنشئ R2 S3 credentials بصلاحية Object Read & Write على Bucket `resalet-khair-media` فقط. يجب أن يكون الـBucket موجودًا قبل تشغيل المزامنة.

بعد إضافة الأسرار، افتح **Actions → Sync Google Drive media to Resalet Khair R2 → Run workflow**. لا يمكن تنفيذ أول نقل قبل إضافة هذه الأسرار من حسابك؛ لا يتيح اتصال GitHub الحالي قراءة أسرار المستودع أو إنشاء OAuth نيابةً عنك.

### ملاحظات مهمة

- الملفات تُنسخ من Drive إلى R2 ولا تُنقل أو تُحذف من Drive.
- المزامنة لا تنشر أفلامًا تلقائيًا في التطبيق إلا إذا كانت أسماؤها ومساراتها تطابق مفاتيح المشغّل المسجلة في التطبيق.
- رفع الملفات لا يمنح حقوق توزيعها؛ استخدم محتوى مملوكًا أو مرخّصًا.
- سعة Google One البالغة 2 تيرابايت هي مساحة Drive الخاصة بك، وليست سعة R2 أو CDN. حدود R2 المجانية منفصلة.
