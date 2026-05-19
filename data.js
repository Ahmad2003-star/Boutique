// js/data.js — Produits et vendeurs par défaut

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
