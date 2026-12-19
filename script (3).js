/* ============================================================
 BIANKO STORE — script
 - شابلن: مساعد المحل (ردود جاهزة، بدون أي API)
 - الواجهة: هيدر ثابت + ظهور تدريجي للأقسام
 ============================================================ */

/* ---------- صور شابلن ----------
 استبدل الملفات في assets/ بنفس الأسماء فقط، ومش محتاج تعدل الكود. */
var CHAPLIN = {
 idle: 'assets/chaplin-01-v5.png',
 thinking: 'assets/chaplin-02-v5.png',
 greeting: 'assets/chaplin-03-v5.png',
 sad: 'assets/chaplin-04-v5.png',
 surprised: 'assets/chaplin-05-v5.png',
 explaining: 'assets/chaplin-06-v5.png',
 annoyed: 'assets/chaplin-07-v5.png',
 celebrating:'assets/chaplin-08-v5.png',
 angry: 'assets/chaplin-09-v5.png'
};


/* يضمن إن شابلن يظهر بالرسمة الصح من أول لحظة على كل الصفحات */
document.addEventListener('DOMContentLoaded', function () {
  var c = document.querySelector('.ch img');
  if (c) c.src = CHAPLIN.idle;
});


/* ---------- صور المنتجات ----------
 صور مجانية من Unsplash (ترخيص يسمح بالاستخدام التجاري، من غير حقوق).
 مفيش أي لوجو ماركة في أي صورة. المقاس: 800×1000 (webp) — كل الكروت بنفس النسبة. */
