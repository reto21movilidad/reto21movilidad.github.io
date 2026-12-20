// Generado por armar-app.js: guarda la app en el celular para que ande sin internet.
const VERSION = 'reto21-1797792792636';
const ARCHIVOS = ["./","index.html","app.css","app.js","datos.js","manifest.webmanifest","icono-192.png","icono-512.png","img/10a-jefferson-cuclilla-inicio.webp","img/10b-jefferson-cuclilla-final.webp","img/11a-cuclilla-cielo-inicio.webp","img/11b-cuclilla-cielo-final.webp","img/12a-giro-espalda-cuclilla-inicio.webp","img/12b-giro-espalda-cuclilla-final.webp","img/13a-apertura-cuclilla-inicio.webp","img/13b-apertura-cuclilla-final.webp","img/14a-cuclilla-9090-inicio.webp","img/14b-cuclilla-9090-final.webp","img/15a-estocada-escalon-inicio.webp","img/15b-estocada-escalon-final.webp","img/16a-estocada-giro-inicio.webp","img/16b-estocada-giro-final.webp","img/17a-sentadilla-brazos-inicio.webp","img/17b-sentadilla-brazos-final.webp","img/18a-flujo-sentadilla-inicio.webp","img/18c-flujo-sentadilla-enrollar.webp","img/19a-cuclilla-rodilla-inicio.webp","img/19b-cuclilla-rodilla-final.webp","img/20a-estocada-lateral-inicio.webp","img/20b-estocada-lateral-final.webp","img/21a-cosaca-inicio.webp","img/21b-cosaca-final.webp","img/22a-cuclilla-giro-brazo-inicio.webp","img/22b-cuclilla-giro-brazo-final.webp","img/01a-puente-inicio.webp","img/01b-puente-final.webp","img/02a-figura4-inicio.webp","img/02b-figura4-final.webp","img/03a-perro-inicio.webp","img/04a-torsion-inicio.webp","img/04b-torsion-final.webp","img/05a-hilo-aguja-inicio.webp","img/05b-hilo-aguja-final.webp","img/06a-cuclilla-apoyo-inicio.webp","img/06b-cuclilla-apoyo-final.webp","img/07a-balanceo-cuclilla-inicio.webp","img/07b-balanceo-cuclilla-final.webp","img/08a-estocada-balanceo-inicio.webp","img/08b-estocada-balanceo-final.webp","img/09a-cuclilla-enrollar-inicio.webp","img/09b-cuclilla-enrollar-final.webp","img/03b-perro-final.webp","img/14m-cuclilla-9090-medio.webp","audio/calor-1.mp3","audio/calor-2.mp3","audio/calor-3.mp3","audio/calor-4.mp3","audio/calor-intro.mp3","audio/comun-bienvenida.mp3","audio/comun-cambia-lado.mp3","audio/comun-cierre.mp3","audio/comun-cierre-integradora.mp3","audio/comun-cierre-pruebas.mp3","audio/comun-descanso.mp3","audio/comun-otra-vuelta.mp3","audio/comun-siguiente.mp3","audio/comun-sostene.mp3","audio/comun-vuelta-2.mp3","audio/comun-vuelta-3.mp3","audio/cuenta-1.mp3","audio/cuenta-10.mp3","audio/cuenta-2.mp3","audio/cuenta-3.mp3","audio/cuenta-4.mp3","audio/cuenta-5.mp3","audio/cuenta-6.mp3","audio/cuenta-7.mp3","audio/cuenta-8.mp3","audio/cuenta-9.mp3","audio/dia-01.mp3","audio/dia-02.mp3","audio/dia-03.mp3","audio/dia-04.mp3","audio/dia-05.mp3","audio/dia-06.mp3","audio/dia-07.mp3","audio/dia-08.mp3","audio/dia-09.mp3","audio/dia-10.mp3","audio/dia-11.mp3","audio/dia-12.mp3","audio/dia-13.mp3","audio/dia-14.mp3","audio/dia-15.mp3","audio/dia-16.mp3","audio/dia-17.mp3","audio/dia-18.mp3","audio/dia-19.mp3","audio/dia-20.mp3","audio/dia-21.mp3","audio/ej-01.mp3","audio/ej-02.mp3","audio/ej-03.mp3","audio/ej-04.mp3","audio/ej-05.mp3","audio/ej-06.mp3","audio/ej-07.mp3","audio/ej-08.mp3","audio/ej-09.mp3","audio/ej-10.mp3","audio/ej-11.mp3","audio/ej-12.mp3","audio/ej-13.mp3","audio/ej-14.mp3","audio/ej-15.mp3","audio/ej-16.mp3","audio/ej-17.mp3","audio/ej-18.mp3","audio/ej-19.mp3","audio/ej-20.mp3","audio/ej-21.mp3","audio/ej-22.mp3","audio/integ-1-1.mp3","audio/integ-1-2.mp3","audio/integ-1-3.mp3","audio/integ-1-4.mp3","audio/integ-1-5.mp3","audio/integ-1-6.mp3","audio/integ-1-intro.mp3","audio/integ-2-1.mp3","audio/integ-2-2.mp3","audio/integ-2-3.mp3","audio/integ-2-4.mp3","audio/integ-2-5.mp3","audio/integ-2-6.mp3","audio/integ-2-intro.mp3","audio/integ-3-1.mp3","audio/integ-3-2.mp3","audio/integ-3-3.mp3","audio/integ-3-4.mp3","audio/integ-3-5.mp3","audio/integ-3-6.mp3","audio/integ-3-intro.mp3","audio/silencio.mp3"];
const AUDIOS = ARCHIVOS.filter(a => a.startsWith('audio/'));
// 'reload': baja siempre del servidor, para no guardar datos viejos con la versión nueva
const fresco = a => new Request(a, { cache: 'reload' });
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.filter(a => !a.startsWith('audio/')).map(fresco)))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Los audios se guardan aparte y de a uno: si falla uno, no se cae la actualización
self.addEventListener('message', e => {
  if (e.data !== 'guardar-audios') return;
  e.waitUntil(caches.open(VERSION).then(async c => {
    for (const a of AUDIOS) { try { if (!await c.match(a)) await c.add(fresco(a)); } catch (x) {} }
  }));
});
// Los celulares piden el audio por pedazos (Range) y el iPhone no lo reproduce si no se le responde así
const pedazo = async (res, rango) => {
  const m = /bytes=(\d*)-(\d*)/.exec(rango || '');
  if (!m || !res.ok) return res;
  const b = await res.arrayBuffer(); const n = b.byteLength;
  const ini = m[1] ? +m[1] : Math.max(0, n - +m[2]);
  const fin = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (ini >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(ini, fin + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + ini + '-' + fin + '/' + n, 'Content-Length': String(fin - ini + 1) } });
};
const buscarAudio = async req => {
  const c = await caches.open(VERSION);
  let r = await c.match(req.url);
  if (!r) { r = await fetch(req.url); if (r.status === 200) await c.put(req.url, r.clone()).catch(() => {}); }
  return pedazo(r, req.headers.get('range'));
};
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.endsWith('.mp3')) return e.respondWith(buscarAudio(e.request));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const copia = res.clone();
    if (res.status === 200 || res.type === 'opaque') caches.open(VERSION).then(c => c.put(e.request, copia));
    return res;
  }).catch(() => caches.match('index.html'))));
});
