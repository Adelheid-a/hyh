// HYH — primera vez: cuestionario de una pregunta por pantalla.
// Las respuestas se guardan en el teléfono y, con cuenta, en Supabase (tabla perfiles).
// Con ellas Claude diseña la rutina y la publica en data.js; mientras DAYS esté vacío
// la app muestra el cuestionario o la pantalla de espera. Con rutina, el cuestionario sigue
// disponible desde Plan (#/resumen) para cambiar respuestas.

const PERFIL_KEY = 'hyh.perfil';
// este archivo carga antes que app.js: no usar su `screen` (aquí sería window.screen)
const onbScreen = document.getElementById('screen');

const MACHINES = [
  ['Pierna y glúteo', [
    ['prensa', 'Prensa de pierna'],
    ['hack', 'Sentadilla hack'],
    ['smith', 'Máquina Smith'],
    ['extension', 'Extensión de pierna (cuádriceps)'],
    ['femoral_acostado', 'Curl femoral acostada'],
    ['femoral_sentado', 'Curl femoral sentada'],
    ['abductor', 'Abductores (abrir piernas)'],
    ['aductor', 'Aductores (cerrar piernas)'],
    ['hip_thrust', 'Máquina de hip thrust'],
    ['patada', 'Máquina de patada de glúteo'],
    ['pantorrilla', 'Pantorrilla'],
  ]],
  ['Poleas', [
    ['poleas', 'Poleas ajustables (cruce de poleas)'],
    ['jalon', 'Jalón al pecho'],
    ['remo_polea', 'Remo sentada en polea'],
  ]],
  ['Máquinas de torso', [
    ['press_pecho', 'Press de pecho'],
    ['aperturas', 'Aperturas (pec deck)'],
    ['press_hombro', 'Press de hombro'],
    ['remo_maquina', 'Remo en máquina'],
    ['asistida', 'Dominadas asistidas'],
  ]],
  ['Peso libre', [
    ['mancuernas', 'Mancuernas'],
    ['barras', 'Barras y discos'],
    ['rack', 'Rack para sentadilla'],
    ['bancos', 'Bancos (plano o inclinado)'],
    ['kettlebells', 'Kettlebells (pesas rusas)'],
    ['ligas', 'Ligas'],
  ]],
  ['Cardio', [
    ['caminadora', 'Caminadora'],
    ['eliptica', 'Elíptica'],
    ['bici', 'Bicicleta'],
    ['escaladora', 'Escaladora'],
  ]],
];

const GOALS = [
  ['gluteo', 'Aumentar glúteo'],
  ['pierna', 'Tonificar pierna'],
  ['grasa', 'Bajar grasa'],
  ['abdomen', 'Abdomen plano o marcado'],
  ['brazos', 'Tonificar brazos y espalda'],
  ['fuerza', 'Ganar fuerza'],
  ['postura', 'Mejorar postura'],
  ['energia', 'Sentirme con más energía'],
];

