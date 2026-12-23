{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // Scorrimento morbido solo dopo l'apertura, così gli indirizzi con #sezione arrivano subito
  addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('fluida'), 300));

  // Menu su telefono
  const menu = $('.menu'), nav = $('#nav');
  const apri = si => { menu.setAttribute('aria-expanded', si); nav.classList.toggle('aperto', si); };
  menu.onclick = () => apri(menu.getAttribute('aria-expanded') !== 'true');
  nav.onclick = e => { if (e.target.closest('a')) apri(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('aperto')) { apri(false); menu.focus(); } });

  // Cambio lingua: si resta nella sezione che si sta leggendo
  $('.lingue').onclick = e => {
    const a = e.target.closest('a');
    if (!a) return;
    const qui = $$('main > section, footer').filter(s => s.getBoundingClientRect().top < innerHeight / 3).pop();
    a.hash = qui && qui.id !== 'inizio' ? qui.id : '';
  };

  // Lettore
  const audio = $('audio'), cursore = $('.cursore'), barra = $('.barra'), DURATA = 684.77, testi = $('.ascolto').dataset;
  const tempo = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const mostra = s => {
    document.body.style.setProperty('--suonato', (s / DURATA * 100).toFixed(2) + '%');
    $$('.ora').forEach(o => o.textContent = tempo(s));
    cursore.value = s;
    cursore.setAttribute('aria-valuetext', tempo(s) + ' ' + testi.di + ' 11:24');
  };
  const stato = () => {
    const suona = !audio.paused;
    document.body.classList.toggle('suona', suona);
    $$('.play').forEach(b => b.setAttribute('aria-label', suona ? testi.pausa : testi.play));
  };
  const avvia = () => audio.play().then(() => { $('.errore').hidden = true; barra.hidden = false; })
    .catch(e => { if (e.name !== 'AbortError') $('.errore').hidden = false; });
  $$('.play').forEach(b => b.onclick = () => audio.paused ? avvia() : audio.pause());
  ['play', 'pause', 'ended'].forEach(e => audio.addEventListener(e, stato));
  let trascina = false;
  audio.addEventListener('timeupdate', () => { if (!trascina) mostra(audio.currentTime); });
  cursore.addEventListener('input', () => { trascina = true; mostra(+cursore.value); });
  cursore.addEventListener('change', () => {
    trascina = false;
    const t = +cursore.value;
    if (audio.readyState) audio.currentTime = t;
    else audio.addEventListener('loadedmetadata', () => { audio.currentTime = t; }, { once: true });
    if (audio.paused) avvia();
  });

  // Filtro del repertorio
  const filtri = $('.filtri'), opere = $$('.autore li');
  const filtra = tipo => {
    opere.forEach(o => o.hidden = !!tipo && o.dataset.tipo !== tipo);
    $$('.autore').forEach(a => a.hidden = !a.querySelector('li:not([hidden])'));
    [...filtri.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.tipo === tipo));
    const n = opere.filter(o => !o.hidden).length, m = $$('.autore:not([hidden])').length;
    const c = $('.conta');
    c.textContent = c.dataset.testo.replace('{n}', n).replace('{m}', m);
  };
  filtri.hidden = false;
  filtri.onclick = e => { const b = e.target.closest('button'); if (b) filtra(b.dataset.tipo); };
  filtra('');

  // Immagini ingrandite
  const lente = $('.lente');
  $('.galleria').onclick = e => {
    const a = e.target.closest('a');
    if (!a || !lente.showModal || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const img = a.querySelector('img');
    lente.querySelector('img').src = img.src;
    lente.querySelector('img').alt = img.alt;
    lente.querySelector('p').textContent = img.alt;
    lente.showModal();
  };
  lente.onclick = e => { if (e.target === lente || e.target.closest('button')) lente.close(); };
}
