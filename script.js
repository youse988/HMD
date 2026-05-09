const translations = {
  fr: {
    "nav-home": "Home",
    "nav-catalogue": "Catalogue",
    "nav-contact": "Contact",
    "hero-title": "Bienvenue dans notre boutique exclusive HMD OFFICE",
    "hero-desc": "Bienvenue dans notre boutique en ligne spécialisée dans la vente de chaises modernes et confortables. Nous vous proposons une large sélection de chaises adaptées à tous les goûts et à tous les espaces : salon, salle à manger, bureau ou extérieur.",
    "hero-cta": "Voir le catalogue",
    "section-products": "Nos produits",
    "section-arrivals": "Notre arrivage",
    "section-reviews": "Donnez votre avis",
    "review-name-placeholder": "Votre nom",
    "review-email-placeholder": "Votre email",
    "review-msg-placeholder": "Votre avis sur nos produits...",
    "review-submit": "Envoyer",
    "catalogue-title": "Catalogue",
    "contact-title": "Contact",
    "contact-desc": "Retrouvez-nous sur :",
    "cart-title": "Votre panier",
    "checkout-title": "Informations client",
    "checkout-name": "Nom complet",
    "checkout-phone": "Téléphone",
    "checkout-email": "Email",
    "checkout-wilaya": "Sélectionnez votre Wilaya",
    "checkout-address": "Adresse complète",
    "checkout-submit": "Valider la commande",
    "btn-add": "Ajouter au panier",
    "btn-more": "Voir plus",
    "btn-back": "Retour au catalogue",
    "cart-total-text": "Total: ",
    "msg-review-success": "Avis soumis avec succès !",
    "msg-checkout-success": "Commande validée ! Nous vous contacterons bientôt.",
    "msg-cart-empty": "Votre panier est vide",
    "desc-exclusif": "Modèle exclusif qualité supérieure et design unique.",
    "desc-quality": "Qualité artisanale, stockage contrôlé et livraison rapide.",
    "msg-real-photos": "<span style=\"color: #e74c3c;\">NOTE :</span> LES PHOTOS DU PRODUIT SONT RÉELLES",
    "label-characteristics": "Caractéristiques :",
    "contact-ticker": "Contactez-nous pour commander : 0550 00 00 00",
    "label-subtotal": "Sous-total :",
    "label-delivery": "Livraison :"
  },
  ar: {
    "nav-home": "الرئيسية",
    "nav-catalogue": "الكتالوج",
    "nav-contact": "اتصل بنا",
    "hero-title": "مرحبًا بكم في متجرنا الحصري HMD OFFICE",
    "hero-desc": "مرحبًا بكم في متجرنا عبر الإنترنت المتخصص في بيع الكراسي الحديثة والمريحة. نقدم لكم مجموعة واسعة من الكراسي التي تناسب جميع الأذواق والمساحات: غرفة المعيشة، غرفة الطعام، المكتب أو في الهواء الطلق.",
    "hero-cta": "عرض الكتالوج",
    "section-products": "منتجاتنا",
    "section-arrivals": "وصلنا حديثًا",
    "section-reviews": "أعطنا رأيك",
    "review-name-placeholder": "الاسم",
    "review-email-placeholder": "البريد الإلكتروني",
    "review-msg-placeholder": "رأيك في منتجاتنا...",
    "review-submit": "إرسال",
    "catalogue-title": "الكتالوج",
    "contact-title": "اتصل بنا",
    "contact-desc": "تابعنا على:",
    "cart-title": "سلة التسوق الخاصة بك",
    "checkout-title": "معلومات العميل",
    "checkout-name": "الاسم الكامل",
    "checkout-phone": "رقم الهاتف",
    "checkout-email": "البريد الإلكتروني",
    "checkout-wilaya": "اختر ولايتك",
    "checkout-address": "العنوان الكامل",
    "checkout-submit": "تأكيد الطلب",
    "btn-add": "أضف إلى السلة",
    "btn-more": "عرض المزيد",
    "btn-back": "العودة إلى الكتالوج",
    "cart-total-text": "المجموع: ",
    "msg-review-success": "تم إرسال التقييم بنجاح!",
    "msg-checkout-success": "تم تأكيد الطلب! سنتصل بك قريبًا.",
    "msg-cart-empty": "سلة التسوق فارغة",
    "desc-exclusif": "تصميم حصري بجودة عالية وتصميم فريد.",
    "desc-quality": "جودة حرفية، تخزين مراقب وتوصيل سريع.",
    "msg-real-photos": "<span style=\"color: #e74c3c;\">ملاحظة :</span> صور المنتج حقيقية",
    "label-characteristics": "المميزات :",
    "contact-ticker": "اتصل بنا للطلب : 0550 00 00 00",
    "label-subtotal": "المجموع الفرعي :",
    "label-delivery": "التوصيل :"
  }
};

