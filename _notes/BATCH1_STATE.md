# دفعة ١ — ١٢ ديسمبر ٢٠٢٦ (٥ صباحاً)

## اللي اتعمل واتجهّز للنشر (لسه مش منشور)
- ٣ قصص جديدة: `hadana` (مَسْك وأول يوم في الحضانة) · `omartoy` (عمر كسر اللعبة) · `tidy` (مَسْك والأوضة المقلوبة)
  - صور: `assets/watercolor/<key>/p01..p10.webp` · صوت: `assets/audio/<key>/p01..p10.mp3` (ar-EG-SalmaNeural، سرعة -5%)
  - النصوص في `story.html` (كائن STORIES) + كروت في `stories.html`
- لعبة جديدة: `game-letters.html` (حروف مسك) — ٣ مستويات، ٢٨ حرف، أصوات `assets/audio/letters/01..28.mp3` و`assets/audio/words/01..28.mp3`
- قسم جديد: `books.html` + `book-numbers.html` (كتاب الأرقام ١-١٠، أصوات `assets/audio/numbers/01..10.mp3`)
- إصلاح زرار الكتم في ٦ ألعاب: كان `document.getElementById('sndSlot')...` جوه `<script src=...>` فالكود ما كانش بيتنفذ.
- تخفيف: كل الصور WebP (q68)، حذف `assets/img/*` و`watercolor/trio.jpg` و`watercolor/omar.jpg`، الصوت 32k mono، والأيقونات الكبيرة مستثناة من PRECACHE في `_tools/build_sw.py`.

## النشر
- التوكن الموجود في الڤولت (حساب atebba-misr-eg) قراءة بس على الريبو → git push بيرجع 403.
- Deploy keys مقفولة بسياسة الأورجانيزيشن، ورفع الملفات من واجهة GitHub بيرجع صفحة خطأ.
- المطلوب: توكن Fine-grained بـ Contents: Read and write على `hekayakolyom/hekayakolyom.github.io`.
- بعد وصول التوكن: `git push "https://x-access-token:$TOK@github.com/hekayakolyom/hekayakolyom.github.io.git" HEAD:main` من `/tmp/site` (الكوميت جاهز).
