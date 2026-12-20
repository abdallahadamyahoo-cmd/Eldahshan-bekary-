// رقم واتساب مخبز الدهشان (بدون + أو مسافات)
const WHATSAPP_NUMBER = "201080425729";

// قائمة المنتجات (يمكنك تعديل الأسعار أو إضافة أصناف بسهولة من هنا)
const products = [
  {
    id: 1,
    name: "قرشلة بالسمسم والينسون",
    category: "qorshola",
    categoryLabel: "قرشلة",
    description: "قرشلة مقرمشة وطازجة مخبوزة على الأصول، مثالية مع الشاي.",
    price: 120,
    unit: "كيلو",
    icon: "🥨"
  },
  {
    id: 2,
    name: "قرشلة سادة فاخرة",
    category: "qorshola",
    categoryLabel: "قرشلة",
    description: "طعم خفيف وقرمشة ذهبية مثالية للإفطار اليومي.",
    price: 110,
    unit: "كيلو",
    icon: "🥖"
  },
  {
    id: 3,
    name: "كعك سادة بالسمن البلدي",
    category: "kaak",
    categoryLabel: "كعك",
    description: "كعك ناعم يذوب في الفم محضر بأجود أنواع السمن البلدي.",
    price: 220,
    unit: "كيلو",
    icon: "🍪"
  },
  {
    id: 4,
    name: "كعك ملبن وعين جمل",
    category: "kaak",
    categoryLabel: "كعك",
    description: "حشوة غنية من الملبن الطري مع قطع عين الجمل الفاخرة.",
    price: 280,
    unit: "كيلو",
    icon: "🥯"
  },
  {
    id: 5,
    name: "معمول بالتمر الفاخر",
    category: "maamoul",
    categoryLabel: "معمول",
    description: "عجينة ذهبية ناعمة محشوة بأجود أنواع العجوة.",
    price: 200,
    unit: "كيلو",
    icon: "🥮"
  },
  {
    id: 6,
    name: "معمول بالمكسرات",
    category: "maamoul",
    categoryLabel: "معمول",
    description: "معمول فاخر محشو بتشكيلة مكسرات محمصة ومبهرة.",
    price: 290,
    unit: "كيلو",
    icon: "🧁"
  },
  {
    id: 7,
    name: "بيتي فور مشكل سوبر",
    category: "petitfour",
    categoryLabel: "بيتي فور",
    description: "تشكيلة متنوعة بالشوكولاتة والمربى والمكسرات.",
    price: 260,
    unit: "كيلو",
    icon: "🍰"
  },
  {
    id: 8,
    name: "بيتي فور لوكس للضيافة",
    category: "petitfour",
    categoryLabel: "بيتي فور",
    description: "مناسب للمناسبات والأفراح بتغليف أنيق ومذاق راقٍ.",
    price: 300,
    unit: "كيلو",
    icon: "✨"
  },
  {
    id: 9,
    name: "مسخن فلسطيني رول",
    category: "palestinian",
    categoryLabel: "مخبوزات فلسطينية",
    description: "رولات مسخن فلسطيني أصيل بالسماق وزيت الزيتون البكر.",
    price: 240,
    unit: "كيلو",
    icon: "🌯"
  },
  {
    id: 10,
    name: "كعك القدس بالسمسم",
    category: "palestinian",
    categoryLabel: "مخبوزات فلسطينية",
    description: "كعك القدس الشهير المغطى بالسمسم المحمص، طري ومقرمش.",
    price: 150,
    unit: "كيلو",
    icon: "🥯"
  },
  {
    id: 11,
    name: "مناقيش زعتر فلسطيني",
    category: "palestinian",
    categoryLabel: "مخبوزات فلسطينية",
    description: "مناقيش طازجة بالزعتر البلدي وزيت الزيتون الأصلي.",
    price: 180,
    unit: "كيلو",
    icon: "🫓"
  },
  {
    id: 12,
    name: "كرواسون بالزبدة",
    category: "bakery",
    categoryLabel: "المخبوزات",
    description: "كرواسون فرنسي مورق وهش محضر بالزبدة الطبيعية.",
    price: 160,
    unit: "كيلو",
    icon: "🥐"
  },
  {
    id: 13,
    name: "باتيه بالجبنة",
    category: "bakery",
    categoryLabel: "المخبوزات",
    description: "باتيه طازج محشو بالجبنة اللذيذة ومخبوز يومياً.",
    price: 140,
    unit: "كيلو",
    icon: "🥖"
  }
];

