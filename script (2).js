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

/* ---------- صور المنتجات ----------
   صور مجانية من Unsplash (ترخيص يسمح بالاستخدام التجاري، من غير حقوق).
   مفيش أي لوجو ماركة في أي صورة. المقاس: 800×1000 (webp) — كل الكروت بنفس النسبة. */
var PRODUCT_IMG = {}; /* مؤقتًا: الصور متشالة لحد ما نختار مجموعة استوديو داكنة بدون لوجوهات */
var PRODUCT_IMG_OFF = {
  'قميص كلاسيك': 'https://images.unsplash.com/photo-1668656690099-49987f3425f8?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'قميص كاجوال': 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'قميص مقلم': 'https://images.unsplash.com/photo-1603984103828-0301b174469d?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'قميص كتان': 'https://images.unsplash.com/photo-1713881587420-113c1c43e28a?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'قميص أسود': 'https://images.unsplash.com/photo-1618354691551-44de113f0164?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'تيشيرت أوفرسايز': 'https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'تيشيرت سادة': 'https://images.unsplash.com/photo-1722310752951-4d459d28c678?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'تيشيرت بولو': 'https://images.unsplash.com/photo-1779907448384-bcd21af9bbbf?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'تيشيرت كم طويل': 'https://images.unsplash.com/photo-1671438118257-cefa6c86fd50?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'تيشيرت بطبعة': 'https://images.unsplash.com/photo-1778426140719-26f148a046ce?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'هودي أوفرسايز': 'https://images.unsplash.com/photo-1688111421205-a0a85415b224?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'سويت شيرت رقبة دائرية': 'https://images.unsplash.com/photo-1618354691551-44de113f0164?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'سويت شيرت زيب': 'https://images.unsplash.com/photo-1647771746277-eac927afab2c?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'سويت شيرت بطبعة': 'https://images.unsplash.com/photo-1625880014195-928b3ee7008b?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بنطلون جينز': 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بنطلون تشينو': 'https://images.unsplash.com/photo-1791573391881-98b6b072e7ff?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بنطلون قماش': 'https://images.unsplash.com/photo-1604822106141-d9dccd171fad?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بنطلون كارجو': 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بنطلون رياضي': 'https://images.unsplash.com/photo-1706177208693-2e3c68e5f0f2?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'جاكيت جينز': 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'جاكيت بومبر': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'جاكيت جلد': 'https://images.unsplash.com/photo-1623854156816-4c4fc355ffc7?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'جاكيت خفيف': 'https://images.unsplash.com/photo-1776054597118-eac1f833445a?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'حذاء كلاسيك': 'https://images.unsplash.com/photo-1770198408387-7f45e5d6c056?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'حذاء لوفر': 'https://images.unsplash.com/photo-1784822041003-504771076494?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'بوت': 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'حذاء كاجوال': 'https://images.unsplash.com/photo-1642978602806-7c9f4274fbb2?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كوتشي رياضي': 'https://images.unsplash.com/photo-1562046433-dd0db5baddcd?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كوتشي مشي': 'https://images.unsplash.com/photo-1656164753657-8ff832063a71?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كوتشي كاجوال': 'https://images.unsplash.com/photo-1727061180303-d91cdeca6f9c?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كوتشي أوفرسايز': 'https://images.unsplash.com/photo-1603808033176-9d134e6f2c74?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'حزام جلد': 'https://images.unsplash.com/photo-1711443982852-b3df5c563448?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كاب': 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'كرافتة': 'https://images.unsplash.com/photo-1589756823695-278bc923f962?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'محفظة': 'https://images.unsplash.com/photo-1620109177168-9f1c9ac4485d?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format',
  'جوارب': 'https://images.unsplash.com/photo-1640026199235-c24aa417b552?w=800&h=1000&fit=crop&crop=faces,entropy&q=72&fm=webp&auto=format'
};

