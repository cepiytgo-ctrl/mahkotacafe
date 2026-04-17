/* ============================================================
   MAHKOTA JAVA COFFEE — App Logic
   Cart • Filtering • WhatsApp Checkout • Category Carousels • Blog • Onboarding
   ============================================================ */

'use strict';

// ── WhatsApp Number ──────────────────────────────────────────
const WA_NUMBER = '6285722209370';

// ── Menu Data ────────────────────────────────────────────────
const MENU = [
  // KOPI PANAS
  {
    id: 1, category: 'kopi-panas', categoryLabel: 'Kopi Panas',
    name: 'Kopi Susu Gupli',
    badge: '⭐ Signature',
    price: 25000,
    img: 'img_kopi_susu.png',
    emoji: '☕',
    desc: 'Minuman andalan kami — perpaduan sempurna espresso arabika single-origin Garut dengan susu segar yang menghasilkan rasa creamy, tidak terlalu manis, dan aroma kopi yang kuat. Wajib dicoba!',
    flavor: 'Creamy · Nutty · Caramel Finish',
  },
  {
    id: 2, category: 'kopi-panas', categoryLabel: 'Kopi Panas',
    name: 'Cappuccino Brulle',
    price: 28000,
    img: 'img_cappuccino.png',
    emoji: '☕',
    desc: 'Cappuccino klasik dengan sentuhan karamel brulee yang dibakar di atas foam susu — citarasa halus dengan after-taste manis yang memanjakan. Latte art eksklusif dari barista kami.',
    flavor: 'Smoky · Caramel · Sweet Milk',
  },
  {
    id: 3, category: 'kopi-panas', categoryLabel: 'Kopi Panas',
    name: 'Americano',
    price: 20000,
    img: 'americano_closeup.png', emoji: '☕',
    desc: 'Espresso yang diencerkan dengan air panas — menghasilkan kopi hitam yang kuat namun tidak terlalu pekat. Pilihan sempurna untuk yang menyukai cita rasa murni kopi tanpa campuran.',
    flavor: 'Bold · Bitter · Clean Finish',
  },
  {
    id: 4, category: 'kopi-panas', categoryLabel: 'Kopi Panas',
    name: 'Pure Arabika Garut',
    price: 22000,
    img: 'arabika_hot_coffee.png', emoji: '🏔️',
    desc: 'Kopi arabika murni dari lereng Gunung Guntur & Papandayan — diseduh metode pour-over V60 untuk mengekstrak semua nuansa rasa biji kopi terbaik Garut. True coffee enthusiast choice.',
    flavor: 'Fruity · Floral · Bright Acidity',
  },
  {
    id: 5, category: 'kopi-panas', categoryLabel: 'Kopi Panas',
    name: 'Kopi Robusta Original',
    price: 18000,
    img: 'robusta_coffee.png', emoji: '☕',
    desc: 'Robusta pilihan yang diseduh kuat — body tebal, rasa earthy yang powerful, crema tebal di atasnya. Cocok untuk yang menginginkan kopi dengan karakter kuat dan harga terjangkau.',
    flavor: 'Earthy · Strong Body · Dark Chocolate',
  },

  // KOPI DINGIN
  {
    id: 6, category: 'kopi-dingin', categoryLabel: 'Kopi Dingin',
    name: 'Iced Kopi Susu Gupli',
    badge: '🔥 Terlaris',
    price: 27000,
    img: 'img_kopi_susu.png',
    emoji: '🧊',
    desc: 'Versi dingin dari signature kopi susu kami — espresso arabika, susu segar, dan es batu yang menyegarkan. Lapisan kopi dan susu yang cantik, rasa creamy dan smooth di setiap tegukan.',
    flavor: 'Creamy · Sweet · Refreshing',
  },
  {
    id: 7, category: 'kopi-dingin', categoryLabel: 'Kopi Dingin',
    name: 'Iced Americano',
    price: 22000,
    img: 'americano_closeup.png', emoji: '🧊',
    desc: 'Double shot espresso arabika yang dituang di atas es batu — kopi hitam dingin yang segar, tidak pahit, dengan body medium yang cocok diminum sepanjang hari.',
    flavor: 'Clean · Bold · Refreshing',
  },
  {
    id: 8, category: 'kopi-dingin', categoryLabel: 'Kopi Dingin',
    name: 'Iced Cappuccino',
    price: 30000,
    img: 'img_cappuccino.png',
    emoji: '🧊',
    desc: 'Cappuccino klasik versi dingin — espresso arabika, cold milk foam, dan es batu. Tekstur lembut dengan intensitas kopi sedang, cocok untuk cuaca panas atau sore santai.',
    flavor: 'Milky · Smooth · Light Bitter',
  },

  // NON-KOPI
  {
    id: 9, category: 'non-kopi', categoryLabel: 'Non-Kopi',
    name: 'Matcha Latte',
    price: 25000,
    img: 'matcha_latte.png', emoji: '🍵',
    desc: 'Matcha premium grade ceremonial dari Jepang yang dicampur susu segar panas atau dingin. Rasa umami yang khas, sedikit pahit, dan aroma harum yang menenangkan.',
    flavor: 'Umami · Grassy · Creamy',
  },
  {
    id: 10, category: 'non-kopi', categoryLabel: 'Non-Kopi',
    name: 'Teh Tarik',
    price: 18000,
    img: 'teh_tarik_drink.png', emoji: '🧋',
    desc: 'Teh hitam berkualitas yang dicampur susu kental, ditarik berkali-kali hingga berbusa — hasil: minuman teh yang lembut, manis, dan segar. Sajian khas Nusantara yang tak lekang waktu.',
    flavor: 'Malty · Sweet · Creamy',
  },
  {
    id: 11, category: 'non-kopi', categoryLabel: 'Non-Kopi',
    name: 'Cokelat Panas / Dingin',
    price: 22000,
    img: 'cokelat_drink.png', emoji: '🍫',
    desc: 'Dark chocolate premium yang dicairkan dengan susu segar hangat — kaya rasa dengan sentuhan cokelat asli yang tidak terlalu manis. Tersedia panas maupun dingin sesuai selera.',
    flavor: 'Rich · Dark · Velvety',
  },

  // MAKANAN
  {
    id: 12, category: 'makanan', categoryLabel: 'Makanan',
    name: 'Beef Steak Sirloin',
    price: 50000,
    img: 'img_steak.png',
    emoji: '🥩',
    desc: 'Sirloin sapi pilihan yang dipanggang sempurna — disajikan dengan nasi putih, sayuran segar, dan saus mushroom cream spesial. Menu premium yang cocok untuk acara makan besar.',
    flavor: 'Savory · Juicy · Hearty',
  },
  {
    id: 13, category: 'makanan', categoryLabel: 'Makanan',
    name: 'Nasi Beef BBQ',
    price: 40000,
    img: 'nasi_bbq.png', emoji: '🍖',
    desc: 'Nasi dengan daging sapi marinasi bumbu BBQ yang dibakar di atas pan cast iron — harum, smoky, dengan saus BBQ gurih yang menggiurkan. Disajikan dengan lalapan segar.',
    flavor: 'Smoky · Sweet-Savory · Filling',
  },
  {
    id: 14, category: 'makanan', categoryLabel: 'Makanan',
    name: 'Nasi Goreng Ayam Katsu',
    badge: '❤️ Favorit',
    price: 35000,
    img: 'img_nasigoreng.png',
    emoji: '🍳',
    desc: 'Nasi goreng spesial dengan bumbu rempah pilihan — di atasnya ada ayam katsu crispy yang renyah. Perpaduan sempurna antara nasi goreng otentik Indonesia dengan katsu Jepang.',
    flavor: 'Spicy · Crispy · Satisfying',
  },
  {
    id: 15, category: 'makanan', categoryLabel: 'Makanan',
    name: 'Kentang Goreng Spesial',
    price: 20000,
    img: 'kentang_spesial.png', emoji: '🍟',
    desc: 'Kentang goreng crispy dengan bumbu tabur pilihan — tersedia original, balado, atau BBQ. Cocok sebagai camilan menemani ngopi, atau teman makan utama.',
    flavor: 'Crispy · Savory · Snacky',
  },

  // KEMASAN
  {
    id: 16, category: 'kemasan', categoryLabel: 'Produk Kemasan',
    name: 'Arabica Roasted Bean 200g',
    price: 85000,
    img: 'img_kemasan.png',
    emoji: '📦',
    desc: 'Biji kopi arabika Garut yang telah di-roast medium-dark — dikemas dalam kemasan gold premium aluminium foil kedap udara. Cocok untuk hadiah atau konsumsi harian para coffee enthusiast.',
    flavor: 'Nutty · Caramel · Berry Notes',
  },
  {
    id: 17, category: 'kemasan', categoryLabel: 'Produk Kemasan',
    name: 'Arabica Powder Original 150g',
    price: 75000,
    img: 'img_kemasan.png',
    emoji: '🫙',
    desc: 'Kopi arabika Garut yang sudah digiling halus — dikemas dalam kaleng maroon premium. Praktis untuk diseduh di rumah, kantor, atau sebagai oleh-oleh khas Garut.',
    flavor: 'Smooth · Aromatic · Balanced',
  },
  {
    id: 18, category: 'kemasan', categoryLabel: 'Produk Kemasan',
    name: 'Blended Arabika & Robusta 150g',
    price: 65000,
    img: 'img_kemasan.png',
    emoji: '📦',
    desc: 'Perpaduan sempurna arabika dan robusta pilihan Garut — blend yang menghasilkan kopi dengan body tebal, crema bagus, dan rasa yang kompleks. Kemasan kaleng hitam elegan.',
    flavor: 'Bold · Rich · Full Body',
  },
  {
    id: 19, category: 'kemasan', categoryLabel: 'Produk Kemasan',
    name: 'Kopi Luwak Arabika 100g',
    badge: '💎 Premium',
    price: 150000,
    img: 'img_luwak.png',
    emoji: '💎',
    desc: 'Kopi luwak arabika murni — biji kopi pilihan yang telah melalui proses fermentasi alami dalam perut musang luwak. Menghasilkan kopi dengan rasa ultra-smooth, rendah asam, sangat eksklusif.',
    flavor: 'Ultra Smooth · Low Acid · Complex',
  },
  {
    id: 20, category: 'kemasan', categoryLabel: 'Produk Kemasan',
    name: 'Java Preanger Lanang 100g',
    badge: '🌟 Langka',
    price: 120000,
    img: 'img_kemasan.png',
    emoji: '🌟',
    desc: 'Peaberry (kopi lanang) — biji kopi tunggal alami yang hanya ditemukan ≈5% dari setiap panen. Rasa lebih concentrated, lebih kompleks, dan sangat langka. Koleksi para pecinta kopi sejati.',
    flavor: 'Intense · Sweet · Complex',
  },
];

