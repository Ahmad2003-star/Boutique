/**
 * MAISON NOVA — Marketplace
 * app.js — Logique principale
 *
 * TABLE DES MATIÈRES
 * ──────────────────
 *  1. DONNÉES INITIALES     – Produits et vendeurs de démo
 *  2. STATE                 – Variables globales de l'application
 *  3. PERSISTENCE           – Sauvegarde localStorage
 *  4. NAVIGATION            – Modes acheteur / vendeur / hero
 *  5. VENDEURS              – Rendu de la liste des vendeurs
 *  6. CATÉGORIES            – Filtres et chips de catégories
 *  7. PRODUITS              – Rendu de la grille produits
 *  8. PANIER                – Ajout, quantités, total
 *  9. CART TOTALS           – Calcul sous-total + livraison
 * 10. CHECKOUT              – Tunnel de commande multi-étapes
 * 11. CHECKOUT & PAIEMENT   – Mobile Money, Carte, Cash, Virement
 * 12. MODAL PRODUIT         – Galerie, détails, produits similaires
 * 13. UPLOAD MÉDIAS         – Photos et vidéos produits
 * 14. SELLER DASHBOARD      – Tableau de bord vendeur
 * 15. HISTORIQUE COMMANDES  – Affichage des commandes reçues
 * 16. AUTH SYSTEM           – Inscription / Connexion vendeur
 * 17. TOAST                 – Notifications temporaires
 * 18. STATS HERO            – Animation des compteurs
 * 19. INIT                  – Initialisation au chargement
 */

// ─── DONNÉES INITIALES ──────────────────────────────────
const VENDEURS_INIT = [
  { id:'v1', nom:'Amara Boutique', avatar:'👒', badge:'Vérifié', produits:0, note:4.9, whatsapp:'+22900000001' },
  { id:'v2', nom:'Koffi & Fils', avatar:'🧶', badge:'Vérifié', produits:0, note:4.7, whatsapp:'+22900000002' },
  { id:'v3', nom:'Chez Fatou', avatar:'🌺', badge:'Nouveau', produits:0, note:4.5, whatsapp:'+22900000003' },
];

const PRODUITS_INIT = [
  { id:1, nom:"Montre Classique Or", prix:85000, stock:12, categorie:"Accessoires", emoji:"⌚", badge:"Populaire", desc:"Montre analogique élégante avec bracelet en cuir véritable. Mouvement à quartz japonais, boîtier acier plaqué or.", rating:5, features:["Bracelet cuir véritable","Boîtier acier plaqué or","Étanchéité 30m","Garantie 2 ans"], vendeurId:'v1', livraison:'both' },
  { id:2, nom:"Sac en Cuir Brun", prix:45000, stock:5, categorie:"Maroquinerie", emoji:"👜", badge:null, desc:"Sac artisanal fabriqué en cuir véritable tannage végétal. Doublure tissu qualité, fermetures YKK, coutures renforcées.", rating:4, features:["Cuir tannage végétal","Fermeture magnétique","3 compartiments","Fabriqué à la main"], vendeurId:'v2', livraison:'both' },
  { id:3, nom:"Parfum Oud Royal", prix:62000, stock:20, categorie:"Parfumerie", emoji:"🧴", badge:"Nouveau", desc:"Fragrance orientale aux notes de bois de santal et d'oud. Tête : bergamote. Cœur : oud, patchouli. Fond : santal.", rating:5, features:["Flacon 100ml","Notes boisées & florales","Longue tenue 12h+","Fabriqué en France"], vendeurId:'v3', livraison:'domicile' },
  { id:4, nom:"Chemise Lin Blanc", prix:18500, stock:30, categorie:"Vêtements", emoji:"👔", badge:null, desc:"Chemise légère en lin pur, idéale pour l'été. Tissu respirant, coupe droite légèrement décontractée.", rating:4, features:["100% lin naturel","Coupe droite","Lavable en machine","Tailles XS–XXL"], vendeurId:'v1', livraison:'both' },
  { id:5, nom:"Thé Darjeeling Premium", prix:8900, stock:50, categorie:"Épicerie fine", emoji:"🍵", badge:"Bestseller", desc:"Thé noir premier flush, récolte d'altitude de Darjeeling. Notes muscatées et légèrement fleuries.", rating:5, features:["Premier flush 2024","Altitude 2000m","Boîte 100g","Sans additifs"], vendeurId:'v2', livraison:'both' },
  { id:6, nom:"Lampe Artisanale Cuivre", prix:35000, stock:3, categorie:"Décoration", emoji:"🏮", badge:"Rare", desc:"Lampe de table en cuivre martelé à la main par des artisans locaux. Abat-jour en parchemin naturel.", rating:5, features:["Cuivre martelé main","Abat-jour parchemin","Ampoule E27 incluse","Câble textile 1.8m"], vendeurId:'v3', livraison:'retrait' },
  { id:7, nom:"Livre d'Art Édition Luxe", prix:24000, stock:8, categorie:"Culture", emoji:"📚", badge:null, desc:"Coffret illustré sur l'architecture africaine contemporaine. 320 pages, photographies HD, textes bilingues.", rating:4, features:["320 pages couleur","Reliure cousue main","Format 30x30cm","Préface signée"], vendeurId:'v1', livraison:'both' },
  { id:8, nom:"Huile d'Argan Pure", prix:12500, stock:40, categorie:"Cosmétiques", emoji:"🫙", badge:null, desc:"Huile cosmétique 100% pure, pressée à froid au Maroc. Usage visage, corps et cheveux. Certifiée bio.", rating:4, features:["100% biologique","Pressée à froid","Flacon 50ml","Multi-usage"], vendeurId:'v2', livraison:'both' },
  { id:9, nom:"Ceinture Crocodile", prix:55000, stock:0, categorie:"Maroquinerie", emoji:"🔗", badge:null, desc:"Ceinture de luxe en cuir embossé croco, boucle dorée brossée. Largeur 3.5cm, tailles 85–110cm.", rating:4, features:["Cuir embossé croco","Boucle dorée brossée","Largeur 3.5cm","Tailles 85–110cm"], vendeurId:'v3', livraison:'retrait' },
  { id:10, nom:"Carnet Vélin Premium", prix:7200, stock:60, categorie:"Papeterie", emoji:"📓", badge:null, desc:"Carnet couverture rigide, papier vélin ivoire 120g. 200 pages, élastique, marque-page, poche intérieure.", rating:4, features:["200 pages 120g","Couverture rigide","Élastique & ruban","Poche intérieure"], vendeurId:'v1', livraison:'both' },
  { id:11, nom:"Foulard Soie Imprimé", prix:29500, stock:15, categorie:"Vêtements", emoji:"🧣", badge:"Nouveau", desc:"Foulard 100% soie avec motifs wax contemporains. Dimensions 90x90cm, ourlets roulés à la main.", rating:5, features:["100% soie naturelle","90 × 90 cm","Ourlets roulés main","Motifs wax exclusifs"], vendeurId:'v2', livraison:'both' },
  { id:12, nom:"Café Éthiopien Torréfié", prix:6800, stock:25, categorie:"Épicerie fine", emoji:"☕", badge:null, desc:"Café de spécialité Yirgacheffe, notes fruitées et florales. Torréfaction artisanale légère.", rating:5, features:["Origine Yirgacheffe","Torréfaction légère","Sachet 250g","Mouture au choix"], vendeurId:'v3', livraison:'domicile' },
];

