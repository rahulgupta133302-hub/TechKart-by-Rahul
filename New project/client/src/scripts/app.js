const API_BASE = '/api';

const categories = [
  { name: 'Mobiles', slug: 'mobiles', icon: '📱', description: 'Flagship and value smartphones' },
  { name: 'Laptops', slug: 'laptops', icon: '💻', description: 'Work, creator, and gaming machines' },
  { name: 'Smartwatches', slug: 'smartwatches', icon: '⌚', description: 'Wearables with health tracking' },
  { name: 'Accessories', slug: 'accessories', icon: '🎧', description: 'Audio, chargers, cases, hubs' },
  { name: 'Gaming', slug: 'gaming', icon: '🎮', description: 'Consoles, controllers, and gear' },
  { name: 'Smart Home', slug: 'smart-home', icon: '🏠', description: 'Connected devices and security' }
];

const products = [
  {
    id: 'iphone-16-pro',
    slug: 'iphone-16-pro',
    name: 'iPhone 16 Pro 256GB Titanium',
    brand: 'Apple',
    category: 'mobiles',
    price: 129900,
    mrp: 139900,
    ratingAverage: 4.8,
    ratingCount: 2812,
    stock: 14,
    deliveryMinutes: 45,
    isFeatured: true,
    isTrending: true,
    isFlashSale: true,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['A18 Pro performance', 'Pro camera system', 'Titanium build'],
    description: 'A premium flagship with pro cameras, elite performance, and a refined titanium finish.'
  },
  {
    id: 'galaxy-s25-ultra',
    slug: 'galaxy-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra 512GB',
    brand: 'Samsung',
    category: 'mobiles',
    price: 124999,
    mrp: 139999,
    ratingAverage: 4.7,
    ratingCount: 1944,
    stock: 9,
    deliveryMinutes: 40,
    isFeatured: true,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['AI camera tools', 'S Pen precision', 'Bright AMOLED display'],
    description: 'An Android powerhouse with advanced camera controls, productivity features, and long battery life.'
  },
  {
    id: 'macbook-pro-m4',
    slug: 'macbook-pro-m4',
    name: 'MacBook Pro 14-inch M4 Pro',
    brand: 'Apple',
    category: 'laptops',
    price: 199900,
    mrp: 219900,
    ratingAverage: 4.9,
    ratingCount: 1240,
    stock: 6,
    deliveryMinutes: 60,
    isFeatured: true,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['M4 Pro chip', 'Liquid Retina XDR', 'All-day battery'],
    description: 'A compact professional laptop for developers, editors, creators, and power users.'
  },
  {
    id: 'rog-strix-g16',
    slug: 'rog-strix-g16',
    name: 'ASUS ROG Strix G16 RTX Gaming Laptop',
    brand: 'ASUS',
    category: 'laptops',
    price: 154990,
    mrp: 179990,
    ratingAverage: 4.6,
    ratingCount: 910,
    stock: 4,
    deliveryMinutes: 55,
    isFlashSale: true,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1593642702909-dec73df255d7?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['RTX graphics', '165Hz display', 'Advanced cooling'],
    description: 'High-refresh gaming laptop designed for competitive play and demanding creative workloads.'
  },
  {
    id: 'apple-watch-ultra',
    slug: 'apple-watch-ultra',
    name: 'Apple Watch Ultra 2 GPS + Cellular',
    brand: 'Apple',
    category: 'smartwatches',
    price: 89900,
    mrp: 94900,
    ratingAverage: 4.8,
    ratingCount: 842,
    stock: 17,
    deliveryMinutes: 35,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Rugged titanium case', 'Fitness and dive modes', 'Long battery'],
    description: 'A durable smartwatch for training, travel, health insights, and everyday productivity.'
  },
  {
    id: 'galaxy-watch-7',
    slug: 'galaxy-watch-7',
    name: 'Samsung Galaxy Watch 7 LTE',
    brand: 'Samsung',
    category: 'smartwatches',
    price: 32999,
    mrp: 38999,
    ratingAverage: 4.5,
    ratingCount: 650,
    stock: 21,
    deliveryMinutes: 35,
    images: [
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Wear OS apps', 'Sleep tracking', 'LTE calling'],
    description: 'A sleek health-focused wearable with smart notifications and cellular freedom.'
  },
  {
    id: 'sony-wh1000xm5',
    slug: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Noise Cancelling Headphones',
    brand: 'Sony',
    category: 'accessories',
    price: 29990,
    mrp: 34990,
    ratingAverage: 4.7,
    ratingCount: 2100,
    stock: 32,
    deliveryMinutes: 25,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Industry-leading ANC', '30-hour battery', 'Multipoint pairing'],
    description: 'Premium over-ear headphones with excellent comfort, voice pickup, and adaptive noise cancelling.'
  },
  {
    id: 'anker-gan-100w',
    slug: 'anker-gan-100w',
    name: 'Anker 100W GaN Fast Charger',
    brand: 'Anker',
    category: 'accessories',
    price: 5999,
    mrp: 7999,
    ratingAverage: 4.5,
    ratingCount: 402,
    stock: 48,
    deliveryMinutes: 20,
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1603539444875-76e7684265f6?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['100W USB-C', 'Compact GaN design', 'Multi-device charging'],
    description: 'A compact charger that powers phones, tablets, laptops, and gaming handhelds quickly.'
  },
  {
    id: 'ps5-slim',
    slug: 'ps5-slim',
    name: 'Sony PlayStation 5 Slim Disc Edition',
    brand: 'Sony',
    category: 'gaming',
    price: 54990,
    mrp: 59990,
    ratingAverage: 4.8,
    ratingCount: 3500,
    stock: 11,
    deliveryMinutes: 50,
    isFeatured: true,
    isFlashSale: true,
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['4K gaming', 'DualSense controller', 'Fast SSD'],
    description: 'A next-generation console with immersive controller feedback and a strong games library.'
  },
  {
    id: 'xbox-controller',
    slug: 'xbox-wireless-controller',
    name: 'Xbox Wireless Controller Carbon Black',
    brand: 'Microsoft',
    category: 'gaming',
    price: 5390,
    mrp: 6490,
    ratingAverage: 4.6,
    ratingCount: 980,
    stock: 41,
    deliveryMinutes: 25,
    images: [
      'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Bluetooth support', 'Textured grip', 'Low-latency input'],
    description: 'Comfortable wireless controller for Xbox, PC, tablets, and supported cloud gaming devices.'
  },
  {
    id: 'nest-hub',
    slug: 'google-nest-hub-2',
    name: 'Google Nest Hub 2nd Gen',
    brand: 'Google',
    category: 'smart-home',
    price: 7499,
    mrp: 9999,
    ratingAverage: 4.4,
    ratingCount: 525,
    stock: 24,
    deliveryMinutes: 30,
    images: [
      'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Smart display', 'Voice assistant', 'Home controls'],
    description: 'A compact smart display for routines, entertainment, home controls, and quick answers.'
  },
  {
    id: 'logitech-mx-master',
    slug: 'logitech-mx-master-3s',
    name: 'Logitech MX Master 3S Wireless Mouse',
    brand: 'Logitech',
    category: 'accessories',
    price: 8495,
    mrp: 10995,
    ratingAverage: 4.7,
    ratingCount: 1202,
    stock: 37,
    deliveryMinutes: 25,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80'
    ],
    highlights: ['Silent clicks', '8K DPI sensor', 'Multi-device workflow'],
    description: 'A premium productivity mouse with ergonomic comfort and precise control.'
  }
];

