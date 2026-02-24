/* ============================================================
   CrookieCo. — Global JavaScript
   Modular vanilla JS for all pages
   ============================================================ */

'use strict';

/* ── Product Data ─────────────────────────────────────────── */
const PRODUCTS = [
  // Crookies
  { id: 1, name: 'Classic Original Crookie', category: 'crookies', price: 95, description: 'Our signature creation — a buttery croissant dough folded around a warm chocolate chip cookie center. Crispy outside, gooey inside, completely irresistible.', image: 'assets/images/products/classic.png', featured: true },
  { id: 2, name: 'Chocolate Chip Crookie', category: 'crookies', price: 100, description: 'Double the chocolate love — flaky croissant layers hugging a rich double-chocolate chip cookie. For the true choco-fiend.', image: 'assets/images/products/cchip.png', featured: true },
  { id: 3, name: 'Red Velvet Crookie', category: 'crookies', price: 105, description: 'Vibrant red velvet cookie nestled inside a golden croissant, finished with a swirl of cream cheese. Dramatic and delicious.', image:'assets/images/products/redvelvet.png', featured: true },
  { id: 4, name: 'Matcha Crookie', category: 'crookies', price: 105, description: 'Premium Japanese matcha cookie baked inside a buttery croissant. Earthy, sweet, and visually stunning.', image:'assets/images/products/matcha.png', featured: true },
  { id: 5, name: 'Ube Crookie', category: 'crookies', price: 110, description: 'Filipino purple yam (ube) cookie meets flaky French croissant. A vibrant purple delight with a sweet, vanilla-like flavor.', image:'assets/images/products/ube.png', featured: false },
  { id: 6, name: 'Box of 6 Crookies', category: 'crookies', price: 500, description: 'A curated box of six assorted crookies — perfect for sharing (or not). Choose your favorites or let us surprise you.', image:'assets/images/products/box.png', featured: false },

  // Desserts
  { id: 7, name: 'Chocolate Chip Cookie', category: 'desserts', price: 60, description: 'A timeless classic. Our cookies are thick, chewy, and loaded with premium chocolate chips. Baked fresh daily.', image:'assets/images/products/cchipcookie.png', featured: false },
  { id: 8, name: 'Oatmeal Raisin Cookie', category: 'desserts', price: 65, description: 'Soft and chewy oatmeal cookies studded with plump raisins and kissed with cinnamon. Comfort in every bite.', image:'assets/images/products/oatmeal.jpg', featured: false },
  { id: 9, name: 'Double Chocolate Cookie', category: 'desserts', price: 70, description: 'For serious chocolate lovers only. Rich cocoa base packed with chocolate chunks — fudgy, intense, unforgettable.', image:'assets/images/products/doublec.jpg', featured: false },
  { id: 10, name: 'Plain Butter Croissant', category: 'desserts', price: 80, description: 'Classic French croissant made with imported butter, laminated to perfection. Shatters with the first bite.', image:'assets/images/products/croissant.png', featured: false },
  { id: 11, name: 'Chocolate Croissant', category: 'desserts', price: 95, description: 'Two dark chocolate batons wrapped in our signature laminated dough. A Parisian café classic reimagined.', image:'assets/images/products/ccroissant.png', featured: false },
  { id: 12, name: 'Almond Croissant', category: 'desserts', price: 110, description: 'Our butter croissant filled with rich frangipane and topped with toasted almond flakes and powdered sugar.', image:'assets/images/products/almond.png', featured: false },
  { id: 13, name: 'Ham & Cheese Croissant', category: 'desserts', price: 120, description: 'Savory meets buttery — premium ham and melted Gruyère cheese folded inside our flaky croissant. A lunchtime icon.', image:'assets/images/products/hnc.png', featured: false },

  // Drinks
  { id: 14, name: 'Iced Coffee', category: 'drinks', price: 120, description: 'Single-origin cold brew poured over ice with your choice of milk. Smooth, bold, and perfectly chilled.', image:'assets/images/products/coffee.png', featured: false },
  { id: 15, name: 'Fresh Lemonade', category: 'drinks', price: 90, description: 'Hand-squeezed lemons, cane sugar, and mint — bright, tart, and so refreshing. Made to order every time.', image:'assets/images/products/lemon.png', featured: false },
  { id: 16, name: 'Iced Tea', category: 'drinks', price: 85, description: 'Locally sourced tea brewed strong and sweetened just right. Poured over ice with a sprig of fresh mint.', image:'assets/images/products/tea.png', featured: false },
  { id: 17, name: 'Hot Chocolate', category: 'drinks', price: 100, description: 'Premium Belgian couverture chocolate melted with steamed milk. Rich, velvety, and made for cozy moments.', image:'assets/images/products/choco.png', featured: false },
  { id: 18, name: 'Milkshake', category: 'drinks', price: 150, description: 'Thick, creamy milkshakes in Chocolate or Strawberry — blended with premium ice cream and topped with whipped cream.', image:'assets/images/products/shake.png', featured: false },
];