const EMOJIS = ['📦','👗','👠','👜','⌚','🧴','🍵','☕','🌿','💍','🎁','🏺','🧸','📚','🖼','🕯','🧶','🍫','🫙','🔗','👔','🧣','🏮','📓'];

// ─── STATE ──────────────────────────────────────────────
let PRODUITS = JSON.parse(localStorage.getItem('mn_produits') || 'null') || PRODUITS_INIT;
let VENDEURS = JSON.parse(localStorage.getItem('mn_vendeurs') || 'null') || VENDEURS_INIT;
let cart = {};
let currentMode = 'hero';
let activeFilter = '';
let activeSeller = '';
let selectedDelivery = 'domicile';
let modalProductId = null;
let modalQty = 1;
// Paiement
let currentStep = 1;
let selectedPayMethod = 'mobile';
let selectedOperator = 'MTN';
let orderRef = '';
// Historique commandes
let COMMANDES = JSON.parse(localStorage.getItem('mn_commandes') || '[]');

// ─── PERSISTENCE ─────────────────────────────────────────
function save() {
  try {
    localStorage.setItem('mn_produits', JSON.stringify(PRODUITS));
    localStorage.setItem('mn_vendeurs', JSON.stringify(VENDEURS));
  } catch(e) {}
}

// ─── MODE SWITCHING ──────────────────────────────────────
function goToMode(mode) {
  currentMode = mode;
  document.getElementById('heroSection').style.display = 'none';
  document.getElementById('appLayout').style.display = 'flex';

  document.getElementById('tabBuyer').classList.toggle('active', mode === 'buyer');
  document.getElementById('tabSeller').classList.toggle('active', mode === 'seller');
  document.getElementById('buyerMode').style.display = mode === 'buyer' ? 'block' : 'none';
  document.getElementById('sellerMode').style.display = mode === 'seller' ? 'block' : 'none';
  document.getElementById('mainSidebar').style.display = mode === 'buyer' ? 'flex' : 'none';

  if (mode === 'buyer') { renderSellers(); renderCatChips(); renderFilterCats(); renderProducts(); }
  if (mode === 'seller') renderSellerDashboard();
}

// ─── SELLERS ─────────────────────────────────────────────
function renderSellers() {
  const list = document.getElementById('sellersList');
  const counts = {};
  PRODUITS.forEach(p => counts[p.vendeurId] = (counts[p.vendeurId] || 0) + 1);

  list.innerHTML = `
    <div class="seller-card ${activeSeller===''?'active':''}" onclick="filterBySeller('')">
      <div class="seller-avatar">🏪</div>
      <div class="seller-info">
        <div class="seller-name">Tous les vendeurs</div>
        <div class="seller-meta">${PRODUITS.length} produits</div>
      </div>
    </div>` +
    VENDEURS.map(v => `
      <div class="seller-card ${activeSeller===v.id?'active':''}" onclick="filterBySeller('${v.id}')">
        <div class="seller-avatar">${v.avatar}</div>
        <div class="seller-info">
          <div class="seller-name">${v.nom}</div>
          <div class="seller-meta">⭐ ${v.note} · ${counts[v.id]||0} produits</div>
        </div>
        <span class="seller-badge ${v.badge==='Vérifié'?'verified-badge':''}">${v.badge}</span>
      </div>`).join('');
}

function filterBySeller(id) {
  activeSeller = id;
  renderSellers();
  renderProducts();
}

// ─── CATEGORIES ──────────────────────────────────────────
function renderCatChips() {
  const cats = ['Tous', ...new Set(PRODUITS.map(p => p.categorie))];
  document.getElementById('catChips').innerHTML = cats.map(c =>
    `<button class="cat-chip ${activeFilter===''&&c==='Tous'||activeFilter===c?'active':''}" onclick="setFilter('${c==='Tous'?'':c}')">${c}</button>`
  ).join('');
}

function setFilter(cat) {
  activeFilter = cat;
  renderCatChips();
  renderProducts();
}

function renderFilterCats() {
  const sel = document.getElementById('filterCat');
  const cats = [...new Set(PRODUITS.map(p => p.categorie))];
  sel.innerHTML = '<option value="">Toutes les catégories</option>' +
    cats.map(c => `<option value="${c}">${c}</option>`).join('');
}

