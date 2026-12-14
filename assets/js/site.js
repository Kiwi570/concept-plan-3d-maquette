/* Concept Plan 3D · effets propres au site. Le socle gère l'ouverture, le voile, l'en-tête, les boucles et la bibliothèque
   d'effets (lignes, cascade, rideau, parallaxe, zoom, trace). Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, suivre, lacher } from './socle/index.js?v=2';
import { GEO_ORDI, GEO_TEL, geometrie, verdict } from './maison.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const telephone = () => window.matchMedia('(max-width: 760px)').matches;
/* Au retour arrière ou en secours, rien n'est caché : la page revient dans son état final. */
const retour = () => html.dataset.arrivee === 'retour' || html.classList.contains('secours');
const cacher = (cible, vars) => { if (!retour() && gsap) gsap.set(cible, vars); };

/* Une seule fois à l'entrée d'une section : un drapeau dans onEnter (le ScrollTrigger reste, pour les rafraîchissements). */
function aLEntree(section, fn, start = 'top 72%') {
  if (!section || !ST()) { fn(); return; }
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } } });
}

/* ——— Ouverture de chaque page : html.page-ouverte lève les états de départ posés en CSS. ——— */
function ouvrirPage() {
  html.classList.add('page-ouverte');
  const p = $('.planche'); if (p) p.classList.add('cotes-tracees');
}

/* ——— Accueil : la planche qui respire, un trait de construction la balaie ——— */
function planche() {
  const fig = $('.planche-media'), img = fig && fig.querySelector('img'), trait = $('.planche-balayage');
  if (!fig || !img) return;
  const largeur = () => fig.getBoundingClientRect().width;
  let w = largeur();
  window.addEventListener('resize', () => { w = largeur(); }, { passive: true });
  boucle(fig, (dt, t) => {
    const s = Math.sin(t * 0.8);
    fig.style.transform = `scale(${(1 + 0.012 * (s + 1) / 2).toFixed(4)})`;
    img.style.transform = `scale(${(1.04 + 0.06 * (1 - s) / 2).toFixed(4)}) translateX(${(s * 1.2).toFixed(3)}%)`;
    if (trait) {
      const cycle = (t % 5) / 5;
      const k = cycle < 0.55 ? cycle / 0.55 : -1;
      trait.style.opacity = k < 0 ? '0' : String(Math.sin(k * Math.PI).toFixed(3));
      trait.style.transform = `translateX(${k < 0 ? 0 : (k * w * 0.9).toFixed(1)}px)`;
    }
  });
}

