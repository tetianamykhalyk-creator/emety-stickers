/* ============================================================
   main.js — eMETY Sticker Shop Interactive Logic
============================================================ */

// ============================================================
// DATA — Characters
// ============================================================
const CHARACTERS = [
  {
    id: 'sauron',
    name: 'Саурон',
    img: './assets/char-sauron.png',
    thumbImg: './assets/char-sauron.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `Саурон — це не його справжнє ім'я, а зневажливе прізвисько, яке йому дали ельфи, що означає «Огидний» або «Зламаний». Сам же він називав себе Тар-Майрон («Чудовий Володар») і люто ненавидів, коли вороги кликали його Сауроном.`,
    giftText: `Звісно, Саурон — абсолютне зло і головний рушій усіх неприємностей у світі Толкіна. Але його канонічний шолом і харизма настільки потужні, що навіть темна сторона виглядає дуже епічно. Якщо хочеш вразити фаната — бери не вагаючись, від цього образу всі будуть у захваті!`
  },
  {
    id: 'barlog',
    name: 'Барлог',
    img: './assets/char-barlog.png',
    thumbImg: './assets/char-barlog.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `Вогняний батіг Балрога — це не просто атрибут для залякування. Вогнева батожиноподібна зброя у лорі Толкіна уособлює його здатність підкоряти волю менших темних створінь та буквально заганяти орків і драконів у бій проти їхнього бажання.`,
    giftText: `Той самий вогняний гігант, через якого Ґандальф епічно гепнув палицею об міст і закричав легендарне «ТИ НЕ ПРОЙДЕШ!». Балрог один із найвпізнаваніших монстрів усього фентезі. Чудово підійде шанувальникам епічних битв та поціновувачам похмурих фентезі-монстрів.`
  },
  {
    id: 'nazgul',
    name: 'Назгул',
    img: './assets/char-nazgul.png',
    thumbImg: './assets/char-nazgul.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `Назгули не можуть просто так пересуватися без оболонки, вони невидимі навіть для самих себе. Чорні плащі та коні потрібні їм не для краси, а щоб надавати їхній безтілесній формі матеріальних обрисів у світі живих. Вони бояться сонця не через біль, а тому що сонячне світло послаблює їхній розум і волю.`,
    giftText: `Назгули — це легендарні темні вершники та найстрашніші слуги Саурона. Їхній культовий готичний шолом із темною порожнечею всередині один із найвпізнаваніших символів «Володаря Перснів». Це ідеальний вибір для шанувальників похмурої готики і таємничих, темних чаклунів.`
  },
  {
    id: 'woodland',
    name: 'Ельфи Лихолісся',
    img: './assets/char-woodland.png',
    thumbImg: './assets/char-woodland.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `На відміну від ельфів Рівенделлу чи Ліндону, більшість лісових ельфів Лихолісся ніколи не бачили моря й не прагнули відпливати до Безсмертних Земель (Валінору).`,
    giftText: `Шолом ельфів з темного Лихолісся, яке є домівкою Леголаса. Ці ельфи більш дикі, спритні та безжальні до ворогів. Вони ідеально стріляють із луків та безшумно пересуваються лісом. Чудово підійде фанатам Леголаса.`
  },
  {
    id: 'smaug',
    name: 'Смауг',
    img: './assets/char-smaug.png',
    thumbImg: './assets/char-smaug.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `Смауг був останнім із «Великих Драконів» Середзем'я, здатних вивергати полум'я такої сили, яке теоретично могло б розплавити Персні Влади (окрім Єдиного Персня). Після його загибелі в Есґароті доба вогнедишних крилатих велетнів у світі Толкіна остаточно завершилася.`,
    giftText: `Головний дракон Середзем'я, який віджав гору золота у гномів і дуже не любить, коли його турбують. Смауг — це уособлення величі, хитрості та золотої жадібності. Чудово підійде тим, хто обожнює драконів або історію «Гобіта».`
  },
  {
    id: 'imladris',
    name: 'Імладріс',
    img: './assets/char-imladris.png',
    thumbImg: './assets/char-imladris.png',
    price: 35,
    specs: '4*2 см / матова ламінація',
    fanText: `Воїни Імладріса — це спадкоємці давнього народу Нолдор, найкращих ковалів Середзем'я. Їхня броня виготовлялася за давніми технологіями з особливих сплавів: вона була втричі легшою за людську, але витримувала прямі удари важких оркських сокир. Також цей захист мав високий опір темній магії та отруйним моргульським клинкам.`,
    giftText: `Легендарна броня ельфів, які є найелегантнішими і найвправнішими воїнами Середзем'я. Підійде шанувальникам ельфійської естетики, витончених деталей та красивого фентезі.`
  }
];