// ─── PRODUCTS ────────────────────────────────────────────
function renderProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const sortVal = document.getElementById('sortSelect').value;
  const catFilter = document.getElementById('filterCat').value;
  const deliveryFilter = document.getElementById('filterDelivery').value;
  const priceMin = parseFloat(document.getElementById('priceMin').value) || 0;
  const priceMax = parseFloat(document.getElementById('priceMax').value) || Infinity;

  let filtered = PRODUITS.filter(p => {
    const matchSeller = !activeSeller || p.vendeurId === activeSeller;
    const matchCat = !activeFilter && !catFilter ? true : (activeFilter ? p.categorie === activeFilter : p.categorie === catFilter);
    const matchSearch = !query || p.nom.toLowerCase().includes(query) || p.categorie.toLowerCase().includes(query);
    const matchPrice = p.prix >= priceMin && p.prix <= priceMax;
    const matchDelivery = !deliveryFilter || p.livraison === deliveryFilter || p.livraison === 'both';
    return matchSeller && matchCat && matchSearch && matchPrice && matchDelivery;
  });

  // Sort
  if (sortVal === 'price-asc') filtered.sort((a,b) => a.prix - b.prix);
  else if (sortVal === 'price-desc') filtered.sort((a,b) => b.prix - a.prix);
  else if (sortVal === 'rating') filtered.sort((a,b) => b.rating - a.rating);
  else if (sortVal === 'stock') filtered.sort((a,b) => b.stock - a.stock);

  document.getElementById('productCountLabel').textContent = `(${filtered.length})`;

  const grid = document.getElementById('productsGrid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="no-results"><div class="no-results-icon">🔍</div><p>Aucun produit trouvé</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const vendeur = VENDEURS.find(v => v.id === p.vendeurId) || { nom:'Vendeur', avatar:'🏪' };
    const stockClass = p.stock === 0 ? 'out' : p.stock <= 5 ? 'low' : '';
    const stockText = p.stock === 0 ? 'Rupture' : p.stock <= 5 ? `Seulement ${p.stock}` : `${p.stock} en stock`;
    const badgeClass = p.badge === 'Nouveau' ? 'new' : '';
    const media = p.media && p.media.length > 0;
    const firstMedia = media ? p.media[0] : null;
    const mediaCount = media ? p.media.length : 0;

    let imageHtml = '';
    if (firstMedia && firstMedia.type === 'image') {
      imageHtml = `<img class="product-image-real" src="${firstMedia.data}" onclick="openModal(${p.id})" alt="${p.nom}">`;
    } else if (firstMedia && firstMedia.type === 'video') {
      imageHtml = `<video class="product-image-real-video" src="${firstMedia.data}" muted loop autoplay playsinline></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;cursor:pointer" onclick="openModal(${p.id})">
          <span style="font-size:2rem;background:rgba(0,0,0,0.4);border-radius:50%;width:48px;height:48px;display:flex;align-items:center;justify-content:center">▶</span>
        </div>`;
    } else {
      imageHtml = `<span style="font-size:3.5rem;cursor:pointer" onclick="openModal(${p.id})">${p.emoji}</span>`;
    }

    const dotsHtml = mediaCount > 1
      ? `<div class="media-indicator">${p.media.map((_,i) => `<div class="media-dot ${i===0?'active':''}"></div>`).join('')}</div>` : '';

    return `
      <div class="product-card">
        ${p.badge ? `<div class="product-badge ${badgeClass}">${p.badge}</div>` : ''}
        <div class="product-image" style="${media?'padding:0;overflow:hidden;':''}">
          ${imageHtml}
          ${dotsHtml}
          <div class="seller-tag">${vendeur.nom}</div>
        </div>
        <div class="product-info">
          <div class="product-category">${p.categorie}</div>
          <div class="product-name" onclick="openModal(${p.id})">${p.nom}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-footer">
            <div class="product-price">${p.prix.toLocaleString('fr-FR')} <span>FCFA</span></div>
            <div class="stock-indicator">
              <div class="stock-dot ${stockClass}"></div>${stockText}
            </div>
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})" ${p.stock===0?'disabled':''}>
            ${p.stock===0?'Indisponible':'+ Ajouter au panier'}
          </button>
        </div>
      </div>`;
  }).join('');
}

// ─── PANIER ──────────────────────────────────────────────
function addToCart(id) {
  const prod = PRODUITS.find(p => p.id === id);
  if (!prod || prod.stock === 0) return;
  if (cart[id]) {
    if (cart[id].qty >= prod.stock) { showToast('Stock maximum atteint !'); return; }
    cart[id].qty++;
  } else {
    cart[id] = { ...prod, qty:1 };
  }
  updateCartUI();
  showToast(`${prod.emoji} ${prod.nom} ajouté au panier`);
}

function updateQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartUI();
}

function selectDelivery(mode) {
  selectedDelivery = mode;
  document.getElementById('optDomicile').classList.toggle('selected', mode==='domicile');
  document.getElementById('optRetrait').classList.toggle('selected', mode==='retrait');
  updateCartUI();
}

