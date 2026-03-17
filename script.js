(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let index = 0;

  const update = () => {
    slides.forEach((s,i)=>{
      s.classList.remove('active','past','next');
      if(i < index) s.classList.add('past');
      else if (i === index) s.classList.add('active');
      else s.classList.add('next');
    });
    document.getElementById('progress').textContent = `${index+1} / ${total}`;
  };

  // navigation
  function go(n){ index = Math.max(0, Math.min(total-1, n)); update(); }
  function next(){ go(index+1); }
  function prev(){ go(index-1); }

  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);

  // slide buttons (data-action)
  document.body.addEventListener('click', e=>{
    const a = e.target.closest('[data-action]');
    if(!a) return;
    const act = a.getAttribute('data-action');
    if(act === 'next') next();
    if(act === 'prev') prev();
  });

  // start over
  const startOver = document.getElementById('start-over');
  if(startOver) startOver.addEventListener('click', e=>{ e.preventDefault(); go(0); });

  // keyboard
  window.addEventListener('keydown', e=>{
    if(e.key === 'ArrowRight') next();
    if(e.key === 'ArrowLeft') prev();
  });

  // exercise checks: separado en funciones para mantener lógica clara
  function normalizeAnswer(s){
    return String(s||'')
      .normalize('NFD') // descompone acentos
      .replace(/\p{Diacritic}/gu, '') // quita diacríticos
      .replace(/[\s]+/g,' ')
      .replace(/[.,!?;:]$/,'')
      .trim()
      .toLowerCase();
  }

  function parseAlternatives(expected){
    if(!expected) return [];
    // soporta separadores: | , / ;
    return expected.split(/\||,|\/|;/).map(s=>normalizeAnswer(s)).filter(Boolean);
  }

  function checkUserAnswer(userRaw, expectedRaw, type){
    const user = normalizeAnswer(userRaw);
    const alternatives = parseAlternatives(expectedRaw);
    if(alternatives.length === 0) return {ok:false, reason:'no-expected'};

    if(type === 'exact' || type === 'normalize'){
      for(const alt of alternatives){
        if(user === alt) return {ok:true, example:alt};
      }
      return {ok:false, example:alternatives[0]};
    }

    if(type === 'includes'){
      for(const alt of alternatives){
        if(user.includes(alt) || alt.includes(user)) return {ok:true, example:alt};
      }
      return {ok:false, example:alternatives[0]};
    }

    // fallback: compare equality
    return {ok: user === alternatives[0], example:alternatives[0]};
  }

  document.body.addEventListener('click', e=>{
    const btn = e.target.closest('.check');
    if(!btn) return;
    const li = btn.closest('li');
    const input = li ? (li.querySelector('input') || li.querySelector('textarea')) : null;
    const expected = input && input.dataset && input.dataset.answer ? input.dataset.answer : '';
    const type = btn.dataset.type || (input && input.tagName === 'TEXTAREA' ? 'textarea' : 'exact');
    const user = input ? input.value : '';

    let result;
    if(type === 'mark'){
      // marca como completado sin validación
      result = {ok:true, example:'marked'};
    } else if(type === 'textarea'){
      result = {ok: normalizeAnswer(user).length > 0, example: ''};
    } else {
      result = checkUserAnswer(user, expected, type);
    }

    // remove previous result
    const old = li.querySelector('.result'); if(old) old.remove();
    const span = document.createElement('span'); span.className = 'result ' + (result.ok ? 'ok' : 'bad');
    if(result.ok) span.textContent = (type === 'mark' ? 'Marcado como completado' : 'Correcto');
    else if(result.reason === 'no-expected') span.textContent = 'No hay respuesta esperada definida para esta pregunta.';
    else span.textContent = 'Revisa tu respuesta. Ejemplo correcto: ' + (result.example || '—');
    li.appendChild(span);
  });

  // Auto-insert check buttons for exercises that lack one
  function ensureCheckButtons(){
    const lists = document.querySelectorAll('.exercises ol, .exercises ul');
    lists.forEach(list=>{
      Array.from(list.children).forEach(li=>{
        if(li.querySelector('.check')) return; // ya tiene botón
        const input = li.querySelector('input');
        const textarea = li.querySelector('textarea');
        const btn = document.createElement('button');
        btn.className = 'check';
        btn.style.marginLeft = '8px';

        if(input && input.dataset && input.dataset.answer){
          btn.textContent = 'Comprobar';
          // permitir tipo si está en el input
          if(input.dataset.type) btn.dataset.type = input.dataset.type;
          else btn.dataset.type = 'exact';
        } else if(textarea){
          btn.textContent = 'Comprobar';
          btn.dataset.type = 'textarea';
        } else {
          btn.textContent = 'Marcar';
          btn.dataset.type = 'mark';
        }

        li.appendChild(btn);
      });
    });
  }

  ensureCheckButtons();
  ensureNoteAndPhotoControls();

  // --- Teacher storage: save written answers to localStorage so teacher view can read them ---
  const STORAGE_KEY = 'clase1_answers_v1';

  function loadStorage(){
    try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch(e){ return {}; }
  }

  function saveStorage(obj){ localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); }

  function makeQuestionId(slideIndex, listIndex, liIndex){
    return `s${slideIndex}_l${listIndex}_q${liIndex}`;
  }

  // get visible label for the li (text without inputs/buttons)
  function liLabelText(li){
    const clone = li.cloneNode(true);
    // remove inputs, buttons, small, strong, em nodes
    clone.querySelectorAll('input,textarea,button,small,svg').forEach(n=>n.remove());
    return normalizeAnswer(clone.textContent || '').slice(0,240);
  }

  // save answer for a specific exercise
  function saveAnswer({slideIndex, listIndex, liIndex, value}){
    saveField(slideIndex, listIndex, liIndex, 'answer', value);
  }

  function saveField(slideIndex, listIndex, liIndex, field, value){
    const store = loadStorage();
    store.updatedAt = new Date().toISOString();
    store.slides = store.slides || {};
    const s = store.slides[slideIndex] = store.slides[slideIndex] || {questions:{}};
    const qid = makeQuestionId(slideIndex, listIndex, liIndex);
    s.questions[qid] = s.questions[qid] || {};
    s.questions[qid][field] = value;
    s.questions[qid].updatedAt = new Date().toISOString();
    saveStorage(store);
  }

  // wire inputs and textareas: on change (debounced) save current answer
  function debounce(fn, wait=400){ let t; return (...args)=>{ clearTimeout(t); t=setTimeout(()=>fn(...args), wait); }; }

  function attachAutoSave(){
    const exerciseLists = document.querySelectorAll('.exercises');
    exerciseLists.forEach((exList, listIndex)=>{
      const ol = exList.querySelector('ol,ul');
      if(!ol) return;
      Array.from(ol.children).forEach((li, liIndex)=>{
        const input = li.querySelector('input');
        const ta = li.querySelector('textarea');
        const slide = li.closest('.slide');
        const slideIndex = slide ? slide.dataset.index : '0';
        const saveFor = (val)=> saveAnswer({slideIndex, listIndex, liIndex, value: val});
        if(input){
          const deb = debounce(e=> saveFor(e.target.value));
          input.addEventListener('input', deb);
        }
        if(ta){
          const deb = debounce(e=> saveFor(e.target.value));
          ta.addEventListener('input', deb);
        }
      });
    });
  }

  // add note textarea and photo upload (camera) controls to each exercise item
  function ensureNoteAndPhotoControls(){
    const lists = document.querySelectorAll('.exercises ol, .exercises ul');
    lists.forEach((list, listIndex)=>{
      Array.from(list.children).forEach((li, liIndex)=>{
        // skip if already has note/photo controls
        if(li.querySelector('.teacher-note') || li.querySelector('.photo-input')){
          return;
        }

        const slide = li.closest('.slide');
        const slideIndex = slide ? slide.dataset.index : '0';

        // note textarea
        const note = document.createElement('textarea');
        note.className = 'teacher-note';
        note.placeholder = 'Agregar nota para el profesor (opcional)';
        note.rows = 2;
        note.style.display = 'block';
        note.style.marginTop = '8px';
        note.style.width = '100%';
        note.style.maxWidth = '420px';
        li.appendChild(note);
        const saveNoteDeb = debounce(e=>{
          saveField(slideIndex, listIndex, liIndex, 'note', e.target.value);
        }, 500);
        note.addEventListener('input', saveNoteDeb);

        // photo input (hidden) + label button
        const file = document.createElement('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.capture = 'environment';
        file.className = 'photo-input';
        file.style.display = 'none';
        li.appendChild(file);

        const label = document.createElement('label');
        label.textContent = 'Agregar foto';
        label.className = 'photo-btn';
        label.style.display = 'inline-block';
        label.style.marginLeft = '8px';
        label.style.marginTop = '8px';
        label.style.cursor = 'pointer';
        label.style.background = '#f1f5f9';
        label.style.padding = '6px 8px';
        label.style.borderRadius = '8px';
        label.style.border = '1px solid #e6eef8';
        // clicking label triggers file input
        label.addEventListener('click', ()=> file.click());
        li.appendChild(label);

        file.addEventListener('change', e=>{
          const f = e.target.files && e.target.files[0];
          if(!f) return;
          const reader = new FileReader();
          reader.onload = function(ev){
            const dataUrl = ev.target.result;
            saveField(slideIndex, listIndex, liIndex, 'photo', dataUrl);
            // show thumbnail inline
            let img = li.querySelector('.photo-thumb');
            if(!img){ img = document.createElement('img'); img.className='photo-thumb'; img.style.maxWidth='180px'; img.style.display='block'; img.style.marginTop='8px'; li.appendChild(img); }
            img.src = dataUrl;
          };
          reader.readAsDataURL(f);
        });
      });
    });
  }

  attachAutoSave();

  // also save when user clicks Comprobar (so teacher sees latest)
  document.body.addEventListener('click', e=>{
    const btn = e.target.closest('.check');
    if(!btn) return;
    const li = btn.closest('li');
    const input = li ? (li.querySelector('input') || li.querySelector('textarea')) : null;
    if(!input) return;
    const slide = li.closest('.slide');
    const slideIndex = slide ? slide.dataset.index : '0';
    const list = li.parentElement;
    const listIndex = Array.from(list.parentElement.querySelectorAll('.exercises')).indexOf(list.parentElement.querySelector('.exercises'));
    // fallback: compute li index in its list
    const liIndex = Array.from(li.parentElement.children).indexOf(li);
    saveAnswer({slideIndex, listIndex, liIndex, value: input.value});
  });

  // quick helper for teacher link in header
  (function addTeacherLink(){
    const hdr = document.querySelector('.top');
    if(!hdr) return;
    const a = document.createElement('a');
    a.href = 'teacher.html';
    a.textContent = 'Ver respuestas (Teacher)';
    a.style.marginLeft = '12px';
    a.style.fontSize = '13px';
    a.style.color = '#2b6cb0';
    hdr.appendChild(a);
  })();


  // optional: enable clicking enter in inputs (only for immediate checks)
  document.body.addEventListener('keydown', e=>{
    if(e.key !== 'Enter') return;
    const el = e.target;
    if(el.tagName === 'INPUT' && el.classList.contains('short-input')){
      const btn = el.parentElement.querySelector('.check');
      if(btn) btn.click();
    }
  });

  // initial update
  update();
})();