(function(){
  function applyProductImages(){
    var cards = document.querySelectorAll('.item');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      if (el.querySelector('.item-img')) continue;
      var name = el.getAttribute('data-item');
      var src = PRODUCT_IMG[name];
      if (!src) continue;
      var img = document.createElement('img');
      img.className = 'item-img';
      img.src = src;
      img.alt = name + ' — BIANKO STORE';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 800; img.height = 1000;
      el.insertBefore(img, el.firstChild);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyProductImages);
  } else {
    applyProductImages();
  }
  window.BIANKO_PRODUCT_IMG = PRODUCT_IMG;
})();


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


/* ---------- cart (demo, stored locally) ---------- */
(function(){
  var KEY = 'bianko_cart_v1';
  function read(){
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; }
  }
  function write(list){
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch(e){}
    paintBadge();
    if (document.getElementById('cartList')) renderCart();
  }
  function paintBadge(){
    var n = read().length, b = document.getElementById('cartCount');
    if (!b) return;
    if (n > 0) { b.textContent = n; b.hidden = false; } else { b.hidden = true; }
  }
  var toastEl = null, toastT = null;
  function toast(msg){
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function(){ toastEl.classList.add('on'); });
    clearTimeout(toastT);
    toastT = setTimeout(function(){ toastEl.classList.remove('on'); }, 1900);
  }

  function orderText(list){
    var lines = ['طلب جديد من موقع BIANKO STORE:'];
    for (var i = 0; i < list.length; i++) {
      lines.push((i + 1) + ') ' + list[i].name + ' — ' + list[i].cat + ' — مقاس ' + list[i].size);
    }
    return lines.join('\n');
  }

  // add to cart from category pages
  var cards = document.querySelectorAll('.item');
  for (var i = 0; i < cards.length; i++) {
    (function(card){
      var btns = card.querySelectorAll('.sz');
      for (var k = 0; k < btns.length; k++) {
        btns[k].addEventListener('click', function(){
          var all = card.querySelectorAll('.sz');
          for (var m = 0; m < all.length; m++) all[m].classList.remove('on');
          this.classList.add('on');
        });
      }
      var add = card.querySelector('[data-add]');
      if (!add) return;
      add.addEventListener('click', function(){
        var on = card.querySelector('.sz.on');
        var size = on ? on.getAttribute('data-sz') : (btns[0] ? btns[0].getAttribute('data-sz') : '—');
        if (!on && btns[0]) btns[0].classList.add('on');
        var list = read();
        var name = card.getAttribute('data-item');
        var dup = false;
        for (var d = 0; d < list.length; d++) {
          if (list[d].name === name && list[d].size === size) dup = true;
        }
        if (dup) { toast('القطعة دي مضافة بالفعل'); return; }
        list.push({ name: name, cat: card.getAttribute('data-cat') || '', size: size });
        write(list);
        toast('تمت الإضافة إلى صفحتك');
      });
    })(cards[i]);
  }

  // cart page
  function renderCart(){
    var list = read();
    var box = document.getElementById('cartList');
    var empty = document.getElementById('cartEmpty');
    var foot = document.getElementById('cartFoot');
    if (!box) return;
    box.innerHTML = '';
    for (var i = 0; i < list.length; i++) {
      (function(item, idx){
        var row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = '<button class="cart-del" type="button" aria-label="مسح">×</button>' +
                        '<img class="cart-thumb" alt="" />' +
                        '<div class="cart-row-main"><span class="cart-row-name"></span>' +
                        '<span class="cart-row-meta"></span></div>' +
                        '<span class="cart-row-size"></span>';
        var th = row.querySelector('.cart-thumb');
        if (th) {
          var psrc = (window.BIANKO_PRODUCT_IMG || {})[item.name];
          if (psrc) { th.src = psrc; th.alt = item.name; } else { th.remove(); }
        }
        row.querySelector('.cart-row-name').textContent = item.name;
        row.querySelector('.cart-row-meta').textContent = item.cat;
        row.querySelector('.cart-row-size').textContent = 'مقاس ' + item.size;
        row.querySelector('.cart-del').addEventListener('click', function(){
          var l = read();
          l.splice(idx, 1);
          write(l);
          toast('تم المسح');
        });
        box.appendChild(row);
      })(list[i], i);
    }
    if (empty) empty.hidden = list.length > 0;
    if (foot) foot.hidden = list.length === 0;
  }

  // Set these when the shop's Telegram bot is ready: sending then works with no other change.
  var TELEGRAM = { token: '', chatId: '' };

  function sendOrder(list){
    var text = orderText(list);
    if (TELEGRAM.token && TELEGRAM.chatId) {
      return fetch('https://api.telegram.org/bot' + TELEGRAM.token + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM.chatId, text: text })
      }).then(function(r){ return r.ok; }).catch(function(){ return false; });
    }
    return Promise.resolve(false); // demo mode: no bot configured yet
  }

  var checkout = document.getElementById('cartCheckout');
  if (checkout) {
    checkout.addEventListener('click', function(){
      var list = read();
      if (!list.length) return;
      checkout.disabled = true;
      sendOrder(list).then(function(){
        write([]);
        var emptyEl = document.getElementById('cartEmpty');
        if (emptyEl) emptyEl.hidden = true;
        var done = document.getElementById('cartDone');
        if (done) done.hidden = false;
        checkout.hidden = true;
        toast('تم إرسال طلبك');
      });
    });
  }

  paintBadge();
  renderCart();
})();