function updateCartUI() {
  const items = Object.values(cart);
  const subtotal = items.reduce((s,i) => s + i.prix * i.qty, 0);
  const deliveryFee = selectedDelivery === 'domicile' && items.length > 0 ? 2000 : 0;
  const total = subtotal + deliveryFee;
  const count = items.reduce((s,i) => s + i.qty, 0);

  document.getElementById('cartCount').textContent = count;

  const cartItems = document.getElementById('cartItems');
  if (!items.length) {
    cartItems.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Votre panier est vide</p></div>`;
  } else {
    cartItems.innerHTML = items.map(item => {
      const vendeur = VENDEURS.find(v => v.id === item.vendeurId) || { nom:'Vendeur' };
      return `
        <div class="cart-item">
          <div class="cart-item-icon">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.nom}</div>
            <div class="cart-item-seller">Vendeur : ${vendeur.nom}</div>
            <div class="cart-item-price">${(item.prix * item.qty).toLocaleString('fr-FR')} FCFA</div>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
          </div>
        </div>`;
    }).join('');
  }
  document.getElementById('cartTotal').textContent = total.toLocaleString('fr-FR') + ' FCFA';
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
}

// ─── CART TOTALS ─────────────────────────────────────────
function getCartTotals() {
  const items = Object.values(cart);
  const subtotal = items.reduce((s,i) => s + i.prix * i.qty, 0);
  const deliveryFee = selectedDelivery === 'domicile' && items.length > 0 ? 2000 : 0;
  return { items, subtotal, deliveryFee, total: subtotal + deliveryFee };
}


// ─── MODAL ───────────────────────────────────────────────
let gallerySlides = [];
let galleryIndex = 0;

function openModal(id) {
  const p = PRODUITS.find(x => x.id === id);
  if (!p) return;
  modalProductId = id; modalQty = 1;
  const vendeur = VENDEURS.find(v => v.id === p.vendeurId) || { nom:'Vendeur', avatar:'🏪', note:4.5, badge:'—' };

  // Build gallery slides: media first, then fallback emoji
  gallerySlides = [];
  if (p.media && p.media.length) {
    gallerySlides = p.media.map(m => ({ type: m.type, data: m.data }));
  } else {
    gallerySlides = [{ type: 'emoji', data: p.emoji }];
  }
  galleryIndex = 0;
  renderGallery(gallerySlides, galleryIndex);

  document.getElementById('modalCat').textContent = p.categorie;
  document.getElementById('modalTitle').textContent = p.nom;
  document.getElementById('modalPrice').textContent = p.prix.toLocaleString('fr-FR');
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalQtyVal').textContent = 1;
  document.getElementById('modalSellerName').textContent = `${vendeur.avatar} ${vendeur.nom}`;
  document.getElementById('modalSellerMeta').textContent = `⭐ ${vendeur.note} · ${vendeur.badge}`;
  document.getElementById('modalBadgeImg').innerHTML = p.badge ? `<div style="background:var(--rust);color:#fff;font-size:0.65rem;padding:3px 10px;display:inline-block;margin-bottom:8px;letter-spacing:1px;text-transform:uppercase;font-weight:600">${p.badge}</div>` : '';

  document.getElementById('modalRating').innerHTML = [1,2,3,4,5].map(i =>
    `<span class="star${i>p.rating?' empty':''}">★</span>`).join('') +
    `<span style="font-size:0.72rem;color:var(--muted);margin-left:6px">${p.rating}/5</span>`;

  document.getElementById('modalFeatures').innerHTML = (p.features||[]).map(f =>
    `<div class="modal-feature"><span class="modal-feature-icon">✦</span>${f}</div>`).join('');

  const dot = p.stock===0?'out':p.stock<=5?'low':'';
  const txt = p.stock===0?'Rupture de stock':p.stock<=5?`⚠️ Seulement ${p.stock} restants`:`✅ En stock (${p.stock} disponibles)`;
  document.getElementById('modalStock').innerHTML = `<div class="stock-dot ${dot}" style="width:8px;height:8px"></div><span>${txt}</span>`;

  const addBtn = document.getElementById('modalAddBtn');
  addBtn.disabled = p.stock === 0;
  addBtn.textContent = p.stock === 0 ? 'Indisponible' : '🛒 Ajouter au panier';

  const similar = PRODUITS.filter(x => x.categorie===p.categorie && x.id!==p.id).slice(0,3);
  const other = PRODUITS.filter(x => x.categorie!==p.categorie && x.id!==p.id).slice(0,2);
  document.getElementById('similarGrid').innerHTML = [...similar,...other].slice(0,5).map(s => {
    const thumb = s.media && s.media.length && s.media[0].type==='image'
      ? `<img src="${s.media[0].data}" style="width:100%;height:70px;object-fit:cover;border-radius:2px;margin-bottom:6px">`
      : `<div class="similar-emoji">${s.emoji}</div>`;
    return `<div class="similar-card" onclick="openModal(${s.id})">${thumb}<div class="similar-name">${s.nom}</div><div class="similar-price">${s.prix.toLocaleString('fr-FR')} FCFA</div></div>`;
  }).join('');

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderGallery(slides, idx) {
  const gallery = document.getElementById('modalGallery');
  const prev = document.getElementById('galleryPrev');
  const next = document.getElementById('galleryNext');
  const dotsEl = document.getElementById('galleryDots');

  // Remove old slides
  gallery.querySelectorAll('.modal-gallery-slide').forEach(el => el.remove());

  slides.forEach((s, i) => {
    const slide = document.createElement('div');
    slide.className = 'modal-gallery-slide' + (i === idx ? ' active' : '');
    if (s.type === 'image') {
      slide.innerHTML = `<img src="${s.data}" style="width:100%;height:100%;object-fit:cover">`;
    } else if (s.type === 'video') {
      slide.innerHTML = `<video src="${s.data}" controls style="width:100%;height:100%;object-fit:cover"></video>`;
    } else {
      slide.innerHTML = `<span class="gallery-emoji">${s.data}</span>`;
    }
    gallery.insertBefore(slide, prev);
  });

  const show = slides.length > 1;
  prev.style.display = show ? 'flex' : 'none';
  next.style.display = show ? 'flex' : 'none';
  dotsEl.innerHTML = show ? slides.map((_,i) =>
    `<button class="gallery-dot ${i===idx?'active':''}" onclick="goToSlide(${i})"></button>`
  ).join('') : '';
}

function galleryNav(dir) {
  galleryIndex = (galleryIndex + dir + gallerySlides.length) % gallerySlides.length;
  renderGallery(gallerySlides, galleryIndex);
}

function goToSlide(i) {
  galleryIndex = i;
  renderGallery(gallerySlides, galleryIndex);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function handleModalClick(e) { if (e.target === document.getElementById('modalOverlay')) closeModal(); }
function changeModalQty(d) {
  const p = PRODUITS.find(x => x.id===modalProductId);
  if (!p) return;
  modalQty = Math.max(1, Math.min(modalQty+d, p.stock));
  document.getElementById('modalQtyVal').textContent = modalQty;
}
function addFromModal() {
  const p = PRODUITS.find(x => x.id===modalProductId);
  if (!p||p.stock===0) return;
  for (let i=0;i<modalQty;i++) addToCart(p.id);
  closeModal();
}
function switchThumb(el, emoji) {
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('modalEmoji').textContent = emoji;
}

// ─── SELLER DASHBOARD ────────────────────────────────────
let currentSellerId = 'v1'; // default seller session

function renderSellerDashboard() {
  const myProds = PRODUITS.filter(p => p.vendeurId === currentSellerId);
  const totalVal = myProds.reduce((s,p) => s + p.prix * p.stock, 0);
  const myOrders = COMMANDES.filter(c => c.items && myProds.some(p => c.items.find(i => i.nom === p.nom)));

  document.getElementById('sellerStatsRow').innerHTML = `
    <div class="seller-stat-card">
      <div class="seller-stat-num">${myProds.length}</div>
      <div class="seller-stat-label">Mes produits</div>
    </div>
    <div class="seller-stat-card">
      <div class="seller-stat-num">${myProds.reduce((s,p)=>s+p.stock,0)}</div>
      <div class="seller-stat-label">Stock total</div>
    </div>
    <div class="seller-stat-card">
      <div class="seller-stat-num">${totalVal.toLocaleString('fr-FR')}</div>
      <div class="seller-stat-label">Valeur stock (FCFA)</div>
    </div>
    <div class="seller-stat-card" style="cursor:pointer;border-color:var(--gold)" onclick="toggleOrderHistory()">
      <div class="seller-stat-num" style="color:var(--green)">${COMMANDES.length}</div>
      <div class="seller-stat-label">Commandes reçues</div>
    </div>`;

  renderMyProducts();
  renderEmojiPicker();
  renderOrderHistory();
}

function renderMyProducts() {
  const myProds = PRODUITS.filter(p => p.vendeurId === currentSellerId);
  const list = document.getElementById('myProductsList');
  document.getElementById('myProductsSubtitle').textContent = myProds.length
    ? `Vous avez ${myProds.length} produit(s) en ligne.`
    : 'Aucun produit publié. Ajoutez votre premier produit ci-dessus !';

  list.innerHTML = myProds.length ? myProds.map(p => {
    const thumb = p.media && p.media.length && p.media[0].type === 'image'
      ? `<img src="${p.media[0].data}" style="width:48px;height:48px;object-fit:cover;border-radius:3px;border:1px solid var(--border)">`
      : `<div class="my-product-emoji">${p.emoji}</div>`;
    return `
    <div class="my-product-row">
      ${thumb}
      <div class="my-product-info">
        <div class="my-product-name">${p.nom}</div>
        <div class="my-product-meta">${p.categorie} · ${p.prix.toLocaleString('fr-FR')} FCFA · Stock : ${p.stock}${p.media&&p.media.length?` · 📷 ${p.media.length} média(s)`:''}</div>
      </div>
      <div class="my-product-actions">
        <button class="action-btn delete" onclick="deleteProduct(${p.id})">🗑 Supprimer</button>
      </div>
    </div>`;}).join('') : `<p style="color:var(--muted);font-size:0.85rem;text-align:center;padding:20px">Aucun produit pour l'instant.</p>`;
}