// ── Feature Data (Proses & Prestasi) ─────────────────────────
const FEATURE_DATA = {
  'process-1': { tag: 'Langkah 1 • Dari Biji ke Cangkir', title: 'Pemetikan Selektif', img: 'coffee_process_drying.png',
    desc: 'Biji kopi kami dipetik tangan satu per satu di ketinggian 800–1.500 mdpl di lereng <strong>Gunung Guntur dan Papandayan, Garut</strong>. Hanya ceri kopi merah sempurna yang boleh masuk ke tahap selanjutnya. Proses selektif ini memastikan tidak ada biji yang cacat atau belum matang.' },
  'process-2': { tag: 'Langkah 2 • Dari Biji ke Cangkir', title: 'Pengupasan & Fermentasi', img: 'arabika_hot_coffee.png',
    desc: 'Kulit buah dikupas menggunakan mesin <em>pulper</em>, lalu biji direndam 24–36 jam untuk fermentasi alami. Proses inilah yang membentuk profil rasa <strong>Fruity &amp; Floral</strong> khas Java Preanger yang membedakan kopi kami dari kopi biasa.' },
  'process-3': { tag: 'Langkah 3 • Dari Biji ke Cangkir', title: 'Penjemuran Alami', img: 'coffee_process_drying.png',
    desc: 'Biji dikeringkan secara alami di bawah sinar matahari <strong>Garut yang konsisten</strong> selama 10–14 hari. Kami membolak-balik biji secara rutin agar kering sempurna dan merata, hingga kadar air mencapai standar ideal 11–12%.' },
  'process-4': { tag: 'Langkah 4 • Dari Biji ke Cangkir', title: 'Roasting & Pengemasan', img: 'img_kemasan.png',
    desc: 'Di-<em>roast</em> oleh roastmaster berpengalaman dengan profil suhu yang dikontrol ketat untuk memunculkan potensi rasa maksimal dari setiap biji. Langsung dikemas dalam <strong>kemasan premium kedap udara</strong> untuk menjaga kesegaran aroma dan rasa hingga ke tangan Anda.' },

  'recog-1': {
    tag: 'November 2013 • Pengakuan Nasional',
    title: 'Dukungan Penuh Pemerintah Jawa Barat',
    imgs: ['prestasi_deddy.jpg', 'prestasi_pulu.jpg', 'prestasi_aher2.jpg'],
    imgCaptions: [
      'Bapak Wakil Gubernur Jawa Barat Deddy Mizwar mengunjungi stand Mahkota Coffee di Pameran Teh & Kopi, Gedung Merdeka Bandung.',
      'Tim Mahkota Coffee bersama Bapak Gubernur Jawa Barat H. Ahmad Heryawan, Lc. di Rakornas Sekretaris Daerah Se-Indonesia, Grand Royal Panghegar Bandung.',
      'Tim Mahkota Coffee bersama Bapak Sekda Kabupaten Garut, Iman Ali Rahman, SH. MSi. di acara yang sama.'
    ],
    desc: 'Pada tanggal <strong>13–17 November 2013</strong>, Mahkota Coffee mendapat kehormatan besar: produk kopi kami secara resmi mendapat dukungan dan pengakuan dari <strong>Wakil Gubernur Jabar Deddy Mizwar</strong> di Pameran Teh & Kopi (Gedung Merdeka), serta dari <strong>Gubernur Jabar H. Ahmad Heryawan</strong> dan <strong>Sekda Kabupaten Garut Iman Ali Rahman</strong> di Rakornas Sekretaris Daerah Se-Indonesia yang berlangsung di <strong>Grand Royal Panghegar Bandung</strong>. Kopi kami terpilih menjadi produk souvenir unggulan untuk seluruh delegasi se-Indonesia.'
  },
  'recog-2': {
    tag: 'Mitra Resmi',
    title: 'Mitra Grand Royal Panghegar',
    img: 'prestasi_aher3.jpg',
    desc: 'Bukan sekadar kafe, kualitas biji kopi Mahkota memenuhi standar perhotelan mewah. Kami resmi menjadi mitra dan dipercaya untuk mendistribusikan kopi kepada <strong>Grand Royal Panghegar</strong> — hotel bintang lima legendaris di Kota Bandung. Kepercayaan ini adalah bukti nyata kualitas kelas nasional yang kami jaga setiap hari.'
  },
};

