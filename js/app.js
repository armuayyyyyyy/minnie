/**
 * 甜蜜日記 Sweet Diary — Pure JavaScript SPA Storefront
 * Pure ES6 JavaScript (no TypeScript), compatible with GitHub Pages static deployment.
 */

const STORAGE_CART_KEY = "sweet_diary_cart_v1";
const STORAGE_ORDERS_KEY = "sweet_diary_orders_v1";
const STORAGE_REVIEWS_KEY = "sweet_diary_reviews_v1";
const FREE_SHIPPING_THRESHOLD = 2500;
const DELIVERY_FEE = 180;

const SEED_REVIEWS = [
  {
    id: "rev-1",
    author: "林語晨",
    product: "粉櫻荔枝玫瑰花邊蛋糕",
    occasion: "anniversary",
    occasionLabel: "週年與婚禮",
    rating: 5,
    date: "2026.12",
    channel: "大安工坊門市自取",
    comment:
      "為了三週年紀念日預訂了 6 吋粉櫻荔枝玫瑰，實品奶油色調比照片更溫柔！荔枝凍搭配微酸覆盆子完全不甜膩，平常不愛吃鮮奶油的男友也把整塊吃光。"
  },
  {
    id: "rev-2",
    author: "陳柏翰",
    product: "伯爵無花果茶韻戚風",
    occasion: "birthday",
    occasionLabel: "生日慶生",
    rating: 5,
    date: "2026.11",
    channel: "雙北低溫專車配送",
    comment:
      "買給媽媽慶生的伯爵無花果口味，一打開盒子就聞到淡雅佛手柑茶香。減糖配方讓長輩吃起來毫無負擔，低溫專車準時送達、抹面依然完美無缺。"
  },
  {
    id: "rev-3",
    author: "張舒涵",
    product: "客製化專屬手作蛋糕",
    occasion: "custom",
    occasionLabel: "客製化訂製",
    rating: 5,
    date: "2026.11",
    channel: "大安工坊門市自取",
    comment:
      "用線上客製選了 6 吋乾燥淺粉搭配海鹽焦糖布丁內餡，還請師傅寫上韓文生日祝福。預覽圖跟實品幾乎一模一樣，朋友一看到蛋糕就驚呼拍了十幾張照片！"
  },
  {
    id: "rev-4",
    author: "吳宜蓁",
    product: "初雪草莓洋甘菊鮮奶油蛋糕",
    occasion: "birthday",
    occasionLabel: "生日慶生",
    rating: 5,
    date: "2026.10",
    channel: "大安工坊門市自取",
    comment:
      "中澤鮮奶油的質地像雲朵一樣輕盈，大湖草莓顆顆飽滿多汁。店家附贈的韓系細長蠟燭與手寫小卡很有儀式感，已經是今年第二次回購甜蜜日記了。"
  },
  {
    id: "rev-5",
    author: "黃建銘",
    product: "花語雙層壓花慶典蛋糕",
    occasion: "anniversary",
    occasionLabel: "週年與婚禮",
    rating: 5,
    date: "2026.10",
    channel: "雙北低溫專車配送",
    comment:
      "家宴小型訂婚派對訂了 6+4 吋雙層壓花蛋糕，食用花瓣的配色非常高雅，現場賓客都一直問是哪一家甜點店，切分給 12 個人份量剛剛好。"
  },
  {
    id: "rev-6",
    author: "周品妍",
    product: "靜岡抹茶開心果雙重奏",
    occasion: "custom",
    occasionLabel: "客製化訂製",
    rating: 5,
    date: "2026.09",
    channel: "大安工坊門市自取",
    comment:
      "身為抹茶控原本很怕太甜，但這款把宇治抹茶微苦回甘和西西里開心果的堅果香氣融合得極好，上層的香烤碎開心果增添很多口感層次。"
  }
];