/* ---------- login shell (visual only, no real auth) ---------- */
(function(){
  var modal = document.getElementById('auth');
  if (!modal) return;
  var openBtn = document.getElementById('authOpen');
  var closeBtn = document.getElementById('authClose');
  var form = document.getElementById('authForm');
  var txt = openBtn ? openBtn.querySelector('.hdr-user-txt') : null;
  var KEY = 'bianko_user';

  function show(v){
    modal.hidden = !v;
    document.documentElement.style.overflow = v ? 'hidden' : '';
  }
  function setSignedIn(){
    var on = false;
    try { on = localStorage.getItem(KEY) === '1'; } catch(e){}
    if (on && txt) txt.textContent = 'حسابي';
  }
  if (openBtn) openBtn.addEventListener('click', function(){ show(true); });
  if (closeBtn) closeBtn.addEventListener('click', function(){ show(false); });
  modal.addEventListener('click', function(e){ if (e.target === modal) show(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') show(false); });
  if (form) form.addEventListener('submit', function(e){
    e.preventDefault();
    try { localStorage.setItem(KEY, '1'); } catch(err){}
    show(false);
    if (txt) txt.textContent = 'حسابي';
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = 'أهلاً بيك في BIANKO STORE';
    requestAnimationFrame(function(){ t.classList.add('on'); });
    setTimeout(function(){ t.classList.remove('on'); }, 1900);
  });
  setSignedIn();
})();

/* صور كروت الأقسام */
var CAT_IMG = {
  'shirts.html': 'https://images.unsplash.com/photo-1499971856191-1a420a42b498?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'tshirts.html': 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'sweatshirts.html': 'https://images.unsplash.com/photo-1579572331145-5e53b299c64e?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'pants.html': 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'jackets.html': 'https://images.unsplash.com/photo-1727515192207-3dc860bfd773?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'shoes.html': 'https://images.unsplash.com/photo-1777987601431-8d27d2039cc4?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'sneakers.html': 'https://images.unsplash.com/photo-1608379743498-ac08f6d022ba?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
  'accessories.html': 'https://images.unsplash.com/photo-1734383524180-3c6f9b21e8e3?w=900&h=560&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-38&exp=-6&con=12&sharp=14',
};
(function(){
  function applyCatImages(){
    var cards = document.querySelectorAll('.cards .card[href]');
    for (var i = 0; i < cards.length; i++) {
      var href = cards[i].getAttribute('href');
      var src = CAT_IMG[href];
      if (!src || cards[i].querySelector('.card-img')) continue;
      var img = document.createElement('img');
      img.className = 'card-img';
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      cards[i].insertBefore(img, cards[i].firstChild);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyCatImages);
  } else {
    applyCatImages();
  }
})();