const state = {
  cart: JSON.parse(localStorage.getItem('techkart-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('techkart-wishlist') || '[]'),
  token: localStorage.getItem('techkart-token') || '',
  user: JSON.parse(localStorage.getItem('techkart-user') || 'null'),
  theme: localStorage.getItem('techkart-theme') || 'light'
};

const formatPrice = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(value || 0);

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

function saveState() {
  localStorage.setItem('techkart-cart', JSON.stringify(state.cart));
  localStorage.setItem('techkart-wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('techkart-theme', state.theme);
  if (state.token) localStorage.setItem('techkart-token', state.token);
  if (state.user) localStorage.setItem('techkart-user', JSON.stringify(state.user));
}

async function api(path, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(state.token ? { Authorization: `Bearer ${state.token}` } : {})
    },
    ...options
  };

  if (config.body && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${API_BASE}${path}`, config);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

function productBySlug(slug) {
  return products.find((product) => product.slug === slug || product.id === slug);
}

function getCartItems() {
  return state.cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId)
  })).filter((item) => item.product);
}

function cartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

function toast(message) {
  let wrap = qs('.toast-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const item = document.createElement('div');
  item.className = 'toast';
  item.textContent = message;
  wrap.appendChild(item);
  setTimeout(() => item.remove(), 2800);
}

function icon(name) {
  const icons = {
    search: '⌕',
    cart: '🛒',
    heart: '♡',
    user: '👤',
    moon: '◐',
    menu: '☰',
    close: '×',
    plus: '+',
    minus: '-'
  };
  return icons[name] || name;
}

function buildLayout() {
  document.documentElement.dataset.theme = state.theme;
  const current = document.body.dataset.page || 'home';

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="overlay" data-overlay></div>
    <header class="navbar">
      <div class="container nav-inner">
        <a class="brand" href="index.html" aria-label="TechKart home">
          <span class="brand-mark">TK</span>
          <span>TechKart</span>
        </a>
        <div class="nav-search">
          <input class="search-input" id="globalSearch" placeholder="Search mobiles, laptops, watches, gaming gear..." autocomplete="off">
          <span class="search-icon">${icon('search')}</span>
          <div class="suggestions" id="suggestions"></div>
        </div>
        <nav class="nav-actions">
          <button class="icon-btn" id="themeToggle" title="Toggle theme">${icon('moon')}</button>
          <a class="icon-btn hide-sm" href="wishlist.html" title="Wishlist">${icon('heart')}</a>
          <a class="icon-btn hide-sm" href="${state.user ? 'dashboard.html' : 'login.html'}" title="Account">${icon('user')}</a>
          <button class="btn btn-primary" id="cartOpen">${icon('cart')} <span class="hide-sm">Cart</span> <span class="badge" id="cartCount">0</span></button>
        </nav>
      </div>
    </header>
    <div class="mega-menu">
      <div class="container mega-inner">
        ${categories.map((cat) => `<a class="mega-link ${current === cat.slug ? 'active' : ''}" href="products.html?category=${cat.slug}">${cat.icon} ${cat.name}</a>`).join('')}
        <a class="mega-link" href="products.html?sort=discount">Deals</a>
        <a class="mega-link" href="admin.html">Admin</a>
      </div>
    </div>
  `);

  document.body.insertAdjacentHTML('beforeend', `
    <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping cart">
      <div class="cart-head">
        <div class="section-head" style="margin:0">
          <div>
            <h3 style="margin:0">Your Cart</h3>
            <p class="muted" style="margin:4px 0 0">Fast checkout for tech essentials</p>
          </div>
          <button class="icon-btn" id="cartClose">${icon('close')}</button>
        </div>
      </div>
      <div class="cart-list" id="cartList"></div>
      <div class="cart-foot">
        <div class="section-head" style="margin-bottom:12px">
          <strong>Total</strong>
          <strong id="cartTotal">₹0</strong>
        </div>
        <a class="btn btn-primary" style="width:100%" href="checkout.html">Checkout</a>
      </div>
    </aside>
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <a class="brand" href="index.html"><span class="brand-mark">TK</span><span>TechKart</span></a>
          <p class="muted">Premium gadgets delivered with a quick-commerce shopping feel.</p>
          <form id="newsletterForm" class="chip-row">
            <input class="search-input" style="min-width:240px" name="email" placeholder="Email for launch offers">
            <button class="btn btn-primary">Subscribe</button>
          </form>
        </div>
        <div><strong>Shop</strong><a href="products.html">Products</a><a href="categories.html">Categories</a><a href="wishlist.html">Wishlist</a></div>
        <div><strong>Company</strong><a href="about.html">About</a><a href="contact.html">Contact</a><a href="faq.html">FAQ</a></div>
        <div><strong>Legal</strong><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms & Conditions</a></div>
      </div>
    </footer>
    <div class="toast-wrap"></div>
  `);

  bindLayoutEvents();
  renderCart();
}

function bindLayoutEvents() {
  qs('#themeToggle')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    saveState();
  });

  qs('#cartOpen')?.addEventListener('click', openCart);
  qs('#cartClose')?.addEventListener('click', closeCart);
  qs('[data-overlay]')?.addEventListener('click', closeCart);

  qs('#globalSearch')?.addEventListener('input', handleSearchSuggestions);
  qs('#globalSearch')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.value.trim()) {
      window.location.href = `products.html?q=${encodeURIComponent(event.target.value.trim())}`;
    }
  });

  qs('#newsletterForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    try {
      await api('/misc/newsletter', { method: 'POST', body: { email, source: 'footer' } });
    } catch (error) {
      localStorage.setItem(`newsletter-${email}`, 'true');
    }
    event.currentTarget.reset();
    toast('You are on the TechKart offers list.');
  });
}

