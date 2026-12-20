// App del Reto 21 días de movilidad. Sin librerías: todo en este archivo.
// Los textos salen de datos.js, que arma armar-app.js a partir del libro.
(() => {
const R = window.RETO;
const $ = s => document.querySelector(s);
const vista = $('#vista');
const img = n => `img/${n}.webp`;

// ---------- Lo que se guarda en el celular ----------
const CLAVE = 'reto21-v1';
let guardado = {}; try { guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}'); } catch (e) {}
const E = Object.assign({ hechos: {}, pruebas: {}, sensacion: {}, voz: true }, guardado);
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) {} };

// Orden del reto: día 0, días 1-7, integradora 1, 8-14, integradora 2, 15-21, integradora 3
const ORDEN = ['0', ...[1,2,3,4,5,6,7].map(String), 'i1', ...[8,9,10,11,12,13,14].map(String), 'i2', ...[15,16,17,18,19,20,21].map(String), 'i3'];
const actual = () => ORDEN.find(k => !E.hechos[k]) || 'i3';
const hechosDias = () => Object.keys(E.hechos).filter(k => E.hechos[k] && /^\d+$/.test(k) && k !== '0').length;
const semDe = d => d <= 7 ? 1 : d <= 14 ? 2 : 3;
const DIA_PRUEBA = { 7: true, 14: true, 21: true };

// ---------- Piezas ----------
const anim = (cuadros, clase = '') => `<div class="anim ${clase}" data-n="${cuadros.length}">${cuadros.map((c, i) =>
  `<div class="cuadro${i === 0 ? ' ve' : ''}"><img src="${img(c[0])}" alt="">${c[1] ? `<img class="fantasma" src="${img(c[1])}" alt="">` : ''}</div>`).join('')}</div>`;
const ultima = e => e.cuadros[e.cuadros.length - 1].slice(-1)[0];
const MANOS = ['Rodilla', 'Canilla', 'Tobillo', 'Dedos', 'Piso'];
const campo = (n, i, v, estilo = '') => i === 1
  ? `<select data-prueba="${n}" data-i="1" style="${estilo}"><option value="">–</option>${MANOS.map(m => `<option${v === m ? ' selected' : ''}>${m}</option>`).join('')}</select>`
  : `<input inputmode="numeric" data-prueba="${n}" data-i="${i}" value="${v || ''}" style="${estilo}" placeholder="${estilo ? ['Segundos (máx. 60)', '', 'Cantidad de apoyos'][i] : ''}">`;
const tilde = si => `<span class="tilde${si ? ' si' : ''}"></span>`;
const AVISO = `<div class="aviso"><b>Aviso de salud:</b> este reto no reemplaza la consulta médica. Si tenés dolor, una lesión, una operación reciente o una condición de salud, consultá a tu médico antes de empezar. Si algo duele, pará.</div>`;
// "Despertar la cadera" → "Despertar la <em>cadera</em>": la última palabra va en cursiva naranja
const acento = t => t.replace(/(\S+)$/, '<em>$1</em>');
const tarjetaEj = (id, i) => { const e = R.ejercicios[id]; return `
  <a class="ej" href="#ej/${id}">
    <div class="foto">${anim(e.cuadros)}</div>
    <div><div class="num">${String(i + 1).padStart(2, '0')}</div><h3>${e.nombre}</h3><span class="serie">${e.serie.texto.split(' · ')[0]}</span></div>
  </a>`; };

// Los cuadros de las animaciones pasan solos
setInterval(() => document.querySelectorAll('.anim:not([data-manual])').forEach(a => {
  const cs = a.querySelectorAll('.cuadro'); if (cs.length < 2) return;
  const i = [...cs].findIndex(c => c.classList.contains('ve'));
  cs[i].classList.remove('ve'); cs[(i + 1) % cs.length].classList.add('ve');
}), 1500);

// ---------- Pantallas ----------
const P = {};

