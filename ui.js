// js/ui.js — Navigation, vendeurs, produits, UI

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
