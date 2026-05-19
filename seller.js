// js/seller.js — Dashboard vendeur et médias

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