// short: cómo se ve en el resumen
const QUESTIONS = [
  { id: 'nombre', type: 'text', short: 'Nombre', title: '¿Cómo te llamas?', help: 'Para saludarte en la app.', placeholder: 'Tu nombre' },
  { id: 'edad', type: 'num', short: 'Edad', title: '¿Cuántos años tienes?', unit: 'años', min: 14, max: 80, step: 1, start: 25 },
  { id: 'peso', type: 'num', short: 'Peso', title: '¿Cuánto pesas?', help: 'Aproximado está bien.', unit: 'kg', min: 35, max: 180, step: 0.5, start: 60 },
  { id: 'altura', type: 'num', short: 'Altura', title: '¿Cuánto mides?', unit: 'cm', min: 130, max: 200, step: 1, start: 160 },
  {
    id: 'cuerpo', type: 'one', short: 'Tipo de cuerpo', title: '¿Cómo describirías tu cuerpo?', help: 'Escoge la que más se parezca. Ninguna es mejor que otra.',
    opts: [
      ['delgada', 'Delgada', 'Me cuesta subir de peso y de medidas'],
      ['atletica', 'Atlética', 'Subo y bajo con facilidad, marco rápido'],
      ['curvilinea', 'Curvilínea', 'Subo de peso fácil, sobre todo en cadera y pierna'],
      ['nose', 'No estoy segura', ''],
    ],
  },
  { id: 'objetivos', type: 'many', short: 'Objetivos', title: '¿Qué quieres lograr?', help: 'Puedes escoger varios.', opts: GOALS },
  { id: 'principal', type: 'one', short: 'Lo más importante', title: 'De esos, ¿cuál es el más importante?', help: 'A ese le damos prioridad en la rutina.', from: 'objetivos' },
  { id: 'dias', type: 'days', short: 'Días', title: '¿Qué días vas a ir al gym?', help: 'Marca solo los días que de verdad puedes ir.' },
  {
    id: 'tiempo', type: 'one', short: 'Tiempo por sesión', title: '¿Cuánto tiempo tienes por sesión?',
    opts: [['45', '45 minutos'], ['60', '1 hora'], ['75', '1 hora 15 minutos'], ['90', '1 hora 30 minutos o más']],
  },
  {
    id: 'experiencia', type: 'one', short: 'Experiencia', title: '¿Cuánta experiencia tienes con pesas?',
    opts: [['cero', 'Nunca he entrenado'], ['poca', 'Menos de 6 meses'], ['media', 'De 6 meses a 2 años'], ['mucha', 'Más de 2 años']],
  },
  {
    id: 'molestias', type: 'many', short: 'Lesiones o molestias', title: '¿Tienes alguna lesión o molestia?', help: 'Así evitamos ejercicios que te lastimen.',
    opts: [['ninguna', 'Ninguna'], ['rodilla', 'Rodilla'], ['espalda', 'Espalda baja'], ['hombro', 'Hombro'], ['cadera', 'Cadera'], ['muneca', 'Muñeca'], ['cuello', 'Cuello']],
    only: 'ninguna', note: { id: 'molestiasNota', placeholder: 'Cuéntanos más (opcional)' },
  },
  { id: 'maquinas', type: 'machines', short: 'Equipo del gym', title: '¿Qué hay en tu gym?', help: 'Marca todo lo que hay, aunque no lo uses.' },
  { id: 'noGusta', type: 'long', short: 'No le gusta', title: '¿Hay ejercicios que no te gusten?', help: 'Opcional. Los dejamos fuera.', placeholder: 'Por ejemplo: sentadilla libre, burpees…', optional: true },
  { id: 'notas', type: 'long', short: 'Notas', title: '¿Algo más que debamos saber?', help: 'Opcional: alguna condición de salud, horarios, algo que te funcione o no.', placeholder: 'Escribe aquí', optional: true },
];

// { a: respuestas, consent, sentJson, sentAt }
const perfil = (() => {
  try {
    const p = JSON.parse(localStorage.getItem(PERFIL_KEY) || 'null');
    if (p && typeof p === 'object' && p.a) return p;
  } catch (e) { /* sin almacenamiento */ }
  return { a: {} };
})();
function savePerfil() {
  try { localStorage.setItem(PERFIL_KEY, JSON.stringify(perfil)); } catch (e) { /* lleno o bloqueado */ }
}
const perfilJson = () => JSON.stringify({ ...perfil.a, version: 1 });
const perfilPending = () => !!perfil.consent && perfil.sentJson !== perfilJson();

const escH = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ONB_ICON = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
};

// la pregunta "más importante" solo aplica con dos o más objetivos
function visibleQuestions() {
  return QUESTIONS.filter((q) => q.id !== 'principal' || (perfil.a.objetivos || []).length > 1);
}
function optsOf(q) {
  if (q.from === 'objetivos') return GOALS.filter(([k]) => (perfil.a.objetivos || []).includes(k));
  return q.opts;
}

function answered(q) {
  const v = perfil.a[q.id];
  if (q.optional) return true;
  if (q.type === 'text') return !!(v && v.trim());
  if (q.type === 'num') return Number.isFinite(v) && v >= q.min && v <= q.max;
  if (q.type === 'one') return !!v && optsOf(q).some(([k]) => k === v);
  if (q.type === 'many' || q.type === 'days') return Array.isArray(v) && v.length > 0;
  if (q.type === 'machines') return (Array.isArray(v) && v.length > 0) || !!(perfil.a.maquinasOtra || '').trim();
  return true;
}