function renderEmojiPicker() {
  document.getElementById('emojiPicker').innerHTML = EMOJIS.map(e =>
    `<div class="emoji-opt ${e==='📦'?'selected':''}" onclick="selectEmoji('${e}')">${e}</div>`).join('');
}

function selectEmoji(e) {
  document.getElementById('fEmoji').value = e;
  document.querySelectorAll('.emoji-opt').forEach(el => el.classList.toggle('selected', el.textContent===e));
}

// ─── MEDIA UPLOAD ─────────────────────────────────────────
let pendingMedia = []; // [{type:'image'|'video', data:base64, name}]

function handleMediaUpload(event) {
  const files = Array.from(event.target.files);
  const remaining = 5 - pendingMedia.length;
  if (!remaining) { showToast('Maximum 5 fichiers autorisés'); return; }

  const toProcess = files.slice(0, remaining);
  let loaded = 0;

  toProcess.forEach(file => {
    if (file.size > 10 * 1024 * 1024) {
      showToast(`⚠️ "${file.name}" dépasse 10 Mo`); loaded++; return;
    }
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isImage && !isVideo) { loaded++; return; }

    const reader = new FileReader();
    reader.onload = e => {
      pendingMedia.push({ type: isVideo ? 'video' : 'image', data: e.target.result, name: file.name });
      loaded++;
      if (loaded === toProcess.length) renderMediaPreviews();
    };
    reader.readAsDataURL(file);
  });

  // Reset input so same file can be re-added
  event.target.value = '';
}

function renderMediaPreviews() {
  const container = document.getElementById('mediaPreviews');
  container.innerHTML = pendingMedia.map((m, i) => `
    <div class="media-preview-item">
      ${m.type === 'image'
        ? `<img src="${m.data}" alt="${m.name}">`
        : `<video src="${m.data}" muted></video>`}
      <button class="media-preview-remove" onclick="removeMedia(${i})">×</button>
      <span class="media-preview-type">${m.type === 'video' ? '▶ Vidéo' : '🖼 Photo'}</span>
    </div>`).join('');

  // Update upload zone hint
  const zone = document.getElementById('mediaUploadZone');
  const hint = zone.querySelector('.media-upload-hint');
  if (hint) hint.textContent = `${pendingMedia.length}/5 fichier(s) · Cliquez pour en ajouter d'autres`;
}

function removeMedia(index) {
  pendingMedia.splice(index, 1);
  renderMediaPreviews();
}

