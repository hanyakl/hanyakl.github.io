# رسالة خير — معاينة تصميم 2030 على Cloudflare

هذا الفرع مستقل عن `main`. لا يغيّر الموقع الرسمي.

## النشر على Cloudflare Workers

1. افتح Cloudflare Dashboard ثم Workers & Pages.
2. أنشئ Worker جديدًا باسم `resalet-khair-2030-preview`.
3. اربط مستودع GitHub: `hanyakl/hanyakl.github.io`.
4. اختر الفرع: `design/3d-interactive-home`.
5. اجعل أمر البناء فارغًا، ومجلد الأصول `public` إذا طلبت الواجهة ذلك، أو استخدم إعداد Wrangler المرفق.
6. بعد النشر افتح المسار:
   `/design-preview/interactive-3d/`

ملف إعداد Wrangler في جذر المشروع يحدد مجلد `public` كأصول ثابتة.

## تنبيه المحتوى

هذه معاينة واجهة وتنقل. المصحف الكامل، الأذان/مواقيت الصلاة الحية، محطات الراديو، ومحتويات المكتبة الفعلية ليست جزءًا مكتملًا من هذه المعاينة.

## تشغيل النشر التلقائي من GitHub Actions

أُضيف سير عمل للنشر عند تحديث فرع المعاينة فقط. قبل أن يعمل، أضف السرّين التاليين في إعدادات المستودع:
- `CLOUDFLARE_API_TOKEN`: رمز API من Cloudflare بصلاحية إدارة Workers Scripts.
- `CLOUDFLARE_ACCOUNT_ID`: معرّف الحساب.

المسار: GitHub → Settings → Secrets and variables → Actions → New repository secret.

بعد حفظ السرّين، ادفع أي تحديث إلى فرع `design/3d-interactive-home` أو شغّل Workflow يدويًا من تبويب Actions. لن يعمل هذا المسار على `main` ولن ينشر الموقع الرسمي.