/* ——— Le moment : « Quel dossier pour agrandir ? » ——— */
function moment() {
  const sec = $('[data-moment]');
  if (!sec || !gsap) return;
  const svg = $('[data-maison]', sec), cadre = $('.maison-cadre', sec), poignee = $('[data-poignee]', sec);
  const etiquette = $('[data-etiquette]', sec), m2Dessin = $('[data-m2-dessin]', sec);
  const tampon = $('[data-tampon]', sec), texteVerdict = $('[data-verdict-texte]', sec);
  const jauge = $('[data-jauge]', sec), repere40 = $('[data-repere-40]', sec);
  const piecesEl = $('[data-pieces]', sec), lien = $('[data-lien-etude]', sec);
  const T = JSON.parse($('[data-textes-verdict]', sec).innerHTML);
  const pieces = { dp: JSON.parse(piecesEl.dataset.dp), pc: JSON.parse(piecesEl.dataset.pc) };
  const els = Object.fromEntries($$('[data-m]', svg).map((e) => [e.dataset.m, e]));
  const s = { mode: 'etendre', m2: 32, zoneU: true, existant: 110 };
  const aff = { m2: 32, ext: 1, sur: 0 };
  let G = telephone() ? GEO_TEL : GEO_ORDI, dernierVerdict = 'dp', demo = null, touche = false;
  const MIN = 8, MAX = 60;

  function dessiner() {
    /* Pendant un changement de mode, l'ancien volume se replie pendant que le nouveau pousse. */
    const gE = geometrie(G, 'etendre', aff.m2 * aff.ext), gS = geometrie(G, 'surelever', aff.m2 * aff.sur);
    const g = s.mode === 'etendre' ? gE : gS;
    els.terre.setAttribute('y', G.sol); els.terre.setAttribute('width', G.W); els.terre.setAttribute('height', G.H - G.sol);
    ['sol', 'toit', 'maison'].forEach((k) => els[k].setAttribute('d', gE[k]));
    els.ouvertures.setAttribute('d', gE.porte + ' ' + gE.fenetres);
    els.ext.setAttribute('d', gE.ext); els.extBaie.setAttribute('d', gE.extBaie || 'M0 0');
    els.sur.setAttribute('d', gS.sur); els.surToit.setAttribute('d', gS.surToit || 'M0 0'); els.surFenetres.setAttribute('d', gS.surFenetres || 'M0 0');
    els.cote.setAttribute('d', g.cote);
    els.fantome.setAttribute('d', g.fantome);
    els.fantomeTexte.setAttribute('x', g.fantomeTexte[0]); els.fantomeTexte.setAttribute('y', g.fantomeTexte[1]);
    els.fantomeTexte.textContent = T.fantome[s.mode];
    els.coteTexte.setAttribute('x', g.coteX); els.coteTexte.setAttribute('y', g.coteY);
    els.coteTexte.textContent = `${g.longueur.toFixed(1).replace('.', ',')} m`;
    els.maisonTexte.setAttribute('x', gE.maisonTexte[0]); els.maisonTexte.setAttribute('y', gE.maisonTexte[1]);
    poignee.style.setProperty('--px', `${(g.poignee[0] / G.W) * 100}%`);
    poignee.style.setProperty('--py', `${(g.poignee[1] / G.H) * 100}%`);
    etiquette.style.setProperty('--ex', `${(g.etiquette[0] / G.W) * 100}%`);
    etiquette.style.setProperty('--ey', `${(g.etiquette[1] / G.H) * 100}%`);
    m2Dessin.textContent = Math.round(aff.m2);
    jauge.style.setProperty('--j', (aff.m2 / MAX).toFixed(4));
  }

  function verdictEtTextes() {
    const v = verdict(s.m2, s.zoneU, s.existant);
    $$('[data-m2]', sec).forEach((e) => { e.textContent = s.m2; });
    $('[data-existant-valeur]', sec).textContent = s.existant;
    $('[data-total]', sec).textContent = s.existant + s.m2;
    els.maisonTexte.textContent = `${T.existant} · ${s.existant} m²`;
    poignee.setAttribute('aria-valuenow', s.m2);
    poignee.setAttribute('aria-valuetext', `${s.m2} m² : ${T[v][0]}`);
    repere40.classList.toggle('inactif', !s.zoneU);
    const p = new URLSearchParams({ type: s.mode === 'etendre' ? 'extension' : 'surelevation', surface: s.m2, zone: s.zoneU ? 'u' : 'hors', existant: s.existant });
    lien.href = `${lien.pathname}?${p}#formulaire`;
    if (v !== dernierVerdict) {
      dernierVerdict = v;
      tampon.dataset.verdict = v; tampon.textContent = T[v][0]; texteVerdict.textContent = T[v][1];
      const liste = v === 'dp' ? pieces.dp : pieces.pc;
      piecesEl.replaceChildren(...liste.map((x) => { const li = document.createElement('li'); li.textContent = x; return li; }));
      /* Le tampon se pose : grand, penché, puis à plat. */
      gsap.fromTo(tampon, { scale: 1.45, rotation: -12, opacity: 1 }, { scale: 1, rotation: -2, opacity: 1, duration: 0.45, ease: 'back.out(2.2)' });
      gsap.fromTo(piecesEl.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' });
    }
  }

  function regler(m2, { doux = true } = {}) {
    s.m2 = Math.max(MIN, Math.min(MAX, Math.round(m2)));
    verdictEtTextes();
    if (doux) gsap.to(aff, { m2: s.m2, duration: 0.45, ease: 'power3.out', onUpdate: dessiner, overwrite: 'auto' });
    else { gsap.killTweensOf(aff, 'm2'); aff.m2 = s.m2; dessiner(); }
  }

  function changerMode(mode) {
    if (mode === s.mode) return;
    s.mode = mode;
    $$('[data-mode]', sec).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    gsap.to(aff, { ext: mode === 'etendre' ? 1 : 0, sur: mode === 'surelever' ? 1 : 0, duration: 0.7, ease: 'power3.inOut', onUpdate: dessiner, overwrite: 'auto' });
    poignee.style.cursor = 'ew-resize';
    verdictEtTextes();
  }

  /* La démonstration : la maison grandit un peu toute seule si le visiteur s'attarde, et s'arrête au premier geste. */
  function arreterDemo() {
    touche = true;
    poignee.classList.remove('invite');
    if (demo) { demo.kill(); demo = null; }
  }
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => sec.addEventListener(ev, (e) => {
    if (ev === 'wheel' || ev === 'touchstart') { if (!sec.contains(e.target) || !e.target.closest('.dossier-dessin, .dossier-panneau')) return; }
    arreterDemo();
  }, { passive: true }));
  let attente = null;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entrees) => entrees.forEach((en) => {
      if (en.isIntersecting && en.intersectionRatio >= 0.55 && !touche && !demo) {
        attente = setTimeout(() => {
          if (touche || demo) return;
          const v = { m: s.m2 };
          demo = gsap.timeline({ onComplete: () => { demo = null; } })
            .to(v, { m: 18, duration: 1.1, ease: 'power2.inOut', onUpdate: () => regler(v.m, { doux: false }) })
            .to(v, { m: 44, duration: 1.6, ease: 'power2.inOut', onUpdate: () => regler(v.m, { doux: false }) })
            .to(v, { m: 28, duration: 1.2, ease: 'power2.inOut', onUpdate: () => regler(v.m, { doux: false }) });
        }, 1800);
      } else if (!en.isIntersecting || en.intersectionRatio < 0.55) { clearTimeout(attente); }
    }), { threshold: [0, 0.55, 0.8] }).observe(sec);
  }

  /* La poignée : glisser au doigt ou à la souris, flèches du clavier. */
  let glisse = null;
  poignee.addEventListener('pointerdown', (e) => {
    arreterDemo();
    poignee.setPointerCapture(e.pointerId);
    const r = cadre.getBoundingClientRect();
    glisse = { x: e.clientX, m2: s.m2, pxParM: (r.width / G.W) * G.e };
    e.preventDefault();
  });
  poignee.addEventListener('pointermove', (e) => {
    if (!glisse) return;
    const metres = (e.clientX - glisse.x) / glisse.pxParM;
    const parMetre = s.mode === 'etendre' ? 6 : 9;
    regler(glisse.m2 + metres * parMetre, { doux: false });
  });
  const lacherPoignee = () => { glisse = null; };
  poignee.addEventListener('pointerup', lacherPoignee); poignee.addEventListener('pointercancel', lacherPoignee);
  poignee.addEventListener('keydown', (e) => {
    const pas = { ArrowRight: 2, ArrowUp: 2, ArrowLeft: -2, ArrowDown: -2, PageUp: 10, PageDown: -10 }[e.key];
    if (e.key === 'Home') { regler(MIN); e.preventDefault(); } else if (e.key === 'End') { regler(MAX); e.preventDefault(); }
    else if (pas) { regler(s.m2 + pas); e.preventDefault(); }
  });
  $$('[data-pas]', sec).forEach((b) => b.addEventListener('click', () => { arreterDemo(); regler(s.m2 + Number(b.dataset.pas)); }));
  $$('[data-existant]', sec).forEach((b) => b.addEventListener('click', () => { arreterDemo(); s.existant = Math.max(40, Math.min(240, s.existant + Number(b.dataset.existant))); verdictEtTextes(); }));
  $$('[data-zone]', sec).forEach((b) => b.addEventListener('click', () => {
    arreterDemo(); s.zoneU = b.dataset.zone === 'u';
    $$('[data-zone]', sec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    verdictEtTextes();
  }));
  $$('[data-mode]', sec).forEach((b) => b.addEventListener('click', () => { arreterDemo(); changerMode(b.dataset.mode); }));

  /* Géométrie du téléphone : dessin plus haut, choisi par la largeur. */
  const mq = window.matchMedia('(max-width: 760px)');
  const appliquer = () => {
    G = mq.matches ? GEO_TEL : GEO_ORDI;
    svg.setAttribute('viewBox', `0 0 ${G.W} ${G.H}`);
    dessiner();
  };
  mq.addEventListener('change', appliquer);
  appliquer(); verdictEtTextes();
}