function openCart() {
  qs('#cartDrawer')?.classList.add('active');
  qs('[data-overlay]')?.classList.add('active');
}

function closeCart() {
  qs('#cartDrawer')?.classList.remove('active');
  qs('[data-overlay]')?.classList.remove('active');
}

function renderCart() {
  const items = getCartItems();
  const list = qs('#cartList');
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  if (qs('#cartCount')) qs('#cartCount').textContent = count;
  if (qs('#cartTotal')) qs('#cartTotal').textContent = formatPrice(cartTotal());
  if (!list) return;

  if (!items.length) {
    list.innerHTML = '<div class="empty-state">Your cart is ready for gadgets.</div>';
    return;
  }

  list.innerHTML = items.map((item) => `
    <div class="cart-item">
      <img src="${item.product.images[0]}" alt="${item.product.name}">
      <div>
        <strong>${item.product.name}</strong>
        <div class="muted">${formatPrice(item.product.price)} • ${item.product.deliveryMinutes} min</div>
        <div class="qty-control">
          <button data-qty="${item.productId}" data-delta="-1">${icon('minus')}</button>
          <span>${item.quantity}</span>
          <button data-qty="${item.productId}" data-delta="1">${icon('plus')}</button>
        </div>
      </div>
      <strong>${formatPrice(item.product.price * item.quantity)}</strong>
    </div>
  `).join('');

  qsa('[data-qty]', list).forEach((button) => button.addEventListener('click', () => {
    updateQty(button.dataset.qty, Number(button.dataset.delta));
  }));
}

function addToCart(productId, quantity = 1) {
  const item = state.cart.find((entry) => entry.productId === productId);
  if (item) item.quantity += quantity;
  else state.cart.push({ productId, quantity });
  saveState();
  renderCart();
  toast('Added to cart');
}

function updateQty(productId, delta) {
  const item = state.cart.find((entry) => entry.productId === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) state.cart = state.cart.filter((entry) => entry.productId !== productId);
  saveState();
  renderCart();
}

function toggleWishlist(productId) {
  const exists = state.wishlist.includes(productId);
  state.wishlist = exists
    ? state.wishlist.filter((id) => id !== productId)
    : [...state.wishlist, productId];
  saveState();
  toast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
  renderPage();
}

function handleSearchSuggestions(event) {
  const value = event.target.value.trim().toLowerCase();
  const box = qs('#suggestions');
  if (!box || value.length < 2) {
    box?.classList.remove('active');
    return;
  }

  const results = products.filter((product) => {
    return [product.name, product.brand, product.category].join(' ').toLowerCase().includes(value);
  }).slice(0, 6);

  box.innerHTML = results.map((product) => `
    <a class="suggestion-item" href="product.html?slug=${product.slug}">
      <img src="${product.images[0]}" alt="${product.name}">
      <span><strong>${product.name}</strong><br><small class="muted">${formatPrice(product.price)}</small></span>
    </a>
  `).join('');
  box.classList.toggle('active', results.length > 0);
}

function productCard(product) {
  const saved = state.wishlist.includes(product.id);
  return `
    <article class="product-card">
      <button class="icon-btn wishlist-btn" data-wishlist="${product.id}" title="Wishlist">${saved ? '♥' : icon('heart')}</button>
      <a href="product.html?slug=${product.slug}">
        <div class="product-media"><img loading="lazy" src="${product.images[0]}" alt="${product.name}"></div>
        <div class="product-body">
          <div class="product-meta"><span>${product.brand}</span><span>★ ${product.ratingAverage}</span></div>
          <div class="product-title">${product.name}</div>
          <div class="price-row"><span class="price">${formatPrice(product.price)}</span><span class="mrp">${formatPrice(product.mrp)}</span></div>
          <div class="chip-row">
            <span class="chip">${Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off</span>
            <span class="chip">${product.deliveryMinutes} min</span>
          </div>
        </div>
      </a>
      <div class="card-actions">
        <button class="btn btn-primary" data-cart="${product.id}">${icon('cart')} Add</button>
        <a class="icon-btn" href="product.html?slug=${product.slug}" title="View">›</a>
      </div>
    </article>
  `;
}