P.hoy = () => {
  const k = actual(); const pct = Math.round(hechosDias() / 21 * 100);
  let cuerpo;
  if (k === '0') {
    cuerpo = `<div class="heroe">
      <p class="ceja">Día 0 · Antes de empezar</p>
      <h1>Tu punto de <em>partida</em></h1>
      <p class="sub">Tres pruebas de 1 minuto. No es un examen: es la foto de cómo empezás, para ver cuánto avanzás.</p>
      <div class="tiras">${R.pruebas.map(p => `<div><img src="${img(p.img)}" alt=""></div>`).join('')}</div>
      <a class="btn" href="#prueba/0">Hacer las 3 pruebas</a></div>`;
  } else if (k[0] === 'i') {
    const s = R.integradoras[+k[1] - 1];
    cuerpo = `<div class="heroe">
      <p class="ceja">Semana ${s.n} · Cierre</p>
      <h1>Sesión <em>integradora</em></h1>
      <p class="sub">${s.titulo}: los movimientos de la semana, encadenados.</p>
      <div class="tiras">${s.pasos.slice(0, 3).map(p => `<div><img src="${img(p.img)}" alt=""></div>`).join('')}</div>
      <div class="datos"><div><b>10 min</b>duración</div><div><b>3</b>vueltas</div><div><b>6</b>posiciones</div></div>
      <a class="btn" href="#integ/${s.n}">Ver la sesión</a></div>`;
  } else {
    const d = R.dias[+k - 1];
    cuerpo = `<div class="heroe">
      <p class="ceja">Semana ${semDe(d.d)} · Día ${d.d} de 21</p>
      <h1>${acento(d.titulo)}</h1>
      <p class="sub">${d.sub}</p>
      <div class="tiras">${d.ejs.map(id => `<div>${anim(R.ejercicios[id].cuadros)}</div>`).join('')}</div>
      <div class="datos"><div><b>${d.d === 20 ? '5' : '10'} min</b>duración</div><div><b>3</b>ejercicios</div><div><b>+2 min</b>calentamiento</div></div>
      <a class="btn" href="#sesion/${d.d}">▶ Empezar la sesión</a></div>
      <div class="sep"></div>
      <a class="btn claro" href="#dia/${d.d}">Ver los ejercicios del día</a>`;
  }
  return `<div class="cabeza"><div class="marca">Reto <em>21 días</em></div><div class="anillo" style="--p:${pct}"><span>${pct}%</span></div></div>
    ${cuerpo}
    <div class="sep"></div>
    <a class="fila" href="#calentar"><span class="d">2'</span><span class="t">Calentamiento<small>4 movimientos de 30 s, antes de cada sesión</small></span><span>›</span></a>
    <a class="fila" href="#progreso"><span class="d">↗</span><span class="t">Mi progreso<small>${hechosDias()} de 21 días hechos</small></span><span>›</span></a>`;
};

P.dia = n => {
  const d = R.dias[n - 1];
  return `<a class="volver" href="#plan">‹ Plan</a>
    <p class="ceja">Semana ${semDe(n)} · Día ${n} de 21</p>
    <h1>${acento(d.titulo)}</h1><p class="sub">${d.sub}</p>
    <div class="sep"></div>
    ${d.ejs.map(tarjetaEj).join('')}
    <div class="sep"></div>
    <div class="tarjeta oscura dato"><p class="ceja">El dato del día</p><h3>${d.datoT}</h3><p>${d.datoP}</p>
      ${d.hoy ? `<p class="hoy"><b>Para hoy:</b> ${d.hoy}</p>` : ''}</div>
    <div class="sep"></div>
    <a class="btn" href="#sesion/${n}">▶ Empezar la sesión</a>
    <div class="sep" style="height:10px"></div>
    <button class="btn claro" data-marcar="${n}">${E.hechos[n] ? '✓ Día hecho · desmarcar' : 'Marcar el día como hecho'}</button>
    ${AVISO}`;
};

