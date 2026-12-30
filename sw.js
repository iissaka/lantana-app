// Garde Lantana dans le navigateur après la première visite : les fois suivantes, il s'ouvre sans attendre le réseau.
// Les réglages sont écrits à la construction par scripts/vitrine.mjs.
const { VERSION, BASE, FICHIERS, GROS } = {"VERSION":"mya7qa5l","BASE":"/lantana-app","FICHIERS":["/lantana-app/lantana/serveur.js?v=mya7qa5l","/lantana-app/lantana/admin.js?v=mya7qa5l","/lantana-app/lantana/admin.css?v=mya7qa5l","/lantana-app/_expo/static/js/web/aide-1dc67590f6c0999192b478a265ec190b.js","/lantana-app/_expo/static/js/web/aider-955e17332cffa0422d7a369ee481dff1.js","/lantana-app/_expo/static/js/web/carte-c64d0a405cd4aeaf727b905d6db49d9a.js","/lantana-app/_expo/static/js/web/cartes-f2847ec6c66ac06dd54d107060038262.js","/lantana-app/_expo/static/js/web/client-cb55ac0d26d2ec56a727bbfa47ed11fd.js","/lantana-app/_expo/static/js/web/code-9910d66e50bf1948ed7d819820b1ba89.js","/lantana-app/_expo/static/js/web/connexion-973bdafcc094eafa751d7a12b658576d.js","/lantana-app/_expo/static/js/web/demander-eda268698ece2d7dd90f22d266e84e9d.js","/lantana-app/_expo/static/js/web/depots-c535b779fb57990fdb9da95545c39427.js","/lantana-app/_expo/static/js/web/encaisser-b958744a3fb48ce86d2314716132dedf.js","/lantana-app/_expo/static/js/web/entry-ed70b2080e8c96de2d57b4772724633a.js","/lantana-app/_expo/static/js/web/generer-0b67173c46b84568ddf6d134e6b2b572.js","/lantana-app/_expo/static/js/web/historique-3dc2386a46c34f62571f8c655a5b18e4.js","/lantana-app/_expo/static/js/web/hopitaux-3c960bfe397b68e38eac0e032176ac91.js","/lantana-app/_expo/static/js/web/index-086242f5999139b78513435cdbe5561a.js","/lantana-app/_expo/static/js/web/index-0c22aa316b82c823ec573ee6cd6c49d2.js","/lantana-app/_expo/static/js/web/index-486f6af13b62b4b69b189197ea8e2d14.js","/lantana-app/_expo/static/js/web/index-52bced680d1134c4c48d6add3dab555d.js","/lantana-app/_expo/static/js/web/index-d6f35f89ea511dbbcabc89566c07ddc1.js","/lantana-app/_expo/static/js/web/inscription-26b8ec6a9dd1b2481370bd29d602a292.js","/lantana-app/_expo/static/js/web/messages-770634fcf392455c405f9c9265ab2671.js","/lantana-app/_expo/static/js/web/montrer-c915b6653eb291fe3f5329f92e1b2e1f.js","/lantana-app/_expo/static/js/web/mot-de-passe-ba20c1c46291b466e07c508890250cda.js","/lantana-app/_expo/static/js/web/ouvrir-f10d1f1bb8fba60559b9bb9d26cb3213.js","/lantana-app/_expo/static/js/web/paiements-5f1113dae8c14c4d14ebcb1d2ea0ebcb.js","/lantana-app/_expo/static/js/web/proches-e65b26971967a9c78fb2d6e8558b30d4.js","/lantana-app/_expo/static/js/web/qr-c44726d58124f8e23769341e952ba17f.js","/lantana-app/_expo/static/js/web/recharger-49168556eb13741ccace5381f83e4026.js","/lantana-app/_expo/static/js/web/reglages-c4c39ebcf43bc5ef766acfb3308a26c2.js","/lantana-app/_expo/static/js/web/_layout-8d9c1bfb6682ea68813fc42c27bcd366.js","/lantana-app/_expo/static/js/web/__common-1805c0b336ab481a40421c1d26096054.js","/lantana-app/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","/lantana-app/assets/assets/avatar-femme.99beb363c90840f05071c2cc4470138e.svg","/lantana-app/assets/assets/avatar-homme.a1d8130197b6051a610bfb0e8eeb284b.svg","/lantana-app/assets/assets/carte-physique.e9061b8a449f68a531d5aee03ffb5182.svg","/lantana-app/assets/assets/carte-virtuelle.2ee5da29d19db67b1db9a755e4e09b3d.svg","/lantana-app/assets/assets/services/airtel.1218c0b5142ee0873deaa38ac1378de4.png","/lantana-app/assets/assets/services/amana.779ae86656f77d48b09f7ea6a9792120.png","/lantana-app/assets/assets/services/nita.4faf666ecba5b82e173c07054ca5d5eb.png","/lantana-app/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lantana-app/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lantana-app/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lantana-app/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lantana-app/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lantana-app/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lantana-app/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/lantana-app/assets/node_modules/@expo-google-fonts/bricolage-grotesque/800ExtraBold/BricolageGrotesque_800ExtraBold.5bfb4fa1f8907c768231d97bc27e8df9.ttf","/lantana-app/assets/node_modules/@expo-google-fonts/lexend/400Regular/Lexend_400Regular.a30d2b7c7151c90fb7f9cd7c9604d39b.ttf","/lantana-app/assets/node_modules/@expo-google-fonts/lexend/600SemiBold/Lexend_600SemiBold.e1bc3ac41680e90087d50e477848fcf0.ttf","/lantana-app/assets/node_modules/@expo-google-fonts/lexend/700Bold/Lexend_700Bold.141def2874ecbd304e1515a83bb610ab.ttf","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lantana-app/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lantana-app/lantana/fichiers/bricolage-grotesque-latin-ext-wght-normal-OYOWAMIB.woff2","/lantana-app/lantana/fichiers/bricolage-grotesque-latin-wght-normal-73XKE3KK.woff2","/lantana-app/lantana/fichiers/bricolage-grotesque-vietnamese-wght-normal-G66SHXZM.woff2","/lantana-app/lantana/fichiers/carte-devant-7RD442RB.svg","/lantana-app/lantana/fichiers/carte-dos-A2H6WFXS.svg","/lantana-app/lantana/fichiers/lexend-latin-ext-wght-normal-O4PHIG34.woff2","/lantana-app/lantana/fichiers/lexend-latin-wght-normal-E3UK65HO.woff2","/lantana-app/lantana/fichiers/lexend-vietnamese-wght-normal-FZWZ666U.woff2","/lantana-app/favicon.ico"],"GROS":["/lantana-app/lantana/pglite.wasm?v=0.6.3","/lantana-app/lantana/initdb.wasm?v=0.6.3","/lantana-app/lantana/pglite.data?v=0.6.3"]};

