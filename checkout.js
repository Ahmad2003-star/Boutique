// js/checkout.js — Checkout multi-étapes et paiement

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
