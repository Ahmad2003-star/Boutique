// js/modal.js — Modal produit et galerie média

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
