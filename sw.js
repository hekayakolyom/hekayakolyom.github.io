/* حكاية كل يوم — service worker
   بيخزّن الموقع كله على التليفون أول زيارة، وبعد كده الصفحات والقصص والصوت
   كلها بتفتح من غير نت. لو غيّرت صور أو أصوات أو صفحات: شغّل
   python3 _tools/build_sw.py  (بيحدّث قائمة الملفات والنسخة لوحده) */
const VERSION = 'h357b7743af';
const CACHE = 'hekaya-v2-' + VERSION;

/* كل ملفات الموقع — بتتحدّث أوتوماتيك بـ _tools/build_sw.py */
const PRECACHE = [
'assets/3d/mesk-youssef.webp',
'assets/audio/crawl/p01.mp3',
'assets/audio/crawl/p02.mp3',
'assets/audio/crawl/p03.mp3',
'assets/audio/crawl/p04.mp3',
'assets/audio/crawl/p05.mp3',
'assets/audio/crawl/p06.mp3',
'assets/audio/crawl/p07.mp3',
'assets/audio/crawl/p08.mp3',
'assets/audio/crawl/p09.mp3',
'assets/audio/crawl/p10.mp3',
'assets/audio/dark/g1/p01.mp3',
'assets/audio/dark/g1/p02.mp3',
'assets/audio/dark/g1/p03.mp3',
'assets/audio/dark/g1/p04.mp3',
'assets/audio/dark/g1/p05.mp3',
'assets/audio/dark/g1/p06.mp3',
'assets/audio/dark/g1/p07.mp3',
'assets/audio/dark/g1/p08.mp3',
'assets/audio/dark/v3/p01.mp3',
'assets/audio/dark/v3/p02.mp3',
'assets/audio/dark/v3/p03.mp3',
'assets/audio/dark/v3/p04.mp3',
'assets/audio/dark/v3/p05.mp3',
'assets/audio/dark/v3/p06.mp3',
'assets/audio/dark/v3/p07.mp3',
'assets/audio/dark/v3/p08.mp3',
'assets/audio/hadana/g1/p01.mp3',
'assets/audio/hadana/g1/p02.mp3',
'assets/audio/hadana/g1/p03.mp3',
'assets/audio/hadana/g1/p04.mp3',
'assets/audio/hadana/g1/p05.mp3',
'assets/audio/hadana/g1/p06.mp3',
'assets/audio/hadana/g1/p07.mp3',
'assets/audio/hadana/g1/p08.mp3',
'assets/audio/hadana/g1/p09.mp3',
'assets/audio/hadana/g1/p10.mp3',
'assets/audio/hadana/p01.mp3',
'assets/audio/hadana/p02.mp3',
'assets/audio/hadana/p03.mp3',
'assets/audio/hadana/p04.mp3',
'assets/audio/hadana/p05.mp3',
'assets/audio/hadana/p06.mp3',
'assets/audio/hadana/p07.mp3',
'assets/audio/hadana/p08.mp3',
'assets/audio/hadana/p09.mp3',
'assets/audio/hadana/p10.mp3',
'assets/audio/ka3ka/p01.mp3',
'assets/audio/ka3ka/p02.mp3',
'assets/audio/ka3ka/p03.mp3',
'assets/audio/ka3ka/p04.mp3',
'assets/audio/ka3ka/p05.mp3',
'assets/audio/ka3ka/p06.mp3',
'assets/audio/ka3ka/p07.mp3',
'assets/audio/ka3ka/p08.mp3',
'assets/audio/ka3ka/p09.mp3',
'assets/audio/ka3ka/p10.mp3',
'assets/audio/letters/01.mp3',
'assets/audio/letters/02.mp3',
'assets/audio/letters/03.mp3',
'assets/audio/letters/04.mp3',
'assets/audio/letters/05.mp3',
'assets/audio/letters/06.mp3',
'assets/audio/letters/07.mp3',
'assets/audio/letters/08.mp3',
'assets/audio/letters/09.mp3',
'assets/audio/letters/10.mp3',
'assets/audio/letters/11.mp3',
'assets/audio/letters/12.mp3',
'assets/audio/letters/13.mp3',
'assets/audio/letters/14.mp3',
'assets/audio/letters/15.mp3',
'assets/audio/letters/16.mp3',
'assets/audio/letters/17.mp3',
'assets/audio/letters/18.mp3',
'assets/audio/letters/19.mp3',
'assets/audio/letters/20.mp3',
'assets/audio/letters/21.mp3',
'assets/audio/letters/22.mp3',
'assets/audio/letters/23.mp3',
'assets/audio/letters/24.mp3',
'assets/audio/letters/25.mp3',
'assets/audio/letters/26.mp3',
'assets/audio/letters/27.mp3',
'assets/audio/letters/28.mp3',
'assets/audio/mesk/p01.mp3',
'assets/audio/mesk/p02.mp3',
'assets/audio/mesk/p03.mp3',
'assets/audio/mesk/p04.mp3',
'assets/audio/mesk/p05.mp3',
'assets/audio/mesk/p06.mp3',
'assets/audio/mesk/p07.mp3',
'assets/audio/mesk/p08.mp3',
'assets/audio/mesk/p09.mp3',
'assets/audio/mesk/p10.mp3',
'assets/audio/mloukhia/p01.mp3',
'assets/audio/mloukhia/p02.mp3',
'assets/audio/mloukhia/p03.mp3',
'assets/audio/mloukhia/p04.mp3',
'assets/audio/mloukhia/p05.mp3',
'assets/audio/mloukhia/p06.mp3',
'assets/audio/mloukhia/p07.mp3',
'assets/audio/mloukhia/p08.mp3',
'assets/audio/mloukhia/p09.mp3',
'assets/audio/mloukhia/p10.mp3',
'assets/audio/numbers/01.mp3',
'assets/audio/numbers/02.mp3',
'assets/audio/numbers/03.mp3',
'assets/audio/numbers/04.mp3',
'assets/audio/numbers/05.mp3',
'assets/audio/numbers/06.mp3',
'assets/audio/numbers/07.mp3',
'assets/audio/numbers/08.mp3',
'assets/audio/numbers/09.mp3',
'assets/audio/numbers/10.mp3',
'assets/audio/omar/p01.mp3',
'assets/audio/omar/p02.mp3',
'assets/audio/omar/p03.mp3',
'assets/audio/omar/p04.mp3',
'assets/audio/omar/p05.mp3',
'assets/audio/omar/p06.mp3',
'assets/audio/omar/p07.mp3',
'assets/audio/omar/p08.mp3',
'assets/audio/omar/p09.mp3',
'assets/audio/omar/p10.mp3',
'assets/audio/omartoy/g1/p01.mp3',
'assets/audio/omartoy/g1/p02.mp3',
'assets/audio/omartoy/g1/p03.mp3',
'assets/audio/omartoy/g1/p04.mp3',
'assets/audio/omartoy/g1/p05.mp3',
'assets/audio/omartoy/g1/p06.mp3',
'assets/audio/omartoy/g1/p07.mp3',
'assets/audio/omartoy/g1/p08.mp3',
'assets/audio/omartoy/g1/p09.mp3',
'assets/audio/omartoy/g1/p10.mp3',
'assets/audio/omartoy/p01.mp3',
'assets/audio/omartoy/p02.mp3',
'assets/audio/omartoy/p03.mp3',
'assets/audio/omartoy/p04.mp3',
'assets/audio/omartoy/p05.mp3',
'assets/audio/omartoy/p06.mp3',
'assets/audio/omartoy/p07.mp3',
'assets/audio/omartoy/p08.mp3',
'assets/audio/omartoy/p09.mp3',
'assets/audio/omartoy/p10.mp3',
'assets/audio/rain/p01.mp3',
'assets/audio/rain/p02.mp3',
'assets/audio/rain/p03.mp3',
'assets/audio/rain/p04.mp3',
'assets/audio/rain/p05.mp3',
'assets/audio/rain/p06.mp3',
'assets/audio/rain/p07.mp3',
'assets/audio/rain/p08.mp3',
'assets/audio/rain/p09.mp3',
'assets/audio/rain/p10.mp3',
'assets/audio/souq/p01.mp3',
'assets/audio/souq/p02.mp3',
'assets/audio/souq/p03.mp3',
'assets/audio/souq/p04.mp3',
'assets/audio/souq/p05.mp3',
'assets/audio/souq/p06.mp3',
'assets/audio/souq/p07.mp3',
'assets/audio/souq/p08.mp3',
'assets/audio/souq/p09.mp3',
'assets/audio/souq/p10.mp3',
'assets/audio/tidy/g1/p01.mp3',
'assets/audio/tidy/g1/p02.mp3',
'assets/audio/tidy/g1/p03.mp3',
'assets/audio/tidy/g1/p04.mp3',
'assets/audio/tidy/g1/p05.mp3',
'assets/audio/tidy/g1/p06.mp3',
'assets/audio/tidy/g1/p07.mp3',
'assets/audio/tidy/g1/p08.mp3',
'assets/audio/tidy/g1/p09.mp3',
'assets/audio/tidy/g1/p10.mp3',
'assets/audio/tidy/p01.mp3',
'assets/audio/tidy/p02.mp3',
'assets/audio/tidy/p03.mp3',
'assets/audio/tidy/p04.mp3',
'assets/audio/tidy/p05.mp3',
'assets/audio/tidy/p06.mp3',
'assets/audio/tidy/p07.mp3',
'assets/audio/tidy/p08.mp3',
'assets/audio/tidy/p09.mp3',
'assets/audio/tidy/p10.mp3',
'assets/audio/vc2/erinome.mp3',
'assets/audio/vc2/laomedeia-150.mp3',
'assets/audio/vc2/vindemiatrix.mp3',
'assets/audio/voice/again.mp3',
'assets/audio/voice/awesome.mp3',
'assets/audio/voice/bravo.mp3',
'assets/audio/voice/star.mp3',
'assets/audio/voice/tryagain.mp3',
'assets/audio/voice/win.mp3',
'assets/audio/words/01.mp3',
'assets/audio/words/02.mp3',
'assets/audio/words/03.mp3',
'assets/audio/words/04.mp3',
'assets/audio/words/05.mp3',
'assets/audio/words/06.mp3',
'assets/audio/words/07.mp3',
'assets/audio/words/08.mp3',
'assets/audio/words/09.mp3',
'assets/audio/words/10.mp3',
'assets/audio/words/11.mp3',
'assets/audio/words/12.mp3',
'assets/audio/words/13.mp3',
'assets/audio/words/14.mp3',
'assets/audio/words/15.mp3',
'assets/audio/words/16.mp3',
'assets/audio/words/17.mp3',
'assets/audio/words/18.mp3',
'assets/audio/words/19.mp3',
'assets/audio/words/20.mp3',
'assets/audio/words/21.mp3',
'assets/audio/words/22.mp3',
'assets/audio/words/23.mp3',
'assets/audio/words/24.mp3',
'assets/audio/words/25.mp3',
'assets/audio/words/26.mp3',
'assets/audio/words/27.mp3',
'assets/audio/words/28.mp3',
'assets/audio/youssef/p01.mp3',
'assets/audio/youssef/p02.mp3',
'assets/audio/youssef/p03.mp3',
'assets/audio/youssef/p04.mp3',
'assets/audio/youssef/p05.mp3',
'assets/audio/youssef/p06.mp3',
'assets/audio/youssef/p07.mp3',
'assets/audio/youssef/p08.mp3',
'assets/audio/youssef/p09.mp3',
'assets/audio/youssef/p10.mp3',
'assets/draw/butterfly.webp',
'assets/draw/car.webp',
'assets/draw/cat.webp',
'assets/draw/fish.webp',
'assets/draw/flower.webp',
'assets/draw/house.webp',
'assets/draw/icecream.webp',
'assets/draw/mesk.webp',
'assets/flat/mesk-youssef.webp',
'assets/fonts/baloo-500-arabic.woff2',
'assets/fonts/baloo-500-latin.woff2',
'assets/fonts/baloo-700-arabic.woff2',
'assets/fonts/baloo-700-latin.woff2',
'assets/fonts/baloo-800-arabic.woff2',
'assets/fonts/baloo-800-latin.woff2',
'assets/fonts.css',
'assets/game-kit.css',
'assets/game-kit.js',
'assets/refresh.js',
'assets/style.css',
'assets/themes.css',
'assets/watercolor/crawl/p01.webp',
'assets/watercolor/crawl/p02.webp',
'assets/watercolor/crawl/p03.webp',
'assets/watercolor/crawl/p04.webp',
'assets/watercolor/crawl/p05.webp',
'assets/watercolor/crawl/p06.webp',
'assets/watercolor/crawl/p07.webp',
'assets/watercolor/crawl/p08.webp',
'assets/watercolor/crawl/p09.webp',
'assets/watercolor/crawl/p10.webp',
'assets/watercolor/dark/p01.webp',
'assets/watercolor/dark/p02.webp',
'assets/watercolor/dark/p03.webp',
'assets/watercolor/dark/p04.webp',
'assets/watercolor/dark/p05.webp',
'assets/watercolor/dark/p06.webp',
'assets/watercolor/dark/p07.webp',
'assets/watercolor/dark/p08.webp',
'assets/watercolor/hadana/p01.webp',
'assets/watercolor/hadana/p02.webp',
'assets/watercolor/hadana/p03.webp',
'assets/watercolor/hadana/p04.webp',
'assets/watercolor/hadana/p05.webp',
'assets/watercolor/hadana/p06.webp',
'assets/watercolor/hadana/p07.webp',
'assets/watercolor/hadana/p08.webp',
'assets/watercolor/hadana/p09.webp',
'assets/watercolor/hadana/p10.webp',
'assets/watercolor/ka3ka/p01.webp',
'assets/watercolor/ka3ka/p02.webp',
'assets/watercolor/ka3ka/p03.webp',
'assets/watercolor/ka3ka/p04.webp',
'assets/watercolor/ka3ka/p05.webp',
'assets/watercolor/ka3ka/p06.webp',
'assets/watercolor/ka3ka/p07.webp',
'assets/watercolor/ka3ka/p08.webp',
'assets/watercolor/ka3ka/p09.webp',
'assets/watercolor/ka3ka/p10.webp',
'assets/watercolor/mesk-youssef.webp',
'assets/watercolor/mloukhia/p01.webp',
'assets/watercolor/mloukhia/p02.webp',
'assets/watercolor/mloukhia/p03.webp',
'assets/watercolor/mloukhia/p04.webp',
'assets/watercolor/mloukhia/p05.webp',
'assets/watercolor/mloukhia/p06.webp',
'assets/watercolor/mloukhia/p07.webp',
'assets/watercolor/mloukhia/p08.webp',
'assets/watercolor/mloukhia/p09.webp',
'assets/watercolor/mloukhia/p10.webp',
'assets/watercolor/omar/p01.webp',
'assets/watercolor/omar/p02.webp',
'assets/watercolor/omar/p03.webp',
'assets/watercolor/omar/p04.webp',
'assets/watercolor/omar/p05.webp',
'assets/watercolor/omar/p06.webp',
'assets/watercolor/omar/p07.webp',
'assets/watercolor/omar/p08.webp',
'assets/watercolor/omar/p09.webp',
'assets/watercolor/omar/p10.webp',
'assets/watercolor/omartoy/p01.webp',
'assets/watercolor/omartoy/p02.webp',
'assets/watercolor/omartoy/p03.webp',
'assets/watercolor/omartoy/p04.webp',
'assets/watercolor/omartoy/p05.webp',
'assets/watercolor/omartoy/p06.webp',
'assets/watercolor/omartoy/p07.webp',
'assets/watercolor/omartoy/p08.webp',
'assets/watercolor/omartoy/p09.webp',
'assets/watercolor/omartoy/p10.webp',
'assets/watercolor/p01.webp',
'assets/watercolor/p02.webp',
'assets/watercolor/p03.webp',
'assets/watercolor/p04.webp',
'assets/watercolor/p05.webp',
'assets/watercolor/p06.webp',
'assets/watercolor/p07.webp',
'assets/watercolor/p08.webp',
'assets/watercolor/p09.webp',
'assets/watercolor/p10.webp',
'assets/watercolor/rain/p01.webp',
'assets/watercolor/rain/p02.webp',
'assets/watercolor/rain/p03.webp',
'assets/watercolor/rain/p04.webp',
'assets/watercolor/rain/p05.webp',
'assets/watercolor/rain/p06.webp',
'assets/watercolor/rain/p07.webp',
'assets/watercolor/rain/p08.webp',
'assets/watercolor/rain/p09.webp',
'assets/watercolor/rain/p10.webp',
'assets/watercolor/souq/p01.webp',
'assets/watercolor/souq/p02.webp',
'assets/watercolor/souq/p03.webp',
'assets/watercolor/souq/p04.webp',
'assets/watercolor/souq/p05.webp',
'assets/watercolor/souq/p06.webp',
'assets/watercolor/souq/p07.webp',
'assets/watercolor/souq/p08.webp',
'assets/watercolor/souq/p09.webp',
'assets/watercolor/souq/p10.webp',
'assets/watercolor/tidy/p01.webp',
'assets/watercolor/tidy/p02.webp',
'assets/watercolor/tidy/p03.webp',
'assets/watercolor/tidy/p04.webp',
'assets/watercolor/tidy/p05.webp',
'assets/watercolor/tidy/p06.webp',
'assets/watercolor/tidy/p07.webp',
'assets/watercolor/tidy/p08.webp',
'assets/watercolor/tidy/p09.webp',
'assets/watercolor/tidy/p10.webp',
'assets/watercolor/youssef/p01.webp',
'assets/watercolor/youssef/p02.webp',
'assets/watercolor/youssef/p03.webp',
'assets/watercolor/youssef/p04.webp',
'assets/watercolor/youssef/p05.webp',
'assets/watercolor/youssef/p06.webp',
'assets/watercolor/youssef/p07.webp',
'assets/watercolor/youssef/p08.webp',
'assets/watercolor/youssef/p09.webp',
'assets/watercolor/youssef/p10.webp',
'book-numbers.html',
'books.html',
'color.html',
'coloring.html',
'favicon-32.png',
'favicon.svg',
'game-add.html',
'game-colors.html',
'game-count.html',
'game-letters.html',
'game-memory.html',
'game-odd.html',
'game-order.html',
'game-puzzle.html',
'game-shapes.html',
'games.html',
'index.html',
'manifest.webmanifest',
'record.html',
'stories.html',
'story.html',
'voice-check.html'
];