P.ej = id => {
  const e = R.ejercicios[id];
  return `<div class="detalle"><a class="volver" href="javascript:history.back()">‹ Volver</a>
    <p class="ceja">Ejercicio ${id} · ${e.zona}</p>
    <h1>${acento(e.nombre)}</h1><p class="sub">${e.para}</p>
    <div class="sep" style="height:16px"></div>
    ${anim(e.cuadros)}
    <ol class="pasos">${e.pasos.map(p => `<li>${p}</li>`).join('')}</ol>
    <div class="facil"><b>Más fácil:</b> ${e.facil}</div>
    <div class="sep" style="height:14px"></div>
    <div class="tarjeta crema"><b>${e.serie.texto}</b><div class="chico">${e.serie.vueltas} vueltas de ${e.serie.cant}${e.serie.seg ? ' segundos' : ' repeticiones'}${e.serie.lado ? ' por lado' : ''}.</div></div></div>`;
};

P.plan = () => {
  const hoy = actual();
  const fila = (k, d, t, sub, href, esp) => `<a class="fila${esp ? ' especial' : ''}${k === hoy ? ' hoy' : ''}" href="${href}">
    <span class="d">${d}</span><span class="t">${t}<small>${sub}</small></span>${tilde(E.hechos[k])}</a>`;
  return `<p class="ceja">Tu plan</p><h1>21 días, <em>3 etapas</em></h1>
    <p class="sub">Tocá un día para ver sus ejercicios. Los días hechos quedan tildados en tu celular.</p>
    <div class="sep" style="height:14px"></div>
    ${fila('0', '0', 'Tu punto de partida', '3 pruebas de 1 minuto', '#prueba/0', true)}
    ${R.semanas.map(s => `<div class="semana"><div class="tit"><span class="n">${s.n}</span><div><h2>${s.nombre}</h2><div class="chico">${s.dias}</div></div></div>
      ${R.dias.filter(d => semDe(d.d) === s.n).map(d => fila(String(d.d), d.d, d.titulo, d.ejs.map(id => R.ejercicios[id].nombre).join(' · '), `#dia/${d.d}`)).join('')}
      ${fila('i' + s.n, '★', 'Sesión integradora', R.integradoras[s.n - 1].titulo, `#integ/${s.n}`, true)}</div>`).join('')}
    ${AVISO}`;
};

P.integ = n => {
  const s = R.integradoras[n - 1];
  return `<a class="volver" href="#plan">‹ Plan</a>
    <p class="ceja">Semana ${n} · Cierre</p><h1>Sesión <em>integradora</em></h1><p class="sub">${s.titulo}</p>
    <div class="sep" style="height:14px"></div>
    <div class="tarjeta crema"><p style="margin:0">${s.intro}</p></div>
    <div class="sep" style="height:14px"></div>
    ${s.pasos.map((p, i) => `<div class="ej"><div class="foto"><img src="${img(p.img)}" alt=""></div><div><div class="num">${String(i + 1).padStart(2, '0')}</div><h3 style="font-size:16px">${p.texto}</h3><span class="chico">Del ejercicio ${p.id}</span></div></div>`).join('')}
    <div class="sep"></div>
    <div class="tarjeta"><b>Cómo hacerla:</b> 2 respiraciones en cada posición y pasá a la siguiente sin apurarte. 3 vueltas: la primera lenta, para aprender el orden; las otras, más fluidas.</div>
    <div class="sep"></div>
    <a class="btn" href="#sesion/i${n}">▶ Empezar la sesión</a>${AVISO}`;
};

P.prueba = n => {
  const v = E.pruebas[n] || [];
  return `<a class="volver" href="javascript:history.back()">‹ Volver</a>
    <p class="ceja">${n == 0 ? 'Día 0' : 'Día ' + n} · Pruebas</p><h1>${n == 0 ? 'Tu punto de <em>partida</em>' : 'Repetí las <em>3 pruebas</em>'}</h1>
    <p class="sub">Hacelas sin calentar de más y siempre de la misma forma, así la comparación es justa.</p>
    <div class="sep" style="height:14px"></div>
    ${R.pruebas.map((p, i) => `<div class="tarjeta"><div class="detalle"><div class="anim" style="aspect-ratio:16/10"><div class="cuadro ve"><img src="${img(p.img)}" alt=""></div></div></div>
      <h3 style="margin-top:14px">${i + 1} · ${p.titulo}</h3><p class="chico" style="margin:6px 0 12px">${p.texto}</p>
      ${campo(n, i, v[i], "width:100%;font:inherit;padding:13px 14px;border-radius:12px;border:0;background:var(--crema);font-weight:700")}</div>`).join('')}
    <div class="sep"></div>
    <button class="btn" data-fin-prueba="${n}">Guardar mis pruebas</button>${AVISO}`;
};

