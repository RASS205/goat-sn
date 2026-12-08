/* =========================================================
   GOAT SN — script principal
   ========================================================= */

/* -------- Config -------- */
const WHATSAPP_NUMBER = "221772804788"; // ⚠️ à remplacer par le vrai numéro (indicatif inclus, sans +)

/* -------- Données produits -------- */
const PRODUCTS = [
  { id: 1, name: "T-shirt Noir Goat Sn bleu ciel", price: 7000, oldPrice: null, desc: "T-shirt noir avec logo signature bleu ciel/blanc sur la poitrine, et texte GOATSN épineux bleu ciel et blanc dans le dos.", cat: ["homme", "tshirt"], tags: ["nouveau"], img: " images/image4.jpg" },
  { id: 2, name: "T-shirt Blanc Goat Sn turquoise", price: 7000, oldPrice: 8000, desc: "T-shirt blanc avec logo signature turquoise/noir sur la poitrine, et texte GOATSN épineux turquoise et noir dans le dos.", cat: ["homme", "tshirt"], tags: ["promo"], img: "images/image5.jpg" },
  { id: 3, name: "T-shirt Blanc Goat Sn mauve", price: 7000, oldPrice: null, desc: "T-shirt blanc avec logo signature mauve/noir sur la poitrine, et texte GOATSN épineux mauve et noir dans le dos.", cat: ["femme"], tags: ["nouveau"], img: "images/image3.jpg" },
  { id: 4, name: "T-shirt Noir Goat Sn rose", price: 7000, oldPrice: null, desc: "T-shirt noir avec logo signature rose/blanc sur la poitrine, et texte GOATSN épineux rose et blanc dans le dos.", cat: ["femme", "tshirt"], tags: [], img: "images/image6.jpg" },
  { id: 5, name: "Palette de coloris logo poitrine", price: 7000, oldPrice: 8000, desc: "Aperçu du logo signature Goat Sn (étoile et corde) décliné sur toute la gamme de couleurs : blanc, noir, rose, vert menthe et beige.", cat: ["homme"], tags: ["promo"], img: "images/image2.jpg" },
  { id: 6, name: "T-shirt Vert Menthe Goat Sn", price: 7000, oldPrice: null, desc: "T-shirt vert menthe avec logo signature rose/noir sur la poitrine, et texte GOATSN épineux rose et noir dans le dos.", cat: ["homme", "femme"], tags: ["nouveau"], img: "images/image8.jpg" },
  { id: 7, name: "T-shirt Rose Pâle Goat Sn", price: 7000, oldPrice: null, desc: "T-shirt rose pâle avec logo signature bordeaux/noir sur la poitrine, et texte GOATSN épineux bordeaux et noir dans le dos.", cat: ["femme", "tshirt"], tags: [], img: "images/image7.jpg" },
  { id: 8, name: "T-shirt Beige Goat Sn", price: 7000, oldPrice: null, desc: "T-shirt beige avec logo signature (étoile et corde) sur la poitrine, et grand texte GOATSN épineux marron dans le dos.", cat: ["homme"], tags: [], img: "images/image9.jpg" },
  { id: 9, name: "T-shirt Goat Sn marionnette blanc", price: 7000, oldPrice:8000, desc: "T-shirt oversize blanc avec visuel noir et rouge : deux mains façon marionnettiste tenant des fils reliés à une chèvre et une liasse de billets, logo GOAT SN en lettres rouges dégoulinantes. Petit motif discret devant, grand visuel identique dans le dos.", cat: ["femme"], tags: ["promo"], img: "images/image15.jpg" },
  { id: 10, name: "T-shirt Goat Sn chevreau ", price: 7000, oldPrice: null, desc: "T-shirt au design épuré mettant en scène un chevreau perché sur des pierres, avec le lettrage Goat SN au style gothique. Disponible en blanc cassé, noir et rose. Un chevreau devant, deux au dos.", cat: ["homme", "femme", "tshirt"], tags: ["nouveau"], img: "images/image14.jpg" },
  { id: 11, name: "Crop Top Goat Sn Chevreau", price: 7000, oldPrice: null, desc: "Version crop top féminin du design chevreau sur pierres, décliné en blanc, noir et rose. Coupe courte et moderne, logo gothique Goat SN.", cat: ["femme"], tags: [], img: "images/image13.jpg" },
  { id: 12, name: "T-shirt Greatest Of All Time – Senegal 2025", price: 7000, oldPrice:8000, desc: "Édition spéciale avec la mention Greatest Of All Time et le logo doré GOAT SN Senegal 2025. Petit logo assorti dans le dos. Disponible en noir et blanc.", cat: ["homme"], tags: ["promo"], img: "images/image11.jpg" },
  { id: 13, name: "Pull Rose Pureté", price: 8000, oldPrice: null, desc: "Pull blanc avec un chevreau rose et noir. Un style doux et lumineux qui attire l’œil sans en faire trop.", cat: ["femme", "pull"], tags: ["nouveau"], img: "images/image17.jpg" },
  { id: 14, name: "Pull Azur", price: 8000, oldPrice: null, desc: "Pull blanc avec un chevreau et une signature bleus. Frais et net, facile à porter avec un jean.", cat: ["homme", "femme", "pull"], tags: ["nouveau"], img: "images/image18.jpg" },
  { id: 15, name: "Pull Émeraude", price: 8000, oldPrice: null, desc: "Pull blanc avec des motifs verts. Une touche de couleur affirmée pour sortir du lot.", cat: ["homme", "femme", "pull"], tags: ["nouveau"], img: "images/image19.jpg" },
  { id: 16, name: "Pull Terre", price: 8000, oldPrice: null, desc: "Pull gris chiné avec un chevreau brun et beige. Sobre et élégant, pour tous les jours.", cat: ["homme", "femme", "pull"], tags: ["nouveau"], img: "images/image20.jpg" },
  { id: 17, name: "Pull Rose Urbain", price: 8000, oldPrice: null, desc: "Pull gris chiné avec des motifs roses. Un mélange de douceur et de streetwear.", cat: ["femme", "pull"], tags: ["nouveau"], img: "images/image21.jpg" },
  { id: 18, name: "Pull Rose Nuit", price: 8000, oldPrice: null, desc: "Pull noir avec des motifs roses. Un contraste fort qui fait ressortir le logo.", cat: ["femme", "pull"], tags: ["nouveau"], img: "images/image22.jpg" },
  { id: 19, name: "Pull Bleu Nuit", price: 8000, oldPrice: null, desc: "Pull noir avec des motifs bleus. Un look profond et moderne, idéal pour le soir.", cat: ["homme", "femme", "pull"], tags: ["nouveau"], img: "images/image23.jpg" },
  { id: 20, name: "Pull Sahel", price: 8000, oldPrice: null, desc: "Pull crème avec un chevreau brun. Des tons chauds et naturels, très chic.", cat: ["homme", "femme", "pull"], tags: ["nouveau"], img: "images/image24.jpg" },
  { id: 21, name: "Top Signature Rose", price: 8000, oldPrice: null, desc: "Haut femme noir à manches longues, coupe ajustée et froncée, avec le chevreau rose sur la poitrine.", cat: ["femme"], tags: ["nouveau"], img: "images/image26.jpg" },
];

