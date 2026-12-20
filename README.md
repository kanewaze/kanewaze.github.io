# Mahmoud Kane · Kanewaze

[kanewaze.github.io](https://kanewaze.github.io/)

![Mahmoud Kane portfolio](assets/preview.jpg)

موقع شخصي للتصوير وصناعة الأفلام والإنتاج الموسيقي والتعليق الصوتي. افتح `index.html` للمعاينة على جهازك. كل الصور والخطوط والتسجيل الصوتي موجودة داخل `assets`. الأفلام بتشتغل من Vimeo وبتحتاج اتصال بالإنترنت.

## النشر على GitHub Pages

1. فك ضغط `Kanewaze-Pages.zip` على جهازك. هتلاقي ملف `index.html` ومجلد `assets` جنب بعض.
2. افتح [مستودع الموقع](https://github.com/kanewaze/kanewaze.github.io).
3. من **Add file → Upload files** ارفع الملفات اللي اتغيّرت في مكانها. اتأكد إن `index.html` في المستوى الرئيسي للمستودع، وإن الصور والخطوط جوّه مجلد `assets` بنفس ترتيبها. اعمل **Commit changes** على الفرع `master`.
4. إعدادات النشر في **Settings → Pages** هي **Deploy from a branch** والفرع `master` والمجلد `/(root)`.
5. بعد اكتمال النشر افتح **Visit site** من صفحة **Pages**.

راجع [دليل GitHub Pages الرسمي](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) لتفاصيل إعدادات النشر.

## تحديث الموقع

- النصوص وروابط التواصل في `index.html`. الترجمة العربية موجودة في خصائص `data-ar`. رابط واتساب مستقل عن رقم المكالمات.
- ترتيب المشاريع وأسماؤها باللغتين في `work.js`. أول صورة في كل مجموعة هي الغلاف. ضيف وصف كل صورة جديدة في `photoDescriptions`.
- كل فيلم له رقم Vimeo ومدة في `work.js`، وغلاف باسم رقم الفيلم وامتداد `.webp` في `assets/films`. لو المشغّل ما فتحش، الزائر يقدر يفتح رابط الفيلم مباشرة.
- التسجيل في `assets/audio/radio.mp3` وشكل الموجة في `peaks` داخل `work.js`.
- الألوان والمقاسات والحركات في `style.css`، والتفاعل مع المعرض والمشغّل وتغيير اللغة في `app.js`.
- لتغيير صورة المشاركة، حدّث ملف `assets/preview.jpg`.

الموقع بيشتغل مباشرة من الملفات من غير تثبيت برامج أو خطوة بناء. تراخيص خطوط Anton وManrope وCairo موجودة داخل `assets/fonts`.