P.progreso = () => {
  const cols = [0, 7, 14, 21];
  const sens = R.dias.map(d => E.sensacion[d.d]);
  let racha = 0; for (let d = 21; d >= 1; d--) { if (E.hechos[d]) racha++; else if (racha) break; }
  return `<p class="ceja">Mi progreso</p><h1>Mirá cuánto <em>avanzaste</em></h1>
    <div class="sep" style="height:16px"></div>
    <div class="cifras"><div><b>${hechosDias()}</b>días hechos</div><div><b>${racha}</b>días seguidos</div><div><b>${hechosDias() * 10}</b>minutos</div></div>
    <div class="sep"></div>
    <div class="tarjeta"><h3>Mis <em>3 pruebas</em></h3><p class="chico" style="margin:4px 0 10px">Se completan los días 0, 7, 14 y 21. Tocá un número para corregirlo.</p>
      <table class="tabla"><tr><th>Prueba</th>${cols.map(c => `<th>Día ${c}</th>`).join('')}</tr>
      ${R.pruebas.map((p, i) => `<tr><td>${p.titulo}</td>${cols.map(c => `<td>${campo(c, i, (E.pruebas[c] || [])[i])}</td>`).join('')}</tr>`).join('')}
      </table></div>
    <div class="sep" style="height:14px"></div>
    <div class="tarjeta"><h3>¿Qué tan <em>trabada</em> sentiste la cadera?</h3><p class="chico" style="margin:4px 0 0">Lo anotás al terminar cada sesión: 0 es suelta, 10 es muy trabada.</p>
      <div class="barras">${sens.map(s => `<div class="${s != null ? 'v' : ''}" style="height:${s != null ? Math.max(4, s * 10) : 4}%"></div>`).join('')}</div>
      <div class="eje"><span>Día 1</span><span>Día 7</span><span>Día 14</span><span>Día 21</span></div></div>`;
};

P.info = () => `<p class="ceja">Guía</p><h1>Cómo usar <em>la app</em></h1>
  <div class="sep" style="height:16px"></div>
  <div class="tarjeta"><h3>Todos los días</h3><ul class="lista">
    <li>Abrí <b>Hoy</b>: ahí está la sesión que te toca.</li>
    <li>Hacé los 2 minutos de <b>calentamiento</b>.</li>
    <li>Tocá <b>Empezar la sesión</b>: la app te marca el tiempo, las repeticiones y los descansos.</li>
    <li>Al terminar, anotá cómo sentiste la cadera. Tu avance queda guardado en este celular.</li></ul></div>
  <div class="tarjeta crema"><h3>Peso: cuándo sumarlo</h3><p style="margin:8px 0 0">Empezá sin peso para calentar, lubricar las articulaciones y ganar control del movimiento. Sumá peso ligero o moderado cuando quieras ganar fuerza en rangos amplios y fijar esa movilidad.</p></div>
  <div class="tarjeta"><h3>Por qué se repiten ejercicios</h3><p style="margin:8px 0 0">Para que veas tu progreso: cada vez que vuelve un ejercicio, fijate si bajás más o te cuesta menos.</p></div>
  <div class="tarjeta oscura"><h3>Instalala en tu celular</h3><ul class="lista">
    <li><b>iPhone:</b> abrila en Safari, tocá Compartir y después "Agregar a inicio".</li>
    <li><b>Android:</b> abrila en Chrome, tocá los tres puntos y después "Instalar app" o "Agregar a pantalla de inicio".</li></ul></div>
  <div class="sep" style="height:14px"></div>
  <button class="btn claro" data-voz>${E.voz ? '🔊 Voz guía: prendida' : '🔇 Voz guía: apagada'}</button>
  ${AVISO}
  <p class="chico" style="text-align:center;margin-top:18px">${R.pie}</p>`;