// ---------- rutas ----------
// #/hola · #/q/<n> · #/resumen · #/cuenta · #/espera
// devuelve true si esta parte se encarga de la pantalla
const hasRoutine = () => typeof DAYS !== 'undefined' && DAYS.length > 0;
function onboardRoute() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  // con rutina, solo se quedan las pantallas para cambiar respuestas; lo demás es la app
  if (hasRoutine() && parts[0] !== 'q' && parts[0] !== 'resumen') { document.body.classList.remove('is-onb'); return false; }
  document.body.classList.add('is-onb');
  const qs = visibleQuestions();
  const hasSession = typeof sync !== 'undefined' && !!sync.session;
  const handoff = typeof handoffCode !== 'undefined' && handoffCode;

  if (handoff) return renderAccount(), true;
  if (parts[0] === 'q') {
    const n = Math.min(qs.length - 1, Math.max(0, parseInt(parts[1], 10) || 0));
    // no se puede saltar preguntas sin contestar
    const firstOpen = qs.findIndex((q) => !answered(q));
    if (firstOpen >= 0 && n > firstOpen) { location.replace(`#/q/${firstOpen}`); return true; }
    renderQuestion(n, qs);
    return true;
  }
  if (parts[0] === 'resumen') return renderReview(qs), true;
  if (parts[0] === 'cuenta') return (hasSession ? renderWait() : renderAccount()), true;
  if (perfil.consent && perfil.sentAt !== undefined) return renderWait(), true;
  if (perfil.consent) return (hasSession ? renderWait() : renderAccount()), true;
  if (parts[0] === 'hola' || !Object.keys(perfil.a).length) return renderWelcome(), true;
  // ya empezó: retoma donde se quedó
  const open = qs.findIndex((q) => !answered(q));
  location.replace(open >= 0 ? `#/q/${open}` : '#/resumen');
  return true;
}

function onbPaint(html, cls = 'view') {
  onbScreen.innerHTML = `<div class="onb ${cls}">${html}</div>`;
  window.scrollTo(0, 0);
}

function onbDots(total, cur) {
  let out = '';
  for (let k = 0; k < total; k++) out += `<i class="pip${k < cur ? ' is-done' : ''}${k === cur ? ' is-next' : ''}"></i>`;
  return `<span class="onb-rail" aria-hidden="true">${out}</span>`;
}

// ---------- bienvenida ----------
function renderWelcome() {
  onbPaint(`
    <div class="onb-hello">
      <p class="onb-mark" aria-hidden="true"><i></i><i></i><i></i><b></b></p>
      <h1 class="onb-brand">HYH</h1>
      <p class="onb-lead">Tu rutina de gym, hecha para ti.</p>
      <ol class="onb-steps">
        <li><b>Contestas unas preguntas</b><span>Tu cuerpo, tus objetivos, tus días y lo que hay en tu gym. Toma unos 3 minutos.</span></li>
        <li><b>Diseñamos tu rutina</b><span>Con tus respuestas, ejercicio por ejercicio.</span></li>
        <li><b>Entrenas con la app</b><span>Cada ejercicio con dibujo y técnica, tus pesos y el descanso medido. Funciona sin internet.</span></li>
      </ol>
    </div>
    <div class="onb-foot"><a class="btn btn--block" href="#/q/0"><span>Empezar</span>${ONB_ICON.next}</a></div>`);
}