const IMG = /\.(?:jpg|jpeg|png|webp|gif|svg|ico)$/i;
const AUDIO = /\.mp3$/i;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (let i = 0; i < PRECACHE.length; i += 8) {
      await Promise.all(PRECACHE.slice(i, i + 8).map(url =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
      ));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
    const wins = await self.clients.matchAll({ type: 'window' });
    wins.forEach(c => c.postMessage({ type: 'OFFLINE_READY', version: VERSION }));
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'VERSION' && event.source) {
    event.source.postMessage({ type: 'VERSION', version: VERSION, cache: CACHE });
  }
});

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms));
}

/* طلبات الصوت بتيجي أحياناً بـ Range — بنقطّع الملف من الكاش بنفسه */
async function rangeResponse(request, cache) {
  const cached = await cache.match(request.url, { ignoreSearch: false }) || await cache.match(request.url, { ignoreSearch: true });
  if (!cached) {
    try { return await fetch(request); } catch (_) { return new Response('', { status: 504 }); }
  }
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
  if (isNaN(start) || start < 0) start = 0;
  if (isNaN(end) || end > buf.byteLength - 1) end = buf.byteLength - 1;
  if (start > end) { start = 0; end = buf.byteLength - 1; }
  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
      'Content-Length': String(slice.byteLength),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store'
    }
  });
}