/* ── Cart State ───────────────────────────────────────────── */
const Cart = {
  items: [],

  load() {
    try {
      const saved = localStorage.getItem('crookieco_cart');
      this.items = saved ? JSON.parse(saved) : [];
    } catch { this.items = []; }
  },

  save() {
    try { localStorage.setItem('crookieco_cart', JSON.stringify(this.items)); }
    catch { /* quota exceeded */ }
  },

  add(product, qty = 1, sugar = '50%') {
    const existing = this.items.find(i => i.id === product.id && i.sugar === sugar);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ ...product, qty, sugar });
    }
    this.save();
    updateCartBadge();
    showToast(`Added <strong>${product.name}</strong> to cart!`);
  },

  remove(id, sugar) {
    this.items = this.items.filter(i => !(i.id === id && i.sugar === sugar));
    this.save();
    updateCartBadge();
  },

  updateQty(id, sugar, qty) {
    const item = this.items.find(i => i.id === id && i.sugar === sugar);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save();
    }
  },

  clear() {
    this.items = [];
    this.save();
    updateCartBadge();
  },

  get total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  get count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }
};

/* ── Navbar ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const burger    = document.querySelector('.burger-btn');
  const mobileMenu= document.querySelector('.mobile-menu');

  if (!navbar) return;

  // Determine if hero is transparent
  const isHeroPage = document.querySelector('.hero');
  if (isHeroPage) navbar.classList.add('transparent');

  // Scroll behavior
  const handleScroll = () => {
    if (window.scrollY > -5) {
      navbar.classList.remove('transparent');
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
      if (isHeroPage) navbar.classList.add('transparent');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Burger menu
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Active page highlight
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') ||
        (path === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ── Cart Badge ───────────────────────────────────────────── */
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = Cart.count;
  badges.forEach(badge => {
    badge.textContent = count > 99 ? '99+' : count;
    badge.classList.toggle('show', count > 0);
    if (count > 0) {
      badge.classList.remove('bounce');
      void badge.offsetWidth;
      badge.classList.add('bounce');
    }
  });
}

/* ── Toast ────────────────────────────────────────────────── */
function showToast(message, icon = '🍪') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ── Scroll Reveal ────────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ── Scroll To Top ────────────────────────────────────────── */
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Button Ripple ────────────────────────────────────────── */
function initRipple() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn, .btn-primary, .btn-outline');
    if (!btn) return;
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
}