const PRODUCTS = [
  {
    id: "strawberry-cloud",
    name: "初雪草莓洋甘菊鮮奶油蛋糕",
    category: "classic",
    categoryLabel: "經典鮮奶油",
    flavor: "馬達加斯加香草戚風 · 大湖草莓 · 日本中澤鮮奶油",
    image: "./images/cake-strawberry-cloud.jpg",
    alt: "初雪草莓洋甘菊鮮奶油蛋糕，奶油白抹面搭配新鮮草莓與洋甘菊",
    description:
      "以輕盈雪白香緹鮮奶油包覆蓬鬆香草戚風，底座細緻擠上珍珠奶油圓點，頂層鋪滿嚴選新鮮大湖草莓與可食用洋甘菊花朵，呈現韓系初戀般的純淨甜美。",
    sizes: [
      { label: "6吋（4–6人）", price: 1280 },
      { label: "8吋（8–10人）", price: 1780 }
    ]
  },
  {
    id: "earl-grey-fig",
    name: "伯爵無花果茶韻戚風",
    category: "tea",
    categoryLabel: "茶韻與堅果",
    flavor: "英國皇家伯爵紅茶 · 新鮮紫紅無花果 · 百里香奶霜",
    image: "./images/cake-earl-grey-fig.jpg",
    alt: "伯爵無花果茶韻戚風蛋糕，米白茶葉奶霜搭配新鮮對切無花果",
    description:
      "將研磨伯爵紅茶葉融入濕潤戚風蛋糕體與特調茶香奶霜，外層保留天然茶點肌理，頂部點綴新鮮剖半紫無花果與翠綠百里香，散發成熟沉穩的佛手柑清香。",
    sizes: [
      { label: "6吋（4–6人）", price: 1350 },
      { label: "8吋（8–10人）", price: 1850 }
    ]
  },
  {
    id: "blush-rose-lychee",
    name: "粉櫻荔枝玫瑰花邊蛋糕",
    category: "floral",
    categoryLabel: "浪漫花語",
    flavor: "荔枝玫瑰覆盆子庫利 · 有機乾燥玫瑰 · 淺粉奶油霜",
    image: "./images/cake-blush-rose-lychee.jpg",
    alt: "粉櫻荔枝玫瑰花邊蛋糕，韓系復古淺粉色蕾絲擠花與新鮮覆盆子",
    description:
      "柔和乾燥淺粉色奶油搭配韓系復古垂墜花邊擠花，撒上可食用粉紅玫瑰花苞與新鮮紅覆盆子。切開後是清甜多汁的玉荷包荔枝凍與覆盆子夾心，浪漫且毫不膩口。",
    sizes: [
      { label: "4吋便當（1–2人）", price: 880 },
      { label: "6吋（4–6人）", price: 1420 },
      { label: "8吋（8–10人）", price: 1960 }
    ]
  },
  {
    id: "pistachio-matcha",
    name: "靜岡抹茶開心果雙重奏",
    category: "tea",
    categoryLabel: "茶韻與堅果",
    flavor: "京都宇治抹茶 · 西西里開心果醬 · 馬斯卡彭乳酪",
    image: "./images/cake-pistachio-matcha.jpg",
    alt: "靜岡抹茶開心果雙重奏蛋糕，鼠尾草綠層次切面搭配香烤開心果碎",
    description:
      "柔和鼠尾草綠的鏡面與慕斯質地，層層疊入宇治抹茶戚風、香濃西西里開心果奶餡與義式馬斯卡彭乳酪。頂部鋪滿手炒碎開心果與白巧克力捲，堅果與茶香完美平衡。",
    sizes: [
      { label: "6吋（4–6人）", price: 1480 },
      { label: "8吋（8–10人）", price: 2050 }
    ]
  },
  {
    id: "lemon-chamomile",
    name: "蜜柚檸檬洋甘菊優格蛋糕",
    category: "classic",
    categoryLabel: "經典鮮奶油",
    flavor: "屏東黃檸檬凝乳 · 韓國蜂蜜柚子 · 希臘優格香緹",
    image: "./images/cake-lemon-chamomile.jpg",
    alt: "蜜柚檸檬洋甘菊優格蛋糕，奶油抹刀紋理搭配糖漬檸檬片與洋甘菊",
    description:
      "手工抹刀刻畫出溫潤象牙奶油肌理，頂層綻放清透蜜漬黃檸檬片與清新洋甘菊。內餡採用酸甜檸檬凝乳與希臘優格鮮奶油，清爽解膩，深受午後茶時光喜愛。",
    sizes: [
      { label: "4吋便當（1–2人）", price: 820 },
      { label: "6吋（4–6人）", price: 1180 },
      { label: "8吋（8–10人）", price: 1680 }
    ]
  },
  {
    id: "pressed-flower-tier",
    name: "花語雙層壓花慶典蛋糕",
    category: "floral",
    categoryLabel: "浪漫花語",
    flavor: "雙層香草莓果戚風 · 手工食用壓花 · 輕盈鮮奶油",
    image: "./images/hero-sweet-diary.jpg",
    alt: "花語雙層壓花慶典蛋糕，雙層奶油白蛋糕貼附可食用壓花與草莓",
    description:
      "將天然有機可食用三色堇、洋甘菊與香草葉細心貼附於雙層奶油白蛋糕體上，猶如春日花園中的微型畫作。專為週年紀念、小型婚禮與重要生日派對訂製。",
    sizes: [
      { label: "6吋＋4吋雙層（10–14人）", price: 2680 },
      { label: "8吋＋6吋雙層（18–22人）", price: 3580 }
    ]
  }
];