// ---------- Reproductor de sesiones ----------
// Arma la lista de tramos (trabajo y descanso) de una sesión
// Cada tramo lleva "voz": los audios que suenan al empezar (ver guiones-audio.md).
// "espera": el reloj no corre hasta que termina de hablar (la explicación del ejercicio).
const tramosEj = (id, unaVuelta) => {
  const e = R.ejercicios[id]; const s = e.serie; const out = [];
  const vueltas = unaVuelta ? 1 : s.vueltas;
  for (let v = 1; v <= vueltas; v++) for (const lado of s.lado ? ['izquierdo', 'derecho'] : [null]) {
    if (out.length && !unaVuelta) out.push({ tipo: 'descanso', dur: 15, sig: e.nombre, voz: ['comun-descanso'] });
    const primero = !out.length;
    const voz = primero ? ['ej-' + id] : [lado === 'derecho' ? 'comun-cambia-lado' : 'comun-otra-vuelta'];
    if (s.seg) voz.push('comun-sostene');
    out.push({ tipo: 'trabajo', id, e, v, vueltas, lado, seg: s.seg, cant: s.cant, dur: s.seg ? s.cant : s.cant * 4, voz, espera: true });
  }
  return out;
};
const armarSesion = k => { const x = armarSesion0(k); x.tramos.unshift({ tipo: 'intro', voz: x.intro || [] }); return x; };
const armarSesion0 = k => {
  if (k === 'calentar') return { titulo: 'Calentamiento', intro: ['calor-intro'],
    tramos: R.calentamiento.map((p, i) => ({ tipo: 'trabajo', foto: p.img, nombre: p.titulo, texto: p.texto, seg: true, cant: 30, dur: 30, v: 1, vueltas: 1, voz: ['calor-' + (i + 1)], espera: true })) };
  if (k[0] === 'i') {
    const n = +k[1]; const s = R.integradoras[n - 1]; const t = [];
    for (let v = 1; v <= 3; v++) {
      if (v > 1) t.push({ tipo: 'descanso', dur: 20, sig: 'Vuelta ' + v, voz: ['comun-descanso', 'comun-vuelta-' + v] });
      s.pasos.forEach((p, j) => t.push({ tipo: 'trabajo', foto: p.img, nombre: 'Vuelta ' + v + ' de 3', texto: p.texto, seg: true, cant: 10, dur: 10, v, vueltas: 3, voz: ['integ-' + n + '-' + (j + 1)], espera: true }));
    }
    return { titulo: 'Sesión integradora', intro: ['integ-' + n + '-intro'], tramos: t, clave: k, cierre: 'comun-cierre-integradora' };
  }
  const d = R.dias[+k - 1]; let t = [];
  d.ejs.forEach((id, i) => {
    if (i > 0) t.push({ tipo: 'descanso', dur: d.d === 20 ? 5 : 20, sig: R.ejercicios[id].nombre, nuevo: true, voz: d.d === 20 ? ['comun-siguiente'] : ['comun-descanso', 'comun-siguiente'] });
    t = t.concat(tramosEj(id, d.d === 20));
  });
  return { titulo: 'Día ' + d.d, intro: ['comun-bienvenida', 'dia-' + String(d.d).padStart(2, '0')], tramos: t, clave: k,
    cierre: DIA_PRUEBA[d.d] ? 'comun-cierre-pruebas' : 'comun-cierre' };
};

let S = null; // sesión en curso
let wake = null;
const bip = (f = 880, ms = 120) => { try { const c = bip.c || (bip.c = new (window.AudioContext || window.webkitAudioContext)());
  const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + ms / 1000); } catch (e) {} };