/** Une boîte par version du site : chaque version garde ses propres fichiers, qui vont ensemble. */
const BOITE = `lantana-${VERSION}`;
/** La base de données pèse lourd et change rarement : elle reste d'une version à l'autre. */
const BOITE_GROS = 'lantana-gros';
const PAGES = { app: `${BASE}/`, admin: `${BASE}/admin/` };
/** Au-delà, une page déjà gardée s'ouvre sans attendre la réponse du réseau. */
const PATIENCE_MS = 3000;

const chemin = (adresse) => { const u = new URL(adresse, location.href); return u.pathname + u.search; };

self.addEventListener('install', (e) => e.waitUntil((async () => {
  await (await caches.open(BOITE)).addAll([PAGES.app, PAGES.admin, ...FICHIERS]);
  const gros = await caches.open(BOITE_GROS);
  for (const f of GROS) if (!(await gros.match(f))) await gros.add(f);
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const anciennes = (await caches.keys()).filter((nom) => nom !== BOITE && nom !== BOITE_GROS);
  for (const nom of anciennes) await caches.delete(nom);
  const gros = await caches.open(BOITE_GROS);
  for (const q of await gros.keys()) if (!GROS.includes(chemin(q.url))) await gros.delete(q);
  // À la toute première visite, la page déjà ouverte passe aussi par le gardien : sans réseau, la suite vient de lui.
  // Jamais après une mise à jour : une page ouverte garde les fichiers de sa propre version.
  if (!anciennes.some((nom) => nom.startsWith('lantana-'))) await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const q = e.request;
  const u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(`${BASE}/`)) return;
  if (q.mode === 'navigate' && !u.pathname.startsWith(`${BASE}/simulateur`)) e.respondWith(ouvrirPage(q, u));
  else e.respondWith(garde(q));
});

/** Le réseau d'abord, pour la dernière version ; s'il traîne ou manque, la page gardée. */
async function ouvrirPage(q, u) {
  const gardee = caches.match(u.pathname.startsWith(`${BASE}/admin`) ? PAGES.admin : PAGES.app);
  const reseau = fetch(q);
  const vite = await Promise.race([
    reseau.catch(() => null),
    new Promise((fini) => setTimeout(() => fini(null), PATIENCE_MS)),
  ]);
  return vite ?? (await gardee) ?? reseau;
}

/** Ce qui est déjà gardé sert tout de suite ; le reste vient du réseau et se garde pour la prochaine fois. */
async function garde(q) {
  const deja = await caches.match(q);
  if (deja) return deja;
  const r = await fetch(q);
  if (r.ok && r.type === 'basic') await (await caches.open(BOITE)).put(q, r.clone());
  return r;
}