function bindProductActions(root = document) {
  qsa('[data-cart]', root).forEach((button) => button.addEventListener('click', () => addToCart(button.dataset.cart)));
  qsa('[data-wishlist]', root).forEach((button) => button.addEventListener('click', () => toggleWishlist(button.dataset.wishlist)));
}

function renderHome(root) {
  const featured = products.filter((product) => product.isFeatured).slice(0, 8);
  const trending = products.filter((product) => product.isTrending);

  root.innerHTML = `
    <section class="container hero">
      <div class="hero-main">
        <div class="hero-copy">
          <span class="eyebrow">45 minute delivery • verified tech</span>
          <h1>TechKart</h1>
          <p>Premium mobiles, laptops, watches, gaming gear, and accessories with a quick-commerce buying experience.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="products.html">Shop gadgets</a>
            <a class="btn btn-dark" href="products.html?sort=discount">View offers</a>
          </div>
        </div>
      </div>
      <aside class="hero-side">
        <div class="offer-card">
          <span class="eyebrow" style="color:var(--green);border-color:var(--line)">Flash sale</span>
          <strong>Up to 30% off gaming and accessories</strong>
          <div class="timer" id="flashTimer"><span>00</span><span>00</span><span>00</span></div>
        </div>
        <div class="offer-card">
          <span class="muted">Delivery check</span>
          <strong>Know availability by pincode</strong>
          <form class="chip-row" id="pincodeForm">
            <input class="search-input" name="pincode" placeholder="Enter pincode" maxlength="6">
            <button class="btn btn-primary">Check</button>
          </form>
          <p class="muted" id="pincodeResult" style="margin:8px 0 0"></p>
        </div>
      </aside>
    </section>
    ${sectionCategories()}
    <section class="container section">
      <div class="section-head">
        <div><h2>Trending gadgets</h2><p>Fast-moving picks loved by TechKart shoppers.</p></div>
        <a class="btn" href="products.html?sort=rating">See all</a>
      </div>
      <div class="grid product-grid carousel">${trending.map(productCard).join('')}</div>
    </section>
    <section class="container section">
      <div class="section-head">
        <div><h2>Featured tech</h2><p>Curated phones, laptops, watches, gaming devices, and essentials.</p></div>
        <a class="btn" href="products.html">Browse store</a>
      </div>
      <div class="grid product-grid">${featured.map(productCard).join('')}</div>
    </section>
    ${sectionBrands()}
    <section class="container section split">
      <div class="glass-card chatbot">
        <span class="eyebrow" style="color:var(--green);border-color:var(--line)">AI shopping assistant</span>
        <h2>Ask TechKart AI</h2>
        <div class="chat-bubble">Tell me your budget and use case. I can suggest a phone, laptop, wearable, or accessory bundle.</div>
        <div class="chip-row">
          <button class="btn" data-chat="Best phone under 50000">Phone under ₹50k</button>
          <button class="btn" data-chat="Gaming laptop">Gaming laptop</button>
          <button class="btn" data-chat="Work setup">Work setup</button>
        </div>
      </div>
      <div class="glass-card chatbot">
        <h2>Recommended bundle</h2>
        <p class="muted">MacBook Pro, MX Master 3S, Sony XM5, and Anker 100W charger for a clean creator setup.</p>
        <a class="btn btn-primary" href="products.html?q=creator">Build setup</a>
      </div>
    </section>
  `;

  bindProductActions(root);
  startFlashTimer();
  qs('#pincodeForm')?.addEventListener('submit', handlePincode);
  qsa('[data-chat]').forEach((button) => button.addEventListener('click', () => toast(`AI suggestion ready for: ${button.dataset.chat}`)));
}

function sectionCategories() {
  return `
    <section class="container section">
      <div class="section-head">
        <div><h2>Shop by category</h2><p>Everything from flagship devices to everyday tech essentials.</p></div>
        <a class="btn" href="categories.html">All categories</a>
      </div>
      <div class="grid category-grid">
        ${categories.map((cat) => `
          <a class="category-card" href="products.html?category=${cat.slug}">
            <span class="icon">${cat.icon}</span>
            <strong>${cat.name}</strong>
            <span class="muted">${cat.description}</span>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}

function sectionBrands() {
  const brands = ['Apple', 'Samsung', 'Sony', 'ASUS', 'Logitech', 'Anker'];
  return `
    <section class="container section">
      <div class="section-head"><div><h2>Featured brands</h2><p>Trusted tech makers in one fast storefront.</p></div></div>
      <div class="grid brand-grid">
        ${brands.map((brand) => `<a class="brand-card" href="products.html?brand=${brand}"><strong>${brand}</strong><span class="muted">Explore ${brand}</span></a>`).join('')}
      </div>
    </section>
  `;
}

function startFlashTimer() {
  const target = Date.now() + 4 * 60 * 60 * 1000 + 32 * 60 * 1000;
  const timer = qs('#flashTimer');
  if (!timer) return;
  const tick = () => {
    const left = Math.max(target - Date.now(), 0);
    const hours = String(Math.floor(left / 3600000)).padStart(2, '0');
    const minutes = String(Math.floor((left % 3600000) / 60000)).padStart(2, '0');
    const seconds = String(Math.floor((left % 60000) / 1000)).padStart(2, '0');
    timer.innerHTML = `<span>${hours}</span><span>${minutes}</span><span>${seconds}</span>`;
  };
  tick();
  setInterval(tick, 1000);
}

