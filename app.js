// js/app.js — Toast, init et événements globaux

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