const state = {
  activeCategory: "all",
  searchQuery: "",
  activeReviewFilter: "all",
  selectedReviewRating: 5,
  cart: loadFromStorage(STORAGE_CART_KEY, []),
  orders: loadFromStorage(STORAGE_ORDERS_KEY, []),
  userReviews: loadFromStorage(STORAGE_REVIEWS_KEY, []),
  modalProduct: null,
  modalSizeIdx: 0,
  modalQty: 1,
  deliveryMethod: "pickup",
  customizer: {
    size: "6吋",
    sizeLabel: "6吋 經典分享（4–6人）",
    sizePrice: 1280,
    sponge: "原味香草戚風",
    spongePrice: 0,
    filling: "新鮮草莓奶霜",
    fillingPrice: 0,
    colorName: "奶油白",
    colorHex: "#FAF5EC",
    colorAccent: "#E8DCCB",
    message: "Happy Birthday"
  }
};

/* =========================================================
   Utilities
   ========================================================= */
function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted environments
  }
}

function formatNT(amount) {
  return `NT$ ${Number(amount).toLocaleString("zh-TW")}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function showToast(message) {
  const toast = document.getElementById("toast-notification");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timerId);
  showToast.timerId = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function getMinPickupDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* =========================================================
   Catalog Rendering & Filtering
   ========================================================= */
function renderCatalog() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("catalog-empty");
  if (!grid || !emptyState) return;

  const query = state.searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((item) => {
    const matchCategory =
      state.activeCategory === "all" || item.category === state.activeCategory;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.flavor.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = filtered
    .map((product) => {
      const basePrice = product.sizes[0].price;
      const sizeCountText = product.sizes.map((s) => s.label.split("（")[0]).join(" / ");
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media" data-open-product="${product.id}" role="button" tabindex="0" aria-label="查看 ${escapeHtml(product.name)} 介紹">
            <img
              src="${product.image}"
              alt="${escapeHtml(product.alt)}"
              referrerpolicy="no-referrer"
              loading="lazy"
            />
          </div>
          <div class="product-body">
            <div class="product-meta-line">
              <span>${escapeHtml(product.categoryLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(sizeCountText)}</span>
            </div>
            <h3 class="product-title" data-open-product="${product.id}">${escapeHtml(product.name)}</h3>
            <p class="product-desc">${escapeHtml(product.description)}</p>
            <div class="product-card-footer">
              <div class="product-price tabular-nums">
                ${formatNT(basePrice)} <span class="product-price-unit">起</span>
              </div>
              <div class="card-actions">
                <button type="button" class="btn-card" data-open-product="${product.id}">規格介紹</button>
                <button type="button" class="btn-card btn-card-add" data-quick-add="${product.id}">加入購物袋</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* =========================================================
   Product Detail Modal
   ========================================================= */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProduct = product;
  state.modalSizeIdx = 0;
  state.modalQty = 1;

  document.getElementById("modal-product-img").src = product.image;
  document.getElementById("modal-product-img").alt = product.alt;
  document.getElementById("modal-product-category").textContent = product.categoryLabel;
  document.getElementById("modal-product-title").textContent = product.name;
  document.getElementById("modal-product-desc").textContent = product.description;
  document.getElementById("modal-product-flavor").textContent = product.flavor;
  document.getElementById("modal-card-note").value = "";
  document.getElementById("modal-qty-val").textContent = "1";

  renderModalSizes();
  document.getElementById("product-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function renderModalSizes() {
  const product = state.modalProduct;
  if (!product) return;
  const container = document.getElementById("modal-size-selector");
  const selected = product.sizes[state.modalSizeIdx];

  document.getElementById("modal-product-price").textContent = formatNT(selected.price);
  container.innerHTML = product.sizes
    .map(
      (size, idx) => `
      <button
        type="button"
        class="size-btn ${idx === state.modalSizeIdx ? "active" : ""}"
        data-size-idx="${idx}"
      >
        ${escapeHtml(size.label)} · ${formatNT(size.price)}
      </button>
    `
    )
    .join("");
}

function closeProductModal() {
  document.getElementById("product-modal").hidden = true;
  document.body.style.overflow = "";
  state.modalProduct = null;
}

/* =========================================================
   Bespoke Cake Customizer
   ========================================================= */
function updateCustomizerPreview() {
  const c = state.customizer;
  const total = c.sizePrice + c.spongePrice + c.fillingPrice;

  const scale = c.size === "4吋便當" ? 0.85 : c.size === "8吋" ? 1.12 : 1;
  const svgWrap = document.getElementById("custom-cake-svg-wrap");
  if (svgWrap) {
    svgWrap.innerHTML = `
      <svg viewBox="0 0 240 190" width="240" height="190" role="img" aria-label="客製化蛋糕即時預覽">
        <g transform="translate(120, 108) scale(${scale}) translate(-120, -108)">
          <!-- Ceramic Stand -->
          <ellipse cx="120" cy="154" rx="84" ry="13" fill="#EAE2D6" stroke="#D5C8B7" stroke-width="1.5"/>
          <path d="M104 156 L98 176 L142 176 L136 156 Z" fill="#E3D9CA" stroke="#D5C8B7" stroke-width="1.2"/>
          <ellipse cx="120" cy="176" rx="34" ry="6" fill="#DDD1C0"/>

          <!-- Cake Body -->
          <path d="M62 84 L62 146 Q120 158 178 146 L178 84 Z" fill="${c.colorHex}" stroke="${c.colorAccent}" stroke-width="1.5"/>
          <!-- Top Surface -->
          <ellipse cx="120" cy="84" rx="58" ry="14" fill="${c.colorHex}" stroke="${c.colorAccent}" stroke-width="1.5"/>

          <!-- Delicate Korean Ribbon Piping -->
          <path d="M63 102 Q81 114 99 102 Q119 114 139 102 Q159 114 177 102" fill="none" stroke="${c.colorAccent}" stroke-width="2" stroke-linecap="round"/>

          <!-- Pearl Border -->
          <circle cx="72" cy="145" r="4" fill="${c.colorAccent}"/>
          <circle cx="84" cy="148" r="4" fill="${c.colorAccent}"/>
          <circle cx="96" cy="150" r="4" fill="${c.colorAccent}"/>
          <circle cx="108" cy="151" r="4" fill="${c.colorAccent}"/>
          <circle cx="120" cy="151" r="4" fill="${c.colorAccent}"/>
          <circle cx="132" cy="151" r="4" fill="${c.colorAccent}"/>
          <circle cx="144" cy="150" r="4" fill="${c.colorAccent}"/>
          <circle cx="156" cy="148" r="4" fill="${c.colorAccent}"/>
          <circle cx="168" cy="145" r="4" fill="${c.colorAccent}"/>

          <!-- Top Garnish Berries & Chamomile -->
          <circle cx="95" cy="80" r="6.5" fill="#C95965"/>
          <circle cx="110" cy="76" r="7" fill="#D46672"/>
          <circle cx="144" cy="81" r="6" fill="#C95965"/>
          <circle cx="128" cy="82" r="4.5" fill="#FFFDF9" stroke="#E5D8C5" stroke-width="1"/>
          <circle cx="128" cy="82" r="1.8" fill="#E6B85C"/>
        </g>
      </svg>
    `;
  }

  document.getElementById("preview-message-text").textContent =
    c.message.trim() || "甜蜜日記 Sweet Diary";
  document.getElementById("summary-size-label").textContent = c.sizeLabel;
  document.getElementById("summary-sponge-label").textContent = c.sponge;
  document.getElementById("summary-filling-label").textContent = c.filling;
  document.getElementById("summary-color-label").textContent = c.colorName;
  document.getElementById("custom-total-price").textContent = formatNT(total);
}

/* =========================================================
   Cart Logic & Slide-Over Drawer
   ========================================================= */
function addToCart(item) {
  const existing = state.cart.find(
    (entry) =>
      entry.key === item.key
  );
  if (existing) {
    existing.qty += item.qty;
  } else {
    state.cart.push(item);
  }
  saveToStorage(STORAGE_CART_KEY, state.cart);
  updateCartUI();
  showToast(`已將「${item.name}」加入購物袋`);
}

function updateCartQty(index, delta) {
  const target = state.cart[index];
  if (!target) return;
  target.qty += delta;
  if (target.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveToStorage(STORAGE_CART_KEY, state.cart);
  updateCartUI();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveToStorage(STORAGE_CART_KEY, state.cart);
  updateCartUI();
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = getCartSubtotal();

  document.getElementById("header-cart-count").textContent = String(totalCount);
  document.getElementById("cart-subtotal").textContent = formatNT(subtotal);

  const shippingHint = document.getElementById("drawer-shipping-hint");
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingHint.textContent = "已達 NT$ 2,500 免運門檻（門市自取或低溫宅配皆免運）";
  } else if (subtotal > 0) {
    const diff = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingHint.textContent = `門市自取免運 · 宅配再滿 ${formatNT(diff)} 享免運`;
  } else {
    shippingHint.textContent = "門市自取免運 · 宅配滿 NT$ 2,500 免運費";
  }

  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-drawer-footer");
  if (!container || !footer) return;

  if (state.cart.length === 0) {
    footer.hidden = true;
    container.innerHTML = `
      <div class="cart-empty">
        <p>您的購物袋目前還是空的。</p>
        <p>挑選一顆喜歡的韓系手作蛋糕，開始今天的甜蜜日記吧。</p>
      </div>
    `;
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" referrerpolicy="no-referrer" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h3 class="cart-item-title">${escapeHtml(item.name)}</h3>
            <button type="button" class="cart-remove-btn" data-remove-idx="${idx}">刪除</button>
          </div>
          <div class="cart-item-meta">${escapeHtml(item.meta)}</div>
          ${item.note ? `<div class="cart-item-meta">祝福字句：${escapeHtml(item.note)}</div>` : ""}
          <div class="cart-item-bottom">
            <div class="mini-stepper">
              <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="減少數量">−</button>
              <span class="tabular-nums">${item.qty}</span>
              <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="增加數量">+</button>
            </div>
            <span class="cart-item-price tabular-nums">${formatNT(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  updateCartUI();
  document.getElementById("cart-drawer-backdrop").hidden = false;
  document.getElementById("cart-drawer").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  document.getElementById("cart-drawer-backdrop").hidden = true;
  document.getElementById("cart-drawer").hidden = true;
  document.body.style.overflow = "";
}

/* =========================================================
   Online Checkout & Order Confirmation
   ========================================================= */
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("購物袋內尚無商品，請先挑選蛋糕");
    return;
  }
  closeCartDrawer();

  const dateInput = document.getElementById("pickup-date");
  const minDate = getMinPickupDate();
  dateInput.min = minDate;
  if (!dateInput.value || dateInput.value < minDate) {
    dateInput.value = minDate;
  }

  document.getElementById("checkout-form-view").hidden = false;
  document.getElementById("order-confirmation-view").hidden = true;

  renderCheckoutSummary();
  document.getElementById("checkout-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").hidden = true;
  document.body.style.overflow = "";
}

function renderCheckoutSummary() {
  const subtotal = getCartSubtotal();
  const isDelivery = state.deliveryMethod === "delivery";
  const shipping = isDelivery && subtotal < FREE_SHIPPING_THRESHOLD ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + shipping;

  document.getElementById("delivery-address-group").hidden = !isDelivery;
  document.getElementById("customer-address").required = isDelivery;

  document.getElementById("checkout-items-list").innerHTML = state.cart
    .map(
      (item) => `
      <div class="checkout-item-row">
        <div>
          <strong>${escapeHtml(item.name)}</strong> × ${item.qty}
          <div class="cart-item-meta">${escapeHtml(item.meta)}</div>
        </div>
        <span class="tabular-nums">${formatNT(item.price * item.qty)}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("checkout-subtotal").textContent = formatNT(subtotal);
  document.getElementById("checkout-shipping").textContent =
    shipping === 0 ? "免運費 (NT$ 0)" : formatNT(shipping);
  document.getElementById("checkout-grand-total").textContent = formatNT(grandTotal);
}