function addProduct() {
  const nom = document.getElementById('fNom').value.trim();
  const cat = document.getElementById('fCat').value;
  const prix = parseFloat(document.getElementById('fPrix').value);
  const stock = parseInt(document.getElementById('fStock').value);
  const desc = document.getElementById('fDesc').value.trim();
  const emoji = document.getElementById('fEmoji').value;
  const livraison = document.getElementById('fLivraison').value;
  const whatsapp = document.getElementById('fWhatsapp').value.trim();

  if (!nom || !cat || !prix || !stock || !desc) {
    showToast('⚠️ Veuillez remplir tous les champs obligatoires'); return;
  }

  const newId = Math.max(...PRODUITS.map(p=>p.id), 0) + 1;
  PRODUITS.push({
    id: newId, nom, prix, stock, categorie: cat, emoji,
    badge: 'Nouveau', desc, rating: 4.5, features: [],
    vendeurId: currentSellerId, livraison,
    media: pendingMedia.map(m => ({ type: m.type, data: m.data }))
  });

  if (whatsapp) {
    const v = VENDEURS.find(v => v.id === currentSellerId);
    if (v) v.whatsapp = whatsapp;
  }

  save();
  showToast(`✅ "${nom}" publié avec succès !${pendingMedia.length ? ` (${pendingMedia.length} média${pendingMedia.length>1?'s':''})` : ''}`);

  // Reset form
  ['fNom','fPrix','fStock','fDesc','fWhatsapp'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('fCat').value = '';
  document.getElementById('fLivraison').value = 'both';
  selectEmoji('📦');
  pendingMedia = [];
  renderMediaPreviews();

  renderSellerDashboard();
}

function deleteProduct(id) {
  if (!confirm('Supprimer ce produit de la marketplace ?')) return;
  PRODUITS = PRODUITS.filter(p => p.id !== id);
  save();
  renderSellerDashboard();
  showToast('🗑 Produit supprimé');
}

// ─── CHECKOUT & PAIEMENT ─────────────────────────────────
let orderData = {};
let selectedMomoOp = 'MTN';

const MOMO_CONFIG = {
  MTN:  { code: '*133#', logo: 'MTN',  color: '#FFCC00', textColor: '#000', merchant: '+229 01 23 45 67' },
  Moov: { code: '*155#', logo: 'Moov', color: '#0057A8', textColor: '#fff', merchant: '+229 01 98 76 54' },
  Wave: { code: '#Wave', logo: 'W',    color: '#1DC7EA', textColor: '#fff', merchant: '+229 01 11 22 33' },
};

function openCheckout() {
  const items = Object.values(cart);
  if (!items.length) { showToast('Votre panier est vide !'); return; }

  const subtotal = items.reduce((s,i) => s + i.prix * i.qty, 0);
  const deliveryFee = selectedDelivery === 'domicile' ? 2000 : 0;
  const total = subtotal + deliveryFee;

  orderData = { items: [...items], subtotal, deliveryFee, total, delivery: selectedDelivery };

  // Fill summary
  document.getElementById('checkoutSummary').innerHTML = `
    <div class="ck-summary-title">Récapitulatif</div>
    ${items.map(i => `
      <div class="ck-summary-row">
        <span>${i.emoji} ${i.nom} ×${i.qty}</span>
        <span>${(i.prix*i.qty).toLocaleString('fr-FR')} FCFA</span>
      </div>`).join('')}
    <div class="ck-summary-row"><span>Livraison (${selectedDelivery==='domicile'?'domicile':'retrait'})</span><span>${deliveryFee.toLocaleString('fr-FR')} FCFA</span></div>
    <div class="ck-summary-total"><span>Total</span><span>${total.toLocaleString('fr-FR')} FCFA</span></div>`;

  // Show/hide address field
  document.getElementById('cAdresseWrap').style.display = selectedDelivery === 'domicile' ? 'block' : 'none';

  goToStep(1);
  document.getElementById('checkoutOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  toggleCart();
}

function goToStep(n) {
  [1,2,3].forEach(i => {
    const p = document.getElementById(`ckPanel${i}`);
    if (p) p.style.display = i === n ? 'flex' : 'none';
  });
  // Update steps indicator
  [1,2,3].forEach(i => {
    const el = document.getElementById(`ckStep${i}`);
    if (el) {
      el.classList.toggle('active', i === n);
      el.classList.toggle('done', i < n);
    }
  });
}

function goToPayment() {
  const nom = document.getElementById('cNom').value.trim();
  const tel = document.getElementById('cTel').value.trim();
  const adresse = document.getElementById('cAdresse').value.trim();

  if (!nom || !tel) { showToast('⚠️ Nom et téléphone obligatoires'); return; }
  if (selectedDelivery === 'domicile' && !adresse) { showToast('⚠️ Adresse de livraison requise'); return; }

  orderData.client = { nom, tel, email: document.getElementById('cEmail').value.trim(), adresse, notes: document.getElementById('cNotes').value.trim() };
  orderData.ref = 'CMD' + Date.now().toString().slice(-6);

  // Update payment amounts
  const fmt = orderData.total.toLocaleString('fr-FR') + ' FCFA';
  document.getElementById('ckAmountDisplay').innerHTML = `
    <div class="amount-label">Montant à payer</div>
    <div class="amount-value">${fmt}</div>`;
  document.getElementById('momoAmount').textContent = fmt;
  document.getElementById('cashAmount').textContent = fmt;
  document.getElementById('transferAmount').textContent = fmt;
  document.getElementById('transferRef').textContent = orderData.ref;

  goToStep(2);
}

function selectPayMethod(method) {
  selectedPayMethod = method;
  ['mobile','card','cash','transfer'].forEach(m => {
    document.getElementById('pm' + m.charAt(0).toUpperCase() + m.slice(1))?.classList.toggle('active', m === method);
    document.getElementById('pp' + m.charAt(0).toUpperCase() + m.slice(1))?.style && (document.getElementById('pp' + m.charAt(0).toUpperCase() + m.slice(1)).style.display = m === method ? 'block' : 'none');
  });
}

function selectOperator(op) {
  selectedMomoOp = op;
  ['MTN','Moov','Wave'].forEach(o => document.getElementById('op'+o)?.classList.toggle('active', o === op));
  const cfg = MOMO_CONFIG[op];
  document.getElementById('momoCode').textContent = cfg.code;
}

function formatCardNum(input) {
  let v = input.value.replace(/\D/g,'').slice(0,16);
  input.value = v.match(/.{1,4}/g)?.join(' ') || v;
  const display = input.value || '•••• •••• •••• ••••';
  document.getElementById('cardNumDisplay').textContent = display.padEnd(19,'•').replace(/\d(?=.{5,})/g,'•') || display;
  // Show last 4
  const raw = v;
  document.getElementById('cardNumDisplay').textContent = raw.length >= 4
    ? '•••• •••• •••• ' + raw.slice(-4)
    : '•••• •••• •••• ••••';
}

function formatCardExp(input) {
  let v = input.value.replace(/\D/g,'').slice(0,4);
  if (v.length > 2) v = v.slice(0,2) + '/' + v.slice(2);
  input.value = v;
  document.getElementById('cardExpDisplay').textContent = v || 'MM/AA';
}

function processPayment() {
  let valid = true;
  let payDetail = '';

  if (selectedPayMethod === 'mobile') {
    const num = document.getElementById('momoNum').value.trim();
    const ref = document.getElementById('momoRef').value.trim();
    if (!num || !ref) { showToast('⚠️ Numéro Mobile Money et référence requis'); return; }
    payDetail = `${selectedMomoOp} MoMo · ${num} · Réf: ${ref}`;

  } else if (selectedPayMethod === 'card') {
    const num = document.getElementById('cardNum').value.replace(/\s/g,'');
    const exp = document.getElementById('cardExp').value;
    const cvv = document.getElementById('cardCvv').value;
    const name = document.getElementById('cardName').value.trim();
    if (num.length < 16 || !exp || cvv.length < 3 || !name) { showToast('⚠️ Informations de carte incomplètes'); return; }
    // Luhn check (basic)
    payDetail = `Carte ****${num.slice(-4)} · ${name}`;

  } else if (selectedPayMethod === 'cash') {
    payDetail = 'Paiement à la livraison';

  } else if (selectedPayMethod === 'transfer') {
    const ref = document.getElementById('transferRefInput').value.trim();
    if (!ref) { showToast('⚠️ Référence de virement requise'); return; }
    payDetail = `Virement bancaire · Réf: ${ref}`;
  }

  if (!valid) return;

  orderData.payMethod = selectedPayMethod;
  orderData.payDetail = payDetail;

  // Simulate processing
  const btn = document.querySelector('#ckPanel2 .ck-next-btn');
  btn.textContent = '⏳ Traitement en cours...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Valider le paiement →';
    btn.disabled = false;
    finalizeOrder();
  }, selectedPayMethod === 'card' ? 2200 : 800);
}

