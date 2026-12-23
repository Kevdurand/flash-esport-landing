/* Strikzy : pages secondaires. Sans ce fichier, tout reste lisible. */
(function () {
  const r = document.querySelector('.sk'), q = s => r.querySelector(s), qq = s => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)'), souris = matchMedia('(hover: hover) and (pointer: fine)'), large = matchMedia('(min-width: 901px)');
  r.classList.add('vivant', 'js');
  /* barre du haut */
  const nav = q('.nav'), lame = q('.nav-lame'), ici = q('.nav a[aria-current]');
  const poser = e => { lame.classList.toggle('la', !!e); if (e) { lame.style.width = e.offsetWidth - 28 + 'px'; lame.style.transform = `translateX(${e.offsetLeft + 14}px)`; } };
  qq('.nav a').forEach(a => a.addEventListener('pointerenter', () => souris.matches && poser(a))); nav.addEventListener('pointerleave', () => poser(ici));
  const haut = q('.remonter'), titres = qq('.prose h2[id]'), liens = new Map(qq('.sommaire-page a').map(a => [a.hash.slice(1), a])), halo = q('.halo'), faisceaux = qq('.faisceau');
  let attente = 0, avant = 0, monte = false;
  function lire() {
    attente = 0; const y = scrollY, H = innerHeight, max = document.documentElement.scrollHeight - H;
    r.classList.toggle('descendu', y > 40); if (Math.abs(y - avant) > 6) { monte = y < avant; avant = y; } haut.classList.toggle('la', y > H * .9 && (innerWidth > 1000 || monte)); haut.style.setProperty('--f', Math.min(1, y / (max || 1)).toFixed(3));
    let t = null; for (const h of titres) if (h.getBoundingClientRect().top < H * .32) t = h.id;
    liens.forEach((a, id) => a.classList.toggle('ici', id === t));
    if (!calme.matches) faisceaux.forEach((e, i) => { e.style.transform = `translate3d(${(Math.sin(y / H * .5 + i * 2) * [60, -90, 140][i]).toFixed(1)}px,0,0) rotate(20deg)`; });
  }
  addEventListener('scroll', () => { if (!attente) attente = requestAnimationFrame(lire); }, { passive: true });
  addEventListener('resize', () => { poser(ici); lire(); });
  r.addEventListener('pointermove', e => { if (!souris.matches) return; qq('.verre').forEach(v => { const b = v.getBoundingClientRect(); if (b.bottom < -200 || b.top > innerHeight + 200) return; v.style.setProperty('--mx', e.clientX - b.left + 'px'); v.style.setProperty('--my', e.clientY - b.top + 'px'); }); }, { passive: true });
  /* sommaire des pages légales : ouvert sur ordinateur, replié sur téléphone */
  const som = q('details[data-sommaire]');
  if (som) { const maj = () => { som.open = large.matches; }; maj(); large.addEventListener('change', maj); som.addEventListener('click', e => { if (!large.matches && e.target.closest('a')) som.open = false; }); }
  /* la bonne marche à suivre en premier selon l'appareil */
  const ua = navigator.userAgent; r.dataset.appareil = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : 'autre';
  poser(ici); lire(); if (document.fonts) document.fonts.ready.then(() => poser(ici));
})();