async function handlePincode(event) {
  event.preventDefault();
  const pincode = new FormData(event.currentTarget).get('pincode');
  let result = /^[1-9][0-9]{5}$/.test(pincode)
    ? { available: true, estimate: `${35 + Number(pincode.slice(-1)) * 2}-${50 + Number(pincode.slice(-1)) * 2} mins` }
    : { available: false, estimate: 'Unavailable' };
  try {
    result = await api(`/misc/delivery-estimate?pincode=${pincode}`);
  } catch (error) {
    // The local fallback keeps the checker useful before MongoDB is configured.
  }
  qs('#pincodeResult').textContent = result.available ? `Delivery available in ${result.estimate}` : 'Delivery is not available for this pincode yet.';
}

function filteredProducts() {
  const params = new URLSearchParams(location.search);
  let list = [...products];
  const query = params.get('q')?.toLowerCase();
  const category = params.get('category');
  const brand = params.get('brand');
  const sort = params.get('sort') || qs('#sortSelect')?.value;

  if (query) list = list.filter((product) => [product.name, product.brand, product.category, product.description].join(' ').toLowerCase().includes(query));
  if (category) list = list.filter((product) => product.category === category);
  if (brand) list = list.filter((product) => product.brand === brand);

  const selectedBrand = qs('#brandFilter')?.value;
  const selectedCategory = qs('#categoryFilter')?.value;
  const maxPrice = Number(qs('#priceFilter')?.value || 250000);
  if (selectedBrand) list = list.filter((product) => product.brand === selectedBrand);
  if (selectedCategory) list = list.filter((product) => product.category === selectedCategory);
  list = list.filter((product) => product.price <= maxPrice);

  if (sort === 'price_low') list.sort((a, b) => a.price - b.price);
  if (sort === 'price_high') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating') list.sort((a, b) => b.ratingAverage - a.ratingAverage);
  if (sort === 'discount') list.sort((a, b) => ((b.mrp - b.price) / b.mrp) - ((a.mrp - a.price) / a.mrp));
  return list;
}

function renderProducts(root) {
  const params = new URLSearchParams(location.search);
  root.innerHTML = `
    <section class="container page-hero">
      <span class="eyebrow" style="color:var(--green);border-color:var(--line)">TechKart catalog</span>
      <h1>${params.get('category') ? categories.find((cat) => cat.slug === params.get('category'))?.name || 'Products' : 'Products'}</h1>
      <p class="muted">Filter, sort, compare, and add products instantly.</p>
    </section>
    <section class="container section filters-layout">
      <aside class="glass-card filter-panel">
        <div class="field"><label>Category</label><select id="categoryFilter"><option value="">All categories</option>${categories.map((cat) => `<option value="${cat.slug}">${cat.name}</option>`).join('')}</select></div>
        <div class="field"><label>Brand</label><select id="brandFilter"><option value="">All brands</option>${[...new Set(products.map((p) => p.brand))].map((brand) => `<option value="${brand}">${brand}</option>`).join('')}</select></div>
        <div class="field"><label>Max price <span id="priceLabel">₹250000</span></label><input id="priceFilter" type="range" min="5000" max="250000" step="5000" value="250000"></div>
        <button class="btn" id="resetFilters">Reset filters</button>
      </aside>
      <div>
        <div class="section-head">
          <div><h2 id="resultCount">All products</h2><p class="muted">Pagination-ready grid with lazy-loaded images.</p></div>
          <select class="search-input" style="width:220px" id="sortSelect">
            <option value="newest">Newest</option>
            <option value="price_low">Price low to high</option>
            <option value="price_high">Price high to low</option>
            <option value="rating">Top rated</option>
            <option value="discount">Best discount</option>
          </select>
        </div>
        <div class="grid product-grid" id="productGrid"></div>
      </div>
    </section>
  `;

  const paramsCategory = params.get('category');
  const paramsBrand = params.get('brand');
  if (paramsCategory) qs('#categoryFilter').value = paramsCategory;
  if (paramsBrand) qs('#brandFilter').value = paramsBrand;
  ['categoryFilter', 'brandFilter', 'sortSelect', 'priceFilter'].forEach((id) => qs(`#${id}`)?.addEventListener('input', updateProductGrid));
  qs('#resetFilters')?.addEventListener('click', () => {
    qs('#categoryFilter').value = '';
    qs('#brandFilter').value = '';
    qs('#priceFilter').value = '250000';
    updateProductGrid();
  });
  updateProductGrid();
}

function updateProductGrid() {
  const list = filteredProducts();
  qs('#priceLabel').textContent = formatPrice(Number(qs('#priceFilter').value));
  qs('#resultCount').textContent = `${list.length} products`;
  qs('#productGrid').innerHTML = list.length
    ? list.map(productCard).join('')
    : '<div class="empty-state">No products match the selected filters.</div>';
  bindProductActions(qs('#productGrid'));
}