// ---------- una pregunta ----------
function renderQuestion(n, qs) {
  const q = qs[n];
  const v = perfil.a[q.id];
  let body = '';

  if (q.type === 'text') {
    body = `<input class="onb-input" id="qIn" type="text" autocomplete="given-name" autocapitalize="words" spellcheck="false" maxlength="40" placeholder="${q.placeholder}" value="${escH(v || '')}" aria-label="${q.title}">`;
  }
  if (q.type === 'num') {
    const val = Number.isFinite(v) ? v : '';
    body = `<div class="onb-num">
        <button type="button" class="onb-num__b" data-num="-1" aria-label="Menos">${ONB_ICON.minus}</button>
        <label class="onb-num__v"><input id="qIn" type="text" inputmode="${q.step < 1 ? 'decimal' : 'numeric'}" autocomplete="off" value="${val}" placeholder="${q.start}" aria-label="${q.title} en ${q.unit}"><span>${q.unit}</span></label>
        <button type="button" class="onb-num__b" data-num="1" aria-label="Más">${ONB_ICON.plus}</button>
      </div>
      <p class="onb-err" id="qErr" role="status"></p>`;
  }
  if (q.type === 'one') {
    body = `<div class="onb-opts" role="radiogroup" aria-label="${q.title}">${optsOf(q).map(([k, label, sub]) =>
      `<button type="button" class="onb-opt" role="radio" data-one="${k}" aria-checked="${v === k}">
        <span class="onb-opt__t">${label}${sub ? `<small>${sub}</small>` : ''}</span><i class="onb-radio"></i></button>`).join('')}</div>`;
  }
  if (q.type === 'many') {
    const set = new Set(v || []);
    body = `<div class="onb-opts">${optsOf(q).map(([k, label]) =>
      `<button type="button" class="onb-opt" data-many="${k}" aria-pressed="${set.has(k)}">
        <span class="onb-opt__t">${label}</span><i class="onb-box">${ONB_ICON.check}</i></button>`).join('')}</div>
      ${q.note ? `<textarea class="onb-text onb-text--sm" id="qNote" rows="2" maxlength="300" placeholder="${q.note.placeholder}" aria-label="${q.note.placeholder}">${escH(perfil.a[q.note.id] || '')}</textarea>` : ''}`;
  }
  if (q.type === 'days') {
    const set = new Set(v || []);
    body = `<div class="onb-days">${DAY_NAMES.map((name, i) =>
      `<button type="button" class="onb-day" data-dayp="${i}" aria-pressed="${set.has(i)}" aria-label="${name}"><span>${DAY_SHORT[i]}</span></button>`).join('')}</div>
      <p class="onb-count" id="qCount">${daysText(v)}</p>`;
  }
  if (q.type === 'machines') {
    const set = new Set(v || []);
    body = MACHINES.map(([group, list]) => `<h2 class="onb-group">${group}</h2>
      <div class="onb-opts onb-opts--tight">${list.map(([k, label]) =>
        `<button type="button" class="onb-opt" data-many="${k}" aria-pressed="${set.has(k)}">
          <span class="onb-opt__t">${label}</span><i class="onb-box">${ONB_ICON.check}</i></button>`).join('')}</div>`).join('')
      + `<h2 class="onb-group">Otra cosa</h2>
      <textarea class="onb-text onb-text--sm" id="qOther" rows="2" maxlength="300" placeholder="Escríbelo como lo conoces" aria-label="Otro equipo">${escH(perfil.a.maquinasOtra || '')}</textarea>`;
  }
  if (q.type === 'long') {
    body = `<textarea class="onb-text" id="qIn" rows="5" maxlength="600" placeholder="${q.placeholder}" aria-label="${q.title}">${escH(v || '')}</textarea>`;
  }

  const last = n === qs.length - 1;
  const fromReview = sessionStorage.getItem('hyh.edit') === '1';
  const auto = q.type === 'one';
  onbPaint(`
    <div class="topbar onb-top">
      <a class="back" href="${n ? `#/q/${n - 1}` : hasRoutine() ? '#/resumen' : '#/hola'}">${ONB_ICON.back}Atrás</a>
      <span class="counter">${onbDots(qs.length, n)}${n + 1} de ${qs.length}</span>
    </div>
    <h1 class="onb-q">${q.title}</h1>
    ${q.help ? `<p class="onb-help">${q.help}</p>` : ''}
    <div class="onb-body" data-q="${q.id}" data-type="${q.type}">${body}</div>
    <div class="onb-foot">
      <button type="button" class="btn btn--block" id="qNext"${answered(q) ? '' : ' disabled'}>
        <span>${fromReview ? 'Listo' : last ? 'Revisar mis respuestas' : q.optional && !(v || '').trim() ? 'Saltar' : 'Siguiente'}</span>${ONB_ICON.next}</button>
    </div>`, n === 0 ? 'view' : 'view view--push');
  onbScreen.dataset.qn = n;
  onbScreen.dataset.auto = auto ? '1' : '';
  const input = document.getElementById('qIn');
  if (input && q.type === 'text' && !v) input.focus();
}

function daysText(v) {
  const n = (v || []).length;
  if (!n) return 'Ningún día marcado';
  return `${n} ${n === 1 ? 'día' : 'días'} a la semana`;
}

function currentQ() {
  const qs = visibleQuestions();
  return { qs, n: Number(onbScreen.dataset.qn), q: qs[Number(onbScreen.dataset.qn)] };
}
function refreshNext() {
  const { q, n, qs } = currentQ();
  const btn = document.getElementById('qNext');
  if (!btn) return;
  btn.disabled = !answered(q);
  if (q.optional && sessionStorage.getItem('hyh.edit') !== '1' && n !== qs.length - 1) {
    btn.querySelector('span').textContent = (perfil.a[q.id] || '').trim() ? 'Siguiente' : 'Saltar';
  }
}

function goNext() {
  const { qs, n } = currentQ();
  if (sessionStorage.getItem('hyh.edit') === '1') {
    // al editar, si cambian los objetivos puede faltar elegir el principal
    const open = visibleQuestions().findIndex((q) => !answered(q));
    if (open >= 0) { location.hash = `#/q/${open}`; return; }
    sessionStorage.removeItem('hyh.edit');
    location.hash = '#/resumen';
    return;
  }
  location.hash = n + 1 < qs.length ? `#/q/${n + 1}` : '#/resumen';
}

