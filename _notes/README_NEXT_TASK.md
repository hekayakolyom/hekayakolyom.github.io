# للمهمة الجاية: كمّل الرسم والنشر

الفرع ده (`age-fix-souq-sleep`) فيه النصوص والصوت الجداد لحكايتين، **مش منشورين**. الصور القديمة لسه مكانها.

## اللي متعمل
- `story.html`: نصوص «مَسْك ويوسف في السوق» و«يوسف مش عايز ينام» اتغيرت للنُسخ اللي فيها يوسف بيبي ٦ شهور.
- `assets/audio/souq/p01..p10.mp3` و`assets/audio/youssef/p01..p10.mp3`: تسجيل الأب (Gacrux)، اتحول mono 48k، واتأكد بالتحويل النصي إن كل ملف بيقول نص صفحته.

## اللي فاضل
1. **١٠ صور سوق** تحل محل `assets/watercolor/souq/p01..p10.jpg` — المشاهد في `_notes/story2_souq_v2_age_fix.md`.
2. **١٠ صور نوم** تحل محل `assets/watercolor/youssef/p01..p10.jpg` — المشاهد في `_notes/story3_sleep_v2_age_fix.md`.
3. دمج الفرع في `main` والنشر، مع رفع رقم `V` في `sw.js` (آخر قيمة كانت `hekaya-2026-12-08-15`).

## برومبتات الصور (استخدمها حرفيًا، صورة واحدة في كل مرة)
- ستايل: `watercolor children's storybook illustration, soft washes, paper texture, gentle ink lines, pastel palette, no text`
- مَسْك: `a 5-year-old girl with curly dark-brown shoulder-length hair, floral dress`
- يوسف: `a 6-month-old baby in a light blue onesie`
- ماما: `a mother with curly dark hair wearing a long white abaya`
- الراجل (السوق): `a kind older Egyptian man with a grey moustache and apron`

قواعد: ممنوع أي رمز X أو علامة غلط في الرسم، وممنوع نص عربي جوه الصورة (النص في HTML). الحد اليومي ٢١٠ صورة.

## النشر
نسخ الملفات لنسخة الريبو ثم `git push` للفرع `main` بنفس طريقة النشر المعتادة (مفتاح SSH في `/home/sandbox/.ssh/hekayakolyom`)، وبعدها تأكيد إن الصفحة والملفات بترجع 200 وسكرين شوت.