/* -------- Utils -------- */
const fmtFCFA = n => n.toLocaleString("fr-FR").replace(/\u202f|,/g, " ") + " FCFA";
// Si "seed" ressemble à un chemin/URL réel (contient "/" ou "http" ou une extension image),
// on l'utilise tel quel. Sinon, on génère une image de remplacement automatique.
function productImg(seed) {
  const looksLikeRealPath = /^https?:\/\//.test(seed) || seed.includes("/") || /\.(jpg|jpeg|png|webp|avif)$/i.test(seed);
  return looksLikeRealPath ? seed : `https://picsum.photos/seed/${seed}/700/880`;
}
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));

/* -------- Loader -------- */
window.addEventListener("load", () => {
  setTimeout(() => qs("#loader").classList.add("done"), 500);
});

/* -------- Header scroll state -------- */
const header = qs("#siteHeader");
const onScrollHeader = () => header.classList.toggle("scrolled", window.scrollY > 40);
onScrollHeader();
window.addEventListener("scroll", onScrollHeader, { passive: true });

/* -------- Mobile nav -------- */
const burger = qs("#burgerBtn");
const mainNav = qs("#mainNav");
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  mainNav.classList.toggle("open");
});
qsa(".nav-link").forEach(l => l.addEventListener("click", () => {
  burger.classList.remove("open");
  mainNav.classList.remove("open");
}));