/* ── Modal ────────────────────────────────────────────────── */
function openProductModal(product) {
  let overlay = document.getElementById('product-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'product-modal';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <button class="modal-close" aria-label="Close modal">✕</button>
        <div class="modal-layout">
          <div class="modal-img">
            <div class="img-placeholder" id="modal-img-display">
              <span id="modal-img-emoji"></span>
            </div>
          </div>
          <div class="modal-content">
            <p class="modal-category" id="modal-cat"></p>
            <h2 class="modal-title" id="modal-title"></h2>
            <p class="modal-desc" id="modal-desc"></p>
            <p class="modal-price" id="modal-price"></p>
            <div>
              <p class="modal-label">Sugar Level</p>
              <div class="sugar-options" id="modal-sugar">
                <button class="sugar-opt" data-val="25%">25%</button>
                <button class="sugar-opt active" data-val="50%">50%</button>
                <button class="sugar-opt" data-val="75%">75%</button>
                <button class="sugar-opt" data-val="100%">100%</button>
              </div>
            </div>
            <div>
              <p class="modal-label">Quantity</p>
              <div class="qty-selector">
                <button class="qty-btn" id="modal-qty-minus">−</button>
                <span class="qty-display" id="modal-qty-val">1</span>
                <button class="qty-btn" id="modal-qty-plus">+</button>
              </div>
            </div>
            <button class="btn btn-primary" id="modal-add-cart" style="width:100%;justify-content:center;">
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    // Close handlers
    overlay.querySelector('.modal-close').addEventListener('click', closeProductModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeProductModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProductModal(); });

    // Sugar level
    overlay.querySelectorAll('.sugar-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        overlay.querySelectorAll('.sugar-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Qty
    let qty = 1;
    const qtyEl = overlay.querySelector('#modal-qty-val');
    overlay.querySelector('#modal-qty-minus').addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      qtyEl.textContent = qty;
    });
    overlay.querySelector('#modal-qty-plus').addEventListener('click', () => {
      qty = Math.min(20, qty + 1);
      qtyEl.textContent = qty;
    });

    // Add to cart
    overlay.querySelector('#modal-add-cart').addEventListener('click', () => {
      const sugar = overlay.querySelector('.sugar-opt.active').dataset.val;
      Cart.add(product, qty, sugar);
      closeProductModal();
    });
  }

  // Populate modal
  const currentProduct = product;
  overlay.querySelector('#modal-cat').textContent = currentProduct.category.toUpperCase();
  overlay.querySelector('#modal-title').textContent = currentProduct.name;
  overlay.querySelector('#modal-desc').textContent = currentProduct.description;
  overlay.querySelector('#modal-price').textContent = `₱${currentProduct.price}`;
  overlay.querySelector('#modal-img-emoji').textContent = currentProduct.emoji;
  overlay.querySelector('#modal-img-emoji').style.fontSize = '5rem';

  // Reset sugar and qty
  overlay.querySelectorAll('.sugar-opt').forEach(b => b.classList.remove('active'));
  overlay.querySelector('[data-val="50%"]').classList.add('active');
  const qtyVal = overlay.querySelector('#modal-qty-val');
  if (qtyVal) qtyVal.textContent = '1';

  // Re-bind add-to-cart with current product
  const addBtn = overlay.querySelector('#modal-add-cart');
  const newAddBtn = addBtn.cloneNode(true);
  addBtn.parentNode.replaceChild(newAddBtn, addBtn);
  newAddBtn.addEventListener('click', () => {
    const sugar = overlay.querySelector('.sugar-opt.active').dataset.val;
    const qty = parseInt(overlay.querySelector('#modal-qty-val').textContent);
    Cart.add(currentProduct, qty, sugar);
    closeProductModal();
  });

  // Show modal
  requestAnimationFrame(() => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

function closeProductModal() {
  const overlay = document.getElementById('product-modal');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Product Tile Builder ─────────────────────────────────── */
function buildProductTile(product) {
  const tile = document.createElement('div');
  tile.className = 'product-tile reveal';
  tile.dataset.category = product.category;
  tile.dataset.price = product.price;
  tile.dataset.name = product.name.toLowerCase();
  tile.innerHTML = `
    <div class="product-tile-img">
      <div class="img-placeholder">
        <span style="font-size:3.5rem"><img src="${product.image}" alt="${product.name}"></span>
      </div>
      <div class="product-tile-overlay">
        <p>${product.description}</p>
      </div>
    </div>
    <div class="product-tile-body">
      <div>
        <p class="product-tile-name">${product.name}</p>
        <p class="product-tile-price">₱${product.price}</p>
      </div>
      <button class="add-to-cart-tile-btn" aria-label="Add to cart" title="Add to cart">+</button>
    </div>`;

  // Click tile → open modal
  tile.addEventListener('click', e => {
    if (!e.target.closest('.add-to-cart-tile-btn')) {
      openProductModal(product);
    }
  });

  // Add to cart quick button
  tile.querySelector('.add-to-cart-tile-btn').addEventListener('click', e => {
    e.stopPropagation();
    Cart.add(product, 1, '50%');
  });

  return tile;
}

/* ── Initialize ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  Cart.load();
  initNavbar();
  updateCartBadge();
  initScrollReveal();
  initScrollTop();
  initRipple();

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home')    initHomePage();
  if (page === 'menu')    initMenuPage();
  if (page === 'shop')    initShopPage();
  if (page === 'cart')    initCartPage();
  if (page === 'about')   initAboutPage();
  if (page === 'contact') initContactPage();
});

/* ════════════════════════════════════════════════════════════
   HOME PAGE
   ════════════════════════════════════════════════════════════ */
function initHomePage() {
  // Featured products
  const featuredGrid = document.querySelector('.featured-grid');
  if (featuredGrid) {
    const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);
    featured.forEach((p, i) => {
      const tile = buildProductTile(p);
      tile.classList.add(`delay-${i + 1}`);
      featuredGrid.appendChild(tile);
    });
    setTimeout(initScrollReveal, 50);
  }

  // Testimonials auto-scroll duplicate
  const track = document.querySelector('.testi-track');
  if (track) {
    const clone = track.cloneNode(true);
    track.parentNode.appendChild(clone);
  }
}

/* ════════════════════════════════════════════════════════════
   MENU PAGE
   ════════════════════════════════════════════════════════════ */
function initMenuPage() {
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  // Populate panels
  panels.forEach(panel => {
    const cat = panel.dataset.category;
    const catProducts = PRODUCTS.filter(p => p.category === cat);
    catProducts.forEach(p => panel.appendChild(buildProductTile(p)));
  });

  // Tab switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.menu-panel[data-category="${target}"]`).classList.add('active');
      setTimeout(initScrollReveal, 50);
    });
  });

  // Activate first tab
  setTimeout(initScrollReveal, 100);
}

