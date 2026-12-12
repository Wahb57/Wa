# WAHB-57 | منصة وهب

منصة رقمية موحدة تجمع الموقع الإلكتروني ولوحة الإدارة ومساعد الذكاء الاصطناعي وتكامل مجتمع Discord.

## الحالة الحالية

- **قاعدة البيانات المعتمدة:** Supabase project ref `qxahjosedcyhvtorotrw`.
- **قاعدة البيانات:** الجداول الحالية محفوظة كما هي؛ لا تُنفّذ تغييرات schema دون migration مراجعة.
- **الواجهة:** Next.js App Router مع واجهة عربية RTL.
- **المصادقة:** إعداد Supabase SSR باستخدام cookies و`getClaims()` لتحديث الجلسة.
- **الأمان:** مفاتيح الاتصال تُقرأ من متغيرات البيئة، ولا تُحفظ الأسرار في Git.

## المتطلبات

- Node.js 20.9 أو أحدث.
- npm.

## التشغيل المحلي

```bash
npm install
cp .env.example .env.local
```

عدّل `.env.local` وأضف رابط المشروع ومفتاح Supabase Publishable Key من إعدادات المشروع المعتمد، ثم:

```bash
npm run dev
```

افتح `http://localhost:3000`.

## أوامر التحقق

```bash
npm run lint
npm run typecheck
npm run build
```

## هيكل المشروع

```text
app/                 صفحات وواجهة Next.js
lib/supabase/        عملاء Supabase للمتصفح والخادم وتحديث الجلسة
proxy.ts             تحديث جلسة Supabase وفق Next.js 16
.env.example         أسماء متغيرات البيئة دون أسرار
```

## قواعد المحافظة على البيانات

1. قاعدة `qxahjosedcyhvtorotrw` هي قاعدة WAHB-57 الرسمية.
2. لا تحذف أو تُعِد إنشاء الجداول الحالية.
3. أي تعديل بنيوي جديد يجب أن يكون migration مستقلاً وقابلاً للمراجعة.
4. لا تضع `service_role` أو مفاتيح سرية في متغيرات `NEXT_PUBLIC_` أو في Git.
5. حافظ على سياسات RLS، واختبرها قبل توصيل واجهات المستخدم.

## مراحل التطوير

- [x] تأسيس واجهة عربية RTL وهيكل Next.js.
- [x] إعداد عملاء Supabase SSR وملف proxy لتحديث الجلسات.
- [ ] استكمال تسجيل الدخول والصلاحيات واختبارات RLS.
- [ ] بناء لوحة الإدارة وربط وحدات الملفات الشخصية والإعلانات والدعم.
- [ ] بناء واجهة مساعد WAHB AI وربط مزود النموذج عبر الخادم.
- [ ] تكامل Discord عبر Edge Functions وأسرار محفوظة في Supabase.
- [ ] إعداد النشر والمراقبة والاختبارات الآلية.

## مراجع تقنية

- [Supabase SSR with Next.js](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs)
- [Next.js documentation](https://nextjs.org/docs)