// ---------- Voz guía: una cola de audios que suenan uno detrás del otro ----------
// Los mp3 están en audio/ y su lista en window.RETO_AUDIO (la arma armar-app.js).
const voz = new Audio(); let cola = []; let hablando = false; let turno = 0;
const hay = c => E.voz && Array.isArray(window.RETO_AUDIO) && RETO_AUDIO.includes(c);
const sonar = () => {
  if (!cola.length) { hablando = false; return; }
  hablando = true; voz.src = 'audio/' + cola.shift() + '.mp3';
  // Si se corta un audio que todavía estaba cargando, ese aviso tardío no tiene que vaciar la cola nueva
  const mio = ++turno;
  voz.play().catch(() => { if (mio !== turno) return; cola = []; hablando = false; });
};
voz.addEventListener('ended', sonar);
voz.addEventListener('error', sonar);
// agregar = true: se suma al final de lo que ya está sonando; si no, corta y arranca de nuevo
const decir = (lista = [], agregar = false) => {
  const ok = lista.filter(hay);
  if (!agregar) callar();
  cola.push(...ok);
  if (!hablando) sonar();
};
const callar = () => { turno++; cola = []; voz.pause(); hablando = false; };
// iPhone solo deja sonar audio después de un toque: el primer toque "destraba" el reproductor
document.addEventListener('pointerdown', function destrabar() {
  if (window.RETO_AUDIO && RETO_AUDIO.includes('silencio') && !hablando) { voz.src = 'audio/silencio.mp3'; voz.play().catch(() => {}); }
  document.removeEventListener('pointerdown', destrabar);
});

const pintarTramo = (agregar = false) => {
  const t = S.tramos[S.i];
  const barra = `<div class="barra">${S.tramos.filter(x => x.tipo === 'trabajo').map((x, j) => `<i class="${j < S.tramos.slice(0, S.i).filter(y => y.tipo === 'trabajo').length ? 'ok' : ''}"></i>`).join('')}</div>`;
  const arriba = `<div class="arriba"><span class="chico" style="color:#b9b2ab">${S.titulo}</span><button class="cerrar" data-salir>×</button></div>`;
  if (t.tipo === 'intro') {
    const fotos = S.clave && /^\d+$/.test(S.clave) ? R.dias[+S.clave - 1].ejs.map(id => R.ejercicios[id].cuadros[0][0])
      : S.tramos.filter(x => x.tipo === 'trabajo').slice(0, 3).map(x => x.e ? x.e.cuadros[0][0] : x.foto);
    const d = S.clave && /^\d+$/.test(S.clave) ? R.dias[+S.clave - 1] : null;
    vista.innerHTML = `<div class="sesion">${arriba}
      <p class="ceja" style="margin-top:8px">${S.titulo}${d ? ' de 21' : ''}</p>
      <h1 style="color:#fff">${d ? acento(d.titulo) : S.titulo}</h1>${d ? `<p class="sub" style="color:#c9c2bb">${d.sub}</p>` : ''}
      <div class="quietas">${fotos.map(f => `<div><img src="${img(f)}" alt=""></div>`).join('')}</div>
      <p class="chico" style="color:#b9b2ab;text-align:center;margin-top:18px">Escuchá la introducción y, cuando estés en posición, tocá <b style="color:#fff">Comenzar ahora</b>.</p>${E.voz ? '' : '<button class="btn claro" data-voz style="margin-top:12px">🔇 La voz está apagada: tocá para prenderla</button>'}
      <div class="controles" style="grid-template-columns:1fr"><button class="btn" data-comenzar>▶ Comenzar ahora</button></div></div>`;
    S.espera = false; decir(t.voz);
    return;
  }
  if (t.tipo === 'descanso') {
    vista.innerHTML = `<div class="sesion">${barra}${arriba}<div class="descanso"><p class="ceja">Descansá</p><h2>Respirá <em>hondo</em></h2>
      <div class="circ" id="circ"><span id="seg">${t.dur}</span></div><p class="chico" style="color:#b9b2ab">${t.nuevo ? 'Sigue' : 'Otra vez'}: <b style="color:#fff">${t.sig}</b></p></div>
      <div class="controles"><button class="redondo" data-ant>‹</button><button class="btn" data-sig>Saltear descanso</button><span></span></div></div>`;
    S.espera = false; decir(t.voz, agregar);
    return;
  }
  const e = t.e;
  const media = e ? anim(e.cuadros) : `<div class="anim"><div class="cuadro ve"><img src="${img(t.foto)}" alt=""></div></div>`;
  const quien = e ? `<p class="ceja" style="margin-top:16px">Ejercicio ${e.id} · vuelta ${t.v} de ${t.vueltas}${t.lado ? ' · lado ' + t.lado : ''}</p><h2 style="margin-top:4px">${acento(e.nombre)}</h2>`
    : `<p class="ceja" style="margin-top:16px">${t.nombre}</p><h2 style="margin-top:4px">${t.texto}</h2>`;
  vista.innerHTML = `<div class="sesion">${barra}${arriba}${media}${quien}
    ${e ? `<p class="paso" id="paso"><b>1.</b> ${e.pasos[0]}</p>` : ''}
    <div class="reloj"><div class="circ" id="circ"><span id="seg">${t.seg ? t.dur : 0}</span></div>
      <div class="info-serie">${t.seg ? `<b>${t.cant} segundos</b><br>Sostené y respirá` : `<b>${t.cant} repeticiones</b><br>Una cada 4 segundos, lento`}</div></div>
    ${e ? `<div class="facil"><b>Más fácil:</b> ${e.facil}</div>` : ''}
    <div class="controles"><button class="redondo" data-ant>‹</button><button class="btn" data-pausa>${S.pausa ? '▶ Seguir' : 'Pausa'}</button><button class="redondo" data-sig>›</button></div></div>`;
  S.espera = !!t.espera && E.voz; S.ultRep = 0; decir(t.voz, agregar);
};