/* ——— Accueil : les cotes sous les cartes se tracent ——— */
function cotes() {
  $$('.carte-presta').forEach((carte, i) => {
    const cote = $('.cote-trait', carte);
    if (!cote || !ST()) return;
    cacher(cote, { scaleX: 0 });
    aLEntree($('.trois'), () => gsap.to(cote, { scaleX: 1, duration: 0.9, delay: 0.25 + i * 0.15, ease: 'power3.out' }), 'top 75%');
  });
}

/* ——— Accueil : les tirages du chantier se posent sur la table ——— */
function tirages() {
  const sec = $('.chantier'); if (!sec || !gsap) return;
  const li = $$('.tirage', sec);
  const rot = [-1.5, 1.2, 0.8, -1];
  li.forEach((t, i) => cacher(t, { y: -70, rotation: rot[i] + (i % 2 ? 9 : -9), opacity: 0 }));
  aLEntree(sec, () => li.forEach((t, i) => gsap.to(t, { y: 0, rotation: rot[i], opacity: 1, duration: 0.9, delay: i * 0.16, ease: 'back.out(1.4)' })), 'top 65%');
}

/* ——— Cartes : les points des chantiers s'allument un à un, l'onde part de Cestas ——— */
function cartes() {
  $$('svg.carte').forEach((svg) => {
    const points = $$('.carte-chantier .carte-point', svg), visuels = $$('.carte-visuel .carte-point', svg);
    if (points.length || visuels.length) {
      cacher([...points, ...visuels], { scale: 0 });
      aLEntree(svg, () => {
        gsap.to(points, { scale: 1, duration: 0.6, stagger: 0.18, delay: 0.5, ease: 'back.out(2.5)' });
        gsap.to(visuels, { scale: 1, duration: 0.5, stagger: 0.08, delay: 0.4 + points.length * 0.18, ease: 'back.out(2)' });
      }, 'top 75%');
    }
    const onde = $('.carte-bureau-onde', svg);
    if (onde) boucle(svg, (dt, t) => {
      const k = (t % 2.6) / 2.6;
      onde.style.transform = `scale(${(0.3 + k * 1.6).toFixed(3)})`;
      onde.style.opacity = (1 - k).toFixed(3);
    });
  });
  /* La liste allume son point. */
  $$('[data-vers-point]').forEach((a) => {
    const p = $(`.carte-chantier[data-point="${a.dataset.versPoint}"]`);
    if (!p) return;
    const on = () => p.classList.add('actif'), off = () => p.classList.remove('actif');
    a.addEventListener('mouseenter', on); a.addEventListener('mouseleave', off); a.addEventListener('focus', on); a.addEventListener('blur', off);
  });
}