/* -------- Logo interactif (hero) : tilt souris + tap tactile -------- */
const heroLogoWrap = qs("#heroLogoWrap");
const heroLogoInner = qs("#heroLogoInner");

if (heroLogoInner) {
  // Tilt 3D qui suit la souris (desktop)
  heroLogoInner.addEventListener("mousemove", (e) => {
    const rect = heroLogoInner.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    heroLogoInner.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 22}deg) scale(1.06)`;
  });
  heroLogoInner.addEventListener("mouseleave", () => {
    heroLogoInner.style.transform = "";
  });

  // Animation "explosion élégante" au tap / clic (mobile + desktop)
  function triggerLogoPulse() {
    heroLogoInner.classList.remove("tapped");
    heroLogoWrap.classList.remove("tapped");
    void heroLogoInner.offsetWidth; // reset animation
    heroLogoInner.classList.add("tapped");
    heroLogoWrap.classList.add("tapped");
    setTimeout(() => {
      heroLogoInner.classList.remove("tapped");
      heroLogoWrap.classList.remove("tapped");
    }, 1000);
  }
  heroLogoInner.addEventListener("click", triggerLogoPulse);
  heroLogoInner.addEventListener("touchstart", triggerLogoPulse, { passive: true });
}

/* -------- Logo interactif (header) : petit tap élégant -------- */
const navBrandMark = qs(".brand-mark");
if (navBrandMark) {
  function triggerNavLogoTap(e) {
    navBrandMark.classList.remove("tapped");
    void navBrandMark.offsetWidth;
    navBrandMark.classList.add("tapped");
    setTimeout(() => navBrandMark.classList.remove("tapped"), 650);
  }
  navBrandMark.addEventListener("touchstart", triggerNavLogoTap, { passive: true });
}

/* -------- Scroll cue -------- */
qs("#scrollCue").addEventListener("click", () => {
  qs("#categories").scrollIntoView({ behavior: "smooth" });
});

/* -------- Reveal on scroll -------- */
const revealTargets = qsa("section .reveal-up, .product-card");
revealTargets.forEach(el => el.classList.add("on-scroll"));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function observeReveals() {
  qsa(".on-scroll:not(.in)").forEach(el => io.observe(el));
}

/* =========================================================
   Rendu des produits
   ========================================================= */
const grid = qs("#productGrid");
let activeFilter = "tous";

function matchesFilter(product, filter) {
  if (filter === "tous") return true;
  if (filter === "nouveau" || filter === "promo") return product.tags.includes(filter);
  return product.cat.includes(filter);
}

function renderProducts() {
  const list = PRODUCTS.filter(p => matchesFilter(p, activeFilter));
  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML = `<p class="no-results">Aucune pièce dans cette catégorie pour le moment.</p>`;
    return;
  }

  list.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animationDelay = `${(i % 8) * 0.06}s`;

    const badge = p.tags.includes("nouveau")
      ? `<span class="product-badge badge-nouveau">Nouveau</span>`
      : p.tags.includes("promo")
        ? `<span class="product-badge badge-promo">Promo</span>`
        : "";

    const priceRow = p.oldPrice
      ? `<span class="product-price">${fmtFCFA(p.price)}</span><span class="product-price-old">${fmtFCFA(p.oldPrice)}</span>`
      : `<span class="product-price">${fmtFCFA(p.price)}</span>`;

    card.innerHTML = `
      <div class="product-media">
        ${badge}
        <svg class="product-star" viewBox="0 0 100 100"><use href="#star-shape"></use></svg>
        <img src="${productImg(p.img)}" alt="${p.name}" loading="lazy">
        <div class="product-actions">
          <button class="btn btn-add" data-add="${p.id}">Ajouter</button>
          <button class="btn btn-order" data-order="${p.id}">Commander</button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-price-row">${priceRow}</div>
      </div>
    `;
    grid.appendChild(card);
  });

  observeReveals();
}

/* -------- Filtres -------- */
function setFilter(filter) {
  activeFilter = filter;
  qsa(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.filter === filter));
  renderProducts();
}

qsa(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => setFilter(chip.dataset.filter));
});

// liens catégories / footer / nav qui pointent vers un filtre
qsa("[data-filter]").forEach(el => {
  if (el.classList.contains("filter-chip")) return;
  el.addEventListener("click", (e) => {
    const f = el.dataset.filter;
    setFilter(f);
    setTimeout(() => qs("#collection").scrollIntoView({ behavior: "smooth" }), 60);
  });
});

/* =========================================================
   Panier
   ========================================================= */
let cart = []; // { id, qty }

const cartDrawer = qs("#cartDrawer");
const cartBackdrop = qs("#cartBackdrop");
const cartItemsEl = qs("#cartItems");
const cartEmptyEl = qs("#cartEmpty");
const cartTotalEl = qs("#cartTotal");
const cartCountEl = qs("#cartCount");

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}
qs("#cartBtn").addEventListener("click", openCart);
qs("#closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

function addToCart(id, qty = 1) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  renderCart();
  bumpCartCount();
  const p = PRODUCTS.find(x => x.id === id);
  showToast(`${p.name} ajouté au panier`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else renderCart();
}

function cartTotal() {
  return cart.reduce((sum, i) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return sum + p.price * i.qty;
  }, 0);
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = count;

  if (!cart.length) {
    cartEmptyEl.classList.remove("hide");
    cartItemsEl.innerHTML = "";
  } else {
    cartEmptyEl.classList.add("hide");
    cartItemsEl.innerHTML = cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return `
        <div class="cart-item">
          <img src="${productImg(p.img)}" alt="${p.name}">
          <div>
            <p class="cart-item-name">${p.name}</p>
            <p class="cart-item-variant">${fmtFCFA(p.price)} / unité</p>
            <div class="qty-control">
              <button data-qty-minus="${p.id}" aria-label="Diminuer">−</button>
              <span>${i.qty}</span>
              <button data-qty-plus="${p.id}" aria-label="Augmenter">+</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:end;justify-content:space-between;">
            <button class="cart-item-remove" data-remove="${p.id}">Retirer</button>
            <span class="cart-item-price">${fmtFCFA(p.price * i.qty)}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  cartTotalEl.textContent = fmtFCFA(cartTotal());
}