const tic = () => {
  if (!S || S.pausa) return;
  const t = S.tramos[S.i];
  if (t.tipo === 'intro') return;
  if (S.espera) { if (hablando) return; S.espera = false; }
  S.ms += 250;
  const pas = S.ms / 1000; const resta = Math.max(0, Math.ceil(t.dur - pas));
  const circ = $('#circ'), seg = $('#seg');
  if (circ) circ.style.setProperty('--p', Math.min(100, pas / t.dur * 100));
  if (seg) seg.textContent = t.tipo === 'trabajo' && !t.seg ? Math.min(t.cant, Math.floor(pas / 4) + 1) : resta;
  // Pasos: en repeticiones, cada rep recorre los cuadros; en tiempo, avanzan cada 2 s
  if (t.tipo === 'trabajo' && t.e) {
    const n = t.e.cuadros.length;
    const k = t.seg ? Math.min(n - 1, Math.floor(pas / 2)) : Math.floor((pas % 4) / 4 * n);
    const cs = vista.querySelectorAll('.anim .cuadro');
    cs.forEach((c, j) => c.classList.toggle('ve', j === k));
    const paso = $('#paso'); const txt = k === n - 1 ? t.e.pasos.slice(k).join(' ') : t.e.pasos[k]; if (paso && txt) paso.innerHTML = `<b>${k + 1}.</b> ${txt}`;
  }
  if (t.tipo === 'trabajo' && !t.seg) { const r = Math.min(t.cant, Math.floor(pas / 4) + 1); if (r !== S.ultRep && pas < t.dur) { S.ultRep = r; if (r <= 10) decir(['cuenta-' + r], true); } }
  // Ejercicios de tiempo: en los últimos 5 segundos la voz cuenta para atrás, al ritmo de un segundero (sin voz: pitidos en los últimos 3)
  if (t.tipo === 'trabajo' && t.seg && resta > 0 && S.ms % 1000 === 0) {
    if (hay('cuenta-' + resta) && resta <= 5 && t.dur > 5) decir(['cuenta-' + resta]);
    else if (resta <= 3 && !hay('cuenta-' + resta)) bip(660, 90);
  }
  if (pas >= t.dur) { bip(990, 180); if (navigator.vibrate) navigator.vibrate(120); siguiente(true); }
};
// automatico = true cuando el tramo terminó solo: lo que está sonando no se corta
const siguiente = (automatico = false) => { S.i++; S.ms = 0; if (S.i >= S.tramos.length) return terminar(); pintarTramo(automatico); };
const anterior = () => { S.i = Math.max(0, S.i - 1); S.ms = 0; pintarTramo(); };
const terminar = () => {
  const k = S.clave; const t = S.titulo; const cierre = S.cierre; S = null; soltarPantalla();
  if (k) { E.hechos[k] = true; guardar(); }
  const d = k && /^\d+$/.test(k) ? +k : null;
  vista.innerHTML = `<div class="sesion fin"><p class="ceja">${t} · terminado</p><div class="gran">¡Listo!</div>
    <h2 style="margin-top:10px">Un día <em>más</em></h2>
    ${d ? `<p class="chico" style="color:#b9b2ab;margin-top:22px">¿Qué tan trabada sentiste la cadera hoy?</p>
      <div class="escala">${[...Array(11)].map((_, i) => `<button data-sens="${d}" data-v="${i}" class="${E.sensacion[d] === i ? 've' : ''}">${i}</button>`).join('')}</div>
      <div class="escala-ref"><span>0 · suelta</span><span>10 · muy trabada</span></div>` : ''}
    <div style="margin-top:auto;padding-top:26px">
      ${d && DIA_PRUEBA[d] ? `<a class="btn" href="#prueba/${d}">Repetir mis 3 pruebas</a><div class="sep" style="height:10px"></div>` : ''}
      <a class="btn ${d && DIA_PRUEBA[d] ? 'claro' : ''}" href="#hoy">Volver al inicio</a></div></div>`;
  if (cierre) decir([cierre], true);
};
const tomarPantalla = async () => { try { wake = await navigator.wakeLock.request('screen'); } catch (e) {} };
const soltarPantalla = () => { try { wake && wake.release(); } catch (e) {} wake = null; };
setInterval(tic, 250);

