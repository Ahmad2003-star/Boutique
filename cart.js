// js/cart.js — Panier, livraison, commande WhatsApp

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
