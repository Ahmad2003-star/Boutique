// js/state.js — Variables globales et localStorage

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