// Formatter
const formatRupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');

// ── State ────────────────────────────────────────────────────
let cart = [];
let currentProduct = null;
let currentQty = 1;
let pulseRemoved = false;  // Task 7③: track if pulse should be removed

// ── DOM Refs ─────────────────────────────────────────────────
const menuCategoriesContainer = document.getElementById('menu-categories-container');
const cartOverlay     = document.getElementById('cart-overlay');
const cartBackdrop    = document.getElementById('cart-backdrop');
const cartItemsEl     = document.getElementById('cart-items');
const cartFooter      = document.getElementById('cart-footer');
const cartTotalEl     = document.getElementById('cart-total');
const cartBadge       = document.getElementById('cart-badge');
const cartCountLabel  = document.getElementById('cart-count-label');
const modalOverlay    = document.getElementById('modal-overlay');
const featureOverlay  = document.getElementById('feature-overlay');
const toast           = document.getElementById('toast');

// ── Show Toast ───────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Category Config ────────────────────────────────────────
const CATEGORIES = [
  { id: 'kopi-panas',  label: 'Kopi Panas',      icon: '☕', emoji: '☕' },
  { id: 'kopi-dingin', label: 'Kopi Dingin',      icon: '🧊', emoji: '🧊' },
  { id: 'non-kopi',   label: 'Non-Kopi',          icon: '🥤', emoji: '🥤' },
  { id: 'makanan',    label: 'Makanan',            icon: '🍽️', emoji: '🍽️' },
  { id: 'kemasan',    label: 'Produk Kemasan',     icon: '📦', emoji: '📦' },
];