var PRODUCT_IMG = {
 'تيشيرت سادة': 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'هودي أوفرسايز': 'https://images.unsplash.com/photo-1579572331145-5e53b299c64e?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'سويت شيرت بطبعة': 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'بنطلون كارجو': 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'بنطلون قماش': 'https://images.unsplash.com/photo-1493357335960-4583bfa6f8d9?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'جاكيت جلد': 'https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'جاكيت بومبر': 'https://images.unsplash.com/photo-1727518154538-59e7dc479f8f?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'جاكيت خفيف': 'https://images.unsplash.com/photo-1727515192207-3dc860bfd773?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'جاكيت جينز': 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'حذاء كلاسيك': 'https://images.unsplash.com/photo-1777987601431-8d27d2039cc4?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'كوتشي رياضي': 'https://images.unsplash.com/photo-1608379743498-ac08f6d022ba?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'كوتشي مشي': 'https://images.unsplash.com/photo-1608229751021-ed4bd8677753?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'حزام جلد': 'https://images.unsplash.com/photo-1734383524180-3c6f9b21e8e3?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'كاب': 'https://images.unsplash.com/photo-1609868656710-4f299e957ec5?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'كرافتة': 'https://images.unsplash.com/photo-1770061072353-32cc5837c28d?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14',
 'جوارب': 'https://images.unsplash.com/photo-1730447153639-f559d50a91ec?w=800&h=1000&fit=crop&crop=entropy&q=72&fm=webp&auto=format&sat=-30&exp=-6&con=12&sharp=14'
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
 if (panel && window.innerWidth <= 700 && panel.parentElement !== document.body) {
 document.body.appendChild(panel);
 }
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
 d.innerHTML = ' ';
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
 var scrim = null;
 function showScrim() {
 if (!scrim) {
 scrim = document.createElement('div');
 scrim.className = 'ch-scrim';
 scrim.addEventListener('click', function () { closePanel(); });
 document.body.appendChild(scrim);
 }
 scrim.classList.add('on');
 }
 function hideScrim() { if (scrim) scrim.classList.remove('on'); }
 var lockY = 0;
 function lockBody() {
 lockY = window.pageYOffset || document.documentElement.scrollTop || 0;
 document.body.style.position = 'fixed';
 document.body.style.top = (-lockY) + 'px';
 document.body.style.left = '0';
 document.body.style.right = '0';
 document.body.style.width = '100%';
 document.body.style.overflow = 'hidden';
 }
 function unlockBody() {
 document.body.style.position = '';
 document.body.style.top = '';
 document.body.style.left = '';
 document.body.style.right = '';
 document.body.style.width = '';
 document.body.style.overflow = '';
 window.scrollTo(0, lockY);
 }
 function openPanel() {
 panel.hidden = false;
 lockBody();
 showScrim();
 document.body.classList.add('chat-open');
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
 unlockBody();
 hideScrim();
 document.body.classList.remove('chat-open');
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
 row.innerHTML = ' ' +
 ' ' +
 ' ' +
 ' ' +
 ' × ';
 var th = row.querySelector('.cart-thumb');
 if (th) {
 var psrc = (window.BIANKO_PRODUCT_IMG || {})[item.name];
 if (psrc) { th.src = psrc; th.alt = item.name; } else { th.remove(); }
 }
 row.querySelector('.cart-row-name').textContent = item.name;
 row.querySelector('.cart-row-size').textContent = 'المقاس: ' + item.size;
 var cl = row.querySelector('.cart-row-color');
 if (cl) {
 if (item.color) { cl.textContent = 'اللون: ' + item.color; } else { cl.remove(); }
 }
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
 var sum = document.getElementById('cartSum');
 var sumN = document.getElementById('cartSumNum');
 if (sum) sum.hidden = list.length === 0;
 if (sumN) sumN.textContent = String(list.length);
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



/* ---------- 7:18: clean cards + options sheet ---------- */
(function(){
 var st = document.createElement('style');
 st.textContent =
 '.item .item-line{display:none!important}' +
 '.opt-sheet{position:fixed;inset:0;z-index:120;display:none;background:rgba(7,11,18,.7)}' +
 '.opt-sheet.on{display:flex;align-items:flex-end;justify-content:center}' +
 '.opt-box{width:100%;max-width:520px;background:#0b1220;border:1px solid rgba(244,242,236,.12);border-radius:20px 20px 0 0;padding:20px 18px 24px;max-height:84vh;overflow:auto;box-shadow:0 -20px 60px rgba(0,0,0,.7)}' +
 '.opt-title{font-family:var(--ar-head);font-size:19px;font-weight:700;margin-bottom:2px}' +
 '.opt-sub{font-size:12.5px;color:rgba(244,242,236,.6);margin-bottom:16px}' +
 '.opt-lines{display:flex;flex-direction:column;gap:12px}' +
 '.opt-box .item-lbl{display:block;font-size:11.5px;color:rgba(244,242,236,.5);margin-bottom:8px}' +
 '.opt-cta{margin-top:20px;width:100%;justify-content:center}' +
 '@media(min-width:701px){.opt-sheet{align-items:center}.opt-box{border-radius:20px}}';
 document.head.appendChild(st);

 var sheet = document.createElement('div');
 sheet.className = 'opt-sheet';
 sheet.innerHTML = ' ' +
 ' اختار المقاس واللون، وبعدين أضف لصفحتك ' +
 ' ' +
 ' أضف لصفحتك ';
 document.body.appendChild(sheet);
 var title = sheet.querySelector('.opt-title');
 var lines = sheet.querySelector('.opt-lines');
 var cta = sheet.querySelector('.opt-cta');
 var current = null;

 function openFor(card) {
 current = card;
 title.textContent = card.getAttribute('data-item') || '';
 lines.innerHTML = '';
 var src = card.querySelectorAll('.item-line');
 for (var i = 0; i < src.length; i++) lines.appendChild(src[i].cloneNode(true));
 var szClone = lines.querySelectorAll('.sz');
 for (var k = 0; k < szClone.length; k++) {
 (function(idx){
 szClone[idx].addEventListener('click', function(){
 var real = current.querySelectorAll('.sz');
 if (real[idx]) real[idx].click();
 var all = lines.querySelectorAll('.sz');
 for (var m = 0; m < all.length; m++) all[m].classList.remove('on');
 this.classList.add('on');
 });
 })(k);
 }
 sheet.classList.add('on');
 }
 function hide() { sheet.classList.remove('on'); current = null; }
 sheet.addEventListener('click', function(e){ if (e.target === sheet) hide(); });
 cta.addEventListener('click', function(){
 var card = current;
 hide();
 if (!card) return;
 var add = card.querySelector('[data-add]');
 if (add) {
 card.setAttribute('data-pass', '1');
 add.click();
 }
 });

 function bind() {
 var cards = document.querySelectorAll('.item');
 for (var i = 0; i < cards.length; i++) {
 (function(card){
 if (card.getAttribute('data-sheet') === '1') return;
 card.setAttribute('data-sheet', '1');
 var add = card.querySelector('[data-add]');
 if (!add) return;
 add.addEventListener('click', function(e){
 if (card.getAttribute('data-pass') === '1') { card.removeAttribute('data-pass'); return; }
 e.preventDefault();
 e.stopImmediatePropagation();
 openFor(card);
 }, true);
 })(cards[i]);
 }
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
 else bind();
 setTimeout(bind, 600);
})();

/* ---------- شيت المقاسات والألوان v2: اطلب → مقاس + لون → السلة ---------- */
(function(){
 var KEY='bianko_cart_v1';
 function read(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
 function write(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){} paint()}
 function paint(){var n=read().length,b=document.getElementById('cartCount');if(!b)return;if(n>0){b.textContent=n;b.hidden=false}else{b.hidden=true}}
 function toast(m){var t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}
  t.textContent=m;requestAnimationFrame(function(){t.classList.add('on')});setTimeout(function(){t.classList.remove('on')},1900)}

 var old=document.querySelectorAll('.opt-sheet');for(var o=0;o<old.length;o++)old[o].remove();

 var st=document.createElement('style');
 st.textContent='.opt2{position:fixed;inset:0;z-index:120;display:none;background:rgba(7,11,18,.72)}'+
 '.opt2.on{display:flex;align-items:flex-end;justify-content:center}'+
 '.opt2 .opt-box{width:100%;max-width:520px;background:#0b1220;border:1px solid rgba(244,242,236,.12);border-radius:20px 20px 0 0;padding:20px 18px 24px;max-height:84vh;overflow:auto}'+
 '.opt2 .opt-title{font-family:var(--ar-head);font-size:19px;font-weight:700}'+
 '.opt2 .opt-sub{font-size:12.5px;color:rgba(244,242,236,.6);margin:2px 0 16px}'+
 '.opt2 .opt-grp{margin-bottom:16px}'+
 '.opt2 .item-lbl{display:block;font-size:11.5px;color:rgba(244,242,236,.5);margin-bottom:8px}'+
 '.opt2 .opt-row{display:flex;flex-wrap:wrap;gap:8px}'+
 '.opt2 .o-sz,.opt2 .o-cl{min-width:46px;padding:9px 12px;border-radius:11px;border:1px solid rgba(244,242,236,.16);background:rgba(255,255,255,.03);color:#f4f2ec;font:inherit;font-size:13.5px;cursor:pointer}'+
 '.opt2 .o-sz.on,.opt2 .o-cl.on{background:rgba(232,193,90,.14);border-color:rgba(232,193,90,.6);color:#f7f2e2}'+
 '.opt2 .opt-cta{width:100%;justify-content:center;margin-top:6px}'+
 '.opt2 .opt-cta[disabled]{opacity:.45}'+
 '@media(min-width:701px){.opt2{align-items:center}.opt2 .opt-box{border-radius:20px}}';
 document.head.appendChild(st);

 var sheet=document.createElement('div');
 sheet.className='opt-sheet opt2';
 sheet.innerHTML='<div class="opt-box"><div class="opt-title"></div><div class="opt-sub">اختار المقاس واللون الأول</div>'+
 '<div class="opt-grp"><span class="item-lbl">المقاس</span><div class="opt-row o-sizes"></div></div>'+
 '<div class="opt-grp"><span class="item-lbl">اللون</span><div class="opt-row o-colors"></div></div>'+
 '<button class="btn btn-solid opt-cta" type="button" disabled>أضف لصفحتك</button></div>';
 document.body.appendChild(sheet);
 var title=sheet.querySelector('.opt-title'),szBox=sheet.querySelector('.o-sizes'),clBox=sheet.querySelector('.o-colors'),cta=sheet.querySelector('.opt-cta');
 var card=null,size='',color='';

 function open(c){
  card=c;size='';color='';
  title.textContent=c.getAttribute('data-item')||'';
  szBox.innerHTML='';clBox.innerHTML='';
  var szs=c.querySelectorAll('.sz');
  for(var i=0;i<szs.length;i++){(function(v){var b=document.createElement('button');b.type='button';b.className='o-sz';b.textContent=v;b.onclick=function(){size=v;for(var k=0;k<szBox.children.length;k++)szBox.children[k].classList.remove('on');b.classList.add('on');cta.disabled=!(size&&color)};szBox.appendChild(b)})(szs[i].getAttribute('data-sz'))}
  var cls=c.querySelectorAll('.cl');
  for(var j=0;j<cls.length;j++){(function(v){var b=document.createElement('button');b.type='button';b.className='o-cl';b.textContent=v;b.onclick=function(){color=v;for(var k=0;k<clBox.children.length;k++)clBox.children[k].classList.remove('on');b.classList.add('on');cta.disabled=!(size&&color)};clBox.appendChild(b)})(cls[j].textContent.trim())}
  cta.disabled=true;
  sheet.classList.add('on');
 }
 function close(){sheet.classList.remove('on');card=null}
 sheet.addEventListener('click',function(e){if(e.target===sheet)close()});
 cta.addEventListener('click',function(){
  if(!card||!size||!color)return;
  var name=card.getAttribute('data-item')||'',cat=card.getAttribute('data-cat')||'';
  var list=read(),dup=false;
  for(var i=0;i<list.length;i++){if(list[i].name===name&&list[i].size===size&&(list[i].color||'')===color)dup=true}
  if(dup){toast('القطعة دي مضافة بالفعل');close();return}
  list.push({name:name,cat:cat+' — '+color,size:size,color:color});write(list);
  var real=card.querySelectorAll('.sz');
  for(var k=0;k<real.length;k++){if(real[k].getAttribute('data-sz')===size)real[k].classList.add('on');else real[k].classList.remove('on')}
  toast('تمت الإضافة إلى صفحتك');close();
 });

 document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-add]'):null;
  if(!b)return;var c=b.closest('.item');if(!c)return;
  e.preventDefault();e.stopPropagation();open(c);
 },true);

 /* لوجو المحل: الملف الأصلي من عندهم */
 var marks=document.querySelectorAll('.brand-mark,.ftr-mark');
 for(var m=0;m<marks.length;m++){
  var lg=document.createElement('img');
  lg.src='assets/bianko-emblem%20(2).png';lg.alt='BIANKO STORE';lg.className='brand-img';
  marks[m].innerHTML='';marks[m].appendChild(lg);
 }

 /* شابلن تحت الكروت في صفحات الأقسام */
 var items=document.querySelector('.items'),ch=document.querySelector('.ch');
 if(items&&ch&&ch.parentNode){document.body.classList.add('pg-cat');items.parentNode.insertBefore(ch,items.nextSibling)}
})();

