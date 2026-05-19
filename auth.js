// js/auth.js — Inscription, connexion, session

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