// ── Build one product card ─────────────────────────────────
function buildCard(p) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.id = p.id;

  const imgHtml = p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" width="300" height="200" />`
    : `<div class="product-emoji-bg">${p.emoji}</div>`;

  card.innerHTML = `
    <div class="product-img-wrap">
      ${imgHtml}
      <div class="product-shimmer"></div>
      <div class="product-category-tag">${p.categoryLabel}</div>
      ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
    </div>
    <div class="product-body">
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <div class="product-price">${formatRupiah(p.price)}</div>
        <button class="product-add-btn" aria-label="Tambah ${p.name}" data-id="${p.id}">+</button>
      </div>
    </div>
  `;

  card.addEventListener('click', (e) => {
    if (e.target.classList.contains('product-add-btn')) { e.stopPropagation(); }
    openModal(p.id);
  });
  return card;
}

// ── Render grouped per-category carousels ──────────────────
function renderMenu(filter = 'all') {
  menuCategoriesContainer.innerHTML = '';

  const categoriesToShow = filter === 'all'
    ? CATEGORIES
    : CATEGORIES.filter(c => c.id === filter);

  let firstPulseApplied = false;
  let pulseCount = 0;

  categoriesToShow.forEach((cat, catIdx) => {
    const items = MENU.filter(p => p.category === cat.id);
    if (items.length === 0) return;

    // ── Category Row ──
    const row = document.createElement('div');
    row.className = 'menu-category-row reveal';
    row.dataset.category = cat.id;
    if (catIdx > 0) row.classList.add('reveal-delay-1');

    // Row header
    const header = document.createElement('div');
    header.className = 'menu-category-header';
    header.innerHTML = `
      <div class="menu-cat-label">
        <span class="menu-cat-icon">${cat.icon}</span>
        <span class="menu-cat-name">${cat.label}</span>
        <span class="menu-cat-count">${items.length} menu</span>
      </div>
      <div class="menu-cat-nav">
        <button class="cat-nav-btn cat-prev" aria-label="Geser kiri">‹</button>
        <button class="cat-nav-btn cat-next" aria-label="Geser kanan">›</button>
      </div>
    `;
    row.appendChild(header);

    // Viewport + track
    const outer = document.createElement('div');
    outer.className = 'cat-carousel-outer';

    const vp = document.createElement('div');
    vp.className = 'cat-carousel-viewport';

    const track = document.createElement('div');
    track.className = 'cat-carousel-track menu-grid';

    items.forEach((p, i) => {
      const card = buildCard(p);
      setTimeout(() => card.classList.add('visible'), (catIdx * 100) + i * 60);
      track.appendChild(card);
    });

    vp.appendChild(track);
    outer.appendChild(vp);
    row.appendChild(outer);

    // Dot indicators
    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'cat-dots';
    items.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Item ${i + 1}`);
      dot.addEventListener('click', () => {
        const cardW = track.querySelector('.product-card')?.offsetWidth + 20 || 320;
        vp.scrollTo({ left: i * cardW, behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    });
    row.appendChild(dotsWrap);

    // Nav button logic
    const prevBtn = header.querySelector('.cat-prev');
    const nextBtn = header.querySelector('.cat-next');
    const getW = () => (track.querySelector('.product-card')?.offsetWidth || 300) + 20;
    prevBtn.addEventListener('click', () => vp.scrollBy({ left: -getW(), behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => vp.scrollBy({ left: getW(), behavior: 'smooth' }));

    // Sync dots on scroll
    vp.addEventListener('scroll', () => {
      const w = getW();
      const idx = Math.round(vp.scrollLeft / w);
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    }, { passive: true });

    menuCategoriesContainer.appendChild(row);
    revealObserver.observe(row);
  });

  // Task 7③: Pulse on first 2 add buttons overall
  if (!pulseRemoved) {
    setTimeout(() => {
      let count = 0;
      document.querySelectorAll('.product-add-btn').forEach(btn => {
        if (count < 2) {
          btn.classList.add('pulse');
          const footer = btn.closest('.product-footer');
          if (footer && !footer.querySelector('.product-add-btn-tooltip')) {
            const tip = document.createElement('div');
            tip.className = 'product-add-btn-tooltip';
            tip.textContent = 'Klik untuk pesan ☕';
            footer.appendChild(tip);
          }
          count++;
        }
      });
    }, 500);
  }
}

// ── Task 7③: Remove pulse when any product is clicked ───────
function removePulseHints() {
  if (pulseRemoved) return;
  pulseRemoved = true;
  document.querySelectorAll('.product-add-btn.pulse').forEach(btn => btn.classList.remove('pulse'));
  document.querySelectorAll('.product-add-btn-tooltip').forEach(tip => tip.remove());
}

// ── Filter Buttons ───────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
    // Smooth scroll to menu section
    document.getElementById('menu-categories-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Product Modal ────────────────────────────────────────────
function openModal(id) {
  const p = MENU.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;
  removePulseHints();

  document.getElementById('modal-cat').textContent = p.categoryLabel;
  document.getElementById('modal-product-name').textContent = p.name;
  document.getElementById('modal-price').textContent = formatRupiah(p.price);
  document.getElementById('modal-desc').innerHTML = `
    ${p.desc}
    ${p.flavor ? `<br/><br/><span style="color:var(--gold);font-size:0.83rem;font-family:var(--font-outfit);">🎵 Flavor Notes: ${p.flavor}</span>` : ''}
  `;
  document.getElementById('qty-display').textContent = 1;
  document.getElementById('note-input').value = '';

  const imgContainer = document.getElementById('modal-img-container');
  imgContainer.innerHTML = p.img
    ? `<img class="modal-img" src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" />`
    : `<div class="modal-img-emoji">${p.emoji}</div>`;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  if (!cartOverlay.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

document.getElementById('modal-close-btn').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Qty controls
document.getElementById('qty-minus').addEventListener('click', () => {
  if (currentQty > 1) {
    currentQty--;
    document.getElementById('qty-display').textContent = currentQty;
  }
});
document.getElementById('qty-plus').addEventListener('click', () => {
  currentQty++;
  document.getElementById('qty-display').textContent = currentQty;
});

// Add to cart
document.getElementById('btn-add-to-cart').addEventListener('click', () => {
  const note = document.getElementById('note-input').value.trim();
  addToCart(currentProduct, currentQty, note);
  closeModal();
  showToast(`✅ ${currentProduct.name} ditambahkan ke keranjang!`);
});

// ── Cart Logic ───────────────────────────────────────────────
function addToCart(product, qty, note) {
  const existing = cart.find(item => item.product.id === product.id && item.note === note);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ product, qty, note });
  }
  updateCartBadge();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  renderCart();
  updateCartBadge();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  renderCart();
  updateCartBadge();
}

// Task 7④: badge bounce + first-time tooltip
let firstItemTooltipShown = false;
function updateCartBadge() {
  const total = cart.reduce((acc, i) => acc + i.qty, 0);
  if (total > 0) {
    cartBadge.textContent = total;
    cartBadge.classList.add('show');
    cartCountLabel.textContent = `(${total})`;

    // Badge bounce animation
    cartBadge.classList.remove('bounce');
    void cartBadge.offsetWidth; // reflow to restart animation
    cartBadge.classList.add('bounce');
    setTimeout(() => cartBadge.classList.remove('bounce'), 350);

    // First-time tooltip
    if (!firstItemTooltipShown) {
      firstItemTooltipShown = true;
      const tooltip = document.getElementById('cart-tooltip');
      if (tooltip) {
        tooltip.classList.add('show');
        setTimeout(() => tooltip.classList.remove('show'), 3000);
      }
    }
  } else {
    cartBadge.classList.remove('show');
    cartCountLabel.textContent = 'Keranjang';
  }
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span class="empty-icon">🛒</span>
        <p>Keranjang masih kosong.<br />Tambahkan produk favoritmu!</p>
      </div>`;
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  let total = 0;

  cartItemsEl.innerHTML = cart.map((item, idx) => {
    total += item.product.price * item.qty;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${item.product.img ? `<img src="${item.product.img}" alt="${item.product.name}" loading="lazy" />` : item.product.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.product.name}</div>
          ${item.note ? `<div class="cart-item-note">📝 ${item.note}</div>` : ''}
          <div class="cart-item-bottom">
            <div class="cart-item-price">${formatRupiah(item.product.price * item.qty)}</div>
            <div class="cart-qty-ctrl">
              <button class="cart-qty-btn" data-idx="${idx}" data-delta="-1">−</button>
              <span class="cart-qty-num">${item.qty}</span>
              <button class="cart-qty-btn" data-idx="${idx}" data-delta="1">+</button>
            </div>
            <button class="cart-item-remove" data-remove="${idx}" aria-label="Hapus item">🗑</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  cartTotalEl.textContent = formatRupiah(total);

  // bind qty + remove buttons
  cartItemsEl.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(parseInt(btn.dataset.idx), parseInt(btn.dataset.delta));
    });
  });
  cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.remove)));
  });
}

// ── Open / Close Cart ────────────────────────────────────────
function openCart() {
  renderCart();
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('cart-close-btn').addEventListener('click', closeCart);
document.getElementById('cart-backdrop').addEventListener('click', closeCart);

// ── Task 1: Integrated Checkout in Cart ──────────────────────
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) return;

  const nameInput = document.getElementById('cart-name-input');
  const name = nameInput.value.trim();

  if (!name) {
    nameInput.focus();
    nameInput.style.borderColor = '#f66';
    nameInput.style.animation = 'none';
    void nameInput.offsetWidth;
    nameInput.style.animation = 'shake 0.4s ease-out';
    setTimeout(() => {
      nameInput.style.borderColor = '';
      nameInput.style.animation = '';
    }, 1500);
    showToast('⚠️ Mohon isi nama pemesan terlebih dahulu!');
    return;
  }

  const lines = cart.map((item, idx) => {
    const noteStr = item.note ? `\n   📝 Catatan: ${item.note}` : '';
    return `${idx + 1}. ${item.product.name} ×${item.qty} — ${formatRupiah(item.product.price * item.qty)}${noteStr}`;
  }).join('\n');

  const total = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);

  const msg = [
    `Halo Mahkota Java Coffee! 👋`,
    ``,
    `Saya *${name}* ingin memesan:`,
    ``,
    lines,
    ``,
    `💰 *Total: ${formatRupiah(total)}*`,
    ``,
    `Mohon konfirmasinya ya, terima kasih! 🙏☕`,
  ].join('\n');

  const encodedMsg = encodeURIComponent(msg);
  const url = `https://wa.me/${WA_NUMBER}?text=${encodedMsg}`;

  window.open(url, '_blank');

  // Clear everything
  closeCart();
  cart = [];
  nameInput.value = '';
  updateCartBadge();
  showToast('🚀 Pesanan berhasil dikirim ke WhatsApp!');
});