/* ---------- ثبات نافذة الشات: متقفلش بعد الإرسال + الكيبورد + استمرار الرسائل ---------- */
(function(){
 var panel=document.querySelector('.ch-panel'), form=document.querySelector('.ch-form'),
     input=form?form.querySelector('input'):null, log=document.querySelector('.ch-log');
 if(!panel||!form||!input) return;

 /* أي ضغطة جوه النافذة متتحسبش "برة النافذة" */
 document.addEventListener('click', function(e){
  if(panel.contains(e.target)) e.stopPropagation();
 }, true);
 document.addEventListener('mousedown', function(e){
  if(panel.contains(e.target)) e.stopPropagation();
 }, true);
 document.addEventListener('touchstart', function(e){
  if(panel.contains(e.target)) e.stopPropagation();
 }, true);

 /* الإرسال: النافذة والكيبورد يفضلوا مفتوحين، والخانة تفضل جاهزة */
 form.addEventListener('submit', function(){
  window.setTimeout(function(){
   if(!panel.hidden){
    try{ input.focus({preventScroll:true}); }catch(err){ input.focus(); }
   }
   save();
  }, 30);
 }, false);

 /* حفظ المحادثة في الجلسة */
 function save(){
  if(!log) return;
  try{ sessionStorage.setItem('bianko_chat_v1', log.innerHTML); }catch(err){}
 }
 if(log){
  try{
   var saved=sessionStorage.getItem('bianko_chat_v1');
   if(saved) log.innerHTML=saved;
  }catch(err){}
  var mo=new MutationObserver(save); mo.observe(log,{childList:true,subtree:true});
 }

 /* الكيبورد: ارفع النافذة فوقه وفضل ظاهرة كاملة */
 function fitKeyboard(){
  if(!window.visualViewport) return;
  var vv=window.visualViewport;
  var gap=Math.max(0, (window.innerHeight - vv.height - vv.offsetTop));
  if(panel.hidden){ panel.style.bottom=''; return; }
  if(gap>60){
   panel.style.bottom=(gap+12)+'px';
   panel.style.maxHeight=Math.max(220, vv.height-24)+'px';
   var lb=document.querySelector('.ch-log');
   if(lb) lb.scrollTop=lb.scrollHeight;
  } else {
   panel.style.bottom='';
   panel.style.maxHeight='';
  }
 }
 if(window.visualViewport){
  window.visualViewport.addEventListener('resize',fitKeyboard);
  window.visualViewport.addEventListener('scroll',fitKeyboard);
 }
 input.addEventListener('focus', function(){ window.setTimeout(fitKeyboard,120); });
})();
