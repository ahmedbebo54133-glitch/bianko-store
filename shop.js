/* ============================================================
   BIANKO STORE — المنتجات والطلبات من Firestore
   - صفحات الأقسام: بترسم الكروت من collection products
   - صفحة السلة: بتحوّل السلة لـ order في collection orders
   ============================================================ */
import { auth, db } from './fb-init.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { collection, query, where, getDocs, addDoc, doc, getDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js';

var CATS = {
  'jackets.html': 'jackets',
  'pants.html': 'pants',
  'shirts.html': 'shirts',
  'shoes.html': 'shoes',
  'sneakers.html': 'sneakers',
  'sweatshirts.html': 'sweatshirts',
  'tshirts.html': 'tshirts',
  'accessories.html': 'accessories'
};

var file = (location.pathname.split('/').pop() || 'index.html');
var cat = CATS[file] || '';

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function cardHTML(p) {
  var sizes = (p.sizes || []).map(function (s) {
    return '<button class="sz" type="button" data-sz="' + esc(s) + '">' + esc(s) + '</button>';
  }).join('');
  var colors = (p.colors || []).map(function (c) {
    return '<button class="cl" type="button" data-cl="' + esc(c) + '">' + esc(c) + '</button>';
  }).join('');
  var img = p.image ? '<img class="item-img" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : '';
  var cta = p.soldOut
    ? '<button class="btn item-cta is-out" type="button" disabled>خلص</button>'
    : '<button class="btn btn-solid item-cta" type="button" data-add="1">اطلب</button>';
  return '<article class="item reveal" data-item="' + esc(p.name) + '" data-cat="' + esc(p.category || cat) + '">' +
    img +
    '<h3 class="item-name">' + esc(p.name) + '</h3>' +
    '<p class="item-desc">' + esc(p.desc) + '</p>' +
    (sizes ? '<div class="item-line"><span class="item-lbl">المقاسات</span><div class="sizes">' + sizes + '</div></div>' : '') +
    (colors ? '<div class="item-line"><span class="item-lbl">الألوان</span><div class="colors">' + colors + '</div></div>' : '') +
    cta +
    '</article>';
}

async function loadProducts() {
  if (!cat) return;
  var grid = document.querySelector('.items');
  if (!grid) return;
  try {
    var snap = await getDocs(query(collection(db, 'products'), where('category', '==', cat)));
    if (snap.empty) return; /* لسه مفيش منتجات في الداتابيز — الكروت المكتوبة بتفضل ظاهرة */
    var rows = [];
    snap.forEach(function (d) { rows.push(d.data() || {}); });
    rows.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    grid.innerHTML = rows.map(cardHTML).join('');
    if (typeof window.BIANKO_BIND_CARDS === 'function') window.BIANKO_BIND_CARDS();
  } catch (e) {
    /* أي مشكلة في الشبكة: نسيب الكروت المكتوبة */
  }
}

/* ---------- الطلبات ---------- */
var currentUser = null;
onAuthStateChanged(auth, function (u) { currentUser = u; });

function itemOf(i) {
  return {
    name: i.name || '',
    category: i.cat || '',
    size: i.size || '',
    color: i.color || '',
    qty: i.qty || 1
  };
}

window.BIANKO_ORDER = async function (list) {
  if (!currentUser) {
    var back = (location.pathname.split('/').pop() || 'cart.html');
    location.href = 'login.html?next=' + encodeURIComponent(back);
    return { ok: false, needLogin: true };
  }
  var name = '', phone = '';
  try {
    var u = await getDoc(doc(db, 'users', currentUser.uid));
    if (u.exists()) { name = (u.data().name || ''); phone = (u.data().phone || ''); }
  } catch (e) { }
  if (!name || !phone) {
    return { ok: false, needProfile: true };
  }
  var items = (list || []).map(itemOf);
  try {
    await addDoc(collection(db, 'orders'), {
      uid: currentUser.uid,
      userName: name,
      phone: phone,
      items: items,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e && e.code) ? e.code : 'error' };
  }
};

loadProducts();