function setNum(q, raw) {
  const val = parseFloat(String(raw).replace(',', '.'));
  perfil.a[q.id] = Number.isFinite(val) ? Math.round(val * 10) / 10 : null;
  savePerfil();
  const err = document.getElementById('qErr');
  if (err) err.textContent = raw !== '' && !answered(q) ? `Escribe un número entre ${q.min} y ${q.max}.` : '';
}

// ---------- resumen ----------
function answerText(q) {
  const v = perfil.a[q.id];
  if (q.type === 'num') return Number.isFinite(v) ? `${v} ${q.unit}` : '—';
  if (q.type === 'one') { const o = optsOf(q).find(([k]) => k === v); return o ? o[1] : '—'; }
  if (q.type === 'many') {
    const t = (v || []).map((k) => (q.opts.find(([kk]) => kk === k) || [k, k])[1]).join(', ');
    const note = q.note && perfil.a[q.note.id] ? ` · ${perfil.a[q.note.id]}` : '';
    return (t || '—') + note;
  }
  if (q.type === 'days') return (v || []).slice().sort().map((i) => DAY_NAMES[i]).join(', ') || '—';
  if (q.type === 'machines') {
    const all = MACHINES.flatMap(([, l]) => l);
    const n = (v || []).length;
    const other = (perfil.a.maquinasOtra || '').trim();
    const names = (v || []).map((k) => (all.find(([kk]) => kk === k) || [k, k])[1]);
    return `${n} ${n === 1 ? 'opción' : 'opciones'}: ${names.join(', ')}${other ? ` · ${other}` : ''}`;
  }
  return (v || '').trim() || 'Nada';
}