function renderProductDetail(root) {
  const slug = new URLSearchParams(location.search).get('slug') || products[0].slug;
  const product = productBySlug(slug) || products[0];
  const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  root.innerHTML = `
    <section class="container page-hero">
      <a class="mega-link" href="products.html?category=${product.category}">← Back to ${product.category}</a>
    </section>
    <section class="container split">
      <div class="glass-card product-detail">
        <div class="gallery-main"><img id="mainImage" src="${product.images[0]}" alt="${product.name}"></div>
        <div class="thumb-row">${product.images.map((image) => `<button data-thumb="${image}"><img src="${image}" alt="${product.name}"></button>`).join('')}</div>
      </div>
      <div class="glass-card product-detail">
        <span class="eyebrow" style="color:var(--green);border-color:var(--line)">${product.brand} • ${product.deliveryMinutes} min delivery</span>
        <h1 style="font-size:clamp(2rem,4vw,3.6rem)">${product.name}</h1>
        <p class="muted">${product.description}</p>
        <div class="price-row"><span class="price" style="font-size:2rem">${formatPrice(product.price)}</span><span class="mrp">${formatPrice(product.mrp)}</span></div>
        <div class="chip-row">${product.highlights.map((item) => `<span class="chip">${item}</span>`).join('')}</div>
        <div class="hero-actions">
          <button class="btn btn-primary" data-cart="${product.id}">Add to cart</button>
          <button class="btn btn-dark" data-buy="${product.id}">Buy now</button>
          <button class="btn" data-wishlist="${product.id}">${state.wishlist.includes(product.id) ? 'Saved' : 'Wishlist'}</button>
        </div>
        <form id="reviewForm" style="margin-top:22px">
          <div class="field"><label>Review this product</label><select name="rating"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option></select></div>
          <div class="field"><textarea name="comment" placeholder="Share your experience"></textarea></div>
          <button class="btn">Submit review</button>
        </form>
      </div>
    </section>
    <section class="container section">
      <div class="section-head"><div><h2>Similar products</h2><p>More picks from the same category.</p></div></div>
      <div class="grid product-grid">${similar.map(productCard).join('')}</div>
    </section>
  `;
  qsa('[data-thumb]').forEach((button) => button.addEventListener('click', () => qs('#mainImage').src = button.dataset.thumb));
  qs('[data-buy]')?.addEventListener('click', () => {
    addToCart(product.id);
    window.location.href = 'checkout.html';
  });
  qs('#reviewForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast('Review captured locally. Connect MongoDB to persist it.');
  });
  bindProductActions(root);
}

function renderCategories(root) {
  root.innerHTML = `
    <section class="container page-hero"><h1>Categories</h1><p class="muted">Purpose-built aisles for every gadget workflow.</p></section>
    ${sectionCategories()}
  `;
}

function renderCartPage(root) {
  const items = getCartItems();
  root.innerHTML = `
    <section class="container page-hero"><h1>Cart</h1><p class="muted">Review your items before checkout.</p></section>
    <section class="container split">
      <div class="glass-card product-detail">
        ${items.length ? items.map((item) => `
          <div class="cart-item">
            <img src="${item.product.images[0]}" alt="${item.product.name}">
            <div><strong>${item.product.name}</strong><div class="muted">${item.quantity} × ${formatPrice(item.product.price)}</div></div>
            <strong>${formatPrice(item.product.price * item.quantity)}</strong>
          </div>
        `).join('') : '<div class="empty-state">Your cart is empty.</div>'}
      </div>
      <div class="glass-card product-detail">
        <h2>Bill summary</h2>
        ${billSummary()}
        <a class="btn btn-primary" style="width:100%;margin-top:14px" href="checkout.html">Proceed to checkout</a>
      </div>
    </section>
  `;
}

function billSummary() {
  const subtotal = cartTotal();
  const tax = Math.round(subtotal * 0.18);
  const delivery = subtotal > 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + tax + delivery;
  return `
    <p class="section-head"><span>Subtotal</span><strong>${formatPrice(subtotal)}</strong></p>
    <p class="section-head"><span>GST estimate</span><strong>${formatPrice(tax)}</strong></p>
    <p class="section-head"><span>Delivery</span><strong>${delivery ? formatPrice(delivery) : 'Free'}</strong></p>
    <hr style="border:0;border-top:1px solid var(--line)">
    <p class="section-head"><strong>Total</strong><strong>${formatPrice(total)}</strong></p>
  `;
}

function renderCheckout(root) {
  root.innerHTML = `
    <section class="container page-hero"><h1>Checkout</h1><p class="muted">Delivery, payment, and order confirmation.</p></section>
    <section class="container split">
      <form class="glass-card product-detail" id="checkoutForm">
        <div class="field"><label>Full name</label><input name="fullName" required></div>
        <div class="field"><label>Phone</label><input name="phone" required></div>
        <div class="field"><label>Address</label><input name="line1" required></div>
        <div class="field"><label>City</label><input name="city" required></div>
        <div class="field"><label>Pincode</label><input name="pincode" maxlength="6" required></div>
        <div class="field"><label>Payment</label><select name="paymentMethod"><option value="cod">Cash on Delivery</option><option value="razorpay">Razorpay structure</option><option value="stripe">Stripe structure</option></select></div>
        <div class="field"><label>Coupon</label><input name="couponCode" placeholder="TRY TECH10"></div>
        <button class="btn btn-primary" style="width:100%">Place order</button>
      </form>
      <div class="glass-card product-detail"><h2>Order summary</h2>${billSummary()}</div>
    </section>
  `;
  qs('#checkoutForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderId = `TK${Date.now().toString().slice(-8)}`;
    localStorage.setItem('techkart-last-order', JSON.stringify({ id: orderId, total: cartTotal(), date: new Date().toISOString() }));
    state.cart = [];
    saveState();
    window.location.href = 'order-success.html';
  });
}

function renderOrderSuccess(root) {
  const order = JSON.parse(localStorage.getItem('techkart-last-order') || '{}');
  root.innerHTML = `
    <section class="container auth-shell">
      <div class="glass-card auth-card" style="text-align:center">
        <span class="eyebrow" style="color:var(--green);border-color:var(--line)">Order placed</span>
        <h1 style="font-size:3rem">Success</h1>
        <p class="muted">Your TechKart order ${order.id || ''} is confirmed and will move to packing shortly.</p>
        <a class="btn btn-primary" href="dashboard.html">Track order</a>
      </div>
    </section>
  `;
}