P.sesion = k => { S = { ...armarSesion(String(k)), i: 0, ms: 0, pausa: false }; tomarPantalla(); pintarTramo(); return null; };
P.calentar = () => P.sesion('calentar');

// ---------- Navegación ----------
const ir = () => {
  const [ruta, arg] = (location.hash.slice(1) || 'hoy').split('/');
  if (S && ruta !== 'sesion' && ruta !== 'calentar') { S = null; soltarPantalla(); callar(); }
  document.body.classList.toggle('en-sesion', ruta === 'sesion' || ruta === 'calentar');
  const f = P[ruta] || P.hoy;
  const html = f(arg && /^\d+$/.test(arg) ? +arg : arg);
  if (html != null) { vista.innerHTML = html; window.scrollTo(0, 0); }
  const tab = { dia: 'plan', integ: 'plan', ej: 'plan', prueba: 'progreso' }[ruta] || ruta;
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('ve', a.dataset.tab === tab));
};
addEventListener('hashchange', ir);

document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.marcar) { const n = b.dataset.marcar; E.hechos[n] = !E.hechos[n]; guardar(); ir(); }
  if ('sig' in b.dataset) siguiente(false);
  if ('comenzar' in b.dataset) { callar(); siguiente(false); }
  if ('ant' in b.dataset) anterior();
  if ('pausa' in b.dataset) { S.pausa = !S.pausa; b.textContent = S.pausa ? '▶ Seguir' : 'Pausa'; if (S.pausa) voz.pause(); else if (hablando) voz.play().catch(() => {}); }
  if ('salir' in b.dataset) { if (confirm('¿Salir de la sesión? No se marca como hecha.')) location.hash = '#hoy'; }
  if (b.dataset.sens) { E.sensacion[b.dataset.sens] = +b.dataset.v; guardar(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('ve', x === b)); }
  if (b.dataset.finPrueba != null) { const n = b.dataset.finPrueba; if (n === '0') E.hechos['0'] = true; guardar(); location.hash = n === '0' ? '#hoy' : '#progreso'; }
  if ('voz' in b.dataset) { E.voz = !E.voz; guardar(); ir(); }
});
const anotar = ev => {
  const x = ev.target; if (x.dataset.prueba == null) return;
  const n = x.dataset.prueba; (E.pruebas[n] = E.pruebas[n] || [])[+x.dataset.i] = x.value; guardar();
};
document.addEventListener('input', anotar);
document.addEventListener('change', anotar);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const sw = navigator.serviceWorker;
  const habia = !!sw.controller;
  // Versión nueva: se recarga sola, salvo en medio de una sesión
  sw.addEventListener('controllerchange', () => { if (habia && !S) location.reload(); });
  sw.register('sw.js');
  sw.ready.then(r => r.active && r.active.postMessage('guardar-audios')); // quedan en el celular para usar sin internet
}
ir();
})();