// ── Task 6: Wholesale WA Form ────────────────────────────────
window.submitWholesale = function submitWholesale(e) {
  e.preventDefault();
  const company  = document.getElementById('ws-company').value.trim();
  const type     = document.getElementById('ws-type').value;
  const order    = document.getElementById('ws-order').value.trim();
  const waNum    = document.getElementById('ws-wa').value.trim();

  const msg = [
    `Halo Mahkota Java Coffee! 👋`,
    ``,
    `Saya ingin mengajukan *kerjasama / wholesale* dengan detail berikut:`,
    ``,
    `🏢 *Nama Perusahaan:* ${company}`,
    `🏷️ *Jenis Bisnis:* ${type}`,
    `📦 *Estimasi Order/Bulan:* ${order}`,
    `📱 *Nomor WA:* ${waNum}`,
    ``,
    `Mohon informasi lebih lanjut mengenai harga grosir dan kerjasama. Terima kasih! 🙏`,
  ].join('\n');

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  showToast('🙏 Formulir kerjasama berhasil dikirim!');
}

// ── Navbar Scroll Effect ─────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Hamburger Menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

// ── Hero Parallax ────────────────────────────────────────────
const heroBg = document.getElementById('hero-bg');
window.addEventListener('load', () => {
  heroBg.classList.add('loaded');
}, { once: true });