// ============================================================
// STATE
// ============================================================
let cart = [];
let packQty = 1;
let charQty = 1;
let selectedCharIdx = 0;
let currentModal = -1; // -1 = closed
let deliveryMode = 'branch'; // 'branch' | 'courier'
let paymentMode = 'card';    // 'card' | 'gpay'
let deliveryFeeAdded = false;
const DELIVERY_FEE = 115;

// ============================================================
// HELPERS
// ============================================================
function formatPrice(n) { return n + ' грн'; }

function getCartTotal() {
  return cart.reduce((s, item) => s + item.price * item.qty, 0);
}

function updateCartCounter() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCounter');
  el.textContent = total > 0 ? total : '';
}

function generateCartItemId() {
  return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
}

// ============================================================
// QUANTITY SELECTORS
// ============================================================
function changeQty(which, delta) {
  if (which === 'pack') {
    packQty = Math.max(1, packQty + delta);
    document.getElementById('packQty').textContent = packQty;
  } else {
    charQty = Math.max(1, charQty + delta);
    document.getElementById('charQty').textContent = charQty;
  }
}

// ============================================================
// CART
// ============================================================
function addToCart(type, name, price, img, desc) {
  const qty = type === 'pack' ? packQty : 1;
  const existing = cart.find(i => i.name === name && i.type === type);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: generateCartItemId(), type, name, price, img, desc, qty });
  }
  updateCartCounter();
  flashAddedFeedback(type);
}

function addSelectedChar() {
  const ch = CHARACTERS[selectedCharIdx];
  const existing = cart.find(i => i.id_char === ch.id);
  if (existing) {
    existing.qty += charQty;
  } else {
    cart.push({
      id: generateCartItemId(),
      id_char: ch.id,
      type: 'single',
      name: ch.name,
      price: ch.price,
      img: ch.img,
      desc: ch.specs,
      qty: charQty
    });
  }
  updateCartCounter();
  charQty = 1;
  document.getElementById('charQty').textContent = 1;
  flashAddedFeedback('char');
}

function addCharFromGrid(idx, e) {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }
  const ch = CHARACTERS[idx];
  const existing = cart.find(i => i.id_char === ch.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: generateCartItemId(),
      id_char: ch.id,
      type: 'single',
      name: ch.name,
      price: ch.price,
      img: ch.img,
      desc: ch.specs,
      qty: 1
    });
  }
  updateCartCounter();
  openCartModal();
}

function flashAddedFeedback(which) {
  const btn = which === 'pack'
    ? document.querySelector('#packQtySelector').parentElement.querySelector('.btn-add-to-cart')
    : document.getElementById('charAddBtn');
  if (!btn) return;
  const orig = btn.textContent;
  btn.textContent = 'ДОДАНО ✓';
  btn.style.background = '#3a5a3a';
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
  }, 1200);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartCounter();
  renderCartStep();
}

function updateCartItemQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCartStep();
  updateCartCounter();
}

function clearCart() {
  cart = [];
  updateCartCounter();
}