/* ════════════════════════════════════════════════════════════
   SHOP PAGE
   ════════════════════════════════════════════════════════════ */
function initShopPage() {
  const grid      = document.querySelector('.shop-grid');
  const search    = document.querySelector('.search-bar input');
  const filterBtns= document.querySelectorAll('.filter-btn');
  const sortSelect= document.querySelector('.sort-select');

  if (!grid) return;

  let activeCategory = 'all';
  let searchQuery    = '';
  let sortOrder      = 'default';

  // Build all tiles
  PRODUCTS.forEach(p => grid.appendChild(buildProductTile(p)));

  function renderShop() {
    const tiles = [...grid.querySelectorAll('.product-tile')];
    let visible = [];

    tiles.forEach(tile => {
      const catMatch = activeCategory === 'all' || tile.dataset.category === activeCategory;
      const searchMatch = tile.dataset.name.includes(searchQuery.toLowerCase());
      tile.style.display = catMatch && searchMatch ? '' : 'none';
      if (catMatch && searchMatch) visible.push(tile);
    });

    // Sort
    visible.sort((a, b) => {
      const pa = +a.dataset.price, pb = +b.dataset.price;
      if (sortOrder === 'low-high') return pa - pb;
      if (sortOrder === 'high-low') return pb - pa;
      return 0;
    });

    visible.forEach(t => grid.appendChild(t));

    // No results
    let noRes = grid.querySelector('.no-results');
    if (visible.length === 0) {
      if (!noRes) {
        noRes = document.createElement('div');
        noRes.className = 'no-results';
        noRes.innerHTML = '<span style="font-size:3rem">🍪</span><br>No items found. Try a different search!';
        grid.appendChild(noRes);
      }
    } else if (noRes) {
      noRes.remove();
    }

    setTimeout(initScrollReveal, 50);
  }

  // Search
  search?.addEventListener('input', e => {
    searchQuery = e.target.value.trim();
    grid.classList.add('filtering');
    setTimeout(() => { renderShop(); grid.classList.remove('filtering'); }, 200);
  });

  // Filter
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      grid.classList.add('filtering');
      setTimeout(() => { renderShop(); grid.classList.remove('filtering'); }, 200);
    });
  });

  // Sort
  sortSelect?.addEventListener('change', e => {
    sortOrder = e.target.value;
    renderShop();
  });

  renderShop();
}

/* ════════════════════════════════════════════════════════════
   CART PAGE
   ════════════════════════════════════════════════════════════ */