// ── Particle Generator ───────────────────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  const PARTICLES = 22;
  const emojis = ['☕', '🫘', '✨', '💫', '🌿'];
  const sizes  = [6, 8, 10, 12, 14, 5, 7];

  for (let i = 0; i < PARTICLES; i++) {
    const useEmoji = Math.random() < 0.35;
    if (useEmoji) {
      const el = document.createElement('div');
      el.style.cssText = `
        position:absolute;
        left:${Math.random()*100}%;
        bottom:${Math.random() * -20}%;
        font-size:${12 + Math.random()*14}px;
        opacity:0;
        animation: floatUp ${6 + Math.random()*8}s ease-in infinite;
        animation-delay:${Math.random()*10}s;
        pointer-events:none;
        user-select:none;
      `;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      container.appendChild(el);
    } else {
      const el = document.createElement('div');
      const size = sizes[Math.floor(Math.random() * sizes.length)];
      el.className = 'particle';
      el.style.cssText = `
        left:${Math.random()*100}%;
        bottom:${Math.random() * -20}%;
        width:${size}px;
        height:${size}px;
        --dur:${7 + Math.random()*9}s;
        --delay:${Math.random()*12}s;
        opacity:0;
        border-radius:50%;
        background:rgba(200,134,10,${0.2 + Math.random()*0.4});
      `;
      container.appendChild(el);
    }
  }
}

// ── Scroll Reveal ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// (card reveal now handled inline in buildCard / renderMenu)

// ── Keyboard: Escape closes modals ───────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modalOverlay.classList.contains('open')) {
      closeModal();
    } else if (cartOverlay.classList.contains('open')) {
      closeCart();
    } else if (featureOverlay.classList.contains('open')) {
      closeFeatureModal();
    }
  }
});

// ── Feature Modal Logic (Proses & Prestasi) ──────────────────
let cmCurrentIndex = 0;
let cmImages = [];

