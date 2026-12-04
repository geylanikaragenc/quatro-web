const SURUM = "quatro-c5e18a00d7";
const DOSYALAR = ["./","index.html","gizlilik.html","kosullar.html","manifest.webmanifest","css/s.bb68081ae1.css","js/q.4cc47e949b.js","img/k/anonim_bas.webp","img/k/anonim_govde.webp","img/k/anonim_tam.webp","img/k/arda_bas.webp","img/k/arda_govde.webp","img/k/arda_kirp.webp","img/k/arda_konus1.webp","img/k/arda_konus2.webp","img/k/arda_tam.webp","img/k/bt_bas.webp","img/k/bt_govde.webp","img/k/bt_kirp.webp","img/k/bt_konus1.webp","img/k/bt_konus2.webp","img/k/bt_tam.webp","img/k/deniz_bas.webp","img/k/deniz_govde.webp","img/k/deniz_kirp.webp","img/k/deniz_konus1.webp","img/k/deniz_konus2.webp","img/k/deniz_tam.webp","img/k/elif_bas.webp","img/k/elif_govde.webp","img/k/elif_kirp.webp","img/k/elif_konus1.webp","img/k/elif_konus2.webp","img/k/elif_tam.webp","img/k/ghost_bas.webp","img/k/ghost_govde.webp","img/k/ghost_konus1.webp","img/k/ghost_konus2.webp","img/k/ghost_tam.webp","img/k/komiser_bas.webp","img/k/komiser_govde.webp","img/k/komiser_kirp.webp","img/k/komiser_konus1.webp","img/k/komiser_konus2.webp","img/k/komiser_tam.webp","img/k/murat_bas.webp","img/k/murat_govde.webp","img/k/murat_kirp.webp","img/k/murat_konus1.webp","img/k/murat_konus2.webp","img/k/murat_tam.webp","img/k/nexus_bas.webp","img/k/nexus_govde.webp","img/k/nexus_kirp.webp","img/k/nexus_konus1.webp","img/k/nexus_konus2.webp","img/k/nexus_tam.webp","img/k/oyuncu_bas.webp","img/k/oyuncu_govde.webp","img/k/oyuncu_kirp.webp","img/k/oyuncu_konus1.webp","img/k/oyuncu_konus2.webp","img/k/oyuncu_tam.webp","img/k/phantom_bas.webp","img/k/phantom_govde.webp","img/k/phantom_tam.webp","img/k/satici_bas.webp","img/k/satici_govde.webp","img/k/satici_kirp.webp","img/k/satici_tam.webp","img/k/selin_bas.webp","img/k/selin_govde.webp","img/k/selin_kirp.webp","img/k/selin_konus1.webp","img/k/selin_konus2.webp","img/k/selin_tam.webp","img/k/vex_bas.webp","img/k/vex_govde.webp","img/k/vex_kirp.webp","img/k/vex_konus1.webp","img/k/vex_konus2.webp","img/k/vex_tam.webp","img/k/zer0_bas.webp","img/k/zer0_govde.webp","img/k/zer0_konus1.webp","img/k/zer0_konus2.webp","img/k/zer0_tam.webp","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/play-icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;   // reklam/ödeme gibi dış istekler önbelleğe girmez
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const kopya = res.clone();
    if (res.ok && new URL(e.request.url).origin === location.origin) caches.open(SURUM).then(c => c.put(e.request, kopya));
    return res;
  }).catch(() => caches.match("index.html"))));
});
