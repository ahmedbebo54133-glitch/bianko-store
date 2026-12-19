/* ============================================================
   BIANKO STORE — script
   - شابلن: مساعد المحل (ردود جاهزة، بدون أي API)
   - الواجهة: هيدر ثابت + ظهور تدريجي للأقسام
   ============================================================ */

/* ---------- صور شابلن ----------
   استبدل الملفات في assets/ بنفس الأسماء فقط، ومش محتاج تعدل الكود. */
var CHAPLIN = {
  idle:       'assets/chaplin-01-idle.png',
  thinking:   'assets/chaplin-02-thinking.png',
  greeting:   'assets/chaplin-03-greeting.png',
  sad:        'assets/chaplin-04-sad.png',
  surprised:  'assets/chaplin-05-surprised.png',
  explaining: 'assets/chaplin-06-explaining.png',
  annoyed:    'assets/chaplin-07-annoyed.png',
  celebrating:'assets/chaplin-08-celebrating.png',
  angry:      'assets/chaplin-09-angry.png'
};

(function () {
  'use strict';

  /* ---------- header ---------- */
  var hdr = document.getElementById('hdr');
  var onScroll = function () {
    if (!hdr) return;
    hdr.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- شابلن ---------- */
  var WA = 'https://wa.me/201060042643';
  var PHONE = '01060042643';

  var btn = document.getElementById('chBtn');
  var img = document.getElementById('chImg');
  var panel = document.getElementById('chPanel');
  var log = document.getElementById('chLog');
  var chipsBox = document.getElementById('chChips');
  var form = document.getElementById('chForm');
  var input = document.getElementById('chInput');
  var closeBtn = document.getElementById('chClose');

  if (!btn || !panel || !log) return;

  // تحميل الصور مقدمًا (لو الملف مش موجود، بنفضل على اللي ظاهر)
  Object.keys(CHAPLIN).forEach(function (k) {
    var im = new Image(); im.src = CHAPLIN[k];
  });

  var poseTimer = null;
  function pose(name, backToIdleAfter) {
    if (!img) return;
    if (poseTimer) { window.clearTimeout(poseTimer); poseTimer = null; }
    var src = CHAPLIN[name] || CHAPLIN.idle;
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    if (backToIdleAfter) {
      poseTimer = window.setTimeout(function () { pose('idle'); }, backToIdleAfter);
    }
  }

  /* --- normalization عربي --- */
  function norm(s) {
    return (s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064Aa-zA-Z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function hit(txt, words) {
    var t = norm(txt);
    var toks = t.split(' ');
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w.length <= 2) {
        if (toks.indexOf(w) !== -1) return true;
      } else if (t.indexOf(w) !== -1) {
        return true;
      }
    }
    return false;
  }

  var K = {
    price: ['سعر', 'اسعار', 'بكام', 'فلوس', 'خصم', 'تخفيض', 'عروض', 'رخيص', 'غالي', 'تمن', 'ثمن'],
    place: ['فين', 'العنوان', 'عنوان', 'مكان', 'موقع', 'اوصل', 'وصل', 'المحله', 'الشارع', 'امام', 'أمام', 'جنب', 'الفرع', 'فروع'],
    contact: ['اطلب', 'اشتري', 'شراء', 'طلب', 'واتس', 'واتساب', 'رقم', 'تليفون', 'تلفون', 'تواصل', 'اتواصل', 'اكلم', 'كلم', 'مكالمه'],
    items: ['فيه', 'عندكم', 'منتجات', 'اقسام', 'قسم', 'قميص', 'قمصان', 'تيشيرت', 'تيشرت', 'بنطلون', 'بناطيل', 'جاكيت', 'جاكت', 'حزاء', 'احذيه', 'جزمة', 'اكسسوار', 'كوتشي', 'كوتشيات', 'سنيكرز', 'ملابس', 'تشكيله', 'مقاس', 'مقاسات', 'جديد']
  };

  var A = {
    price: 'السعر بيتحدد على واتساب حسب القطعة. ابعتلنا على ' + PHONE + ' ونقولك السعر على طول.',
    place: 'المحل في المحلة الكبرى، أمام مركز شرطة المحلة الكبرى.',
    contact: 'تقدر تطلب أو تستفسر على واتساب على الرقم ' + PHONE + '.',
    items: 'عندنا ملابس شبابي: قمصان، تيشيرتات، بناطيل، جاكيتات، أحذية، كوتشيات وإكسسوارات.',
    hi: 'أهلاً بيك في BIANKO STORE. أنا شابلن، مساعد المحل. اسألني عن المكان، أو الأقسام، أو إزاي تطلب.',
    thanks: 'العفو. لو احتجت أي حاجة تانية أنا موجود.',
    fallback: 'دي مش متاحة عندي، كلمنا على واتساب وهنرد عليك: ' + PHONE + '.'
  };

  function answer(q) {
    if (hit(q, K.price)) return { text: A.price, wa: true, face: 'explaining' };
    if (hit(q, K.place)) return { text: A.place, face: 'explaining' };
    if (hit(q, K.contact)) return { text: A.contact, wa: true, face: 'explaining' };
    if (hit(q, K.items)) return { text: A.items, wa: true, face: 'explaining' };
    if (hit(q, ['شكرا', 'شكر', 'تسلم', 'تمام', 'ماشي'])) return { text: A.thanks, face: 'celebrating' };
    if (hit(q, ['سلام', 'اهلا', 'هاي', 'هلا', 'صباح', 'مساء', 'ازيك'])) return { text: A.hi, face: 'celebrating' };
    return { text: A.fallback, wa: true, face: 'sad' };
  }

  /* --- rendering --- */
  function bubble(text, who, withWa) {
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    d.textContent = text;
    if (withWa) {
      var a = document.createElement('a');
      a.className = 'wa-link';
      a.href = WA;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'افتح واتساب ←';
      d.appendChild(document.createElement('br'));
      d.appendChild(a);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function typing() {
    var d = document.createElement('div');
    d.className = 'msg bot';
    d.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  var busy = false;
  function ask(q) {
    if (!q || busy) return;
    busy = true;
    bubble(q, 'me');
    var t = typing();
    pose('thinking');
    window.setTimeout(function () {
      t.remove();
      var r = answer(q);
      bubble(r.text, 'bot', !!r.wa);
      pose(r.face || 'explaining');
      busy = false;
    }, 620);
  }

  var CHIPS = ['المحل فين؟', 'إزاي أطلب؟', 'فيه إيه عندكم؟', 'الأسعار؟'];
  CHIPS.forEach(function (label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = label;
    b.addEventListener('click', function () { ask(label); });
    chipsBox.appendChild(b);
  });

  var greeted = false;
  function openPanel() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    pose('greeting', 2200);
    if (!greeted) {
      greeted = true;
      window.setTimeout(function () { bubble(A.hi, 'bot'); }, 220);
    }
    if (window.innerWidth > 720 && input) input.focus({ preventScroll: true });
  }
  function closePanel() {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    pose('idle');
  }

  btn.addEventListener('click', function () {
    if (panel.hidden) openPanel(); else closePanel();
  });
  if (closeBtn) closeBtn.addEventListener('click', closePanel);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) closePanel();
  });
  document.addEventListener('click', function (e) {
    if (panel.hidden) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    closePanel();
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (input.value || '').trim();
      if (!v) return;
      input.value = '';
      ask(v);
    });
  }
})();