function buildCarousel(imgs, captions) {
  const track = document.getElementById('cm-track');
  const indicators = document.getElementById('cm-indicators');
  track.innerHTML = '';
  indicators.innerHTML = '';
  cmImages = imgs;
  cmCurrentIndex = 0;

  imgs.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'cm-slide';
    slide.innerHTML = `<img src="${src}" alt="${captions ? captions[i] : ''}" loading="lazy" />`;
    if (captions && captions[i]) {
      const caption = document.createElement('p');
      caption.style.cssText = 'text-align:center;font-size:0.78rem;color:var(--text-muted);padding:8px 20px 0;font-style:italic;';
      caption.textContent = captions[i];
      slide.appendChild(caption);
    }
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'cm-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Foto ${i+1}`);
    dot.addEventListener('click', () => goToCarousel(i));
    indicators.appendChild(dot);
  });

  track.style.transform = 'translateX(0)';
}

function goToCarousel(idx) {
  cmCurrentIndex = Math.max(0, Math.min(idx, cmImages.length - 1));
  document.getElementById('cm-track').style.transform = `translateX(-${cmCurrentIndex * 100}%)`;
  document.querySelectorAll('.cm-dot').forEach((d, i) => d.classList.toggle('active', i === cmCurrentIndex));
}

document.getElementById('cm-prev').addEventListener('click', () => goToCarousel(cmCurrentIndex - 1));
document.getElementById('cm-next').addEventListener('click', () => goToCarousel(cmCurrentIndex + 1));

function openFeatureModal(key) {
  const data = FEATURE_DATA[key];
  if (!data) return;

  const imgBox = document.getElementById('feature-img-box');
  const carouselBox = document.getElementById('feature-modal-carousel');

  document.getElementById('feature-tag').textContent = data.tag;
  document.getElementById('feature-title').textContent = data.title;
  document.getElementById('feature-desc').innerHTML = data.desc;

  if (data.imgs) {
    imgBox.style.display = 'none';
    carouselBox.style.display = 'block';
    buildCarousel(data.imgs, data.imgCaptions || null);
  } else {
    carouselBox.style.display = 'none';
    imgBox.style.display = 'block';
    document.getElementById('feature-img').src = data.img;
    document.getElementById('feature-img').alt = data.title;
  }

  featureOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeFeatureModal() {
  featureOverlay.classList.remove('open');
  if (!cartOverlay.classList.contains('open') && !modalOverlay.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

document.getElementById('feature-close-btn').addEventListener('click', closeFeatureModal);
featureOverlay.addEventListener('click', (e) => {
  if (e.target === featureOverlay) closeFeatureModal();
});

document.querySelectorAll('.cursor-pointer').forEach(el => {
  el.addEventListener('click', () => {
    if (el.dataset.process) openFeatureModal('process-' + el.dataset.process);
    else if (el.dataset.recog) openFeatureModal('recog-' + el.dataset.recog);
  });
});

// ── Auto-Slide on Recognition Card Carousel ────────────────
function initCardCarousels() {
  document.querySelectorAll('.recog-carousel').forEach(carousel => {
    const imgs = carousel.querySelectorAll('img');
    if (imgs.length <= 1) return;
    let idx = 0;
    setInterval(() => {
      imgs[idx].classList.remove('active');
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add('active');
    }, 3000);
  });
}
initCardCarousels();

// ── Counter Animation ───────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString('id-ID') + suffix;
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ── Marquee testimonials ─────────────────────────────────────
const track = document.getElementById('testimonial-track');
if (track) {
  track.innerHTML += track.innerHTML;
}

// ══════════════════════════════════════════════════════════════
// TASK 5 — BLOG SECTION (Blogspot API)
// ══════════════════════════════════════════════════════════════
async function fetchBlogPosts() {
  const BLOG_API = 'https://mahkotajavacoffee.blogspot.com/feeds/posts/default?alt=json&max-results=3';
  const section = document.getElementById('blog-section');
  const grid = document.getElementById('blog-grid');

  try {
    const res = await fetch(BLOG_API);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const entries = data.feed?.entry;
    if (!entries || entries.length === 0) return;

    grid.innerHTML = '';
    entries.forEach(entry => {
      const title = entry.title?.$t || 'Artikel';
      const published = entry.published?.$t;
      const date = published ? new Date(published).toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
      }) : '';

      // Get post URL
      const links = entry.link || [];
      const altLink = links.find(l => l.rel === 'alternate');
      const url = altLink ? altLink.href : 'https://mahkotajavacoffee.blogspot.com';

      // Get excerpt from content or summary
      let excerpt = '';
      const content = entry.content?.$t || entry.summary?.$t || '';
      const tmp = document.createElement('div');
      tmp.innerHTML = content;
      excerpt = tmp.textContent.slice(0, 160).trim() + '...';

      const card = document.createElement('div');
      card.className = 'blog-card reveal';
      card.innerHTML = `
        <div class="blog-date">${date}</div>
        <div class="blog-title">${title}</div>
        <div class="blog-excerpt">${excerpt}</div>
        <a href="${url}" target="_blank" rel="noopener" class="blog-read-more">Baca Selengkapnya →</a>
      `;
      grid.appendChild(card);
      // observe for reveal
      revealObserver.observe(card);
    });

    section.style.display = 'block';
  } catch (err) {
    // Silently hide — don't show error to users
    section.style.display = 'none';
  }
}

// ══════════════════════════════════════════════════════════════
// TASK 7 — ONBOARDING ANIMATIONS
// ══════════════════════════════════════════════════════════════

// ① Hero Typewriter — loops forever
const heroMessages = [
  '👆 Scroll untuk jelajahi menu kami',
  '🛒 Pilih menu favoritmu & pesan langsung',
  '📍 Kami buka setiap hari 09.30 – 22.30',
];
let heroMsgIdx = 0;
let heroCharIdx = 0;
let heroDeleting = false;
let heroTypeTimer = null;

function typeHero() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;
  const msg = heroMessages[heroMsgIdx];

  if (!heroDeleting) {
    el.textContent = msg.slice(0, heroCharIdx + 1);
    heroCharIdx++;
    if (heroCharIdx === msg.length) {
      heroDeleting = true;
      heroTypeTimer = setTimeout(typeHero, 2200);
      return;
    }
  } else {
    el.textContent = msg.slice(0, heroCharIdx - 1);
    heroCharIdx--;
    if (heroCharIdx === 0) {
      heroDeleting = false;
      heroMsgIdx = (heroMsgIdx + 1) % heroMessages.length;
      heroTypeTimer = setTimeout(typeHero, 400);
      return;
    }
  }
  heroTypeTimer = setTimeout(typeHero, heroDeleting ? 40 : 65);
}