function renderAuth(root, mode) {
  const isLogin = mode === 'login';
  root.innerHTML = `
    <section class="container auth-shell">
      <form class="glass-card auth-card" id="authForm">
        <h1 style="font-size:2.5rem">${isLogin ? 'Login' : 'Create account'}</h1>
        ${!isLogin ? '<div class="field"><label>Name</label><input name="name" required></div>' : ''}
        <div class="field"><label>Email</label><input name="email" type="email" required></div>
        <div class="field"><label>Password</label><input name="password" type="password" minlength="6" required></div>
        <button class="btn btn-primary" style="width:100%">${isLogin ? 'Login' : 'Register'}</button>
        <p class="muted" style="margin-top:14px">${isLogin ? 'New here?' : 'Already have an account?'} <a href="${isLogin ? 'register.html' : 'login.html'}">${isLogin ? 'Register' : 'Login'}</a></p>
      </form>
    </section>
  `;
  qs('#authForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const data = await api(`/auth/${isLogin ? 'login' : 'register'}`, { method: 'POST', body });
      state.token = data.token;
      state.user = data.user;
    } catch (error) {
      state.user = { name: body.name || 'Demo User', email: body.email, role: body.email.includes('admin') ? 'admin' : 'user' };
      state.token = 'demo-token';
    }
    saveState();
    toast(isLogin ? 'Welcome back' : 'Account created');
    window.location.href = 'dashboard.html';
  });
}

function renderDashboard(root) {
  const user = state.user || { name: 'Demo User', email: 'demo@techkart.local' };
  const order = JSON.parse(localStorage.getItem('techkart-last-order') || '{}');
  root.innerHTML = `
    <section class="container page-hero"><h1>User dashboard</h1><p class="muted">Welcome, ${user.name}. Manage orders, profile, addresses, and wishlist.</p></section>
    <section class="container dashboard-grid">
      <div class="stat-card"><span class="muted">Orders</span><strong>${order.id ? 1 : 0}</strong></div>
      <div class="stat-card"><span class="muted">Wishlist</span><strong>${state.wishlist.length}</strong></div>
      <div class="stat-card"><span class="muted">Cart items</span><strong>${state.cart.length}</strong></div>
      <div class="stat-card"><span class="muted">Reward points</span><strong>240</strong></div>
    </section>
    <section class="container section split">
      <div class="glass-card product-detail"><h2>Order tracking</h2><p class="muted">${order.id ? `${order.id} is placed. Tracking ID will appear after packing.` : 'No orders yet.'}</p></div>
      <form class="glass-card product-detail"><h2>Profile</h2><div class="field"><label>Name</label><input value="${user.name || ''}"></div><div class="field"><label>Email</label><input value="${user.email || ''}"></div><button class="btn">Save profile</button></form>
    </section>
  `;
}

function renderWishlist(root) {
  const saved = products.filter((product) => state.wishlist.includes(product.id));
  root.innerHTML = `
    <section class="container page-hero"><h1>Wishlist</h1><p class="muted">Saved products for later.</p></section>
    <section class="container section"><div class="grid product-grid">${saved.length ? saved.map(productCard).join('') : '<div class="empty-state">Your wishlist is empty.</div>'}</div></section>
  `;
  bindProductActions(root);
}

function renderAdmin(root, page = 'dashboard') {
  const analytics = [
    ['Revenue', formatPrice(3848200)],
    ['Orders', '186'],
    ['Users', '4,920'],
    ['Low stock', '7']
  ];
  root.innerHTML = `
    <section class="container page-hero"><h1>Admin ${page === 'dashboard' ? 'dashboard' : page}</h1><p class="muted">Analytics, products, users, orders, discounts, images, and inventory controls.</p></section>
    <section class="container admin-layout">
      <aside class="glass-card side-nav">
        <a href="admin.html" class="${page === 'dashboard' ? 'active' : ''}">Dashboard</a>
        <a href="admin-products.html" class="${page === 'products' ? 'active' : ''}">Products</a>
        <a href="admin-orders.html" class="${page === 'orders' ? 'active' : ''}">Orders</a>
      </aside>
      <div id="adminContent"></div>
    </section>
  `;

  const content = qs('#adminContent');
  if (page === 'products') {
    content.innerHTML = `
      <form class="glass-card product-detail" id="productAdminForm">
        <h2>Add/Edit Product</h2>
        <div class="split">
          <div class="field"><label>Name</label><input name="name" required></div>
          <div class="field"><label>Brand</label><input name="brand" required></div>
        </div>
        <div class="split">
          <div class="field"><label>Price</label><input name="price" type="number" required></div>
          <div class="field"><label>Stock</label><input name="stock" type="number" required></div>
        </div>
        <div class="field"><label>Upload images</label><input type="file" multiple accept="image/*"></div>
        <button class="btn btn-primary">Save product</button>
      </form>
      <div class="table-panel" style="margin-top:18px"><table><thead><tr><th>Product</th><th>Brand</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead><tbody>${products.map((p) => `<tr><td>${p.name}</td><td>${p.brand}</td><td>${formatPrice(p.price)}</td><td>${p.stock}</td><td>${p.stock <= 5 ? 'Low stock' : 'Active'}</td></tr>`).join('')}</tbody></table></div>
    `;
    qs('#productAdminForm').addEventListener('submit', (event) => {
      event.preventDefault();
      toast('Product save flow is ready. Connect admin token and MongoDB to persist.');
    });
  } else if (page === 'orders') {
    content.innerHTML = `<div class="table-panel"><table><thead><tr><th>Order</th><th>User</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>${['TK10231', 'TK10232', 'TK10233'].map((id, index) => `<tr><td>${id}</td><td>customer${index + 1}@mail.com</td><td>${formatPrice(89900 + index * 12000)}</td><td>${index === 1 ? 'Razorpay' : 'COD'}</td><td><select><option>placed</option><option>packed</option><option>shipped</option><option>delivered</option></select></td></tr>`).join('')}</tbody></table></div>`;
  } else {
    content.innerHTML = `
      <div class="dashboard-grid">${analytics.map(([label, value]) => `<div class="stat-card"><span class="muted">${label}</span><strong>${value}</strong></div>`).join('')}</div>
      <div class="glass-card product-detail" style="margin-top:18px">
        <h2>Sales statistics</h2>
        <div class="grid" style="grid-template-columns:repeat(6,1fr);align-items:end;height:190px">
          ${[36, 70, 54, 92, 64, 82].map((height, index) => `<div title="Week ${index + 1}" style="height:${height}%;background:linear-gradient(180deg,var(--green),#adff2f);border-radius:var(--radius)"></div>`).join('')}
        </div>
      </div>
      <div class="glass-card product-detail" style="margin-top:18px">
        <h2>Discounts and offers</h2>
        <div class="chip-row"><span class="chip">TECH10 active</span><span class="chip">Flash sale live</span><span class="chip">Free delivery over ₹999</span></div>
      </div>
    `;
  }
}