function finalizeOrder() {
  // Decrement stock
  orderData.items.forEach(item => {
    const prod = PRODUITS.find(p => p.id === item.id);
    if (prod) prod.stock = Math.max(0, prod.stock - item.qty);
  });
  save();

  // Save order history
  const orders = JSON.parse(localStorage.getItem('mn_orders') || '[]');
  orders.unshift({ ...orderData, date: new Date().toISOString(), status: 'confirmée' });
  localStorage.setItem('mn_orders', JSON.stringify(orders.slice(0,50)));

  // Show confirmation
  const payIcons = { mobile:'📱', card:'💳', cash:'💵', transfer:'🏦' };
  document.getElementById('confirmOrderCard').innerHTML = `
    <div class="confirm-detail-row"><span>Commande</span><strong>#${orderData.ref}</strong></div>
    <div class="confirm-detail-row"><span>Client</span><strong>${orderData.client.nom}</strong></div>
    <div class="confirm-detail-row"><span>Paiement</span><strong>${payIcons[orderData.payMethod]} ${orderData.payDetail}</strong></div>
    <div class="confirm-detail-row"><span>Livraison</span><strong>${orderData.delivery==='domicile'?'🚚 À domicile':'🏪 Retrait en boutique'}</strong></div>
    <div class="confirm-detail-row"><span>Total payé</span><strong style="color:var(--green)">${orderData.total.toLocaleString('fr-FR')} FCFA</strong></div>`;

  const msgs = {
    mobile: `Paiement ${selectedMomoOp} MoMo reçu. Votre commande est en préparation.`,
    card: `Paiement par carte sécurisé. Votre commande est confirmée.`,
    cash: `Commande enregistrée. Préparez ${orderData.total.toLocaleString('fr-FR')} FCFA à la livraison.`,
    transfer: `Virement enregistré. Commande réservée 48h, traitée dès réception.`,
  };
  document.getElementById('confirmMessage').textContent = msgs[orderData.payMethod];

  cart = {};
  updateCartUI();
  goToStep(3);
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => goToStep(1), 300);
}

function sendWhatsAppConfirm() {
  const items = orderData.items.map(i => `• ${i.emoji} ${i.nom} ×${i.qty}`).join('\n');
  const msg = `✅ Commande #${orderData.ref}\nClient : ${orderData.client.nom}\nTél : ${orderData.client.tel}\n\nProduits :\n${items}\n\nTotal : ${orderData.total.toLocaleString('fr-FR')} FCFA\nPaiement : ${orderData.payDetail}\nLivraison : ${orderData.delivery==='domicile'?'Domicile':'Retrait'}${orderData.client.adresse?'\nAdresse : '+orderData.client.adresse:''}`;
  window.open(`https://wa.me/22900000000?text=${encodeURIComponent(msg)}`, '_blank');
}