function renderReview(qs) {
  const open = qs.findIndex((q) => !answered(q));
  if (open >= 0) { location.replace(`#/q/${open}`); return; }
  sessionStorage.removeItem('hyh.edit');
  const resend = perfil.sentAt !== undefined || hasRoutine();
  onbPaint(`
    <div class="topbar onb-top">
      <a class="back" href="${hasRoutine() ? '#/plan' : resend ? '#/espera' : `#/q/${qs.length - 1}`}">${ONB_ICON.back}${resend ? 'Volver' : 'Atrás'}</a>
    </div>
    <h1 class="onb-q">Revisa tus respuestas</h1>
    <p class="onb-help">Toca cualquiera para cambiarla.</p>
    <ul class="onb-review">${qs.map((q, n) =>
      `<li><a href="#/q/${n}" data-edit="1"><span class="onb-review__k">${q.short}</span><span class="onb-review__v">${escH(answerText(q))}</span>${ONB_ICON.next}</a></li>`).join('')}</ul>
    <button type="button" class="onb-consent" id="consent" aria-pressed="${!!perfil.consent}">
      <i class="onb-box">${ONB_ICON.check}</i>
      <span>Acepto que mis respuestas y mis registros de entrenamiento se guarden en mi cuenta y se usen para diseñar y ajustar mi rutina.</span>
    </button>
    <div class="onb-foot">
      <button type="button" class="btn btn--block" id="sendPerfil"${perfil.consent ? '' : ' disabled'}><span>${resend ? 'Enviar cambios' : 'Enviar'}</span>${ONB_ICON.next}</button>
    </div>`);
}

// ---------- cuenta ----------
function renderAccount() {
  const s = typeof syncSection === 'function' ? syncSection() : '';
  onbPaint(`
    <div class="topbar onb-top">
      <a class="back" href="#/resumen">${ONB_ICON.back}Atrás</a>
    </div>
    <h1 class="onb-q">Crea tu cuenta</h1>
    <p class="onb-help">Solo tu correo, sin contraseña. Ahí se guardan tus respuestas y, después, tus pesos de cada día para no perderlos.</p>
    <div class="onb-account">${s}</div>`);
}

// ---------- espera ----------
function renderWait() {
  const name = (perfil.a.nombre || '').trim();
  const pending = perfilPending();
  const sentDate = perfil.sentAt ? new Date(perfil.sentAt).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) : '';
  const email = typeof sync !== 'undefined' && sync.session ? sync.session.email : '';
  onbPaint(`
    <header class="head onb-wait__head">
      ${name ? `<p class="head__date">Hola, ${escH(name)}</p>` : ''}
      <h1>Tu rutina se está preparando</h1>
      <p class="focus">${pending ? 'Tus respuestas se envían en cuanto tengas internet.' : 'Ya tenemos tus respuestas. Cuando tu rutina esté lista, aparece aquí sola: solo vuelve a abrir la app.'}</p>
    </header>
    <ol class="onb-track">
      <li class="${pending ? 'is-next' : 'is-done'}"><i></i><p>Respuestas ${pending ? 'por enviar' : 'enviadas'}<small>${pending ? 'Esperando conexión' : sentDate ? `El ${sentDate}` : ''}</small></p></li>
      <li class="${pending ? '' : 'is-next is-live'}"><i></i><p>Diseño de tu rutina<small>Ejercicios, series y descansos para tus días</small></p></li>
      <li><i></i><p>Lista para entrenar<small>Aparece en esta pantalla</small></p></li>
    </ol>
    ${pending ? '<div class="onb-actions"><button type="button" class="btn" id="retryPerfil">Enviar ahora</button></div>' : ''}
    <p class="toast-msg" id="waitMsg" role="status"></p>
    <h2 class="section-h">Tus respuestas</h2>
    <div class="settings">
      <a class="setting" href="#/resumen"><p>Cambiar mis respuestas<small>Si cambias algo, avísale a quien te arma la rutina</small></p>${ONB_ICON.next}</a>
      ${email ? `<div class="setting"><p>Cuenta<small>${escH(email)}</small></p><button type="button" class="link-btn" id="syncOut">Cerrar sesión</button></div>` : ''}
    </div>`);
}

// ---------- interacción ----------
onbScreen.addEventListener('click', (e) => {
  if (!document.body.classList.contains('is-onb')) return;
  const body = onbScreen.querySelector('.onb-body');
  const q = body ? currentQ().q : null;

  const one = e.target.closest('[data-one]');
  if (one && q) {
    perfil.a[q.id] = one.dataset.one;
    savePerfil();
    body.querySelectorAll('[data-one]').forEach((b) => b.setAttribute('aria-checked', String(b === one)));
    refreshNext();
    // una sola opción: avanza sola, con un instante para ver la marca
    clearTimeout(goNext.t);
    goNext.t = setTimeout(goNext, 260);
    return;
  }
  const many = e.target.closest('[data-many]');
  if (many && q) {
    const k = many.dataset.many;
    let list = new Set(perfil.a[q.id] || []);
    if (list.has(k)) list.delete(k); else list.add(k);
    // "Ninguna" excluye las demás y al revés
    if (q.only) {
      if (k === q.only && list.has(k)) list = new Set([k]);
      else list.delete(q.only);
    }
    perfil.a[q.id] = [...list];
    if (q.id === 'objetivos' && perfil.a.principal && !list.has(perfil.a.principal)) delete perfil.a.principal;
    savePerfil();
    body.querySelectorAll('[data-many]').forEach((b) => b.setAttribute('aria-pressed', String(list.has(b.dataset.many))));
    refreshNext();
    return;
  }
  const dayp = e.target.closest('[data-dayp]');
  if (dayp && q) {
    const i = Number(dayp.dataset.dayp);
    const list = new Set(perfil.a.dias || []);
    if (list.has(i)) list.delete(i); else list.add(i);
    perfil.a.dias = [...list].sort((a, b) => a - b);
    savePerfil();
    dayp.setAttribute('aria-pressed', String(list.has(i)));
    document.getElementById('qCount').textContent = daysText(perfil.a.dias);
    refreshNext();
    return;
  }
  const numBtn = e.target.closest('[data-num]');
  if (numBtn && q) {
    const input = document.getElementById('qIn');
    const cur = parseFloat(String(input.value).replace(',', '.'));
    const base = Number.isFinite(cur) ? cur : q.start - Number(numBtn.dataset.num) * q.step;
    const next = Math.min(q.max, Math.max(q.min, base + Number(numBtn.dataset.num) * q.step));
    input.value = String(Math.round(next * 10) / 10);
    setNum(q, input.value);
    refreshNext();
    return;
  }
  if (e.target.closest('#qNext')) {
    if (q && q.type === 'text') { perfil.a[q.id] = (perfil.a[q.id] || '').trim(); savePerfil(); }
    goNext();
    return;
  }
  if (e.target.closest('[data-edit]')) sessionStorage.setItem('hyh.edit', '1');
  const consent = e.target.closest('#consent');
  if (consent) {
    perfil.consent = !perfil.consent;
    savePerfil();
    consent.setAttribute('aria-pressed', String(perfil.consent));
    document.getElementById('sendPerfil').disabled = !perfil.consent;
    return;
  }
  if (e.target.closest('#sendPerfil')) {
    perfil.consent = true;
    savePerfil();
    if (typeof sync !== 'undefined' && sync.session) {
      if (typeof pushPerfil === 'function') pushPerfil();
      location.hash = hasRoutine() ? '#/plan' : '#/espera';
    } else if (hasRoutine()) {
      // sin cuenta: se envían al entrar con tu correo desde Plan
      location.hash = '#/plan';
    } else {
      location.hash = '#/cuenta';
    }
    return;
  }
  if (e.target.closest('#retryPerfil')) {
    const msg = document.getElementById('waitMsg');
    msg.textContent = 'Enviando…';
    Promise.resolve(typeof pushPerfil === 'function' && pushPerfil()).then(() => {
      if (!perfilPending()) route(); else msg.textContent = 'Todavía no hay conexión. Se envía solo cuando vuelva.';
    });
  }
});

onbScreen.addEventListener('input', (e) => {
  if (!document.body.classList.contains('is-onb')) return;
  const body = onbScreen.querySelector('.onb-body');
  if (!body) return;
  const { q } = currentQ();
  if (e.target.id === 'qIn') {
    if (q.type === 'num') setNum(q, e.target.value.trim());
    else { perfil.a[q.id] = e.target.value; savePerfil(); }
    refreshNext();
  }
  if (e.target.id === 'qNote') { perfil.a[q.note.id] = e.target.value; savePerfil(); }
  if (e.target.id === 'qOther') { perfil.a.maquinasOtra = e.target.value; savePerfil(); refreshNext(); }
});

// Enter en el teclado = Siguiente (menos en los textos largos)
onbScreen.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.target.id !== 'qIn' || e.target.tagName === 'TEXTAREA') return;
  e.preventDefault();
  const btn = document.getElementById('qNext');
  if (btn && !btn.disabled) btn.click();
});
