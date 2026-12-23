/* Strikzy : mouvement de la page d'accueil. Sans ce fichier, la page reste complète. */
function demarrer(r) {
  const q = (s, d) => (d || r).querySelector(s), qq = (s, d) => [...(d || r).querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)'), souris = matchMedia('(hover: hover) and (pointer: fine)');
  const ecoute = [], sur = (c, e, f, o) => { c.addEventListener(e, f, o); ecoute.push(() => c.removeEventListener(e, f, o)); };
  const borne = (v, a, b) => Math.min(b, Math.max(a, v)), doux = t => t * t * (3 - 2 * t);
  const halo = q('.halo'), lame = q('.lame'), faisceaux = qq('.faisceau'), recit = q('.recit'), plan = q('.plan'), hero = q('.hero'), heroIn = q('.hero-in');
  const scene = q('.scene'), tel = q('.tel--scene'), chaps = qq('.chap'), saillies = qq('.saillie'), fil = qq('.fil button'), balai = q('.balai');
  const b1 = q('.b1'), b2 = q('.b2'), bande = q('.bande'), quai = q('.quai'), haut = q('.remonter'), liens = qq('.nav a'), cibles = liens.map(a => q(a.getAttribute('href')));
  const horloge = q('.horloge', tel), chiffres = qq('.g-score b');
  r.classList.add('js');
  /* l'élément qui défile : la page, ou le cadre qui la contient */
  const cadre = () => { for (let e = r.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 4) return e; return document.scrollingElement; };
  let page = cadre();

  /* Le match : Bilibili – T1, demi-finale des Worlds 2026. Vainqueur de chaque game. */
  const GAMES = [1, 2, 1, 1], HEURES = { 0: '20:55', 1: '20:55', 2: '22:40', 4: '02:05', 5: '09:30' }, DIRECT = ['23:12', '23:50', '00:34', '01:18'];
  /* Début de chaque étape, en hauteurs d'écran après le premier écran */
  const PAS = [.72, 1.72, 2.72, 4.62, 5.52, 6.4];
  let vif = false, mobile = false, H = 1, img = 0, dernier = 0, but = null, pos = null, tx = 0, ty = 0, c = -1, g = -1;

  function etat(nc, ng) {
    if (nc === c && ng === g) return;
    const avant = c; if (nc !== c) {
      plan.dataset.c = nc; chaps.forEach((e, i) => e.classList.toggle('la', i + 1 === nc)); fil.forEach((b, i) => { b.classList.toggle('la', i + 1 === nc); i + 1 === nc ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
      if (avant >= 0 && (nc === 3 || nc === 5) && nc > avant) { balai.classList.remove('passe'); void balai.offsetWidth; balai.classList.add('passe'); }
    }
    c = nc; if (ng !== g) match(ng); g = ng; plan.dataset.g = ng;
    horloge.textContent = nc === 3 ? DIRECT[ng] : HEURES[nc];
    qq('.manche', tel).concat(qq('.puce')).forEach(e => { const j = +e.dataset.j; e.classList.toggle('live', nc === 3 && j === ng + 1); });
    q('.nb-games', tel).textContent = nc >= 4 ? 4 : 5; q('.manche[data-j="5"]', tel).classList.toggle('nulle', nc >= 4);
  }
  function match(n) {
    const s = [0, 0]; for (let i = 0; i < n; i++) s[GAMES[i] - 1]++;
    chiffres.forEach((e, i) => { if (e.textContent !== String(s[i])) { e.textContent = s[i]; e.classList.remove('tape'); void e.offsetWidth; e.classList.add('tape'); } });
    qq('.manche', tel).forEach(e => { const j = +e.dataset.j, v = j <= n ? GAMES[j - 1] : 0; e.classList.toggle('g1', v === 1); e.classList.toggle('g2', v === 2); });
    qq('.puce').forEach(e => { const j = +e.dataset.j, v = j <= n ? GAMES[j - 1] : 0; e.classList.toggle('finie', !!v); q('b', e).textContent = v ? ['BLG', 'T1'][v - 1] : j === n + 1 ? 'LIVE' : 'À VENIR'; });
    qq('.num-game').forEach(e => { e.textContent = Math.min(4, n + 1); });
  }

  /* Où se trouve la lumière : x et y en part d'écran, force de la lame, du halo, taille du halo */
  const BUREAU = { 0: [.655, .56, 1, 1, 1], 1: [.5, .52, 0, .7, .95], 2: [.5, .46, 0, .55, .9], 3: [.5, .5, .5, 1, 1.15], 4: [.5, .56, 0, .62, .95], 5: [.56, .5, 0, .8, 1.1] };
  const SUITE = [['.bande', .3, .5, 0, .9, 1.05], ['.jeux-s', .76, .56, 0, .85, 1.1], ['.equipes', .26, .5, 0, .8, 1.15], ['.questions', .7, .6, 0, .62, 1.05], ['.fin', .72, .52, 1, 1, 1.1]];
  function lumiere() {
    const rb = recit.getBoundingClientRect(); let v;
    if (rb.bottom > H * 1.02) v = BUREAU[Math.max(0, c)];
    else { const m = H / 2, l = [[rb.bottom - H / 2, ...BUREAU[5]], ...SUITE.map(p => { const b = q(p[0]).getBoundingClientRect(); return [b.top + Math.min(b.height, H * 1.4) / 2, ...p.slice(1)]; })];
      let i = l.findIndex(p => p[0] > m); if (i === 0) v = l[0].slice(1); else if (i < 0) v = l[l.length - 1].slice(1);
      else { const a = l[i - 1], b = l[i], t = doux(borne((m - a[0]) / (b[0] - a[0] || 1), 0, 1)); v = a.slice(1).map((x, k) => x + (b[k + 1] - x) * t); } }
    return mobile ? [v === BUREAU[0] ? .72 : .5 + (v[0] - .5) * .6, v === BUREAU[0] ? .8 : v[1], v[2] * .85, v[3] * .85, v[4] * .62] : v;
  }

  function lire() {
    const rb = recit.getBoundingClientRect(), d = -rb.top, base = mobile ? hero.offsetHeight : 0;
    r.classList.toggle('descendu', d > 40);
    /* étape du récit */
    const p = mobile ? (d - base) / H + .82 : d / H;
    let n = 0; while (n < 5 && p >= PAS[n]) n++;
    const f = n ? borne((p - PAS[n - 1]) / (PAS[n] - PAS[n - 1]), 0, 1) : 0;
    etat(n, n < 3 ? 0 : n > 3 ? 4 : Math.min(3, Math.floor(f * 4)));
    fil.forEach((b, i) => b.style.setProperty('--f', i + 1 < n ? '100%' : i + 1 === n ? Math.round(f * 100) + '%' : '0%'));
    if (!mobile) { const o = borne(1.15 - d / H * 1.9, 0, 1); heroIn.style.opacity = o; heroIn.style.visibility = o ? '' : 'hidden'; }
    /* position visée : lumière (5), téléphone (décalage, angle, échelle) */
    const a = mobile ? 1 : doux(borne(d / (H * .72), 0, 1)), ANGLE = [-13, 7, -6, 0, 5, -7];
    const lib = recit.clientWidth - 2 * parseFloat(getComputedStyle(recit).paddingLeft), dx = mobile ? 0 : (lib / 2 - scene.offsetWidth / 2 - Math.min(56, lib * .03)) * (1 - a);
    but = [...lumiere(), dx, mobile ? ANGLE[n] * .5 : ANGLE[n], borne(d / H, -1, 20)];
    /* menu, retour en haut, barre d'installation */
    const max = page.scrollHeight - page.clientHeight, y = page.scrollTop;
    if (Math.abs(y - yAvant) > 6) { monte = y < yAvant; yAvant = y; } haut.classList.toggle('la', d > H * 1.2 && (!mobile || (monte && rb.bottom < H))); haut.style.setProperty('--f', borne(y / (max || 1), 0, 1).toFixed(3));
    let k = -1; cibles.forEach((e, i) => { if (e && e.getBoundingClientRect().top < H * .5) k = i; });
    const fb = q('.fin').getBoundingClientRect(); if (fb.top < H * .5) k = -1;
    liens.forEach((e, i) => i === k ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); if (!q('.nav').matches(':hover')) poser(q('.nav-lame'), liens[k], 14); menu = k;
    quai.classList.toggle('la', q('.hero .badges').getBoundingClientRect().bottom < 0 && fb.top > H * .7);
  }
  let menu = -1, yAvant = 0, monte = false;
  function poser(l, e, m) { l.classList.toggle('la', !!e); if (e) { l.style.width = e.offsetWidth - 2 * m + 'px'; l.style.transform = `translateX(${e.offsetLeft + m}px)`; } }

  function peindre() {
    const vw = r.clientWidth, [x, y, l, h, t, dx, ang, d] = pos, sx = pos[8], sy = pos[9];
    const ox = (x * vw + sx * 26).toFixed(1), oy = (y * H + sy * 18).toFixed(1);
    halo.style.transform = `translate3d(${ox}px,${oy}px,0) scale(${t.toFixed(3)})`; halo.style.opacity = h.toFixed(3);
    lame.style.transform = `translate3d(${(x * vw).toFixed(1)}px,${(y * H).toFixed(1)}px,0) rotate(20deg)`; lame.style.opacity = l.toFixed(3);
    faisceaux.forEach((e, i) => { const v = [38, -64, 110][i]; e.style.transform = `translate3d(${(Math.sin(d * .55 + i * 2) * v * 2 - sx * (10 + i * 12)).toFixed(1)}px,0,0) rotate(20deg)`; });
    scene.style.transform = `translate3d(${dx.toFixed(1)}px,0,0)`;
    tel.style.transform = `rotateX(${(-sy * 3).toFixed(2)}deg) rotateY(${(ang + sx * 4.5).toFixed(2)}deg)`;
    saillies.forEach(e => { e.style.transform = mobile ? '' : `translate3d(${(sx * 14).toFixed(1)}px,${(sy * 10).toFixed(1)}px,0)`; });
    const b = bande.getBoundingClientRect(); if (b.bottom > -100 && b.top < H + 100) { const v = calme.matches ? .5 : (H - b.top) / (H + b.height); b1.style.transform = `translate3d(${(-v * vw * .62).toFixed(1)}px,0,0)`; b2.style.transform = `translate3d(${(-vw * .7 + v * vw * .55).toFixed(1)}px,0,0)`; }
  }
  /* boucle : ne tourne que tant qu'il reste du mouvement */
  function tour(t) {
    img = 0; if (!vif) return; const dt = Math.min(200, t - dernier || 16); dernier = t; const k = calme.matches ? 1 : 1 - Math.exp(-dt / 105);
    const vise = [...but, tx, ty]; if (!pos) pos = vise.slice(); let reste = 0;
    pos = pos.map((v, i) => { const e = vise[i] - v; reste = Math.max(reste, Math.abs(e) / (i === 5 ? 400 : i === 6 ? 12 : 1)); return v + e * k; });
    peindre(); if (reste > .0009) img = requestAnimationFrame(tour);
  }
  const reveille = () => { if (!img && vif) { dernier = performance.now(); img = requestAnimationFrame(tour); } };
  let lu = 0; const defile = () => { if (!vif || lu) return; lu = requestAnimationFrame(() => { lu = 0; if (vif) { lire(); reveille(); } }); };
  function mesurer() {
    page = cadre();    H = innerHeight; mobile = r.clientWidth <= 1000; const v = H < 1400 && H > 420;
    if (v !== vif) { vif = v; r.classList.toggle('vivant', v); if (!v) { [halo, lame, scene, tel, heroIn, b1, b2, ...faisceaux, ...saillies].forEach(e => e.removeAttribute('style')); r.classList.remove('descendu'); c = g = -1; etat(1, 0); match(0); } }
    if (mobile) recit.style.setProperty('--hh', hero.offsetHeight + 'px');
    pos = null; if (vif) { lire(); reveille(); } choisir(jeu, true);
  }
  function aller(n) { const base = recit.getBoundingClientRect().top + page.scrollTop + (mobile ? hero.offsetHeight - .82 * H : 0); page.scrollTo({ top: base + (PAS[n - 1] + (n === 3 ? .05 : .32)) * H, behavior: calme.matches ? 'auto' : 'smooth' }); }
  fil.forEach((b, i) => sur(b, 'click', () => vif && aller(i + 1)));
  liens.filter(a => a.getAttribute('href') === '#match').forEach(a => sur(a, 'click', e => { if (vif) { e.preventDefault(); aller(1); } }));
  liens.forEach(a => { sur(a, 'pointerenter', () => souris.matches && poser(q('.nav-lame'), a, 14)); }); sur(q('.nav'), 'pointerleave', () => poser(q('.nav-lame'), liens[menu], 14));

  /* Les six jeux : au survol, au toucher ou aux flèches du clavier */
  const rail = q('.jeux'), onglets = qq('.jeu-o'), panneaux = qq('.jeu'); let jeu = 0, attente = 0;
  function choisir(i, force) {
    if (i === jeu && !force) return; const sens = i >= jeu ? 1 : -1;
    panneaux.forEach((e, k) => { if (k !== jeu || i === jeu) e.style.setProperty('--sens', sens); else e.style.setProperty('--sens', -sens); });
    if (!force) void panneaux[i].offsetWidth; jeu = i;
    onglets.forEach((e, k) => { e.setAttribute('aria-selected', k === i); e.tabIndex = k === i ? 0 : -1; }); panneaux.forEach((e, k) => e.classList.toggle('la', k === i));
    const e = onglets[i]; poser(q('.rail-lame'), e, 12);
    if (!force && rail.scrollWidth > rail.clientWidth + 2) rail.scrollTo({ left: e.offsetLeft - (rail.clientWidth - e.offsetWidth) / 2, behavior: calme.matches ? 'auto' : 'smooth' });
  }
  onglets.forEach((e, i) => {
    sur(e, 'pointerenter', () => { clearTimeout(attente); if (souris.matches) attente = setTimeout(() => choisir(i), 70); }); sur(e, 'pointerleave', () => clearTimeout(attente));
    sur(e, 'click', () => { clearTimeout(attente); choisir(i); });
    sur(e, 'keydown', k => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: onglets.length - 1 }[k.key]; if (n === undefined) return; k.preventDefault(); clearTimeout(attente); const j = (n + onglets.length) % onglets.length; choisir(j); onglets[j].focus(); });
  });
  /* au doigt : glisser le panneau */
  let x0 = null, y0 = 0; const pan = q('.panneaux');
  sur(pan, 'touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  sur(pan, 'touchend', e => { if (x0 === null) return; const x = e.changedTouches[0].clientX - x0, y = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y) * 1.4) choisir(borne(jeu + (x < 0 ? 1 : -1), 0, onglets.length - 1)); }, { passive: true });

  /* Le nom de l'équipe du visiteur s'écrit sur la carte ; rien n'est envoyé ni enregistré */
  const champ = q('.champ input'), nom = q('.club-nom');
  sur(champ, 'input', () => { nom.textContent = champ.value.trim() || 'Ton équipe'; nom.classList.remove('tape'); void nom.offsetWidth; nom.classList.add('tape'); });

  sur(window, 'scroll', defile, { passive: true, capture: true }); sur(window, 'resize', mesurer);
  sur(r, 'pointermove', e => {
    if (!souris.matches || calme.matches) return;
    tx = borne(e.clientX / innerWidth * 2 - 1, -1, 1); ty = borne(e.clientY / innerHeight * 2 - 1, -1, 1);
    qq('.verre').forEach(v => { const b = v.getBoundingClientRect(); if (b.bottom < -200 || b.top > innerHeight + 200) return; v.style.setProperty('--mx', e.clientX - b.left + 'px'); v.style.setProperty('--my', e.clientY - b.top + 'px'); });
    reveille();
  }, { passive: true });
  /* panneau du code : se ferme au clic dehors et avec Échap */
  const d = q('.obtenir'); sur(document, 'click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
  sur(document, 'keydown', e => { if (e.key === 'Escape' && d.open) { d.open = false; q('summary', d).focus(); } });
  /* bon store selon l'appareil */
  const ua = navigator.userAgent, app = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : 'autre';
  r.dataset.appareil = app; if (app !== 'autre') q('.quai-lien').href = q(app === 'ios' ? '.b-ios' : '.b-android').href;
  mesurer(); if (!vif) { etat(1, 0); }
  if (document.fonts) document.fonts.ready.then(() => { if (r.isConnected) mesurer(); });
  return () => { vif = false; cancelAnimationFrame(img); cancelAnimationFrame(lu); clearTimeout(attente); ecoute.forEach(f => f()); };
}
/*FIN-MOTEUR*/
demarrer(document.querySelector('.sk'));