/* ——— Avis en calques : ils glissent l'un après l'autre et se superposent un instant ——— */
function avis() {
  const sec = $('.avis'); if (!sec || !gsap) return;
  const vis = $$('.calque:not([hidden])', sec);
  vis.forEach((c, i) => cacher(c, { x: 60 + (i % 3) * 20, rotation: i % 2 ? 2 : -2, opacity: 0 }));
  aLEntree($('.calques', sec), () => gsap.to(vis, { x: 0, rotation: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }), 'top 78%');
  const b = $('[data-avis-bouton]', sec);
  if (b) b.addEventListener('click', () => {
    const plus = $$('[data-avis-plus]', sec), ouvrir = b.getAttribute('aria-expanded') !== 'true';
    plus.forEach((x) => { x.hidden = !ouvrir; });
    b.setAttribute('aria-expanded', String(ouvrir));
    b.textContent = ouvrir ? b.dataset.moins : b.dataset.plus;
    if (ouvrir) gsap.fromTo(plus, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
  });
}

/* ——— Prestations ——— */
function prestations() {
  $$('.projet3-num').forEach((n) => {
    if (!ST()) return;
    gsap.fromTo(n, { x: 0 }, { x: telephone() ? 14 : 48, ease: 'none', scrollTrigger: { trigger: n.closest('.projet3'), start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
  const etapes = $$('.etape-num');
  if (etapes.length) {
    cacher(etapes, { scale: 1.8, rotation: -18, opacity: 0 });
    aLEntree($('.etapes'), () => gsap.to(etapes, { scale: 1, rotation: 0, opacity: 1, duration: 0.5, stagger: 0.14, ease: 'back.out(2.4)' }), 'top 75%');
  }
  const rendu = $('.plan-rendu-rendu');
  if (rendu) {
    cacher(rendu, { clipPath: 'inset(0% 100% 0% 0%)' });
    aLEntree($('.plan-rendu'), () => gsap.to(rendu, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, delay: 0.5, ease: 'power3.inOut' }), 'top 70%');
  }
}

/* ——— Plans et permis ——— */
function plans() {
  const barres = $$('.regle-seg');
  if (barres.length) {
    cacher(barres, { scaleX: 0 });
    aLEntree($('.seuils'), () => gsap.to(barres, { scaleX: 1, duration: 0.7, stagger: 0.22, ease: 'power3.out' }), 'top 72%');
  }
  const planches = $$('.planches > li');
  if (planches.length) {
    planches.forEach((p, i) => cacher(p, { x: (1.5 - (i % 4)) * 90, y: 40, rotation: (i % 2 ? 6 : -6), opacity: 0 }));
    aLEntree($('.planches'), () => gsap.to(planches, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out' }), 'top 75%');
  }
  visionneuse();
}

function visionneuse() {
  const v = $('[data-visionneuse]'), tpl = $('[data-planches]');
  if (!v || !tpl) return;
  const liste = JSON.parse(tpl.innerHTML);
  const scene = $('[data-visionneuse-scene]', v), titre = $('[data-visionneuse-titre]', v);
  let i = 0, retour = null;
  const montrer = (n) => {
    i = (n + liste.length) % liste.length;
    const img = new Image(); img.src = liste[i].src; img.alt = liste[i].titre;
    scene.replaceChildren(img); titre.textContent = `${liste[i].titre} (${i + 1}/${liste.length})`;
  };
  const fermer = () => { v.hidden = true; lacher(v); html.classList.remove('defilement-bloque'); if (retour) retour.focus(); };
  $$('[data-planche]').forEach((b) => b.addEventListener('click', () => {
    retour = b; montrer(Number(b.dataset.planche)); v.hidden = false; suivre(v); html.classList.add('defilement-bloque');
    $('[data-visionneuse-fermer]', v).focus();
  }));
  $('[data-visionneuse-fermer]', v).addEventListener('click', fermer);
  $$('[data-visionneuse-pas]', v).forEach((b) => b.addEventListener('click', () => montrer(i + Number(b.dataset.visionneusePas))));
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowRight') montrer(i + 1);
    else if (e.key === 'ArrowLeft') montrer(i - 1);
    else if (e.key === 'Tab') {
      const f = $$('button', v); const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { dernier.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === dernier) { premier.focus(); e.preventDefault(); }
    }
  });
  let x0 = null;
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', (e) => { if (x0 == null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) montrer(i + (d < 0 ? 1 : -1)); x0 = null; });
}

/* ——— Réalisations ——— */
function realisations() {
  const filtres = $$('[data-filtre]'), grille = $('[data-grille-projets]'), vide = $('[data-projets-vide]');
  if (filtres.length && grille) {
    const appliquer = (type) => {
      filtres.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filtre === type)));
      const cartes = $$('.projet', grille);
      cartes.forEach((p) => p.classList.toggle('cache', type !== 'tous' && p.dataset.type !== type));
      const vus = cartes.filter((p) => !p.classList.contains('cache'));
      if (vide) vide.hidden = vus.length > 0;
      gsap.fromTo(vus, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.03, ease: 'none', onComplete: () => ST() && ST().refresh() });
      const u = new URL(location.href);
      if (type === 'tous') u.searchParams.delete('type'); else u.searchParams.set('type', type);
      history.replaceState(history.state, '', u);
    };
    filtres.forEach((f) => f.addEventListener('click', () => appliquer(f.dataset.filtre)));
    const t = new URLSearchParams(location.search).get('type');
    if (t && filtres.some((f) => f.dataset.filtre === t)) appliquer(t);
  }
  /* La rangée de Carbon-Blanc glisse en travers pendant que la section passe (sans épinglage), sur ordinateur. */
  const rangee = $('[data-rangee]');
  if (rangee && ST() && !telephone()) {
    const cadre = $('[data-rangee-cadre]');
    if (cadre) { cadre.classList.add('glisse'); cadre.removeAttribute('tabindex'); cadre.removeAttribute('role'); cadre.removeAttribute('aria-label'); }
    gsap.fromTo(rangee, { x: 0 }, { x: () => -Math.max(0, rangee.scrollWidth - window.innerWidth + 48), ease: 'none',
      scrollTrigger: { trigger: rangee.closest('section'), start: 'top 85%', end: 'bottom 15%', scrub: 0.6, invalidateOnRefresh: true } });
  }
  const mos = $$('.mosaique li');
  mos.forEach((li, i) => { li.style.setProperty('--i', i); });
}

/* ——— Contact : la note « repris de l'outil » quand l'adresse porte une surface ——— */
function contact() {
  const note = $('[data-depuis-outil]');
  if (note && new URLSearchParams(location.search).get('surface')) {
    note.hidden = false;
  }
}

demarrer({
  preparer() {
    planche(); moment(); cotes(); tirages(); cartes(); avis(); prestations(); plans(); realisations(); contact();
  },
  /* Intro (2,6 s) : la grille, le trait jaune, le nom, puis le logo glisse jusqu'à l'objet d'ouverture de la page
     et le panneau s'ouvre en cercle sur lui ; le titre et les cotes arrivent pendant l'ouverture. */
  jouer() {
    if (!gsap) { ouvrirPage(); return null; }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0.05)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0.25)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.45)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.95);
    versObjet(tl, { a: 1.0 });
    tl.call(ouvrirPage, null, 1.5);
    return tl;
  },
  etatFinal() { ouvrirPage(); },
  arrivee() { ouvrirPage(); },
});
