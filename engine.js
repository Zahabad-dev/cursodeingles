/* ============================================================
   Curso de Inglés — motor de unidades
   Renderiza teoría + ejercicios desde window.CURSO (data/*.js),
   corrige respuestas y guarda progreso en localStorage.
   ============================================================ */
(function () {
  'use strict';

  const C = (window.CURSO = window.CURSO || { etapas: [], unidades: {} });
  const PROGRESS_KEY = 'curso_progress_v1';
  const ANSWERS_KEY = 'curso_answers_v1';

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Marcado ligero: **negrita**, *cursiva*, `código`
  function md(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>');
  }
  function loadJSON(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) { return {}; }
  }
  function saveJSON(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { /* modo privado */ }
  }

  const CONTRACTIONS = [
    [/\bi'm\b/g, 'i am'], [/\b(you|we|they)'re\b/g, '$1 are'],
    [/\b(i|you|we|they)'ve\b/g, '$1 have'], [/\b(\w+)'ll\b/g, '$1 will'],
    [/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'cannot'], [/\bshan't\b/g, 'shall not'],
    [/\bcannot\b/g, 'can not'], [/\b(\w+)n't\b/g, '$1 not'],
  ];
  function normalize(s) {
    let t = String(s || '')
      .toLowerCase()
      .replace(/[‘’ʼ]/g, "'")
      .replace(/[“”]/g, '"')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([.,!?;:])\s*$/g, '')
      .replace(/\s+([?!.,])/g, '$1')
      .trim();
    CONTRACTIONS.forEach(([re, rep]) => { t = t.replace(re, rep); });
    return t.replace(/\s+/g, ' ').trim();
  }
  function alternatives(expected) {
    return String(expected || '').split('|').map(normalize).filter(Boolean);
  }
  function isCorrect(user, expected) {
    const u = normalize(user);
    if (!u) return false;
    return alternatives(expected).some(a => a === u);
  }

  /* ---------- progreso ---------- */
  function unitKeys() { return Object.keys(C.unidades); }
  function unitTotal(u) {
    return (u.ejercicios || []).reduce((n, e) => n + (e.items || []).length, 0);
  }
  function getProgress(id) {
    const p = loadJSON(PROGRESS_KEY);
    return p[id] || { ok: 0, total: 0, seen: false };
  }
  function setProgress(id, data) {
    const p = loadJSON(PROGRESS_KEY);
    p[id] = Object.assign({}, p[id] || {}, data, { updatedAt: new Date().toISOString() });
    saveJSON(PROGRESS_KEY, p);
  }
  function saveAnswer(unitId, qid, payload) {
    const store = loadJSON(ANSWERS_KEY);
    store.updatedAt = new Date().toISOString();
    store.units = store.units || {};
    const u = (store.units[unitId] = store.units[unitId] || { questions: {} });
    u.questions[qid] = Object.assign({}, u.questions[qid] || {}, payload, { updatedAt: store.updatedAt });
    saveJSON(ANSWERS_KEY, store);
  }

  /* ---------- orden de unidades ---------- */
  function orderedIds() {
    const ids = [];
    (C.etapas || []).forEach(et => (et.unidades || []).forEach(id => { if (C.unidades[id]) ids.push(id); }));
    unitKeys().forEach(id => { if (!ids.includes(id)) ids.push(id); });
    return ids;
  }
  function etapaOf(id) {
    return (C.etapas || []).find(et => (et.unidades || []).includes(id));
  }

  /* ---------- render: portada ---------- */
  function renderIndex(root) {
    root.innerHTML = '';
    (C.etapas || []).forEach(et => {
      const ids = (et.unidades || []).filter(id => C.unidades[id]);
      const sec = document.createElement('section');
      sec.className = 'etapa';
      let done = 0, total = 0;
      ids.forEach(id => { const p = getProgress(id); done += p.ok || 0; total += unitTotal(C.unidades[id]); });
      const pct = total ? Math.round((done / total) * 100) : 0;
      sec.innerHTML = `
        <div class="etapa-head">
          <div>
            <h2><span class="etapa-num">${esc(et.num)}</span> ${esc(et.titulo)}</h2>
            <p class="etapa-desc">${md(et.desc || '')}</p>
          </div>
          <div class="etapa-progress" title="${done} de ${total} ejercicios correctos">
            <div class="bar"><span style="width:${pct}%"></span></div><small>${pct}%</small>
          </div>
        </div>
        <div class="unit-grid"></div>`;
      const grid = sec.querySelector('.unit-grid');
      if (et.extra) {
        et.extra.forEach(x => {
          const a = document.createElement('a');
          a.className = 'unit-card extra';
          a.href = x.href;
          a.innerHTML = `<span class="unit-tag">${esc(x.tag || '')}</span><strong>${esc(x.titulo)}</strong><small>${esc(x.sub || '')}</small>`;
          grid.appendChild(a);
        });
      }
      ids.forEach(id => {
        const u = C.unidades[id];
        const p = getProgress(id);
        const tot = unitTotal(u);
        const pct = tot ? Math.round(((p.ok || 0) / tot) * 100) : 0;
        const a = document.createElement('a');
        a.className = 'unit-card' + (pct >= 100 ? ' done' : p.seen ? ' started' : '');
        a.href = `unidad.html?u=${encodeURIComponent(id)}`;
        a.innerHTML = `
          <span class="unit-tag">${u.murphy ? 'Murphy U' + u.murphy : esc(u.tag || 'Base')}</span>
          <strong>${esc(u.titulo)}</strong>
          <small>${esc(u.sub || '')}</small>
          <div class="bar mini"><span style="width:${pct}%"></span></div>`;
        grid.appendChild(a);
      });
      root.appendChild(sec);
    });
  }

  /* ---------- render: unidad ---------- */
  function renderTheory(u) {
    const wrap = document.createElement('div');
    wrap.className = 'teoria';
    (u.teoria || []).forEach(b => {
      const box = document.createElement('div');
      box.className = 'tbloque ' + (b.tipo || 'normal');
      let html = '';
      if (b.h) html += `<h3>${b.tipo === 'porque' ? '🤔 ' : b.tipo === 'tip' ? '💡 ' : b.tipo === 'ojo' ? '⚠️ ' : ''}${md(b.h)}</h3>`;
      if (b.p) html += `<p>${md(b.p)}</p>`;
      if (b.lista) html += '<ul>' + b.lista.map(x => `<li>${md(x)}</li>`).join('') + '</ul>';
      if (b.tabla) {
        html += '<div class="tabla-wrap"><table class="vocab-table"><thead><tr>' +
          b.tabla.cab.map(c => `<th>${md(c)}</th>`).join('') + '</tr></thead><tbody>' +
          b.tabla.filas.map(f => '<tr>' + f.map((c, i) => `<td class="${i === 0 ? 'english' : ''}">${md(c)}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>';
      }
      if (b.ej) {
        html += '<div class="ejemplos">' + b.ej.map(e =>
          `<div class="ejemplo"><span class="en">${md(e[0])}</span><span class="es">${md(e[1] || '')}</span></div>`).join('') + '</div>';
      }
      if (b.p2) html += `<p>${md(b.p2)}</p>`;
      box.innerHTML = html;
      wrap.appendChild(box);
    });
    return wrap;
  }

  function blankify(q) {
    // "___" se convierte en un hueco visual; el input va aparte
    return md(q).replace(/_{3,}/g, '<span class="blank">______</span>');
  }

  function renderExercises(u) {
    const wrap = document.createElement('div');
    wrap.className = 'ejercicios';
    (u.ejercicios || []).forEach((ex, ei) => {
      const box = document.createElement('div');
      box.className = 'exercises ex-' + ex.t;
      box.innerHTML = `<h3>Ejercicio ${ei + 1}${ex.murphy ? ` <span class="ref">(estilo Murphy ${esc(ex.murphy)})</span>` : ''}</h3>
        <p class="instr">${md(ex.i || '')}</p>`;
      if (ex.opts && ex.t === 'match') {
        box.innerHTML += '<div class="match-opts">' + ex.opts.map((o, i) =>
          `<div><b>${String.fromCharCode(97 + i)})</b> ${md(o)}</div>`).join('') + '</div>';
      }
      const ol = document.createElement('ol');
      (ex.items || []).forEach((it, ii) => {
        const li = document.createElement('li');
        li.dataset.qid = `e${ei}_i${ii}`;
        let body = `<div class="q">${blankify(it.q)}</div>`;
        if (ex.t === 'choose') {
          body += '<div class="choices">' + (it.o || []).map((o, oi) =>
            `<button type="button" class="choice" data-idx="${oi}">${md(o)}</button>`).join('') + '</div>';
        } else if (ex.t === 'match') {
          body += `<select class="match-sel"><option value="">— elige —</option>` +
            (ex.opts || []).map((o, oi) => `<option value="${oi}">${String.fromCharCode(97 + oi)})</option>`).join('') + '</select>';
        } else {
          const long = ex.t === 'write' || (it.a && it.a.length > 28);
          body += `<input class="short-input${long ? ' wide' : ''}" placeholder="${esc(it.ph || (ex.t === 'correct' ? 'OK o corrección' : 'tu respuesta'))}" autocomplete="off" spellcheck="false">`;
        }
        if (it.h) body += `<details class="hint"><summary>Pista</summary>${md(it.h)}</details>`;
        body += `<button type="button" class="check">Comprobar</button><span class="result-slot"></span>`;
        li.innerHTML = body;
        ol.appendChild(li);
      });
      box.appendChild(ol);
      const foot = document.createElement('div');
      foot.className = 'ex-foot';
      foot.innerHTML = `<button type="button" class="btn btn-sm check-all">Comprobar todo</button>
        <button type="button" class="btn btn-sm btn-secondary show-all">Ver respuestas</button>`;
      box.appendChild(foot);
      wrap.appendChild(box);
    });
    return wrap;
  }

  function showResult(li, ok, expectedText, msg) {
    const slot = li.querySelector('.result-slot');
    slot.innerHTML = '';
    const span = document.createElement('span');
    span.className = 'result ' + (ok ? 'ok' : 'bad');
    span.textContent = ok ? (msg || 'Correcto') : (msg || ('Revisa. Respuesta: ' + expectedText));
    slot.appendChild(span);
    li.classList.toggle('is-ok', ok);
    li.classList.toggle('is-bad', !ok);
  }

  function expectedLabel(ex, it) {
    if (ex.t === 'choose') return it.o[it.a];
    if (ex.t === 'match') return String.fromCharCode(97 + it.a) + ')';
    return String(it.a).split('|')[0];
  }

  function checkItem(u, ex, it, li, silent) {
    let ok = false, userVal = '';
    if (ex.t === 'choose') {
      const sel = li.querySelector('.choice.selected');
      if (!sel) { if (!silent) showResult(li, false, '', 'Elige una opción'); return null; }
      userVal = it.o[+sel.dataset.idx];
      ok = +sel.dataset.idx === it.a;
    } else if (ex.t === 'match') {
      const sel = li.querySelector('.match-sel');
      if (!sel.value) { if (!silent) showResult(li, false, '', 'Elige una letra'); return null; }
      userVal = String.fromCharCode(97 + +sel.value) + ')';
      ok = +sel.value === it.a;
    } else {
      const inp = li.querySelector('input');
      userVal = inp.value;
      if (!normalize(userVal)) { if (!silent) showResult(li, false, '', 'Escribe tu respuesta'); return null; }
      ok = isCorrect(userVal, it.a);
    }
    showResult(li, ok, expectedLabel(ex, it), ok && it.fb ? it.fb : undefined);
    saveAnswer(u.id, li.dataset.qid, { answer: userVal, ok, pregunta: it.q });
    return ok;
  }

  function recomputeProgress(u, root) {
    const total = unitTotal(u);
    const ok = root.querySelectorAll('.ejercicios li.is-ok').length;
    setProgress(u.id, { ok, total, seen: true });
    const el = document.getElementById('unit-progress');
    if (el) el.textContent = `${ok} / ${total} correctos`;
    const bar = document.querySelector('#unit-bar span');
    if (bar) bar.style.width = (total ? Math.round(ok / total * 100) : 0) + '%';
  }

  function restoreAnswers(u, root) {
    const store = loadJSON(ANSWERS_KEY);
    const saved = store.units && store.units[u.id] && store.units[u.id].questions;
    if (!saved) return;
    root.querySelectorAll('.ejercicios li').forEach(li => {
      const s = saved[li.dataset.qid];
      if (!s || !s.answer) return;
      const inp = li.querySelector('input');
      if (inp) inp.value = s.answer;
      const sel = li.querySelector('.match-sel');
      if (sel) { const idx = s.answer.charCodeAt(0) - 97; if (idx >= 0) sel.value = String(idx); }
      li.querySelectorAll('.choice').forEach(b => { if (b.textContent.trim() === s.answer.trim()) b.classList.add('selected'); });
      if (s.ok) { li.classList.add('is-ok'); showResult(li, true, ''); }
    });
  }

  function renderUnit(root, id) {
    const u = C.unidades[id];
    if (!u) {
      root.innerHTML = '<div class="card"><h2>Unidad no encontrada</h2><p><a href="index.html">Volver al índice</a></p></div>';
      return;
    }
    const ids = orderedIds();
    const pos = ids.indexOf(id);
    const prev = pos > 0 ? ids[pos - 1] : null;
    const next = pos < ids.length - 1 ? ids[pos + 1] : null;
    const et = etapaOf(id);
    document.title = `${u.titulo} — Curso de Inglés`;

    root.innerHTML = `
      <nav class="crumbs"><a href="index.html">Curso</a> › <span>${et ? esc(et.titulo) : ''}</span> › <span>${esc(u.titulo)}</span></nav>
      <header class="unit-head card">
        <span class="unit-tag">${u.murphy ? 'Murphy · Unidad ' + u.murphy : esc(u.tag || 'Fundamentos')}</span>
        <h1>${esc(u.titulo)}</h1>
        <p class="subtitle">${md(u.sub || '')}</p>
        <div class="unit-meta"><span id="unit-progress">0 / ${unitTotal(u)} correctos</span><div class="bar" id="unit-bar"><span style="width:0%"></span></div></div>
      </header>
      <section class="card"><h2>📖 Explicación</h2></section>
      <section class="card ejercicios-card"><h2>✏️ Ejercicios</h2><p class="muted">Escribe la respuesta y pulsa <b>Comprobar</b> (o Enter). Las respuestas se guardan en este navegador para la vista del profesor.</p></section>
      <div class="actions unit-nav">
        ${prev ? `<a class="btn" href="unidad.html?u=${prev}">← ${esc(C.unidades[prev].titulo)}</a>` : '<span></span>'}
        <a class="btn btn-secondary" href="index.html">Índice</a>
        ${next ? `<a class="btn btn-accent" href="unidad.html?u=${next}">${esc(C.unidades[next].titulo)} →</a>` : ''}
      </div>`;
    root.querySelectorAll('section.card')[0].appendChild(renderTheory(u));
    root.querySelectorAll('section.card')[1].appendChild(renderExercises(u));

    // eventos
    root.addEventListener('click', e => {
      const ch = e.target.closest('.choice');
      if (ch) {
        ch.parentElement.querySelectorAll('.choice').forEach(b => b.classList.remove('selected'));
        ch.classList.add('selected');
        return;
      }
      const btn = e.target.closest('.check');
      if (btn) {
        const li = btn.closest('li');
        const box = li.closest('.exercises');
        const ei = Array.from(root.querySelectorAll('.exercises')).indexOf(box);
        const ii = Array.from(box.querySelectorAll('li')).indexOf(li);
        checkItem(u, u.ejercicios[ei], u.ejercicios[ei].items[ii], li, false);
        recomputeProgress(u, root);
        return;
      }
      const all = e.target.closest('.check-all');
      if (all) {
        const box = all.closest('.exercises');
        const ei = Array.from(root.querySelectorAll('.exercises')).indexOf(box);
        box.querySelectorAll('li').forEach((li, ii) => checkItem(u, u.ejercicios[ei], u.ejercicios[ei].items[ii], li, true));
        recomputeProgress(u, root);
        return;
      }
      const show = e.target.closest('.show-all');
      if (show) {
        const box = show.closest('.exercises');
        const ei = Array.from(root.querySelectorAll('.exercises')).indexOf(box);
        box.querySelectorAll('li').forEach((li, ii) => {
          const it = u.ejercicios[ei].items[ii];
          let slot = li.querySelector('.answer-reveal');
          if (!slot) { slot = document.createElement('div'); slot.className = 'answer-reveal'; li.appendChild(slot); }
          slot.innerHTML = '✔ ' + md(expectedLabel(u.ejercicios[ei], it)) + (it.fb ? ` <em>· ${md(it.fb)}</em>` : '');
        });
      }
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const inp = e.target;
      if (inp.tagName === 'INPUT') { e.preventDefault(); inp.closest('li').querySelector('.check').click(); }
    });

    restoreAnswers(u, root);
    recomputeProgress(u, root);
  }

  /* ---------- API pública ---------- */
  C.renderIndex = renderIndex;
  C.renderUnit = renderUnit;
  C.getProgress = getProgress;
  C.normalize = normalize;
  C.KEYS = { PROGRESS_KEY, ANSWERS_KEY };
})();
