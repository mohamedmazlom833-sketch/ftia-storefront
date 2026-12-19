/* FTIA Online Store — shared storefront shell, cart engine, and UI helpers. */
(function () {
  'use strict';

  const PRODUCTS = window.NF_PRODUCTS || [];
  const CATEGORIES = window.NF_CATEGORIES || [];
  const CART_KEY = 'novaform.cart.v1';
  const SEED_KEY = 'novaform.cart.seeded.v1';

  /* Catalog values are stored in USD; the storefront renders them in Egyptian
     pounds at a single indicative rate so every total stays in sync. */
  const USD_TO_EGP = 50;
  const money = (n) =>
    new Intl.NumberFormat('en-EG', {
      style: 'currency',
      currency: 'EGP',
      maximumFractionDigits: 0,
    }).format(
      Math.round((Number.isFinite(Number(n)) ? Number(n) : 0) * USD_TO_EGP)
    );

  const escapeHtml = (value) =>
    String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  const categoryLabel = (id) =>
    (CATEGORIES.find((c) => c.id === id) || { label: 'Gear' }).label;

  function imgTag(image, alt, className, opts) {
    const options = opts || {};
    const src = image && image.src ? image.src : (image && image.fallback) || '';
    const fallback =
      (image && image.fallback) || 'assets/img/fallback-hero.svg';
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(
      alt
    )}" class="${className}"${
      options.lazy === false ? '' : ' loading="lazy"'
    } onerror="this.onerror=null;this.src='${escapeHtml(fallback)}'">`;
  }

  /* ----------------------------- Cart state ----------------------------- */

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return null;
      return parsed.filter(
        (item) => item && item.id && Number.isFinite(Number(item.price))
      );
    } catch (error) {
      return null;
    }
  }

  function seedCart() {
    const seeded = localStorage.getItem(SEED_KEY);
    if (seeded) return [];
    const mouse = productById('mouse-g502');
    const keyboard = productById('kb-kf80');
    const seed = [];
    if (mouse) {
      seed.push({
        id: mouse.id,
        name: mouse.name,
        price: mouse.price,
        qty: 1,
        img: mouse.image.src,
        fallback: mouse.image.fallback,
      });
    }
    if (keyboard) {
      seed.push({
        id: keyboard.id,
        name: keyboard.name,
        price: keyboard.price,
        qty: 1,
        img: keyboard.image.src,
        fallback: keyboard.image.fallback,
      });
    }
    localStorage.setItem(SEED_KEY, '1');
    localStorage.setItem(CART_KEY, JSON.stringify(seed));
    return seed;
  }

  function getCart() {
    const existing = readCart();
    if (existing) return existing;
    return seedCart();
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* storage may be unavailable — keep the UI responsive */
    }
    renderCart();
  }

  function cartCount(cart) {
    return (cart || getCart()).reduce((sum, item) => sum + item.qty, 0);
  }

  function cartSubtotal(cart) {
    return (cart || getCart()).reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
  }

  function addToCart(item) {
    if (!item || !item.id) return;
    const cart = getCart();
    const qty = Math.max(1, Number(item.qty) || 1);
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: Number(item.price) || 0,
        qty,
        img: item.img || (item.image && item.image.src) || '',
        fallback:
          item.fallback ||
          (item.image && item.image.fallback) ||
          'assets/img/fallback-hero.svg',
      });
    }
    saveCart(cart);
    toast(`${qty > 1 ? qty + '× ' : ''}${item.name} added to cart`);
  }

  function addById(id, qty) {
    const product = productById(id);
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: qty || 1,
      img: product.image.src,
      fallback: product.image.fallback,
    });
  }

  function setQty(id, qty) {
    let cart = getCart();
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty = Math.max(0, Number(qty) || 0);
    if (item.qty === 0) cart = cart.filter((c) => c.id !== id);
    saveCart(cart);
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    setQty(id, item.qty + Number(delta || 0));
  }

  function removeItem(id) {
    saveCart(getCart().filter((c) => c.id !== id));
  }

  function clearCart() {
    saveCart([]);
  }

  /* ------------------------------- Cart UI ------------------------------ */

  function renderCart() {
    const cart = getCart();
    const count = cartCount(cart);
    const subtotal = cartSubtotal(cart);

    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
    });
    document.querySelectorAll('[data-open-cart]').forEach((el) => {
      el.setAttribute(
        'aria-label',
        `Cart, ${count} ${count === 1 ? 'item' : 'items'}`
      );
    });
    document.querySelectorAll('[data-cart-subtotal]').forEach((el) => {
      el.textContent = money(subtotal);
    });

    const itemsEl = document.getElementById('nf-cart-items');
    if (!itemsEl) return;

    if (!cart.length) {
      itemsEl.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-dark-outline-variant bg-dark-surface-container-low px-6 py-12 text-center">
          <span class="material-symbols-outlined text-headline-lg text-dark-outline" aria-hidden="true">shopping_bag</span>
          <p class="font-title text-title-md text-dark-on-surface">Your cart is empty</p>
          <p class="max-w-[240px] font-body text-body-md text-dark-on-surface-variant">Add hardware from the catalog or configure a custom build.</p>
          <a href="shop.html" class="nf-btn nf-btn-primary mt-1 px-4 py-2 text-label-lg">Browse Gear</a>
        </div>`;
      return;
    }

    itemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="flex items-start gap-3 rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-3">
        ${imgTag(
          { src: item.img, fallback: item.fallback },
          item.name,
          'h-16 w-16 shrink-0 rounded object-cover',
          { lazy: false }
        )}
        <div class="min-w-0 flex-1">
          <p class="truncate font-title text-title-md text-dark-on-surface">${escapeHtml(
            item.name
          )}</p>
          <p class="mt-0.5 font-mono text-mono-sm tabular-nums text-dark-secondary">${money(
            item.price
          )}</p>
          <div class="mt-2 flex items-center gap-1.5">
            <button type="button" data-qty-id="${escapeHtml(
              item.id
            )}" data-qty-delta="-1" aria-label="Decrease quantity of ${escapeHtml(
          item.name
        )}" class="flex h-7 w-7 items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container-high font-mono text-dark-on-surface hover:border-dark-primary">−</button>
            <span class="w-6 text-center font-mono text-mono-sm tabular-nums text-dark-on-surface">${item.qty}</span>
            <button type="button" data-qty-id="${escapeHtml(
              item.id
            )}" data-qty-delta="1" aria-label="Increase quantity of ${escapeHtml(
          item.name
        )}" class="flex h-7 w-7 items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container-high font-mono text-dark-on-surface hover:border-dark-primary">+</button>
            <button type="button" data-remove-id="${escapeHtml(
              item.id
            )}" class="ml-auto rounded p-1 font-label text-label-sm text-dark-on-surface-variant hover:text-dark-error" aria-label="Remove ${escapeHtml(
          item.name
        )}">Remove</button>
          </div>
        </div>
        <span class="shrink-0 font-mono text-mono-md tabular-nums text-dark-on-surface">${money(
          item.price * item.qty
        )}</span>
      </div>`
      )
      .join('');
  }

  function openCart() {
    const drawer = document.getElementById('nf-cart-drawer');
    const backdrop = document.getElementById('nf-cart-backdrop');
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.inert = false;
    backdrop.classList.add('is-open');
    document.body.classList.add('nf-locked');
    const close = drawer.querySelector('[data-close-cart]');
    if (close) close.focus({ preventScroll: true });
  }

  function closeCart() {
    const drawer = document.getElementById('nf-cart-drawer');
    const backdrop = document.getElementById('nf-cart-backdrop');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    backdrop.classList.remove('is-open');
    document.body.classList.remove('nf-locked');
  }

  let toastTimer;
  function toast(message) {
    const el = document.getElementById('nf-toast');
    const msg = document.getElementById('nf-toast-message');
    if (!el || !msg) return;
    msg.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------- Shell -------------------------------- */

  const NAV = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'shop.html', label: 'Shop Gear', key: 'shop' },
    { href: 'console.html', label: 'PS5', key: 'console' },
    { href: 'builder.html', label: 'Gear Builder', key: 'builder' },
    { href: 'index.html#guarantees', label: 'Guarantees', key: 'guarantees' },
    { href: 'index.html#support', label: 'Support', key: 'support' },
  ];

  function navMarkup(active, mobile) {
    return NAV.map((item) => {
      const isActive = item.key === active;
      if (mobile) {
        return `<a href="${item.href}" class="flex items-center justify-between rounded-md px-3 py-3 font-label text-label-lg ${
          isActive
            ? 'bg-dark-surface-container-high text-dark-primary'
            : 'text-dark-on-surface-variant hover:bg-dark-surface-container-low hover:text-dark-on-surface'
        }">${item.label}<span class="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span></a>`;
      }
      return `<a href="${item.href}" ${
        isActive ? 'aria-current="page"' : ''
      } class="border-b-2 pb-1 font-label text-label-lg transition-colors duration-state-change ${
        isActive
          ? 'border-dark-primary text-dark-primary'
          : 'border-transparent text-dark-on-surface-variant hover:text-dark-on-surface'
      }">${item.label}</a>`;
    }).join('');
  }

  function headerMarkup(active) {
    return `
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-dark-primary-container focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-dark-on-primary-container">Skip to content</a>
    <div class="border-b border-dark-outline-variant bg-dark-surface-container-lowest">
      <div class="mx-auto flex max-w-page flex-wrap items-center justify-between gap-2 px-gutter-md py-2 lg:px-page-margin">
        <div class="flex flex-wrap items-center gap-gutter-lg text-label-sm text-dark-on-surface-variant">
          <span class="inline-flex items-center gap-1.5"><span class="material-symbols-outlined text-title-md text-dark-secondary" aria-hidden="true">local_shipping</span><span class="font-label text-label-sm">Free Express Shipping Over EGP 2,500</span></span>
          <span class="hidden items-center gap-1.5 sm:inline-flex"><span class="material-symbols-outlined text-title-md text-dark-secondary" aria-hidden="true">verified_user</span><span class="font-label text-label-sm">Lifetime Hardware Guarantee</span></span>
          <span class="hidden items-center gap-1.5 md:inline-flex"><span class="material-symbols-outlined text-title-md text-dark-secondary" aria-hidden="true">support_agent</span><span class="font-label text-label-sm">24/7 Engineer Support</span></span>
        </div>
        <div class="flex items-center gap-gutter-md text-label-sm text-dark-on-surface-variant">
          <a href="styleguide.html" class="inline-flex items-center gap-1 hover:text-dark-on-surface transition-colors duration-state-change"><span class="material-symbols-outlined text-title-md" aria-hidden="true">palette</span><span class="hidden sm:inline">Design System</span></a>
          <span class="text-dark-outline-variant" aria-hidden="true">|</span>
          <a href="index.html#support" class="hover:text-dark-on-surface transition-colors duration-state-change">Track Order</a>
          <span class="hidden text-dark-outline-variant sm:inline" aria-hidden="true">|</span>
          <a href="index.html#support" class="hidden hover:text-dark-on-surface transition-colors duration-state-change sm:inline">Account</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 border-b border-dark-outline-variant bg-dark-surface/95 backdrop-blur">
      <div class="mx-auto flex max-w-page flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-md lg:px-page-margin">
        <a href="index.html" class="flex shrink-0 items-center gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary">
          <img src="assets/img/ftia-logo-header.jpg" alt="FTIA Online Store" width="300" height="125" class="h-10 w-auto rounded-sm sm:h-[52px]">
          <span class="hidden flex-col border-l border-dark-outline-variant pl-gutter-sm sm:flex">
            <span class="font-mono text-mono-sm uppercase tracking-[0.18em] text-dark-secondary">Shop Smart</span>
            <span class="font-mono text-mono-sm uppercase tracking-[0.18em] text-dark-secondary">Live Better</span>
          </span>
        </a>
        <nav aria-label="Primary" class="hidden items-center gap-gutter-xl xl:flex">${navMarkup(
          active,
          false
        )}</nav>
        <div class="flex flex-1 items-center justify-end gap-gutter-sm sm:gap-gutter-md lg:flex-initial">
          <form action="shop.html" method="get" role="search" class="relative hidden w-full max-w-[280px] items-center sm:flex">
            <span class="material-symbols-outlined absolute left-3 text-title-md text-dark-outline" aria-hidden="true">search</span>
            <label class="sr-only" for="nf-search">Search products</label>
            <input id="nf-search" name="q" type="search" placeholder="Search mice, keyboards, audio..." class="w-full rounded border border-dark-outline-variant bg-dark-surface-container-low py-2 pl-10 pr-4 text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-0">
          </form>
          <button type="button" data-open-cart aria-label="Open shopping cart" class="relative inline-flex items-center gap-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-high px-gutter-md py-2 text-dark-on-surface transition-colors duration-state-change hover:border-dark-primary">
            <span class="material-symbols-outlined text-title-lg" aria-hidden="true">shopping_cart</span>
            <span class="hidden font-label text-label-lg sm:inline">Cart</span>
            <span data-cart-count class="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-dark-primary-container px-1.5 font-mono text-mono-sm tabular-nums text-dark-on-primary-container" role="status">0</span>
          </button>
          <button id="nf-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nf-mobile-nav" class="inline-flex h-10 w-10 items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface xl:hidden">
            <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
          </button>
        </div>
      </div>
      <div id="nf-mobile-nav" class="hidden border-t border-dark-outline-variant bg-dark-surface px-gutter-md py-gutter-md xl:hidden">
        <form action="shop.html" method="get" role="search" class="relative mb-gutter-sm flex items-center sm:hidden">
          <span class="material-symbols-outlined absolute left-3 text-title-md text-dark-outline" aria-hidden="true">search</span>
          <label class="sr-only" for="nf-search-mobile">Search products</label>
          <input id="nf-search-mobile" name="q" type="search" placeholder="Search gear..." class="w-full rounded border border-dark-outline-variant bg-dark-surface-container-low py-2.5 pl-10 pr-4 text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-0">
        </form>
        <nav aria-label="Mobile" class="flex flex-col gap-1">${navMarkup(
          active,
          true
        )}<a href="styleguide.html" class="flex items-center justify-between rounded-md px-3 py-3 font-label text-label-lg text-dark-on-surface-variant hover:bg-dark-surface-container-low hover:text-dark-on-surface">Design System<span class="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span></a></nav>
      </div>
    </header>`;
  }

  function footerMarkup() {
    const year = new Date().getFullYear();
    return `
    <footer class="border-t border-dark-outline-variant bg-dark-surface-container-lowest">
      <div class="mx-auto grid max-w-page grid-cols-1 gap-gutter-xl px-gutter-md py-gutter-xl sm:grid-cols-2 lg:grid-cols-5 lg:px-page-margin">
        <div class="sm:col-span-2">
          <a href="index.html" class="mb-gutter-md block w-full max-w-[280px] rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary">
            <img src="assets/img/ftia-logo-full.jpg" alt="FTIA Online Store — Shop Smart, Live Better" width="560" height="413" loading="lazy" class="w-full rounded-md border border-dark-outline-variant">
          </a>
          <p class="max-w-xs font-body text-body-md text-dark-on-surface-variant">Precision mice, mechanical keyboards, smartphones, speakers, headphones, and console accessories for modern workspaces.</p>
          <p class="mt-gutter-md font-mono text-mono-sm text-dark-secondary">ENGINEERED IN THE ATELIER · SHIPPED WORLDWIDE</p>
        </div>
        <div>
          <h2 class="mb-gutter-sm font-label text-label-lg text-dark-on-surface">Shop Gear</h2>
          <ul class="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li><a href="shop.html?category=mice" class="nf-link">Wireless Mice</a></li>
            <li><a href="shop.html?category=keyboards" class="nf-link">Mechanical Keyboards</a></li>
            <li><a href="shop.html?category=phones" class="nf-link">Flagship Phones</a></li>
            <li><a href="shop.html?category=speakers" class="nf-link">Studio Speakers</a></li>
            <li><a href="shop.html?category=headphones" class="nf-link">Headphones</a></li>
            <li><a href="console.html" class="nf-link">PS5 Accessories</a></li>
            <li><a href="shop.html?category=curated" class="nf-link">FTIA Selects</a></li>
          </ul>
        </div>
        <div>
          <h2 class="mb-gutter-sm font-label text-label-lg text-dark-on-surface">Support</h2>
          <ul class="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li><a href="index.html#guarantees" class="nf-link">Lifetime Warranty</a></li>
            <li><a href="builder.html" class="nf-link">Custom Build Guide</a></li>
            <li><a href="index.html#support" class="nf-link">Firmware Downloads</a></li>
            <li><a href="checkout.html" class="nf-link">Checkout &amp; Shipping</a></li>
          </ul>
        </div>
        <div>
          <h2 class="mb-gutter-sm font-label text-label-lg text-dark-on-surface">Company</h2>
          <ul class="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li><a href="styleguide.html" class="nf-link">Design System</a></li>
            <li><a href="styleguide.html#references" class="nf-link">Design References</a></li>
            <li><a href="index.html#support" class="nf-link">Contact Engineers</a></li>
            <li><a href="index.html#top" class="nf-link">About FTIA</a></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-dark-outline-variant">
        <div class="mx-auto flex max-w-page flex-col gap-gutter-md px-gutter-md py-gutter-lg lg:flex-row lg:items-center lg:justify-between lg:px-page-margin">
          <form id="nf-newsletter" class="flex w-full max-w-md gap-gutter-sm">
            <label class="sr-only" for="nf-newsletter-email">Email address</label>
            <input id="nf-newsletter-email" type="email" required placeholder="Get firmware + drop alerts" class="w-full rounded border border-dark-outline-variant bg-dark-surface-container-low px-3 py-2 text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-0">
            <button type="submit" aria-label="Subscribe" class="rounded bg-dark-primary-container px-3 py-2 text-dark-on-primary-container hover:opacity-90"><span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span></button>
          </form>
          <div class="flex flex-wrap items-center gap-gutter-md font-body text-label-sm text-dark-on-surface-variant">
            <span>© ${year} FTIA Online Store</span>
            <a href="#" class="nf-link">Privacy</a>
            <a href="#" class="nf-link">Terms</a>
            <a href="#" class="nf-link">Cookies</a>
            <span class="inline-flex items-center gap-1 font-mono text-mono-sm text-dark-secondary"><span class="material-symbols-outlined text-title-md" aria-hidden="true">lock</span>256-bit</span>
          </div>
        </div>
      </div>
    </footer>`;
  }

  function overlaysMarkup() {
    return `
    <div id="nf-cart-backdrop" data-close-cart class="fixed inset-0 z-40 bg-black/70 backdrop-blur-[2px]"></div>
    <aside id="nf-cart-drawer" aria-label="Shopping cart" aria-hidden="true" inert class="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-dark-outline-variant bg-dark-surface-container shadow-2xl">
      <div class="flex items-center justify-between border-b border-dark-outline-variant p-gutter-lg">
        <div>
          <h2 class="font-headline text-headline-md text-dark-on-surface">Your Cart</h2>
          <p class="font-mono text-mono-sm text-dark-on-surface-variant"><span data-cart-count>0</span> items · free shipping over EGP 2,500</p>
        </div>
        <button type="button" data-close-cart aria-label="Close cart" class="flex h-9 w-9 items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface hover:border-dark-primary"><span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span></button>
      </div>
      <div id="nf-cart-items" class="flex flex-1 flex-col gap-gutter-md overflow-y-auto p-gutter-lg"></div>
      <div class="flex flex-col gap-gutter-md border-t border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-md text-dark-on-surface-variant">Subtotal</span>
          <span data-cart-subtotal class="font-mono text-title-lg tabular-nums text-dark-on-surface">EGP 0</span>
        </div>
        <a href="checkout.html" class="nf-btn nf-btn-primary w-full">Proceed to Checkout <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span></a>
        <button type="button" data-close-cart class="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface">Continue shopping</button>
      </div>
    </aside>
    <div id="nf-toast" role="status" aria-live="polite" class="fixed bottom-6 left-4 right-4 z-[60] flex max-w-sm items-center gap-gutter-sm rounded border border-dark-primary bg-dark-surface-container-highest px-gutter-md py-3 font-body text-body-md text-dark-on-surface shadow-xl sm:left-auto sm:right-6">
      <span class="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">check_circle</span>
      <span id="nf-toast-message">Added to cart</span>
    </div>`;
  }

  function mount() {
    const active = (document.body && document.body.dataset.page) || '';
    const header = document.getElementById('nf-header');
    const footer = document.getElementById('nf-footer');
    const overlays = document.getElementById('nf-overlays');
    if (header) header.innerHTML = headerMarkup(active);
    if (footer) footer.innerHTML = footerMarkup();
    if (overlays) overlays.innerHTML = overlaysMarkup();

    const menuBtn = document.getElementById('nf-menu-btn');
    const mobileNav = document.getElementById('nf-mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('hidden') === false;
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.querySelector('.material-symbols-outlined').textContent = open
          ? 'close'
          : 'menu';
      });
    }

    const newsletter = document.getElementById('nf-newsletter');
    if (newsletter) {
      newsletter.addEventListener('submit', (event) => {
        event.preventDefault();
        newsletter.reset();
        toast('Subscribed. Firmware and drop alerts are on the way.');
      });
    }

    renderCart();
  }

  document.addEventListener('click', (event) => {
    const open = event.target.closest('[data-open-cart]');
    if (open) {
      event.preventDefault();
      openCart();
      return;
    }
    const close = event.target.closest('[data-close-cart]');
    if (close) {
      event.preventDefault();
      closeCart();
      return;
    }
    const add = event.target.closest('[data-add-id]');
    if (add) {
      event.preventDefault();
      addById(add.getAttribute('data-add-id'));
      return;
    }
    const qty = event.target.closest('[data-qty-id]');
    if (qty) {
      event.preventDefault();
      changeQty(
        qty.getAttribute('data-qty-id'),
        Number(qty.getAttribute('data-qty-delta'))
      );
      return;
    }
    const remove = event.target.closest('[data-remove-id]');
    if (remove) {
      event.preventDefault();
      removeItem(remove.getAttribute('data-remove-id'));
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCart();
  });

  /* --------------------------- Product markup --------------------------- */

  function badgeClasses(tone) {
    return tone === 'orange'
      ? 'bg-dark-primary-container text-dark-on-primary-container'
      : 'bg-dark-secondary-container text-dark-on-secondary-container';
  }

  const COLOR_HEX = {
    black: '#14161B',
    'carbon black': '#1B1D22',
    obsidian: '#111318',
    white: '#E8E9ED',
    'shell white': '#EFEFF3',
    'platinum silver': '#C9CCD3',
    'silver grey': '#9EA1A8',
    titanium: '#8A8D94',
    ultramarine: '#3D5B9E',
    teal: '#2F7D7A',
    'midnight blue': '#1E2C4F',
    'signal orange': '#FF6B1A',
    graphite: '#3A3D42',
    silver: '#C9CCD3',
    'light green': '#9DB4A0',
    gold: '#C9A66B',
    'space brown': '#4A3F3A',
    'nebula silver': '#B9BCC2',
    'pastel lime': '#C8E6B0',
    'chromatic gray': '#8C8F94',
    'midnight black': '#16181C',
    'navy blue': '#243B5E',
    'clover green': '#3F7A55',
    'titanium silver': '#C4C6CA',
    'sleek black': '#1A1B1E',
    'sage green': '#7D9B86',
    'glacier blue': '#9FB6C9',
    'cosmic orange': '#D9783A',
    'deep blue': '#243E66',
    'rose gold': '#D9A79B',
    'satin gold': '#C8B08A',
    'pastel white': '#EDEDF0',
    pink: '#F2A9C4',
    'white / pink': '#F2C6DC',
    'matte black': '#1B1C1F',
  };

  function colorDot(name) {
    const hex = COLOR_HEX[String(name).toLowerCase()] || '#45474C';
    return `<span class="inline-block h-2.5 w-2.5 rounded-full border border-black/20" style="background:${hex}" title="${escapeHtml(
      name
    )}"></span>`;
  }

  function productCard(product) {
    const saving =
      product.oldPrice && product.oldPrice > product.price
        ? product.oldPrice - product.price
        : 0;
    const swatches =
      Array.isArray(product.colors) && product.colors.length
        ? `<div class="mt-3 flex items-center gap-1.5" aria-hidden="true">${product.colors
            .slice(0, 4)
            .map(colorDot)
            .join('')}${
            product.colors.length > 4
              ? `<span class="ml-0.5 font-mono text-mono-sm text-dark-on-surface-variant">+${
                  product.colors.length - 4
                }</span>`
              : ''
          }</div>`
        : '';

    return `
      <article class="nf-product-card group relative flex h-full flex-col overflow-hidden rounded-lg border border-dark-outline-variant bg-dark-surface-container">
        <div class="nf-img-frame-light relative aspect-square overflow-hidden">
          <a href="product.html?id=${encodeURIComponent(
            product.id
          )}" class="relative block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary">
            ${imgTag(
              product.image,
              product.name,
              'h-full w-full object-cover'
            )}
          </a>
          <span class="nf-chip pointer-events-none absolute left-3 top-3 ${badgeClasses(
            product.badgeTone
          )}">${escapeHtml(product.badge)}</span>
          <span class="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm border border-white/10 bg-dark-surface-container-lowest/80 px-2 py-1 font-mono text-mono-sm tabular-nums text-dark-secondary backdrop-blur">
            <span class="text-dark-primary" aria-hidden="true">★</span>${escapeHtml(
              product.rating
            )}
          </span>
          <span class="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1 items-center gap-1 rounded-full border border-white/10 bg-dark-surface-container-lowest/80 px-3 py-1.5 font-label text-label-sm text-dark-on-surface opacity-0 backdrop-blur transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">View details<span class="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_outward</span></span>
        </div>
        <div class="flex flex-1 flex-col p-gutter-md">
          <p class="mb-1 font-mono text-mono-sm uppercase tracking-[0.18em] text-dark-secondary">${
            product.curated ? 'FTIA SELECTS · ' : ''
          }${escapeHtml(categoryLabel(product.category))}</p>
          <a href="product.html?id=${encodeURIComponent(
            product.id
          )}" class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"><h3 class="font-title text-title-md text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">${escapeHtml(
      product.name
    )}</h3></a>
          <p class="mt-1 font-body text-body-md text-dark-on-surface-variant">${escapeHtml(
            product.spec
          )}</p>
          ${swatches}
          <div class="mt-auto flex items-end justify-between gap-gutter-sm border-t border-dark-outline-variant pt-gutter-md">
            <div>
              <div class="flex items-baseline gap-1.5">
                <span class="font-mono text-mono-md tabular-nums text-dark-on-surface">${money(
                  product.price
                )}</span>
                ${
                  product.oldPrice
                    ? `<span class="font-mono text-mono-sm tabular-nums text-dark-outline line-through">${money(
                        product.oldPrice
                      )}</span>`
                    : ''
                }
              </div>
              <p class="mt-1 font-mono text-mono-sm ${
                saving ? 'text-success' : 'text-dark-on-surface-variant'
              }">${
                saving
                  ? 'Save ' + money(saving)
                  : product.reviews.toLocaleString('en-US') + ' reviews'
              }</p>
            </div>
            <button type="button" data-add-id="${escapeHtml(
              product.id
            )}" class="inline-flex items-center gap-1.5 rounded bg-dark-primary-container px-3 py-2 font-label text-label-sm text-dark-on-primary-container transition-all duration-state-change hover:opacity-90 active:translate-y-px" aria-label="Add ${escapeHtml(
      product.name
    )} to cart"><span class="material-symbols-outlined text-title-md" aria-hidden="true">add_shopping_cart</span><span>Add</span></button>
          </div>
        </div>
      </article>`;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  window.NF = {
    products: PRODUCTS,
    categories: CATEGORIES,
    money,
    escapeHtml,
    productById,
    categoryLabel,
    imgTag,
    productCard,
    colorDot,
    getCart,
    cartCount,
    cartSubtotal,
    addToCart,
    addById,
    setQty,
    changeQty,
    removeItem,
    clearCart,
    renderCart,
    openCart,
    closeCart,
    toast,
    setText,
    mount,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