/* صفحات: نجيب الجديد لو النت موجود، وإلا نفتح المخزّن */
async function handleNavigate(request, cache) {
  try {
    const fresh = await Promise.race([fetch(request), timeout(5000)]);
    if (fresh && fresh.ok) {
      cache.put(request, fresh.clone()).catch(() => {});
      return fresh;
    }
    throw new Error('bad status');
  } catch (_) {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    const idx = await cache.match('index.html');
    if (idx) return idx;
    return new Response('<!doctype html><meta charset="utf-8"><h1 style="font-family:sans-serif;text-align:center;padding:40px">مفيش نت ومفيش نسخة محفوظة</h1>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

/* صور وأصوات وخطوط: من الكاش فوراً، وبنعيد نجيبها من النت مرة واحدة
   في كل تشغيل عشان أي صورة أو صوت جديد يوصل من غير ما نستنى تحديث كامل */
const refreshed = new Set();

function revalidate(request, cache) {
  const key = request.url;
  if (refreshed.has(key)) return;
  refreshed.add(key);
  fetch(request).then(r => {
    if (r && r.ok) cache.put(request, r.clone()).catch(() => {});
  }).catch(() => { refreshed.delete(key); });
}

async function handleAsset(request, cache) {
  const hit = await cache.match(request);
  const path = new URL(request.url).pathname;
  if (hit) {
    if (IMG.test(path) || AUDIO.test(path)) revalidate(request, cache);
    return hit;
  }
  try {
    const r = await fetch(request);
    if (r && r.ok) cache.put(request, r.clone()).catch(() => {});
    return r;
  } catch (_) {
    return new Response('', { status: 504, statusText: 'offline' });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  let url;
  try { url = new URL(request.url); } catch (_) { return; }
  if (url.origin !== location.origin) return;
  if (request.headers.has('range')) {
    event.respondWith(caches.open(CACHE).then(c => rangeResponse(request, c)));
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(c => handleNavigate(request, c)));
    return;
  }
  event.respondWith(caches.open(CACHE).then(c => handleAsset(request, c)));
});