function toggleOrderHistory() {
  const el = document.getElementById('orderHistorySection');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function renderOrderHistory() {
  // Insert order history section after myProductsList card if not exists
  const sellerMode = document.getElementById('sellerMode');
  let section = document.getElementById('orderHistorySection');
  if (!section) {
    section = document.createElement('div');
    section.id = 'orderHistorySection';
    section.className = 'seller-form-card';
    sellerMode.appendChild(section);
  }

  const statusColor = { 'Confirmée': 'var(--green)', 'En attente de livraison': 'var(--gold)', 'Annulée': 'var(--rust)' };

  section.innerHTML = `
    <div class="form-title">Historique des commandes</div>
    <div class="form-subtitle">${COMMANDES.length} commande(s) enregistrée(s) sur la plateforme.</div>
    ${!COMMANDES.length
      ? `<p style="color:var(--muted);font-size:0.85rem;text-align:center;padding:20px">Aucune commande pour l'instant.</p>`
      : COMMANDES.map(c => `
        <div style="border:1px solid var(--border);border-radius:3px;padding:16px 18px;margin-bottom:12px;background:#fff">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
            <div>
              <span style="font-weight:700;font-size:0.9rem;color:var(--gold)">${c.ref}</span>
              <span style="font-size:0.72rem;color:var(--muted);margin-left:10px">${c.date}</span>
            </div>
            <span style="font-size:0.68rem;padding:3px 10px;border-radius:10px;font-weight:600;background:${statusColor[c.statut]||'var(--muted)'};color:#fff">${c.statut}</span>
          </div>
          <div style="font-size:0.82rem;margin-bottom:6px">${c.items.map(i=>`${i.emoji} ${i.nom} ×${i.qty}`).join(' · ')}</div>
          <div style="display:flex;gap:16px;font-size:0.78rem;color:var(--muted);flex-wrap:wrap">
            <span>👤 ${c.nom}</span>
            <span>📞 ${c.tel}</span>
            <span>💰 <strong style="color:var(--dark)">${c.total.toLocaleString('fr-FR')} FCFA</strong></span>
            <span>💳 ${c.paiement.split('—')[0].trim()}</span>
            <span>🚚 ${c.livraison === 'domicile' ? 'Domicile' : 'Retrait'}</span>
          </div>
          ${c.adresse ? `<div style="font-size:0.76rem;color:var(--muted);margin-top:4px">📍 ${c.adresse}</div>` : ''}
        </div>`).join('')}`;
}

// ─── AUTH SYSTEM ─────────────────────────────────────────
const AUTH_AVATARS = ['🏪','👒','🧶','🌺','💼','🎩','🌟','🦁','🌸','🎯'];
let currentUser = null; // { id, nom, email, avatar, whatsapp }

function loadSession() {
  try {
    const s = localStorage.getItem('mn_session');
    if (s) currentUser = JSON.parse(s);
  } catch(e) {}
}

function saveSession(user) {
  currentUser = user;
  try { localStorage.setItem('mn_session', JSON.stringify(user)); } catch(e) {}
}

function clearSession() {
  currentUser = null;
  try { localStorage.removeItem('mn_session'); } catch(e) {}
}

function getAccounts() {
  try { return JSON.parse(localStorage.getItem('mn_accounts') || '[]'); } catch(e) { return []; }
}

function saveAccounts(accounts) {
  try { localStorage.setItem('mn_accounts', JSON.stringify(accounts)); } catch(e) {}
}

function onSellerTabClick() {
  if (currentUser) { goToMode('seller'); }
  else { openAuth(); }
}

function openAuth() {
  renderAuthAvatarPicker();
  document.getElementById('authOverlay').classList.add('open');
}

function closeAuth() {
  document.getElementById('authOverlay').classList.remove('open');
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('authTabLogin').classList.toggle('active', isLogin);
  document.getElementById('authTabRegister').classList.toggle('active', !isLogin);
  document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('registerForm').style.display = isLogin ? 'none' : 'block';
  document.getElementById('loginError').classList.remove('show');
  document.getElementById('registerError').classList.remove('show');
}

function renderAuthAvatarPicker() {
  document.getElementById('authAvatarPicker').innerHTML = AUTH_AVATARS.map(a =>
    `<div class="auth-avatar-opt ${a==='🏪'?'selected':''}" onclick="selectAuthAvatar('${a}')">${a}</div>`
  ).join('');
}

function selectAuthAvatar(a) {
  document.getElementById('regAvatar').value = a;
  document.querySelectorAll('.auth-avatar-opt').forEach(el => el.classList.toggle('selected', el.textContent===a));
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pwd = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');

  if (!email || !pwd) { showAuthError(errEl, 'Veuillez remplir tous les champs.'); return; }

  const accounts = getAccounts();
  const account = accounts.find(a => a.email === email && a.password === pwd);

  if (!account) { showAuthError(errEl, 'Email ou mot de passe incorrect.'); return; }

  loginSuccess(account);
}

function doRegister() {
  const nom = document.getElementById('regNom').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const tel = document.getElementById('regTel').value.trim();
  const pwd = document.getElementById('regPwd').value;
  const avatar = document.getElementById('regAvatar').value;
  const errEl = document.getElementById('registerError');

  if (!nom || !email || !tel || !pwd) { showAuthError(errEl, 'Veuillez remplir tous les champs obligatoires.'); return; }
  if (pwd.length < 6) { showAuthError(errEl, 'Le mot de passe doit contenir au moins 6 caractères.'); return; }
  if (!email.includes('@')) { showAuthError(errEl, 'Adresse email invalide.'); return; }

  const accounts = getAccounts();
  if (accounts.find(a => a.email === email)) { showAuthError(errEl, 'Cet email est déjà utilisé.'); return; }

  const newId = 'v_' + Date.now();
  const newAccount = { id: newId, nom, email, password: pwd, avatar, whatsapp: tel, badge: 'Nouveau', note: 5.0 };
  accounts.push(newAccount);
  saveAccounts(accounts);

  // Add to VENDEURS
  VENDEURS.push({ id: newId, nom, avatar, badge: 'Nouveau', produits: 0, note: 5.0, whatsapp: tel });
  save();

  loginSuccess(newAccount);
}

function loginSuccess(account) {
  saveSession({ id: account.id, nom: account.nom, email: account.email, avatar: account.avatar, whatsapp: account.whatsapp });
  currentSellerId = account.id;
  updateHeaderForUser();
  closeAuth();
  showToast(`👋 Bienvenue, ${account.nom} !`);
  goToMode('seller');
}

function doLogout() {
  clearSession();
  currentSellerId = 'v1';
  currentUser = null;
  updateHeaderForUser();
  goToMode('buyer');
  showToast('✅ Déconnecté avec succès');
}

function updateHeaderForUser() {
  const chipWrapper = document.getElementById('userChipWrapper');
  const modeTabs = document.querySelector('.mode-tabs');
  if (currentUser) {
    chipWrapper.style.display = 'flex';
    document.getElementById('userChipAvatar').textContent = currentUser.avatar;
    document.getElementById('userChipName').textContent = currentUser.nom;
    modeTabs.style.display = 'none';
  } else {
    chipWrapper.style.display = 'none';
    modeTabs.style.display = 'flex';
  }
}

function toggleUserMenu() {
  document.getElementById('userMenu').classList.toggle('open');
}

function showAuthError(el, msg) {
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

// Close user menu on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.user-chip-wrapper')) {
    document.getElementById('userMenu').classList.remove('open');
  }
});

// ─── TOAST ───────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2800);
}

// ─── STATS HERO ──────────────────────────────────────────
function animateCount(el, target) {
  let cur = 0; const step = Math.ceil(target/30);
  const iv = setInterval(() => {
    cur = Math.min(cur+step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(iv);
  }, 40);
}

// ─── KEYBOARD ────────────────────────────────────────────
document.addEventListener('keydown', e => { if (e.key==='Escape') { closeModal(); closeCheckout(); closeAuth(); } });

// ─── INIT ────────────────────────────────────────────────
loadSession();
if (currentUser) {
  currentSellerId = currentUser.id;
  // Restore vendeur if not in list
  if (!VENDEURS.find(v => v.id === currentUser.id)) {
    VENDEURS.push({ id: currentUser.id, nom: currentUser.nom, avatar: currentUser.avatar, badge: 'Nouveau', note: 5.0, whatsapp: currentUser.whatsapp || '' });
    save();
  }
  updateHeaderForUser();
}
setTimeout(() => {
  animateCount(document.getElementById('statProduits'), PRODUITS.length);
  animateCount(document.getElementById('statVendeurs'), VENDEURS.length);
}, 400);
