/* حكاية كل يوم — عدّة الألعاب المشتركة
   مؤثرات صوتية، أصوات تشجيع، قصاصات، أحسن نتيجة، اهتزاز */
(function () {
  var actx = null;
  var muted = false;
  try { muted = localStorage.getItem('gk_muted') === '1'; } catch (e) {}

  function ac() {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }

  function tone(freq, dur, type, delay, gain) {
    if (muted) return;
    try {
      var a = ac();
      var o = a.createOscillator(), g = a.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      o.connect(g); g.connect(a.destination);
      var t = a.currentTime + (delay || 0);
      var peak = gain || 0.12;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }

  function sweep(from, to, dur, delay) {
    if (muted) return;
    try {
      var a = ac();
      var o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      var t = a.currentTime + (delay || 0);
      o.frequency.setValueAtTime(from, t);
      o.frequency.exponentialRampToValueAtTime(to, t + dur);
      o.connect(g); g.connect(a.destination);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.10, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  }

  var sfx = {
    tap: function () { tone(520, 0.06, 'sine', 0, 0.07); },
    pop: function () { sweep(300, 700, 0.12); },
    correct: function () { tone(660, 0.10); tone(880, 0.14, 'sine', 0.09); },
    wrong: function () { tone(220, 0.16, 'triangle', 0, 0.09); tone(180, 0.18, 'triangle', 0.08, 0.07); },
    streak: function (n) {
      var base = 740 * Math.pow(1.06, Math.min(n || 1, 6));
      tone(base, 0.10, 'sine', 0, 0.10);
      tone(base * 1.25, 0.12, 'sine', 0.07, 0.10);
      tone(base * 1.5, 0.14, 'sine', 0.14, 0.09);
    },
    star: function () {
      [880, 1180, 1480].forEach(function (f, k) { tone(f, 0.12, 'sine', k * 0.06, 0.08); });
    },
    win: function () {
      [523, 659, 784, 1047, 1319].forEach(function (f, k) { tone(f, 0.20, 'sine', k * 0.11, 0.11); });
      sweep(500, 1400, 0.5, 0.5);
    },
    lose: function () { tone(300, 0.18, 'triangle', 0, 0.08); tone(240, 0.22, 'triangle', 0.12, 0.07); }
  };

  /* أصوات التشجيع — بتشتغل لو الملفات موجودة، وبنسكت لو مش موجودة */
  var vcache = {};
  function voice(name) {
    if (muted) return;
    try {
      var a = vcache[name];
      if (!a) {
        a = new Audio('assets/audio/voice/' + name + '.mp3');
        a.preload = 'auto';
        a.addEventListener('error', function () {});
        vcache[name] = a;
      }
      a.currentTime = 0;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function haptic(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms || 18); } catch (e) {}
  }

  /* قصاصات الاحتفال */
  function confetti(host) {
    var cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    if (!ctx) { cv.remove(); return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    var colors = ['#FF8A3D', '#FFC93C', '#25B3A3', '#FF6F91', '#7C6BD6', '#FFF3D6'];
    var parts = [];
    for (var i = 0; i < 90; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.5,
        y: innerHeight * 0.35 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -6 - Math.random() * 7,
        r: 3 + Math.random() * 5,
        c: colors[(Math.random() * colors.length) | 0],
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    var t0 = performance.now();
    function frame(t) {
      var dt = Math.min((t - t0) / 16.7, 2);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var alive = 0;
      parts.forEach(function (p) {
        p.vy += 0.32 * dt;
        p.vx *= 0.995;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        if (p.y < innerHeight + 40) alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, 1 - (t - t0) / 2200);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
        ctx.restore();
      });
      if (alive && t - t0 < 2400) requestAnimationFrame(frame);
      else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  /* أحسن نتيجة محفوظة على الجهاز */
  function best(key) {
    try { return parseInt(localStorage.getItem('gk_best_' + key) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function setBest(key, value) {
    var b = best(key);
    if (value > b) {
      try { localStorage.setItem('gk_best_' + key, String(value)); } catch (e) {}
      return true;
    }
    return false;
  }

  function mutedNow() { return muted; }
  function toggleMute() {
    muted = !muted;
    try { localStorage.setItem('gk_muted', muted ? '1' : '0'); } catch (e) {}
    return muted;
  }

  /* زرار الصوت */
  function soundButton() {
    var b = document.createElement('button');
    b.className = 'btn btn-ghost btn-sm sound-btn';
    b.setAttribute('aria-label', 'الصوت');
    b.textContent = muted ? '🔇' : '🔊';
    b.addEventListener('click', function () {
      var m = toggleMute();
      b.textContent = m ? '🔇' : '🔊';
      if (!m) sfx.pop();
    });
    return b;
  }


  /* شاشة البداية */
  function intro(opt) {
    var wrap = document.querySelector('.wrap');
    var box = document.createElement('div');
    box.className = 'gk-intro';
    box.innerHTML =
      '<div class="gk-intro-card">' +
        '<div class="gk-intro-emoji">' + (opt.emoji || '🎮') + '</div>' +
        '<h2>' + opt.title + '</h2>' +
        '<p>' + opt.goal + '</p>' +
        (opt.best ? '<div class="gk-intro-best">أحسن نتيجة: ' + opt.best + '</div>' : '') +
        '<button class="btn btn-primary full-btn gk-start">يلا نلعب</button>' +
      '</div>';
    wrap.appendChild(box);
    var btn = box.querySelector('.gk-start');
    btn.addEventListener('click', function () {
      sfx.pop();
      box.remove();
      if (opt.onStart) opt.onStart();
    });
    return box;
  }

  /* شريط التشجيع */
  function banner(text, kind) {
    var b = document.createElement('div');
    b.className = 'gk-banner' + (kind ? ' ' + kind : '');
    b.textContent = text;
    document.body.appendChild(b);
    setTimeout(function () { b.classList.add('out'); }, 900);
    setTimeout(function () { b.remove(); }, 1400);
  }

  /* أفضل نتيجة بعد اللعب */
  function reward(host, key, value, unit) {
    var improved = setBest(key, value);
    var b = best(key);
    var line = document.createElement('div');
    line.className = 'gk-best';
    line.innerHTML = improved
      ? '🏆 رقم قياسي جديد: ' + value + (unit ? ' ' + unit : '')
      : 'أحسن نتيجة: ' + b + (unit ? ' ' + unit : '');
    if (host) host.appendChild(line);
    return improved;
  }

  function stars(n) { return '⭐'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n)); }

  window.GK = {
    sfx: sfx, voice: voice, haptic: haptic, confetti: confetti,
    best: best, setBest: setBest, muted: mutedNow, toggleMute: toggleMute,
    soundButton: soundButton, stars: stars, intro: intro, banner: banner, reward: reward
  };
})();
