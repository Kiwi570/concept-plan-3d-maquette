/* Géométrie de la maison dessinée du moment de l'accueil (« Quel dossier pour agrandir ? »).
   Même calcul côté page (état sans JavaScript) et côté navigateur (assets/js/maison.js, copie conforme) :
   1 m = G.e unités ; extension de 6 m de profondeur, surélévation sur 9 m de profondeur. */
export const GEO_ORDI = { e: 26, x0: 30, sol: 300, W: 680, H: 360 };
export const GEO_TEL = { e: 15, x0: 12, sol: 200, W: 400, H: 238 };

const f = (n) => Math.round(n * 10) / 10;
export function geometrie(G, mode, m2) {
  const { e, x0, sol } = G;
  const L = 11 * e, hm = 3 * e, hr = 2.5 * e, he = 2.9 * e, hs = 2.7 * e;
  const haut = sol - hm;
  const wExt = mode === 'etendre' ? (m2 / 6) * e : 0;
  const wSur = mode === 'surelever' ? Math.min(L, (m2 / 9) * e) : 0;
  const r = {};
  r.maison = `M${x0} ${sol}V${haut}H${f(x0 + L)}V${sol}Z`;
  r.toit = `M${f(x0 - 0.5 * e)} ${haut}L${f(x0 + 2.5 * e)} ${f(haut - hr)}H${f(x0 + L - 2.5 * e)}L${f(x0 + L + 0.5 * e)} ${haut}Z`;
  r.porte = `M${f(x0 + 4.6 * e)} ${sol}V${f(sol - 2.15 * e)}H${f(x0 + 5.7 * e)}V${sol}`;
  r.fenetres = `M${f(x0 + 1 * e)} ${f(haut + 0.8 * e)}h${f(1.4 * e)}v${f(1.2 * e)}h${f(-1.4 * e)}Z M${f(x0 + 7.4 * e)} ${f(haut + 0.8 * e)}h${f(2.4 * e)}v${f(2.2 * e)}h${f(-2.4 * e)}Z`;
  r.sol = `M0 ${sol}H${G.W}`;
  r.ext = wExt > 0.3 ? `M${f(x0 + L)} ${sol}V${f(sol - he)}H${f(x0 + L + wExt)}V${sol}Z` : 'M0 0';
  r.extBaie = wExt > 1.8 * e ? `M${f(x0 + L + wExt / 2 - Math.min(wExt - 0.8 * e, 3.2 * e) / 2)} ${sol}V${f(sol - 2.1 * e)}h${f(Math.min(wExt - 0.8 * e, 3.2 * e))}V${sol}` : '';
  r.sur = wSur > 0.3 ? `M${x0} ${haut}V${f(haut - hs)}H${f(x0 + wSur)}V${haut}Z` : 'M0 0';
  const rive = Math.min(1.8 * e, wSur * 0.3);
  r.surToit = wSur > 0 ? `M${f(x0 - 0.4 * e)} ${f(haut - hs)}L${f(x0 + rive)} ${f(haut - hs - hr * 0.9)}H${f(x0 + wSur - rive)}L${f(x0 + wSur + 0.4 * e)} ${f(haut - hs)}Z` : '';
  const n = wSur > 1.8 * e ? Math.max(1, Math.floor(wSur / (2.8 * e))) : 0;
  r.surFenetres = Array.from({ length: n }, (_, i) => `M${f(x0 + (wSur / n) * (i + 0.5) - 0.5 * e)} ${f(haut - hs + 0.7 * e)}h${f(1 * e)}v${f(1.2 * e)}h${f(-1 * e)}Z`).join(' ');
  /* Cote : sous l'extension, au-dessus de la surélévation. */
  if (mode === 'etendre') {
    const y = sol + 0.9 * e;
    r.cote = `M${f(x0 + L)} ${f(y)}H${f(x0 + L + wExt)}M${f(x0 + L)} ${f(y - 0.3 * e)}v${f(0.6 * e)}M${f(x0 + L + wExt)} ${f(y - 0.3 * e)}v${f(0.6 * e)}`;
    r.coteX = f(x0 + L + wExt / 2); r.coteY = f(y + 1.05 * e);
    r.poignee = [f(x0 + L + wExt), f(sol - he / 2)];
    r.etiquette = [f(x0 + L + wExt / 2), f(sol - he - 0.6 * e)];
    r.longueur = m2 / 6;
  } else {
    const y = haut - hs - hr - 0.7 * e;
    r.cote = `M${x0} ${f(y)}H${f(x0 + wSur)}M${x0} ${f(y - 0.3 * e)}v${f(0.6 * e)}M${f(x0 + wSur)} ${f(y - 0.3 * e)}v${f(0.6 * e)}`;
    r.coteX = f(x0 + wSur / 2); r.coteY = f(y - 0.55 * e);
    r.poignee = [f(x0 + wSur), f(haut - hs / 2)];
    r.etiquette = [f(x0 + wSur + 1.6 * e), f(haut - hs - 0.4 * e)];
    r.longueur = Math.min(11, m2 / 9);
  }
  r.maisonTexte = [x0, f(sol + 1.55 * e)];
  /* Le fantôme de l'autre façon de faire, en pointillés : il invite à changer de mode. */
  if (mode === 'etendre') {
    const w = 7 * e, rv = 1.8 * e;
    r.fantome = `M${x0} ${haut}V${f(haut - hs)}H${f(x0 + w)}V${haut}M${f(x0 - 0.4 * e)} ${f(haut - hs)}L${f(x0 + rv)} ${f(haut - hs - hr * 0.9)}H${f(x0 + w - rv)}L${f(x0 + w + 0.4 * e)} ${f(haut - hs)}Z`;
    r.fantomeTexte = [f(x0 + w / 2), f(haut - hs - hr * 0.9 - 0.6 * e)];
  } else {
    const w = 5 * e;
    r.fantome = `M${f(x0 + L)} ${sol}V${f(sol - he)}H${f(x0 + L + w)}V${sol}`;
    r.fantomeTexte = [f(x0 + L + w / 2 + 0.4 * e), f(sol - he - 0.6 * e)];
  }
  return r;
}

/* Règle officielle (service-public.gouv.fr, F36777, vérifiée le 11 décembre 2026). */
export function verdict(m2, zoneU, existant) {
  const total = existant + m2;
  if (m2 <= 20) return 'dp';
  if (zoneU && m2 <= 40) return total > 150 ? 'pcArchi' : 'dp';
  return total > 150 ? 'pcArchi' : 'pc';
}