let cart = [];

// عناصر الصفحة
const productsGrid = document.getElementById("productsGrid");
const filterTabs = document.getElementById("filterTabs");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutWhatsAppBtn = document.getElementById("checkoutWhatsAppBtn");
const bookingForm = document.getElementById("bookingForm");

// عناصر القائمة الجانبية (الـ 3 شرط)
const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const sideMenuOverlay = document.getElementById("sideMenuOverlay");

// عناصر نافذة تسجيل الدخول
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginBtn = document.getElementById("closeLoginBtn");
const loginOverlay = document.getElementById("loginOverlay");
const loginForm = document.getElementById("loginForm");

// أنيميشن الظهور مع السكرول
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function initScrollReveal() {
  const elements = document.querySelectorAll(
    ".section-header, .feature-card, .product-card, .info-item, .contact-form"
  );
  elements.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 4) * 0.07}s`;
    revealObserver.observe(el);
  });
}

// عرض المنتجات مع الأنيميشن
function renderProducts(category = "all", animateNow = false) {
  const filtered =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <div class="product-card reveal">
        <div class="product-visual">${product.icon}</div>
        <div class="product-body">
          <span class="product-tag">${product.categoryLabel}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-footer">
            <span class="price">${product.price} ج.م / ${product.unit}</span>
            <button class="add-btn" onclick="addToCart(${product.id})">أضف للسلة +</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  const cards = document.querySelectorAll("#productsGrid .product-card");
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${(index % 4) * 0.06}s`;
    if (animateNow) {
      requestAnimationFrame(() => card.classList.add("visible"));
    } else {
      revealObserver.observe(card);
    }
  });
}

// الفلترة حسب التصنيف
filterTabs.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  renderProducts(e.target.dataset.category, true);
});

// إضافة منتج للسلة
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
  openCart();
}

// تغيير الكمية
function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCart();
}

// تحديث السلة
function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotalEl.textContent = `${totalPrice} ج.م`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">السلة فارغة حالياً.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>${item.price * item.qty} ج.م</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

// فتح وإغلاق السلة
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// إتمام الطلب عبر واتساب
checkoutWhatsAppBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("السلة فارغة، أضف منتجات أولاً.");
    return;
  }

  const lines = cart.map(
    (item) => `• ${item.name} (الكمية: ${item.qty}) = ${item.price * item.qty} ج.م`
  );
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const message = `مرحباً مخبز الدهشان في مصر، أرغب في طلب:\n${lines.join(
    "\n"
  )}\n\nالإجمالي التقديري: ${total} ج.م`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// إرسال نموذج الحجز السريع عبر واتساب
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const details = document.getElementById("orderDetails").value.trim();

  const message = `طلب/حجز جديد من الموقع:\nالاسم: ${name}\nالهاتف: ${phone}\nالتفاصيل: ${details}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  bookingForm.reset();
});

// ===== القائمة الجانبية + أنيميشن الـ 3 شرط =====
function toggleSideMenu() {
  const isOpen = sideMenu.classList.toggle("open");
  sideMenuOverlay.classList.toggle("open", isOpen);
  menuToggle.classList.toggle("active", isOpen);
}

function closeSideMenu() {
  sideMenu.classList.remove("open");
  sideMenuOverlay.classList.remove("open");
  menuToggle.classList.remove("active");
}

menuToggle.addEventListener("click", toggleSideMenu);
sideMenuOverlay.addEventListener("click", closeSideMenu);

// لما تدوس على أي لينك جوه القايمة الجانبية
document.querySelectorAll(".side-link").forEach((link) => {
  link.addEventListener("click", () => {
    const filter = link.dataset.filter;
    if (filter) {
      document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === filter);
      });
      renderProducts(filter, true);
    }
    closeSideMenu();
  });
});

// ===== نافذة تسجيل الدخول =====
openLoginBtn.addEventListener("click", () => {
  closeSideMenu();
  loginOverlay.classList.add("open");
});

closeLoginBtn.addEventListener("click", () => {
  loginOverlay.classList.remove("open");
});

loginOverlay.addEventListener("click", (e) => {
  if (e.target === loginOverlay) {
    loginOverlay.classList.remove("open");
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("تم تسجيل الدخول بنجاح! أهلاً بك في مخبز الدهشان 💛");
  loginOverlay.classList.remove("open");
  loginForm.reset();
});

// سنة الحقوق
document.getElementById("year").textContent = new Date().getFullYear();

// التشغيل الأولي
renderProducts();
initScrollReveal();