function renderInfo(root, type) {
  const content = {
    about: ['About TechKart', 'TechKart is a premium electronics commerce experience for mobiles, laptops, watches, gaming gadgets, and accessories with fast delivery and verified products.'],
    contact: ['Contact Us', 'Reach support at support@techkart.local or use the form below for order, warranty, and product questions.'],
    privacy: ['Privacy Policy', 'TechKart stores account, order, wishlist, and cart data only to operate the store, personalize recommendations, and process delivery.'],
    terms: ['Terms & Conditions', 'Orders, offers, delivery windows, returns, warranties, and payment availability are subject to product availability and serviceable pincodes.'],
    faq: ['FAQ', 'Find answers about delivery, returns, payments, warranty, and account support.']
  }[type];

  root.innerHTML = `
    <section class="container page-hero"><h1>${content[0]}</h1><p class="muted">${content[1]}</p></section>
    <section class="container section split">
      <div class="glass-card product-detail">
        ${type === 'faq' ? faqHtml() : longInfoHtml(type)}
      </div>
      <div class="glass-card product-detail">
        <h2>${type === 'contact' ? 'Send a message' : 'Need help?'}</h2>
        <form id="contactForm">
          <div class="field"><label>Email</label><input type="email" required></div>
          <div class="field"><label>Message</label><textarea required></textarea></div>
          <button class="btn btn-primary">Submit</button>
        </form>
      </div>
    </section>
  `;
  qsa('.faq-item button').forEach((button) => button.addEventListener('click', () => button.parentElement.classList.toggle('active')));
  qs('#contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast('Message received');
  });
}

function faqHtml() {
  const items = [
    ['How fast is delivery?', 'Serviceable pincodes show a live estimate, typically 25 to 60 minutes for stocked products.'],
    ['Can I pay online?', 'The backend includes Razorpay and Stripe setup routes, plus Cash on Delivery. Add keys in .env to activate online payment.'],
    ['Are products original?', 'The store is structured for verified inventory, brand metadata, SKU tracking, and review moderation.'],
    ['Can I return a product?', 'Return policy can be configured per category and exposed in the order detail flow.']
  ];
  return items.map(([q, a]) => `<div class="faq-item"><button>${q}<span>+</span></button><div class="faq-answer">${a}</div></div>`).join('');
}

function longInfoHtml(type) {
  const lines = {
    about: ['Built for speed', 'Curated categories', 'Wishlist, reviews, recently viewed products, and recommendations'],
    contact: ['Support hours: 9 AM to 9 PM', 'Order help, bulk buying, warranty support', 'Response target: one business day'],
    privacy: ['JWT-based authentication', 'Password hashing with bcrypt', 'Environment-based secrets and deployment configuration'],
    terms: ['Use valid account details', 'Respect payment and refund rules', 'Offers may change by stock and region']
  }[type] || [];
  return `<div class="chip-row">${lines.map((line) => `<span class="chip">${line}</span>`).join('')}</div><p class="muted" style="margin-top:16px">This page is deployment-ready copy that can be expanded with your legal or operational policy.</p>`;
}

function render404(root) {
  root.innerHTML = `
    <section class="container auth-shell">
      <div class="glass-card auth-card" style="text-align:center">
        <h1 style="font-size:5rem">404</h1>
        <p class="muted">The page you are looking for is not in this aisle.</p>
        <a class="btn btn-primary" href="index.html">Go home</a>
      </div>
    </section>
  `;
}

function renderPage() {
  const root = qs('#app');
  if (!root) return;
  const page = document.body.dataset.page || 'home';

  const routes = {
    home: renderHome,
    products: renderProducts,
    product: renderProductDetail,
    categories: renderCategories,
    cart: renderCartPage,
    checkout: renderCheckout,
    success: renderOrderSuccess,
    login: (node) => renderAuth(node, 'login'),
    register: (node) => renderAuth(node, 'register'),
    dashboard: renderDashboard,
    wishlist: renderWishlist,
    admin: (node) => renderAdmin(node, 'dashboard'),
    'admin-products': (node) => renderAdmin(node, 'products'),
    'admin-orders': (node) => renderAdmin(node, 'orders'),
    about: (node) => renderInfo(node, 'about'),
    contact: (node) => renderInfo(node, 'contact'),
    faq: (node) => renderInfo(node, 'faq'),
    privacy: (node) => renderInfo(node, 'privacy'),
    terms: (node) => renderInfo(node, 'terms'),
    error: render404
  };

  (routes[page] || render404)(root);
}

document.addEventListener('DOMContentLoaded', () => {
  buildLayout();
  renderPage();
});
