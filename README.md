# أكاديمية النخبة — Elite Academy (Demo)

[![لقطة من المنصة / Platform screenshot](docs/screenshot-home.png)](https://elite-academy-eg.surge.sh)

**عرض مباشر / Live demo:** <https://elite-academy-eg.surge.sh>

منصة تعليمية عربية (RTL) كاملة الواجهة + نظام حجز سنتر + صفحة أسعار.
Built as a working sales demo: real lesson pages, quizzes, booking flow and an admin view — no backend, data lives in the browser.

## المحتويات / What's inside

| الجزء | الصفحات |
|---|---|
| المنصة التعليمية | `/` · `/subject/:slug` · `/lesson/:id` · `/quiz/:slug` · `/dashboard` |
| نظام حجز السنتر | `/booking` · `/my-bookings` · `/manage` |
| صفحة الأسعار | `/pricing` |

- **المحتوى:** ٣ مواد (رياضيات / فيزياء / أحياء) × ٣ أبواب × درسين = ١٨ درس، و٣٦ سؤال اختيار من متعدد بتصحيح فوري وشرح.
- **الفيديو:** كل درس فيه فيديو YouTube مضمّن (روابط تعليمية عامة).
- **الحجز:** ٤ مدرسين × ٦ أيام × ٤ مواعيد، مع منع تعارض المواعيد وتحقق من رقم الموبايل المصري.
- **التخزين:** `localStorage` — التقدم والحجوزات على نفس المتصفح. ١٤ حجز تجريبي بيتحملوا أول فتح.
- **الاتصال:** رقم الواتساب في مكان واحد `src/config.js`.

## لقطات / Screenshots

| المنصة التعليمية | نظام حجز السنتر |
|---|---|
| ![الرئيسية](docs/screenshot-home.png) | ![حجز السنتر](docs/screenshot-booking.png) |

## التقنيات

React 18 · Vite 5 · React Router 6 · CSS مخصص (بدون مكتبة تصميم) · خط Cairo · RTL.

## التشغيل

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview
```

## بنية المشروع

```
src/
  config.js        # رقم الواتساب ورسائل الباقات
  data.js          # المواد والأبواب والدروس والأسئلة والمدرسين
  videos.js        # معرّفات فيديوهات يوتيوب لكل درس
  links.js         # لينكات واتساب
  styles.css       # نظام التصميم كامل
  components/      # Layout + Icons
  lib/             # storage · schedule · seed
  pages/           # Home · Subject · Lesson · Quiz · Dashboard · Booking · MyBookings · Manage · Pricing
```

## ملاحظات

- المشروع واجهة أمامية فقط: مفيش حسابات ولا دفع ولا قاعدة بيانات. النسخة الحقيقية للعميل بتحتاج باك-إند (حسابات + تحقق برقم موبايل + قاعدة بيانات).
- الفيديوهات من يوتيوب ومش مملوكة للمشروع — للعرض التوضيحي فقط.