function bumpCartCount() {
  cartCountEl.classList.remove("bump");
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add("bump");
}

// délégation d'événements pour le panier
cartItemsEl.addEventListener("click", (e) => {
  const plus = e.target.closest("[data-qty-plus]");
  const minus = e.target.closest("[data-qty-minus]");
  const remove = e.target.closest("[data-remove]");
  if (plus) changeQty(Number(plus.dataset.qtyPlus), 1);
  if (minus) changeQty(Number(minus.dataset.qtyMinus), -1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

qs("#clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

// délégation d'événements pour la grille produits
grid.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const orderBtn = e.target.closest("[data-order]");
  if (addBtn) addToCart(Number(addBtn.dataset.add));
  if (orderBtn) {
    const id = Number(orderBtn.dataset.order);
    addToCart(id);
    setTimeout(() => sendWhatsappOrder(), 250);
  }
});

/* =========================================================
   Commande WhatsApp
   ========================================================= */
function buildWhatsappMessage() {
  if (!cart.length) return null;
  const lines = [];
  lines.push("🐐 *NOUVELLE COMMANDE — GOAT SN*");
  lines.push("");
  cart.forEach(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    lines.push(`• ${p.name}`);
    lines.push(`   Quantité : ${i.qty}  •  Prix unitaire : ${fmtFCFA(p.price)}`);
    lines.push(`   Sous-total : ${fmtFCFA(p.price * i.qty)}`);
    lines.push("");
  });
  lines.push(`*TOTAL : ${fmtFCFA(cartTotal())}*`);
  lines.push("");
  lines.push("Merci de me confirmer la disponibilité et les modalités de livraison 🙏");
  return lines.join("\n");
}

function sendWhatsappOrder() {
  const message = buildWhatsappMessage();
  if (!message) {
    showToast("Ton panier est vide");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

qs("#orderWhatsapp").addEventListener("click", sendWhatsappOrder);

qs("#whatsappFollow").addEventListener("click", (e) => {
  e.preventDefault();
  const msg = "Salut Goat Sn 👋 Je veux rejoindre le cercle pour les nouveautés et ventes privées.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});
qs("#whatsappContact").addEventListener("click", (e) => {
  e.preventDefault();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
});

/* =========================================================
   Toast
   ========================================================= */
let toastTimer = null;
function showToast(msg) {
  const toast = qs("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* =========================================================
   Init
   ========================================================= */
renderProducts();
renderCart();
observeReveals();