function initCartPage() {
  const itemsContainer = document.querySelector('.cart-items-list');
  const subtotalEl     = document.getElementById('cart-subtotal');
  const taxEl          = document.getElementById('cart-tax');
  const totalEl        = document.getElementById('cart-total');
  const countEl        = document.getElementById('cart-count');
  const checkoutBtn    = document.querySelector('.checkout-btn');
  const clearBtn       = document.querySelector('.clear-cart-btn');
  const emptyCart      = document.querySelector('.empty-cart');
  const cartContent    = document.querySelector('.cart-items-content');

  function renderCart() {
    if (!itemsContainer) return;
    itemsContainer.innerHTML = '';

    if (Cart.items.length === 0) {
      if (emptyCart) emptyCart.style.display = 'block';
      if (cartContent) cartContent.style.display = 'none';
      updateSummary();
      return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';

    Cart.items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div class="cart-item-img">
          <div class="img-placeholder" style="height:100%;align-items:center;display:flex;justify-content:center;">
            <img src="${item.image}" alt="${item.name}" style="width:100%; height:100%; object-fit:cover;">
          </div>
        </div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-meta">Sugar: ${item.sugar}</p>
          <p class="cart-item-price">₱${item.price}</p>
          <div class="qty-selector" style="margin-top:8px">
            <button class="qty-btn cart-qty-minus" data-id="${item.id}" data-sugar="${item.sugar}">−</button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn cart-qty-plus" data-id="${item.id}" data-sugar="${item.sugar}">+</button>
          </div>
        </div>
        <div class="cart-item-actions">
          <p class="cart-item-subtotal">₱${(item.price * item.qty).toLocaleString()}</p>
          <button class="remove-item-btn" data-id="${item.id}" data-sugar="${item.sugar}">✕ Remove</button>
        </div>`;
      itemsContainer.appendChild(row);
    });

    // Qty buttons
    itemsContainer.querySelectorAll('.cart-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = Cart.items.find(i => i.id === +btn.dataset.id && i.sugar === btn.dataset.sugar);
        if (item && item.qty > 1) {
          Cart.updateQty(+btn.dataset.id, btn.dataset.sugar, item.qty - 1);
        } else {
          Cart.remove(+btn.dataset.id, btn.dataset.sugar);
        }
        renderCart();
      });
    });
    itemsContainer.querySelectorAll('.cart-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = Cart.items.find(i => i.id === +btn.dataset.id && i.sugar === btn.dataset.sugar);
        if (item) Cart.updateQty(+btn.dataset.id, btn.dataset.sugar, item.qty + 1);
        renderCart();
      });
    });
    itemsContainer.querySelectorAll('.remove-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Cart.remove(+btn.dataset.id, btn.dataset.sugar);
        renderCart();
      });
    });

    updateSummary();
  }

  function updateSummary() {
    const sub = Cart.total;
    const tax = Math.round(sub * 0.12);
    const total = sub + tax;
    if (subtotalEl) subtotalEl.textContent = `₱${sub.toLocaleString()}`;
    if (taxEl) taxEl.textContent = `₱${tax.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `₱${total.toLocaleString()}`;
    if (countEl) countEl.textContent = Cart.count;
  }

  clearBtn?.addEventListener('click', () => {
    if (confirm('Clear all items from cart?')) { Cart.clear(); renderCart(); }
  });

  checkoutBtn?.addEventListener('click', () => {
    if (Cart.items.length === 0) { showToast('Your cart is empty!', '😅'); return; }
    showOrderModal();
  });

  renderCart();
}

function showOrderModal() {
  let overlay = document.getElementById('order-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'order-modal';
    overlay.className = 'modal-overlay order-modal';
    overlay.innerHTML = `
      <div class="modal" style="max-width:520px">
        <button class="modal-close" aria-label="Close">✕</button>
        <div class="modal-content" style="padding:3rem;text-align:center">
          <div class="order-icon">🎉</div>
          <p class="order-id" id="order-id-display"></p>
          <h2 class="modal-title" style="margin-bottom:0.5rem">Order Confirmed!</h2>
          <p class="modal-desc" style="margin-bottom:2rem;text-align:center">
            Your crookies are being lovingly prepared. Est. delivery: <strong>30–45 minutes</strong>
          </p>
          <div class="order-steps">
            <div class="step-track" id="step-track">
              <div class="step active" data-step="0">
                <div class="step-circle">📋</div>
                <p class="step-label">Received</p>
              </div>
              <div class="step-connector"><div class="step-connector-fill" id="fill-0"></div></div>
              <div class="step" data-step="1">
                <div class="step-circle">👨‍🍳</div>
                <p class="step-label">Preparing</p>
              </div>
              <div class="step-connector"><div class="step-connector-fill" id="fill-1"></div></div>
              <div class="step" data-step="2">
                <div class="step-circle">🛵</div>
                <p class="step-label">On The Way</p>
              </div>
              <div class="step-connector"><div class="step-connector-fill" id="fill-2"></div></div>
              <div class="step" data-step="3">
                <div class="step-circle">✅</div>
                <p class="step-label">Delivered</p>
              </div>
            </div>
          </div>
          <button class="btn btn-primary" id="order-close-btn" style="width:100%;justify-content:center">
            Track My Order 🍪
          </button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('.modal-close').addEventListener('click', () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Order ID
  const orderId = 'CC-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  overlay.querySelector('#order-id-display').textContent = `Order #${orderId}`;

  // Reset steps
  const steps = overlay.querySelectorAll('.step');
  const fills  = overlay.querySelectorAll('.step-connector-fill');
  steps.forEach((s, i) => { s.classList.toggle('active', i === 0); s.classList.remove('done'); });
  fills.forEach(f => f.classList.remove('filled'));

  // Show modal
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Animate steps
  let currentStep = 0;
  function advanceStep() {
    if (currentStep >= steps.length - 1) return;
    steps[currentStep].classList.remove('active');
    steps[currentStep].classList.add('done');
    if (fills[currentStep]) fills[currentStep].classList.add('filled');
    currentStep++;
    steps[currentStep].classList.add('active');
    if (currentStep < steps.length - 1) setTimeout(advanceStep, 3000);
  }
  setTimeout(advanceStep, 2500);

  // Clear cart
  Cart.clear();
  const cartList = document.querySelector('.cart-items-list');
  if (cartList) {
    setTimeout(() => { window.initCartPage && initCartPage(); }, 100);
  }

  overlay.querySelector('#order-close-btn').addEventListener('click', () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    // Re-render cart
    if (document.body.dataset.page === 'cart') initCartPage();
  });
}

/* ════════════════════════════════════════════════════════════
   ABOUT PAGE
   ════════════════════════════════════════════════════════════ */
function initAboutPage() {
  // Nothing special needed — CSS scroll reveals handle animations
}

/* ════════════════════════════════════════════════════════════
   CONTACT PAGE
   ════════════════════════════════════════════════════════════ */
function initContactPage() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    // Validate name
    const nameInput = form.querySelector('#contact-name');
    const nameErr   = form.querySelector('#name-error');
    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      if (nameErr) { nameErr.textContent = 'Name is required.'; nameErr.classList.add('show'); }
      valid = false;
    } else {
      nameInput.classList.remove('error');
      if (nameErr) nameErr.classList.remove('show');
    }

    // Validate email
    const emailInput = form.querySelector('#contact-email');
    const emailErr   = form.querySelector('#email-error');
    const emailRe    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(emailInput.value.trim())) {
      emailInput.classList.add('error');
      if (emailErr) { emailErr.textContent = 'Enter a valid email address.'; emailErr.classList.add('show'); }
      valid = false;
    } else {
      emailInput.classList.remove('error');
      if (emailErr) emailErr.classList.remove('show');
    }

    // Validate message
    const msgInput = form.querySelector('#contact-message');
    const msgErr   = form.querySelector('#message-error');
    if (!msgInput.value.trim()) {
      msgInput.classList.add('error');
      if (msgErr) { msgErr.textContent = 'Message cannot be empty.'; msgErr.classList.add('show'); }
      valid = false;
    } else {
      msgInput.classList.remove('error');
      if (msgErr) msgErr.classList.remove('show');
    }

    if (valid) {
      const successMsg = document.querySelector('.success-message');
      if (successMsg) successMsg.classList.add('show');
      form.reset();
      setTimeout(() => successMsg?.classList.remove('show'), 5000);
    }
  });

  // Remove error on input
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
      const errId = input.id.replace('contact-', '') + '-error';
      const err = document.getElementById(errId);
      if (err) err.classList.remove('show');
    });
  });
}