// ============================================================
// CHARACTER SELECTION
// ============================================================
function selectCharacter(idx) {
  selectedCharIdx = idx;
  charQty = 1;
  document.getElementById('charQty').textContent = 1;

  const ch = CHARACTERS[idx];
  document.getElementById('detailCharLabel').textContent = ch.name;
  document.getElementById('detailCharImg').src = ch.img;
  document.getElementById('detailCharImg').alt = ch.name;
  document.getElementById('detailCharPrice').textContent = formatPrice(ch.price);
  document.getElementById('detailFanText').textContent = ch.fanText;
  document.getElementById('detailGiftText').textContent = ch.giftText;

  // Parse specs
  const parts = ch.specs.split('/').map(s => s.trim());
  document.getElementById('detailCharSpecs').innerHTML = parts
    .map((p, i) => `<span class="spec-green">${p}</span>${i < parts.length - 1 ? '<span class="spec-sep">/</span>' : ''}`)
    .join('');

  // Smooth scroll to detail
  document.getElementById('charDetailSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initCharDetail() {
  selectedCharIdx = 0;
  charQty = 1;
  const ch = CHARACTERS[0];
  document.getElementById('detailCharLabel').textContent = ch.name;
  document.getElementById('detailCharImg').src = ch.img;
  document.getElementById('detailCharImg').alt = ch.name;
  document.getElementById('detailCharPrice').textContent = formatPrice(ch.price);
  document.getElementById('detailFanText').textContent = ch.fanText;
  document.getElementById('detailGiftText').textContent = ch.giftText;

  const parts = ch.specs.split('/').map(s => s.trim());
  document.getElementById('detailCharSpecs').innerHTML = parts
    .map((p, i) => `<span class="spec-green">${p}</span>${i < parts.length - 1 ? '<span class="spec-sep">/</span>' : ''}`)
    .join('');

  document.querySelectorAll('.char-card').forEach(c => {
    c.classList.remove('active', 'char-card--active');
  });
}

function scrollToCatalog() {
  document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// ACCORDIONS
// ============================================================
function toggleAccordion(triggerBtn) {
  const item = triggerBtn.closest('.accordion-item');
  const isOpen = item.classList.contains('open');
  // Close siblings in same group
  const group = item.closest('.accordion-group');
  if (group) {
    group.querySelectorAll('.accordion-item.open').forEach(el => el.classList.remove('open'));
  }
  if (!isOpen) item.classList.add('open');
}

// ============================================================
// MODAL SYSTEM
// ============================================================
function openCartModal() {
  currentModal = 0;
  renderCartStep();
  showStep('stepCart');
  openModal();
}

function openModal() {
  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  currentModal = -1;
}

function closeModalOnBackdrop(e) {
  if (e.target === document.getElementById('modalBackdrop')) closeModal();
}

function showStep(stepId) {
  document.querySelectorAll('.modal-step').forEach(s => s.classList.add('hidden'));
  document.getElementById(stepId).classList.remove('hidden');
  document.getElementById('modalContainer').scrollTop = 0;
}

function updateStepBars(step) {
  document.querySelectorAll('.checkout-steps-bar').forEach(bar => {
    bar.querySelectorAll('.checkout-step-tab').forEach(tab => {
      const s = parseInt(tab.getAttribute('data-step'), 10);
      tab.classList.remove('active', 'done');
      if (s === step) {
        tab.classList.add('active');
      } else if (s < step) {
        tab.classList.add('done');
      }
    });
  });
}

function goToStep(step) {
  // Validation per step
  if (step === 2) {
    if (!validatePersonal()) return;
  }
  if (step === 3) {
    if (!validateDelivery()) return;
  }

  currentModal = step;
  const steps = ['stepCart', 'stepPersonal', 'stepDelivery', 'stepPayment', 'stepConfirmed'];
  showStep(steps[step]);

  // Render receipts and update step bars
  if (step >= 1 && step <= 3) {
    updateStepBars(step);
    const colId = ['receiptStep1', 'receiptStep2', 'receiptStep3'][step - 1];
    renderReceipt(colId);
  }
}

// ============================================================
// CART STEP RENDER
// ============================================================
function renderCartStep() {
  const empty = document.getElementById('cartEmpty');
  const wrap = document.getElementById('cartItemsWrap');
  const list = document.getElementById('cartItemsList');

  if (cart.length === 0) {
    empty.style.display = 'flex';
    wrap.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  wrap.style.display = 'flex';

  list.innerHTML = cart.map(item => `
    <div class="cart-item-card">
      <div class="cart-item-thumb-col">
        <div class="cart-item-type">${item.type === 'pack' ? 'серія<br>персонажів' : 'одиничний'}</div>
        <div class="cart-item-thumb">
          <img src="${item.img}" alt="${item.name}">
        </div>
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name-block">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-desc"><span class="spec-green">${item.desc}</span></div>
        </div>
        <div class="cart-item-price-row">
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateCartItemQty('${item.id}', -1)">−</button>
            <div class="qty-display"><span>${item.qty}</span></div>
            <button class="qty-btn" onclick="updateCartItemQty('${item.id}', 1)">+</button>
          </div>
          <div class="cart-item-actions">
            <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
            <button class="btn-trash" onclick="removeFromCart('${item.id}')">
              <img src="./assets/trash-icon.svg" alt="видалити">
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = formatPrice(getCartTotal());
}

// ============================================================
// RECEIPT RENDER
// ============================================================
function renderReceipt(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const total = getCartTotal();
  const deliveryLine = deliveryFeeAdded
    ? `<div class="receipt-subtotal-row"><span>Доставка</span><span>${formatPrice(DELIVERY_FEE)}</span></div>`
    : '';
  const grandTotal = deliveryFeeAdded ? total + DELIVERY_FEE : total;

  container.innerHTML = `
    <div class="receipt-widget">
      <div class="receipt-heading">Ваш чек</div>
      <div class="receipt-items">
        <div class="receipt-items-list">
          ${cart.map(item => `
            <div class="receipt-item">
              <div class="receipt-item-left">
                <div class="receipt-item-thumb">
                  <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="receipt-item-name-block">
                  <div class="receipt-item-name">${item.name}</div>
                  <div class="receipt-item-qty">${item.qty} шт.</div>
                </div>
              </div>
              <div class="receipt-item-price">${formatPrice(item.price * item.qty)}</div>
            </div>
          `).join('')}
        </div>
        <hr class="receipt-divider">
        <div class="receipt-totals">
          <div class="receipt-subtotal-row">
            <span>${cart.reduce((s, i) => s + i.qty, 0)} ${pluralTovar(cart.reduce((s, i) => s + i.qty, 0))} на суму</span>
            <span>${formatPrice(total)}</span>
          </div>
          ${deliveryLine}
          <div class="receipt-total-row">
            <span>Разом:</span>
            <span id="receiptGrandTotal_${containerId}">${formatPrice(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function pluralTovar(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'товар';
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'товари';
  return 'товарів';
}

// ============================================================
// DELIVERY TOGGLE
// ============================================================
function switchDelivery(mode) {
  deliveryMode = mode;
  document.getElementById('radioIconBranch').classList.toggle('selected', mode === 'branch');
  document.getElementById('radioIconCourier').classList.toggle('selected', mode === 'courier');
  
  const branchEl = document.getElementById('branchFields');
  const courierEl = document.getElementById('courierFields');
  if (branchEl) {
    if (mode === 'branch') {
      branchEl.classList.remove('hidden');
      branchEl.style.display = 'flex';
    } else {
      branchEl.classList.add('hidden');
      branchEl.style.display = 'none';
    }
  }
  if (courierEl) {
    if (mode === 'courier') {
      courierEl.classList.remove('hidden');
      courierEl.style.display = 'flex';
    } else {
      courierEl.classList.add('hidden');
      courierEl.style.display = 'none';
    }
  }
}

// ============================================================
// PAYMENT TOGGLE
// ============================================================
function switchPayment(mode) {
  paymentMode = mode;
  document.getElementById('radioIconCard').classList.toggle('selected', mode === 'card');
  document.getElementById('radioIconGPay').classList.toggle('selected', mode === 'gpay');
  const cardEl = document.getElementById('cardFields');
  if (cardEl) {
    if (mode === 'card') {
      cardEl.classList.remove('hidden');
      cardEl.style.display = 'flex';
    } else {
      cardEl.classList.add('hidden');
      cardEl.style.display = 'none';
    }
  }
}

// ============================================================
// DELIVERY FEE TOGGLE
// ============================================================
function toggleDeliveryFee() {
  deliveryFeeAdded = document.getElementById('payDelivery').checked;
  renderReceipt('receiptStep3');
}

// ============================================================
// VALIDATION
// ============================================================
function validatePersonal() {
  const fields = [
    { id: 'inp_phone', label: 'номер телефону' },
    { id: 'inp_name', label: "ім'я" }
  ];
  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });
  return valid;
}

function validateDelivery() {
  let valid = true;
  if (deliveryMode === 'branch') {
    ['inp_city', 'inp_branch'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.value.trim()) { el.classList.add('error'); valid = false; }
      else if (el) el.classList.remove('error');
    });
  } else {
    ['inp_city2', 'inp_street', 'inp_house'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.value.trim()) { el.classList.add('error'); valid = false; }
      else if (el) el.classList.remove('error');
    });
  }
  return valid;
}

// ============================================================
// ORDER CONFIRM
// ============================================================
function confirmOrder() {
  const orderNum = Math.floor(1000 + Math.random() * 9000);
  const orderEl = document.getElementById('orderNumber');
  if (orderEl) orderEl.textContent = orderNum;
  showStep('stepConfirmed');
}

// ============================================================
// KEYBOARD ESCAPE
// ============================================================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// HIDE SPLINE LOGO & CRISP 3D QUALITY / ZOOM SETUP
// ============================================================
function hideSplineLogo() {
  const viewer = document.querySelector('spline-viewer');
  if (!viewer) return;
  const inject = () => {
    if (viewer.shadowRoot && !viewer.shadowRoot.querySelector('#hide-spline-logo-style')) {
      const s = document.createElement('style');
      s.id = 'hide-spline-logo-style';
      s.textContent = `
        #logo { display: none !important; }
        :host, #container, canvas {
          touch-action: none !important;
          pointer-events: auto !important;
        }
      `;
      viewer.shadowRoot.appendChild(s);
    }
  };
  inject();
  viewer.addEventListener('load', inject);
  const interval = setInterval(() => {
    if (viewer.shadowRoot && viewer.shadowRoot.querySelector('#hide-spline-logo-style')) {
      clearInterval(interval);
    } else {
      inject();
    }
  }, 200);
  setTimeout(() => clearInterval(interval), 6000);
}

function setupSplineQuality() {
  const viewer = document.querySelector('spline-viewer');
  if (!viewer) return;

  const configureSpline = () => {
    try {
      const app = viewer._app || viewer._spline || viewer.spline;
      if (app) {
        // Crisp Retina rendering — match drawing buffer to physical pixels
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        if (app.renderer && typeof app.renderer.setPixelRatio === 'function') {
          app.renderer.setPixelRatio(ratio);
        }
        // Zoom to 1.4× via scene API (no CSS scale — avoids canvas blur)
        if (typeof app.setZoom === 'function') {
          app.setZoom(1.4);
        } else if (app.camera) {
          if (app.camera.zoom !== undefined) {
            app.camera.zoom = 1.4;
            if (typeof app.camera.updateProjectionMatrix === 'function') {
              app.camera.updateProjectionMatrix();
            }
          }
        }
        // Sync canvas drawing buffer to clientSize × ratio for sharpness
        if (app.renderer && app.renderer.domElement) {
          const c = app.renderer.domElement;
          const w = Math.floor(c.clientWidth * ratio);
          const h = Math.floor(c.clientHeight * ratio);
          if (c.width !== w || c.height !== h) {
            app.renderer.setSize(c.clientWidth, c.clientHeight, false);
          }
        }
      }
      // Ensure no CSS scale and active touch rotation on the shadow-root canvas
      if (viewer.shadowRoot) {
        const canvas = viewer.shadowRoot.querySelector('canvas');
        if (canvas) {
          canvas.style.transform = 'none';
          canvas.style.touchAction = 'none';
          canvas.style.pointerEvents = 'auto';
          if (!canvas.dataset.touchConfigured) {
            canvas.dataset.touchConfigured = '1';
            // Prevent vertical page scroll from hijacking single-finger 3D drag
            canvas.addEventListener('touchmove', (e) => {
              if (e.touches && e.touches.length === 1) {
                e.preventDefault();
              }
            }, { passive: false });
          }
        }
      }
    } catch (e) {
      console.warn('Spline zoom setup:', e);
    }
  };

  configureSpline();
  viewer.addEventListener('load', configureSpline);
  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    const app = viewer._app || viewer._spline || viewer.spline;
    if (app || tries > 25) {
      clearInterval(poll);
      if (app) configureSpline();
    }
  }, 200);
}

// ============================================================
// INPUT FORMATTING & INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Card number formatting
  const cardInput = document.getElementById('inp_card');
  if (cardInput) {
    cardInput.addEventListener('input', function() {
      let v = this.value.replace(/\D/g,'').substring(0,16);
      this.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
  }

  // Clear error on input focus
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', () => input.classList.remove('error'));
  });

  // Initialize char detail with first character (all cards inactive)
  initCharDetail();

  // Hide Spline logo & configure crisp 3D rendering
  hideSplineLogo();
  setupSplineQuality();

  // Scroll margins
  document.getElementById('charDetailSection').style.scrollMarginTop = '90px';
  document.getElementById('catalogSection').style.scrollMarginTop = '90px';
  document.getElementById('singlesSection').style.scrollMarginTop = '90px';
});