let currentLang = localStorage.getItem('siteLang') || 'fr';

function t(key) {
  return translations[currentLang][key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('siteLang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  
  document.getElementById('langToggle').textContent = lang === 'fr' ? 'AR' : 'FR';
  
  renderHomeAndCatalogue();
  renderCartPanel();
  renderProductPage();
}

// Change toutes les photos du site ici.
const SITE_IMAGES = {
  brie:
    "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=900&q=80",
  roquefort:
    "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80",
  comte:
    "https://images.unsplash.com/photo-1625943555419-56a2cb596640?auto=format&fit=crop&w=900&q=80",
  mozzarella:
    "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=80",
  chevre:
    "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?auto=format&fit=crop&w=900&q=80",
  tomme:
    "https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&w=900&q=80",
  gouda:
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
  raclette:
    "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=900&q=80",
  allImgFiles: [
    "IMG/TH1BLANC.jpeg",
    "IMG/TH1NOIR.jpeg",
    "IMG/TH2 DOUBLE.jpeg",
    "IMG/TH2BLANC.jpeg",
    "IMG/TH3 BLANC.jpeg",
    "IMG/TH3NOIR.jpeg",
    "IMG/TH4NOIR.jpeg",
    "IMG/TH5 NOIR.jpeg",
    "IMG/TH5 ROUGE.jpeg",
    "IMG/TH5BLEUS.jpeg",
    "IMG/th6.jpeg",
    "IMG/TH7.jpeg",
    "IMG/TH8.jpeg",
    "IMG/TH9.jpeg",
    "IMG/TH10.jpeg",
    "IMG/TH11.jpeg",
    "IMG/TH12.jpeg",
    "IMG/TH13.jpeg",
    "IMG/TH14.jpeg"
  ],
};

const PRODUCT_DESCRIPTIONS = {
  TH1: {
    fr: ["Design ergonomique avancé", "Dossier en maille respirante", "Repose-tête réglable", "Repose-pieds escamotable", "Base chromée ultra-résistante"],
    ar: ["تصميم مريح متقدم", "مسند ظهر شبكي يسمح بمرور الهواء", "مسند رأس قابل للتعديل", "مسند قدم قابل للسحب", "قاعدة كروم شديدة المقاومة"]
  },
  TH2: {
    fr: ["Structure moderne blanche", "Support lombaire intégré", "Dossier en mesh gris", "Accoudoirs confortables", "Réglage de hauteur précis"],
    ar: ["هيكل أبيض عصري", "دعم مدمج للفقرات القطنية", "مسند ظهر شبكي رمادي", "مساند ذراع مريحة", "تعديل دقيق للارتفاع"]
  },
  TH3: {
    fr: ["Élégance et robustesse", "Dossier haute densité", "Accoudoirs relevables", "Base chromée renforcée", "Design compact et moderne"],
    ar: ["أناقة ومتانة", "مسند ظهر عالي الكثافة", "مساند ذراع قابلة للرفع", "قاعدة كروم معززة", "تصميم مدمج وعصري"]
  },
  TH4: {
    fr: ["Style Racing dynamique", "Simili-cuir haute qualité", "Assise rembourrée confort", "Accoudoirs fixes profilés", "Base étoile en métal"],
    ar: ["تصميم رياضي ديناميكي", "جلد صناعي عالي الجودة", "مقعد مبطن مريح", "مساند ذراع ثابتة وانسيابية", "قاعدة معدنية على شكل نجمة"]
  },
  TH5: {
    fr: ["Design Gamer Premium", "Coussin lombaire et cervical", "Repose-pieds intégré", "Inclinaison jusqu'à 135°", "Matériaux haut de gamme"],
    ar: ["تصميم غيمر بريميوم", "وسائد للرقبة والظهر", "مسند قدم مدمج", "إمالة حتى 135 درجة", "مواد عالية الجودة"]
  },
  TH6: {
    fr: ["Luxe et grand confort", "Cuir PU haute qualité", "Rembourrage multi-zones", "Accoudoirs rembourrés", "Base métal chromé"],
    ar: ["فخامة وراحة قصوى", "جلد PU عالي الجودة", "تبطين متعدد المناطق", "مساند ذراع مبطنة", "قاعدة معدنية كروم"]
  },
  TH7: {
    fr: ["Design classique robuste", "Cuir synthétique durable", "Posture ergonomique optimisée", "Facile à nettoyer", "Base stable 5 branches"],
    ar: ["تصميم كلاسيكي متين", "جلد صناعي متين", "وضعية جلوس مريحة", "سهل التنظيف", "قاعدة مستقرة بـ 5 فروع"]
  },
  TH8: {
    fr: ["Design luge élégant", "Structure métal chromé", "Idéal pour visiteurs/réunions", "Assise cuir noir confort", "Design gain d'espace"],
    ar: ["تصميم انسيابي أنيق", "هيكل معدني كروم", "مثالي للزوار والاجتماعات", "مقعد جلد أسود مريح", "تصميم موفر للمساحة"]
  },
  TH9: {
    fr: ["Fauteuil présidentiel", "Dossier extra-haut rembourré", "Accoudoirs ergonomiques", "Confort d'assise supérieur", "Mécanisme de bascule"],
    ar: ["كرسي رئاسي", "مسند ظهر مبطن طويل جداً", "مساند ذراع مريحة", "راحة جلوس فائقة", "آلية إمالة"]
  },
  TH10: {
    fr: ["Minimalisme moderne", "Assise pivotante réglable", "Dossier ergonomique courbe", "Roulettes multi-surfaces", "Structure légère et solide"],
    ar: ["تصميم بسيط وعصري", "مقعد دوار قابل للتعديل", "مسند ظهر مريح منحني", "عجلات لجميع الأسطح", "هيكل خفيف وقوي"]
  },
  TH11: {
    fr: ["Design ergonomique blanc", "Dossier maille souple", "Accoudoirs rabattables", "Gain de place bureau", "Style pur et moderne"],
    ar: ["تصميم مريح أبيض", "مسند ظهر شبكي مرن", "مساند ذراع قابلة للطي", "موفر للمساحة", "أسلوب نقي وعصري"]
  },
  TH12: {
    fr: ["Style capitonné confort", "Idéal usage intensif", "Soutien du dos optimal", "Rembourrage généreux", "Base chrome haute qualité"],
    ar: ["تصميم مبطن مريح", "مثالي للاستخدام المكثف", "دعم مثالي للظهر", "تبطين وفير", "قاعدة كروم عالية الجودة"]
  },
  TH13: {
    fr: ["Full Mesh respirant", "Appui-tête pivotant", "Support lombaire dynamique", "Soulage les tensions", "Mécanisme synchrone"],
    ar: ["شبكي بالكامل للتنفس", "مسند رأس دوار", "دعم قطني ديناميكي", "يخفف توتر الظهر", "آلية متزامنة"]
  },
  TH14: {
    fr: ["Direction haute élégance", "Dossier haut galbé", "Finition soignée cuir PU", "Confort durable premium", "Look professionnel"],
    ar: ["كرسي إدارة أنيق", "مسند ظهر طويل منحني", "لمسة نهائية بجلد PU", "راحة دائمة ومتميزة", "مظهر احترافي"]
  }
};

const PRODUCT_PRICES = {
  TH1: 20000,
  TH2: 25500,
  TH3: 19000,
  TH4: 18000,
  TH5: 34000,
  TH6: 30000,
  TH7: 19000,
  TH8: 18500,
  TH9: 22000,
  TH10: 22600,
  TH11: 26400,
  TH12: 25200,
  TH13: 15000,
  TH14: 34400
};

const SHIPPING_PRICES = {
  "default": 1000,
  "16": 400,  // Alger
  "09": 600,  // Blida
  "42": 600,  // Tipaza
  "35": 600,  // Boumerdes
  "13": 1000, // Tlemcen
  "31": 800,  // Oran
};

const euro = (n) => `${Number(n).toLocaleString()} DA`;

const productsByPrefix = {};
SITE_IMAGES.allImgFiles.forEach(file => {
  const filename = file.split('/').pop().toUpperCase();
  if (filename.startsWith('TH')) {
    const match = filename.match(/^TH\.?(\d+)/i);
    if (match) {
      const num = match[1];
      const prefix = `TH${num}`;
      if (!productsByPrefix[prefix]) {
        productsByPrefix[prefix] = [];
      }
      productsByPrefix[prefix].push(file);
    }
  }
});

const IMAGE_THEMES = Object.keys(productsByPrefix).map(key => {
  return {
    id: key,
    nom: `${key}`,
    images: productsByPrefix[key],
    prix: PRODUCT_PRICES[key] || 20000,
    description: PRODUCT_DESCRIPTIONS[key] || `Modèle exclusif ${key}, qualité supérieure et design unique.`
  };
}).sort((a, b) => {
  const numA = parseInt(a.id.replace('TH', ''));
  const numB = parseInt(b.id.replace('TH', ''));
  return numA - numB;
});

const products = [
  { id: "TH1", nom: "TH1", prix: 20000, image: "IMG/TH1BLANC.jpeg", images: ["IMG/TH1BLANC.jpeg", "IMG/TH1NOIR.jpeg"], description: "Modèle TH1", type: "actif" },
  { id: "TH2", nom: "TH2", prix: 25500, image: "IMG/TH2BLANC.jpeg", images: ["IMG/TH2BLANC.jpeg", "IMG/TH2 DOUBLE.jpeg"], description: "Modèle TH2", type: "actif" },
  { id: "TH3", nom: "TH3", prix: 19000, image: "IMG/TH3 BLANC.jpeg", images: ["IMG/TH3 BLANC.jpeg", "IMG/TH3NOIR.jpeg"], description: "Modèle TH3", type: "actif" },
  { id: "TH4", nom: "TH4", prix: 18000, image: "IMG/TH4NOIR.jpeg", images: ["IMG/TH4NOIR.jpeg"], description: "Modèle TH4", type: "actif" },
  { id: "TH5", nom: "TH5", prix: 34000, image: "IMG/TH5 NOIR.jpeg", images: ["IMG/TH5 NOIR.jpeg", "IMG/TH5 ROUGE.jpeg", "IMG/TH5BLEUS.jpeg"], description: "Modèle TH5", type: "new" },
  { id: "TH7", nom: "TH7", prix: 19000, image: "IMG/TH7.jpeg", images: ["IMG/TH7.jpeg"], description: "Modèle TH7", type: "new" },
  { id: "TH8", nom: "TH8", prix: 18500, image: "IMG/TH8.jpeg", images: ["IMG/TH8.jpeg"], description: "Modèle TH8", type: "new" },
  { id: "TH9", nom: "TH9", prix: 22000, image: "IMG/TH9.jpeg", images: ["IMG/TH9.jpeg"], description: "Modèle TH9", type: "new" },
  { id: "TH10", nom: "TH10", prix: 22600, image: "IMG/TH10.jpeg", images: ["IMG/TH10.jpeg"], description: "Modèle TH10", type: "new" },
];



const cart = JSON.parse(localStorage.getItem("chese-cart") || "[]");

function createCard(product, options = {}) {
  const galleryImages = options.galleryImages || product.images || [];
  const imageBlock =
    galleryImages.length > 1
      ? `<div class="catalogue-gallery-wrap">
          <button class="gallery-nav" data-gallery-prev="${product.id}">‹</button>
          <div class="catalogue-gallery" id="gallery-${product.id}">
            ${galleryImages
        .map(
          (img, idx) =>
            `<img src="${img}" alt="${product.nom} ${idx + 1}" onerror="this.onerror=null; this.src='${product.image}'" />`
        )
        .join("")}
          </div>
          <button class="gallery-nav" data-gallery-next="${product.id}">›</button>
        </div>`
      : `<img src="${product.image}" alt="${product.nom}" />`;

  return `
    <article class="product-card">
      ${imageBlock}
      <div class="product-content">
        <h3>${product.nom}</h3>
        <p class="price">${euro(product.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${product.id}">${t('btn-add')}</button>
          <a class="more-btn" href="#produit-${product.id}">${t('btn-more')}</a>
        </div>
      </div>
    </article>
  `;
}

function createThemeCard(theme) {
  let imagesHtml = '';
  if (theme.images.length === 0) {
    imagesHtml = `<img src="https://via.placeholder.com/300x300?text=Bientot+disponible" alt="${theme.nom}" />`;
  } else {
    imagesHtml = `<img src="${theme.images[0]}" alt="${theme.nom}" onerror="this.onerror=null; this.src='${products[0].image}'" />`;
  }

  return `
    <article class="product-card">
      ${imagesHtml}
      <div class="product-content">
        <h3>${theme.nom}</h3>
        <p class="price">${euro(theme.prix)}</p>
        <div class="card-actions">
          <button class="add-btn" data-add="${theme.id}">${t('btn-add')}</button>
          <a class="more-btn" href="#theme-${theme.id}">${t('btn-more')}</a>
        </div>
      </div>
    </article>
  `;
}

function renderCartPanel() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutForm = document.getElementById("checkoutForm");
  const wilayaSelect = checkoutForm ? checkoutForm.querySelector('select[name="wilaya"]') : null;

  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">${t('msg-cart-empty')}</p>`;
    cartTotal.innerHTML = `Total: 0 DA`;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.nom}" />
      <div class="item-info">
        <h4>${item.nom}</h4>
        <p>${euro(item.prix)} x ${item.qty}</p>
      </div>
      <div class="item-actions">
        <button class="qty-btn" data-minus="${item.id}">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-plus="${item.id}">+</button>
        <button class="remove-btn" data-remove-cart="${item.id}">✕</button>
      </div>
    </div>
  `
    )
    .join("");

  const subtotal = cart.reduce((sum, item) => sum + item.prix * item.qty, 0);
  const shipCost = wilayaSelect && wilayaSelect.value ? (SHIPPING_PRICES[wilayaSelect.value] || SHIPPING_PRICES["default"]) : 0;
  const total = subtotal + shipCost;

  cartTotal.innerHTML = `
    <div class="total-breakdown">
      <div class="total-row"><span>${t('label-subtotal')}</span> <span>${euro(subtotal)}</span></div>
      ${shipCost > 0 ? `<div class="total-row"><span>${t('label-delivery')}</span> <span>${euro(shipCost)}</span></div>` : ''}
      <div class="total-row main-total"><span>Total:</span> <span>${euro(total)}</span></div>
    </div>
  `;
}

document.addEventListener('change', (e) => {
  if (e.target && e.target.name === 'wilaya') {
    renderCartPanel();
  }
});

function renderHomeAndCatalogue() {
  const activeContainer = document.getElementById("activeProducts");
  const newContainer = document.getElementById("newArrivals");
  const catalogueGrid = document.getElementById("catalogueGrid");

  if (activeContainer) {
    const active = products.filter((p) => p.type === "actif").slice(0, 4);
    activeContainer.innerHTML = active.map(createCard).join("");
  }

  if (newContainer) {
    const arrivals = products.filter((p) => p.type === "new").slice(0, 4);
    newContainer.innerHTML = arrivals.map(createCard).join("");
  }

  if (catalogueGrid) {
    catalogueGrid.innerHTML = IMAGE_THEMES.map(createThemeCard).join("");
  }
}

function persistCart() {
  localStorage.setItem("chese-cart", JSON.stringify(cart));
}

function updateCartCounter() {
  const counter = document.getElementById("cartCount");
  if (counter) {
    const totalQty = cart.reduce((s, item) => s + item.qty, 0);
    counter.textContent = String(totalQty);
  }
}



function addToCart(productId) {
  let product = products.find((p) => String(p.id) === String(productId));
  if (!product) {
    product = IMAGE_THEMES.find((t) => t.id === productId);
  }
  if (!product) return;

  const existing = cart.find((item) => String(item.id) === String(product.id));
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, nom: product.nom, prix: product.prix, qty: 1 });

  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => String(item.id) === String(productId));
  if (itemIndex === -1) return;

  cart.splice(itemIndex, 1);
  persistCart();
  updateCartCounter();
  renderCartPanel();
}

function setupEvents() {
  document.body.addEventListener("click", (e) => {
    const addId = e.target.getAttribute("data-add");
    const removeId = e.target.getAttribute("data-remove");
    if (addId) addToCart(addId);
    if (removeId) removeFromCart(removeId);

    const minusId = e.target.getAttribute("data-minus");
    const plusId = e.target.getAttribute("data-plus");
    const removeCartId = e.target.getAttribute("data-remove-cart");

    if (minusId) {
      const item = cart.find(i => String(i.id) === String(minusId));
      if (item && item.qty > 1) {
        item.qty--;
        persistCart();
        updateCartCounter();
        renderCartPanel();
      } else if (item && item.qty === 1) {
        removeFromCart(minusId);
      }
    }
    if (plusId) {
      const item = cart.find(i => String(i.id) === String(plusId));
      if (item) {
        item.qty++;
        persistCart();
        updateCartCounter();
        renderCartPanel();
      }
    }
    if (removeCartId) {
      removeFromCart(removeCartId);
    }
    const prevId = e.target.getAttribute("data-gallery-prev");
    const nextId = e.target.getAttribute("data-gallery-next");
    if (prevId || nextId) {
      const id = prevId || nextId;
      const gallery = document.getElementById(`gallery-${id}`);
      if (!gallery) return;
      const amount = prevId ? -140 : 140;
      gallery.scrollBy({ left: amount, behavior: "smooth" });
    }
  });

  const cartBtn = document.getElementById("cartBtn");
  const closeCart = document.getElementById("closeCart");
  const cartPanel = document.getElementById("cartPanel");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (cartBtn && cartPanel) {
    cartBtn.addEventListener("click", () => cartPanel.classList.add("open"));
  }
  if (closeCart && cartPanel) {
    closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  document.querySelectorAll(".scroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const direction = btn.getAttribute("data-dir");
      const target = document.getElementById(targetId);
      if (!target) return;
      const amount = direction === "left" ? -280 : 280;
      target.scrollBy({ left: amount, behavior: "smooth" });
    });
  });

  const reviewForm = document.getElementById("reviewForm");
  const reviewMessage = document.getElementById("reviewMessage");
  if (reviewForm && reviewMessage) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      reviewMessage.textContent = t('msg-review-success');
      reviewForm.reset();
    });
  }

  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutMessage = document.getElementById("checkoutMessage");
  if (checkoutForm && checkoutMessage) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cart.length) {
        checkoutMessage.textContent = t('msg-cart-empty');
        return;
      }
      checkoutMessage.textContent = t('msg-checkout-success');
      cart.splice(0, cart.length);
      persistCart();
      updateCartCounter();
      renderCartPanel();
      checkoutForm.reset();
    });
  }
}

function renderProductPage() {
  const detailContainer = document.getElementById("productDetail");
  if (!detailContainer) return;

  const hash = window.location.hash || "#home";
  const themeMatch = hash.match(/^#theme-(.+)$/);
  const productMatch = hash.match(/^#produit-(.+)$/);

  let product;
  if (themeMatch) {
    const themeId = themeMatch[1];
    product = IMAGE_THEMES.find((item) => String(item.id) === String(themeId));
  } else if (productMatch) {
    const id = productMatch[1];
    product = products.find((p) => String(p.id) === String(id));
  }

  if (!product) {
    if (hash.startsWith("#produit-") || hash.startsWith("#theme-")) {
      detailContainer.innerHTML = "<p>Produit introuvable.</p>";
    } else {
      detailContainer.innerHTML = "";
    }
    return;
  }

  const images = product.images || [product.image];
  const galleryHtml = images.length > 1
    ? `
      <div class="product-gallery-container">
        <div class="product-gallery-scroll" id="productGallery">
          ${images
      .map(
        (img, idx) =>
          `<img src="${img}" alt="${product.nom} ${idx + 1}" onerror="this.onerror=null; this.src='${images[0]}'" />`
      )
      .join("")}
        </div>
        <div class="gallery-dots">
          ${images
      .map(
        (_, idx) =>
          `<span class="dot ${idx === 0 ? "active" : ""}" data-idx="${idx}"></span>`
      )
      .join("")}
        </div>
        <div class="gallery-hint">Faites défiler pour voir plus de photos ›</div>
      </div>
    `
    : `<img src="${images[0]}" alt="${product.nom}" />`;

  detailContainer.innerHTML = `
    ${galleryHtml}
    <div class="product-info">
      <h1>${product.nom}</h1>
      <p class="price">${euro(product.prix)}</p>
      
      <div class="product-characteristics" style="margin: 20px 0;">
        <h3 style="font-size: 1.1rem; margin-bottom: 10px; color: var(--primary);">${t('label-characteristics')}</h3>
        <ul style="list-style: none; padding: 0; line-height: 1.6;">
          ${(() => {
            const descObj = PRODUCT_DESCRIPTIONS[product.id];
            if (descObj) {
              const list = descObj[currentLang] || descObj['fr'];
              return list.map(item => `<li style="margin-bottom: 5px;">- ${item}</li>`).join('');
            }
            return `<li style="margin-bottom: 5px;">- ${product.description || t('desc-exclusif')}</li>`;
          })()}
        </ul>
      </div>

      <p style="font-size: 0.9rem; opacity: 0.8; margin-bottom: 15px;">${t('desc-quality')}</p>
      <p style="font-weight: 600; color: var(--muted); font-size: 0.9rem; margin-top: 10px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 5px;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        ${t('msg-real-photos')}
      </p>
      <div class="product-detail-actions">
        <button class="add-btn" data-add="${product.id}">${t('btn-add')}</button>
        <a class="back-btn" href="#catalogue">${t('btn-back')}</a>
      </div>
    </div>
  `;

  // Add scroll event for dots
  const scrollEl = document.getElementById("productGallery");
  if (scrollEl) {
    scrollEl.addEventListener("scroll", () => {
      const index = Math.round(scrollEl.scrollLeft / scrollEl.offsetWidth);
      const dots = detailContainer.querySelectorAll(".dot");
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
    });

    // Make dots clickable
    detailContainer.querySelectorAll(".dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-idx"));
        scrollEl.scrollTo({
          left: idx * scrollEl.offsetWidth,
          behavior: "smooth",
        });
      });
    });
  }
}

function updatePages() {
  const hash = window.location.hash || "#home";
  const pageMap = {
    "#home": "page-home",
    "#catalogue": "page-catalogue",
    "#contact": "page-contact",
  };

  let activePageId = pageMap[hash];
  if (!activePageId && (hash.startsWith("#produit-") || hash.startsWith("#theme-"))) {
    activePageId = "page-produit";
  }
  if (!activePageId) {
    activePageId = "page-home";
    window.location.hash = "#home";
  }

  document.querySelectorAll(".page").forEach((page) => {
    const isActive = page.id === activePageId;
    page.classList.toggle("active", isActive);
    // Force reveal elements in the active page so they don't stay hidden if scroll isn't triggered
    if (isActive) {
      page.querySelectorAll(".reveal").forEach((el) => el.classList.add("active"));
    }
  });

  renderProductPage();

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
}

// -----------------------------------------------------------------
// ANIMATIONS AU DEFILEMENT (SCROLL REVEAL)
// -----------------------------------------------------------------
function initScrollAnimations() {
  // Add the reveal class to sections we want to animate
  const elementsToReveal = document.querySelectorAll(
    ".hero-content, .carousel-section, .review-section, .catalogue-section, .contact-section"
  );

  elementsToReveal.forEach((el) => {
    el.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Optional: stop observing once it has animated
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elementsToReveal.forEach((el) => observer.observe(el));
}

// Initialize animations once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('langToggle').addEventListener('click', () => {
    setLanguage(currentLang === 'fr' ? 'ar' : 'fr');
  });

  initScrollAnimations();
});

setupEvents();
updateCartCounter();
setLanguage(currentLang);
updatePages();
window.addEventListener("hashchange", updatePages);