// ② Swipe hint — shown only 1x per session via sessionStorage
function initSwipeHint() {
  if (sessionStorage.getItem('swipeHintShown')) return;
  const hintEl = document.getElementById('swipe-hint');
  if (!hintEl) return;

  const menuSection = document.getElementById('menu');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        hintEl.style.display = 'flex';
        sessionStorage.setItem('swipeHintShown', '1');
        setTimeout(() => { hintEl.style.display = 'none'; }, 2200);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(menuSection);
}

// ⑤ Floating WA animated label
function initFloatingWA() {
  const label = document.getElementById('floating-wa-label');
  if (!label) return;
  setTimeout(() => {
    label.classList.add('show');
    setTimeout(() => label.classList.remove('show'), 4000);
  }, 5000);
}

// ── Init ─────────────────────────────────────────────────────
createParticles();
renderMenu('all');
setTimeout(fetchBlogPosts, 500);
setTimeout(typeHero, 1000);
initSwipeHint();
initFloatingWA();

// Re-observe reveals for dynamically added sections
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}, 200);

// ══════════════════════════════════════════════════════════════
// PREMIUM EFFECTS — SENTUHAN TERAKHIR
// ══════════════════════════════════════════════════════════════

// ── Custom gold cursor (desktop only) ────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  let cx = -100, cy = -100;
  let tx = -100, ty = -100;
  let rafId;

  function updateCursor() {
    // Smooth lag for ring follower
    tx += (cx - tx) * 0.12;
    ty += (cy - ty) * 0.12;
    document.body.style.setProperty('--cursor-x', cx + 'px');
    document.body.style.setProperty('--cursor-y', cy + 'px');
    rafId = requestAnimationFrame(updateCursor);
  }

  document.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
  }, { passive: true });

  // Scale up cursor ring on hoverable elements
  document.addEventListener('mouseover', (e) => {
    const t = e.target;
    const isInteractive = t.closest('a, button, .product-card, .recog-card, .process-step, .benefit-card, .blog-card, [data-recog], [data-process]');
    document.body.classList.toggle('cursor-hover', !!isInteractive);
  }, { passive: true });

  updateCursor();
}

// ── Product card 3D tilt effect ───────────────────────────────
function initCardTilt() {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotY = ((x - cx) / cx) * 6;   // max 6deg
    const rotX = -((y - cy) / cy) * 4;  // max 4deg
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`;
  }, { passive: true });

  document.addEventListener('mouseleave', (e) => {
    const card = e.target.closest?.('.product-card');
    if (card) card.style.transform = '';
  }, { passive: true });

  // Reset on leave
  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest?.('.product-card');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  }, { passive: true });
}
initCardTilt();

// ── Drag to scroll on category carousel viewports ────────────
function initDragScroll(viewport) {
  let isDown = false;
  let startX, scrollLeft;

  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    viewport.style.cursor = 'grabbing';
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });
  viewport.addEventListener('mouseleave', () => {
    isDown = false;
    viewport.style.cursor = 'grab';
  });
  viewport.addEventListener('mouseup', () => {
    isDown = false;
    viewport.style.cursor = 'grab';
  });
  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 1.5;
    viewport.scrollLeft = scrollLeft - walk;
  });
}

// Apply drag scroll to all category viewports (re-applied when menu re-renders)
const menuObserver = new MutationObserver(() => {
  document.querySelectorAll('.cat-carousel-viewport:not([data-drag-init])').forEach(vp => {
    vp.dataset.dragInit = '1';
    initDragScroll(vp);
  });
});
menuObserver.observe(document.getElementById('menu-categories-container'), { childList: true, subtree: true });

// ── Scroll-to section highlights active nav link ─────────────
const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]');
const sections = document.querySelectorAll('section[id]');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(s => activeLinkObserver.observe(s));

// ── Parallax: hero content subtle depth on scroll ─────────────
const heroContent = document.querySelector('.hero-content');
window.addEventListener('scroll', () => {
  if (!heroContent) return;
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.18}px)`;
    heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
  }
}, { passive: true });
