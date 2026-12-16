# تأمين نِيون ميديا — دليل سريع

## اللي اتغيّر
- الدخول للوحة التحكم بقى بحساب **Firebase Authentication** (إيميل + كلمة مرور) بدل كلمة المرور المحلية.
- إيميل المشرف المصرّح له فقط:
  `pro.heshamelsayed@gmail.com`
  (موجود في `assets/js/firebase-config.js` داخل `adminEmails`).
- زر **«نسيت كلمة المرور؟»** يبعت رابط إعادة تعيين من Firebase.
- لو بريد المشرف غير مفعّل، اللوحة تبعت رابط تفعيل تلقائيًا بعد الدخول.
- تسجيل الخروج يسجّل خروج Firebase أيضًا.
- تغيير كلمة المرور من صفحة «الأمان» يحدّث حساب Firebase نفسه (مع إعادة تحقق).
- تمت إضافة `_headers` لحماية النطاق (HSTS, nosniff, frame deny, CSP report-only).

## خطوات لمرة واحدة (مهمة)
1. افتح `admin.html`.
2. اكتب إيميل المشرف. لو مش فاكر كلمة المرور، اضغط **«نسيت كلمة المرور؟»** وافتح الرابط من الإيميل.
3. بعد الدخول: لو ظهرت رسالة تفعيل البريد، افتح رابط التفعيل من الإيميل.
4. افتح **Firebase Console → Firestore Database → Rules**، والصق محتوى:
   `firebase/firestore.rules`
   ثم اضغط **Publish**.
5. جرّب دورة كاملة: أنشئ طلب من الموقع، ثم افتحه/عدّله من اللوحة.

> انشر القواعد **بعد** تفعيل البريد. القواعد تشترط بريدًا مفعّلًا (`email_verified`) وإيميل المشرف نفسه.

## لو غيّرت إيميل المشرف
عدّل المكانين معًا:
1. `assets/js/firebase-config.js` → `adminEmails`.
2. `firebase/firestore.rules` → الدالة `adminEmail()`.

## ملاحظات أمنية
- الزائر يستطيع **إنشاء** طلب أو رسالة فقط، ولا يستطيع قراءتها أو تعديلها.
- كل القراءة الإدارية والتعديل والحذف تحتاج حساب المشرف + بريد مفعّل.
- مجموعات `adminSessions` و`counters` و`customers` و`notifications` للمشرف فقط.
- كلمة المرور المحلية القديمة لم تعد بوابة الدخول؛ تُستخدم فقط كوضع احتياطي لو تعطّل Firebase Auth بالكامل.
- التحقق بخطوتين (Google Authenticator) ما زال يعمل كطبقة إضافية على الجهاز الذي فعّله.
- لا تضع أي مفاتيح خدمة (service account) داخل ملفات الموقع.

## قائمة النشر الآمن — لا تعتبر الحماية مكتملة قبل تنفيذها

- [ ] Firebase Authentication: فعّل Email/Password، عطّل مزودي الدخول غير المستخدمين، وفعّل Email Verification.
- [ ] Firestore: انشر `firebase/firestore.rules` وتحقق من أن القراءة والكتابة العامة مرفوضة خارج المسارات المحددة.
- [ ] Storage: فعّل Storage ثم انشر `firebase/storage.rules`. لا تفعّل `useStorage` قبل نشر القواعد.
- [ ] App Check: فعّل App Check لتطبيق الويب، ثم فعّل Enforcement لـ Firestore وStorage بعد اختبار الموقع.
- [ ] Firebase Console: راجع Authorized Domains وأضف نطاق الإنتاج فقط.
- [ ] Cloudflare: استخدم Full (Strict)، Always HTTPS، WAF، Rate Limiting لمسارات الدخول، Bot Protection، وHSTS بعد التأكد من HTTPS.
- [ ] Cloudflare: لا تضع Service Account أو أي Secret Key في ملفات `site/`، وراجع DNS حتى لا يظهر عنوان الأصل.
- [ ] التشغيل: اختبر XSS وIDOR وتجاوز المصادقة ورفع الملفات وNoSQL/Firestore Rules Bypass من حساب زائر وحساب عميل.

> ملاحظة: مفتاح Firebase Web API الظاهر في `firebase-config.js` ليس سرًا بحد ذاته. الأمان يعتمد على Rules وAuth وApp Check؛ لا تضع Service Account Key في الواجهة.