function renderOrderHistory() {
  const list = document.getElementById("order-history-list");
  if (!list) return;

  if (state.orders.length === 0) {
    list.innerHTML = `<p class="history-empty">尚未有完成的訂單紀錄。完成模擬結帳後，您的訂單憑證將保存於此。</p>`;
    return;
  }

  list.innerHTML = state.orders
    .slice(0, 3)
    .map(
      (order) => `
      <div class="history-record">
        <div class="history-record-top">
          <span class="tabular-nums">${escapeHtml(order.orderId)}</span>
          <span class="tabular-nums">${formatNT(order.total)}</span>
        </div>
        <div class="history-record-meta">
          ${escapeHtml(order.deliveryLabel)} · ${escapeHtml(order.pickupDate)} ${escapeHtml(order.pickupTime)} · ${escapeHtml(order.paymentMethod)}
        </div>
      </div>
    `
    )
    .join("");
}

/* =========================================================
   Customer Reviews & Diary Sharing
   ========================================================= */
function renderStarsMarkup(rating) {
  const starSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  return starSvg.repeat(Math.max(1, Math.min(5, rating)));
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  const countEl = document.getElementById("reviews-total-count");
  if (!grid) return;

  const allReviews = [...state.userReviews, ...SEED_REVIEWS];
  if (countEl) {
    countEl.textContent = String(328 + state.userReviews.length);
  }

  const filtered = allReviews.filter(
    (rev) => state.activeReviewFilter === "all" || rev.occasion === state.activeReviewFilter
  );

  grid.innerHTML = filtered
    .map(
      (rev) => `
      <article class="review-card">
        <div>
          <div class="review-card-top">
            <div class="review-stars" aria-label="評分 ${rev.rating} 顆星">
              ${renderStarsMarkup(rev.rating)}
              <span class="review-score-num tabular-nums">${Number(rev.rating).toFixed(1)}</span>
            </div>
            <span class="review-date tabular-nums">${escapeHtml(rev.date)}</span>
          </div>
          <p class="review-item-meta">${escapeHtml(rev.product)} · ${escapeHtml(rev.occasionLabel)}</p>
        </div>
        <p class="review-quote">「${escapeHtml(rev.comment)}」</p>
        <div class="review-author-row">
          <span class="review-author-name">${escapeHtml(rev.author)}</span>
          <span class="review-author-channel">${escapeHtml(rev.channel)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

/* =========================================================
   Navigation & Scroll Reveal
   ========================================================= */
function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal-item");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach((el) => observer.observe(el));
}

function updateActiveNavLink(sectionId) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === sectionId);
  });
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("[data-section]");
  if (!("IntersectionObserver" in window)) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateActiveNavLink(entry.target.dataset.section);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => spy.observe(sec));
}

/* =========================================================
   Event Bindings
   ========================================================= */
function bindEvents() {
  // Mobile menu toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobilePanel = document.getElementById("mobile-nav-panel");
  mobileBtn?.addEventListener("click", () => {
    const isHidden = mobilePanel.hidden;
    mobilePanel.hidden = !isHidden;
    mobileBtn.setAttribute("aria-expanded", String(isHidden));
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobilePanel.hidden = true;
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Category filters
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.activeCategory = tab.dataset.category || "all";
      renderCatalog();
    });
  });

  // Catalog search & reset
  document.getElementById("catalog-search")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("reset-catalog-btn")?.addEventListener("click", () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    document.getElementById("catalog-search").value = "";
    document.querySelectorAll(".filter-tab").forEach((t) => {
      const isAll = t.dataset.category === "all";
      t.classList.toggle("active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    renderCatalog();
  });

  // Product grid delegation (Open modal & Quick Add)
  document.getElementById("product-grid")?.addEventListener("click", (e) => {
    const openTarget = e.target.closest("[data-open-product]");
    if (openTarget) {
      openProductModal(openTarget.dataset.openProduct);
      return;
    }

    const addTarget = e.target.closest("[data-quick-add]");
    if (addTarget) {
      const product = PRODUCTS.find((p) => p.id === addTarget.dataset.quickAdd);
      if (!product) return;
      const defaultSize = product.sizes[0];
      addToCart({
        key: `${product.id}::${defaultSize.label}::`,
        id: product.id,
        name: product.name,
        image: product.image,
        meta: defaultSize.label,
        note: "",
        price: defaultSize.price,
        qty: 1
      });
    }
  });

  document.getElementById("product-grid")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const openTarget = e.target.closest("[data-open-product]");
      if (openTarget) {
        e.preventDefault();
        openProductModal(openTarget.dataset.openProduct);
      }
    }
  });

  // Global image fallback handler (Zero-Broken-Image Policy)
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img && img.tagName === "IMG" && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "true";
        const label = encodeURIComponent(img.alt || "甜蜜日記 Sweet Diary");
        img.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#F2ECE4"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6D5F57" font-family="sans-serif" font-size="14">${decodeURIComponent(label).slice(0, 18)}</text></svg>`
        )}`;
      }
    },
    true
  );

  // Product Modal interactions
  document.getElementById("close-product-modal")?.addEventListener("click", closeProductModal);
  document.getElementById("product-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "product-modal") closeProductModal();
  });

  document.getElementById("modal-size-selector")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size-idx]");
    if (!btn) return;
    state.modalSizeIdx = Number(btn.dataset.sizeIdx);
    renderModalSizes();
  });

  document.getElementById("modal-qty-minus")?.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      document.getElementById("modal-qty-val").textContent = String(state.modalQty);
    }
  });

  document.getElementById("modal-qty-plus")?.addEventListener("click", () => {
    if (state.modalQty < 10) {
      state.modalQty += 1;
      document.getElementById("modal-qty-val").textContent = String(state.modalQty);
    }
  });

  document.getElementById("modal-add-cart-btn")?.addEventListener("click", () => {
    const product = state.modalProduct;
    if (!product) return;
    const size = product.sizes[state.modalSizeIdx];
    const note = document.getElementById("modal-card-note").value.trim();

    addToCart({
      key: `${product.id}::${size.label}::${note}`,
      id: product.id,
      name: product.name,
      image: product.image,
      meta: size.label,
      note,
      price: size.price,
      qty: state.modalQty
    });
    closeProductModal();
  });

  // Customizer interactions
  document.getElementById("custom-size-options")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size]");
    if (!btn) return;
    document.querySelectorAll("#custom-size-options .option-card").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.customizer.size = btn.dataset.size;
    state.customizer.sizeLabel = `${btn.querySelector(".option-title").textContent}（${btn.querySelector(".option-meta").textContent.split("·")[0].trim()}）`;
    state.customizer.sizePrice = Number(btn.dataset.price);
    updateCustomizerPreview();
  });

  document.getElementById("custom-sponge-options")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sponge]");
    if (!btn) return;
    document.querySelectorAll("#custom-sponge-options .option-card").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.customizer.sponge = btn.dataset.sponge;
    state.customizer.spongePrice = Number(btn.dataset.price);
    updateCustomizerPreview();
  });

  document.getElementById("custom-filling-options")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filling]");
    if (!btn) return;
    document.querySelectorAll("#custom-filling-options .option-card").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.customizer.filling = btn.dataset.filling;
    state.customizer.fillingPrice = Number(btn.dataset.price);
    updateCustomizerPreview();
  });

  document.getElementById("custom-color-options")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-color]");
    if (!btn) return;
    document.querySelectorAll("#custom-color-options .swatch-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.customizer.colorName = btn.dataset.color;
    state.customizer.colorHex = btn.dataset.hex;
    state.customizer.colorAccent = btn.dataset.accent;
    updateCustomizerPreview();
  });

  document.getElementById("custom-message-input")?.addEventListener("input", (e) => {
    state.customizer.message = e.target.value;
    updateCustomizerPreview();
  });

  document.getElementById("customizer-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const c = state.customizer;
    const total = c.sizePrice + c.spongePrice + c.fillingPrice;
    const meta = `${c.size} / ${c.sponge} / ${c.filling} / ${c.colorName}`;
    const note = c.message.trim();

    addToCart({
      key: `custom::${meta}::${note}`,
      id: "custom-cake",
      name: "客製化專屬手作蛋糕",
      image: "./images/cake-blush-rose-lychee.jpg",
      meta,
      note,
      price: total,
      qty: 1
    });
    openCartDrawer();
  });

  // Cart Drawer events
  document.getElementById("open-cart-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cart-drawer-backdrop")?.addEventListener("click", closeCartDrawer);

  document.getElementById("cart-items-container")?.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-idx]");
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.delta));
      return;
    }

    const removeBtn = e.target.closest("[data-remove-idx]");
    if (removeBtn) {
      removeCartItem(Number(removeBtn.dataset.removeIdx));
    }
  });

  document.getElementById("proceed-checkout-btn")?.addEventListener("click", openCheckoutModal);

  // Checkout Modal events
  document.getElementById("close-checkout-modal")?.addEventListener("click", closeCheckoutModal);
  document.getElementById("checkout-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "checkout-modal") closeCheckoutModal();
  });

  document.getElementById("delivery-method-options")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-delivery]");
    if (!btn) return;
    document.querySelectorAll("#delivery-method-options .option-card").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.deliveryMethod = btn.dataset.delivery;
    renderCheckoutSummary();
  });

  document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const subtotal = getCartSubtotal();
    const isDelivery = state.deliveryMethod === "delivery";
    const shipping = isDelivery && subtotal < FREE_SHIPPING_THRESHOLD ? DELIVERY_FEE : 0;
    const total = subtotal + shipping;

    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const randCode = String(Math.floor(1000 + Math.random() * 9000));
    const orderId = `SD-${ymd}-${randCode}`;

    const orderRecord = {
      orderId,
      customerName: document.getElementById("customer-name").value.trim(),
      customerPhone: document.getElementById("customer-phone").value.trim(),
      customerEmail: document.getElementById("customer-email").value.trim(),
      deliveryLabel: isDelivery ? "雙北低溫專車配送" : "大安工坊門市自取",
      address: isDelivery ? document.getElementById("customer-address").value.trim() : "台北市大安區敦化南路一段 161 巷 28 號",
      pickupDate: document.getElementById("pickup-date").value,
      pickupTime: document.getElementById("pickup-time").value,
      paymentMethod: document.getElementById("payment-method").value,
      candleChoice: document.getElementById("candle-choice").value,
      note: document.getElementById("order-note").value.trim(),
      items: state.cart.map((item) => ({ ...item })),
      total
    };

    state.orders.unshift(orderRecord);
    saveToStorage(STORAGE_ORDERS_KEY, state.orders);

    state.cart = [];
    saveToStorage(STORAGE_CART_KEY, state.cart);
    updateCartUI();
    renderOrderHistory();

    document.getElementById("confirmation-receipt").innerHTML = `
      <div class="receipt-row"><span>訂單編號</span><strong class="tabular-nums">${escapeHtml(orderRecord.orderId)}</strong></div>
      <div class="receipt-row"><span>訂購人</span><span>${escapeHtml(orderRecord.customerName)}（${escapeHtml(orderRecord.customerPhone)}）</span></div>
      <div class="receipt-row"><span>取貨 / 配送方式</span><span>${escapeHtml(orderRecord.deliveryLabel)}</span></div>
      <div class="receipt-row"><span>預約日期與時段</span><span class="tabular-nums">${escapeHtml(orderRecord.pickupDate)} · ${escapeHtml(orderRecord.pickupTime)}</span></div>
      <div class="receipt-row"><span>地點</span><span>${escapeHtml(orderRecord.address)}</span></div>
      <div class="receipt-row"><span>模擬付款方式</span><span>${escapeHtml(orderRecord.paymentMethod)}</span></div>
      <div class="receipt-row"><span>應付總金額</span><strong class="tabular-nums">${formatNT(orderRecord.total)}</strong></div>
    `;

    document.getElementById("checkout-form-view").hidden = true;
    document.getElementById("order-confirmation-view").hidden = false;
  });

  document.getElementById("finish-order-btn")?.addEventListener("click", () => {
    closeCheckoutModal();
    document.getElementById("checkout-form").reset();
  });

  // Contact Form
  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const feedback = document.getElementById("contact-feedback");
    feedback.textContent = `謝謝 ${name}！我們已收到您的諮詢訊息，甜點顧問將於 1 個工作日內與您聯繫。`;
    feedback.hidden = false;
    e.target.reset();
    showToast("諮詢訊息已成功送出");
  });

  // Reviews Filter, Toggle & Submission
  document.querySelectorAll(".review-filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".review-filter-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.activeReviewFilter = tab.dataset.reviewFilter || "all";
      renderReviews();
    });
  });

  const toggleReviewBtn = document.getElementById("toggle-review-form-btn");
  const reviewComposer = document.getElementById("review-composer-form");
  const cancelReviewBtn = document.getElementById("cancel-review-btn");

  toggleReviewBtn?.addEventListener("click", () => {
    const isHidden = reviewComposer.hidden;
    reviewComposer.hidden = !isHidden;
    toggleReviewBtn.setAttribute("aria-expanded", String(isHidden));
  });

  cancelReviewBtn?.addEventListener("click", () => {
    reviewComposer.hidden = true;
    toggleReviewBtn?.setAttribute("aria-expanded", "false");
  });

  document.getElementById("review-rating-picker")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rating]");
    if (!btn) return;
    state.selectedReviewRating = Number(btn.dataset.rating);
    document.querySelectorAll("#review-rating-picker .rating-star-btn").forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
  });

  reviewComposer?.addEventListener("submit", (e) => {
    e.preventDefault();
    const occasionSelect = document.getElementById("review-occasion");
    const occasionValue = occasionSelect.value;
    const occasionLabel = occasionSelect.options[occasionSelect.selectedIndex].text;
    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;

    const newReview = {
      id: `rev-${Date.now()}`,
      author: document.getElementById("review-author").value.trim(),
      product: document.getElementById("review-product").value,
      occasion: occasionValue,
      occasionLabel,
      rating: state.selectedReviewRating,
      date: dateStr,
      channel: document.getElementById("review-pickup-type").value,
      comment: document.getElementById("review-content").value.trim()
    };

    state.userReviews.unshift(newReview);
    saveToStorage(STORAGE_REVIEWS_KEY, state.userReviews);
    state.activeReviewFilter = "all";
    document.querySelectorAll(".review-filter-tab").forEach((t) => {
      const isAll = t.dataset.reviewFilter === "all";
      t.classList.toggle("active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    renderReviews();
    e.target.reset();
    state.selectedReviewRating = 5;
    document.querySelectorAll("#review-rating-picker .rating-star-btn").forEach((b) => {
      const isFive = b.dataset.rating === "5";
      b.classList.toggle("active", isFive);
      b.setAttribute("aria-pressed", String(isFive));
    });
    reviewComposer.hidden = true;
    toggleReviewBtn?.setAttribute("aria-expanded", "false");
    showToast("感謝您的好評分享，已張貼至甜蜜日記分享牆");
  });

  // Escape key closes overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCartDrawer();
      closeCheckoutModal();
    }
  });
}

/* =========================================================
   Initialize App
   ========================================================= */
function init() {
  renderCatalog();
  updateCustomizerPreview();
  updateCartUI();
  renderOrderHistory();
  renderReviews();
  bindEvents();
  setupRevealAnimations();
  setupScrollSpy();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
