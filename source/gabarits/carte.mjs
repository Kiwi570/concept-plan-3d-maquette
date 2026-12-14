/* Carte schématique de la Gironde (côte, bassin, estuaire, Garonne, Dordogne) en SVG, décorative (aria-hidden) :
   les liens et les textes utiles sont dans la liste HTML voisine. Positions en projection simple (lon × cos 45°, lat). */
import { html, brut } from '../../outils/gabarit.mjs';

const LON0 = -1.32, LAT1 = 45.62, K = 400, COS = 0.707;
export const W = Math.round((0.62 - LON0) * COS * K), H = Math.round((LAT1 - 44.42) * K);
export const xy = (lat, lon) => [+(((lon - LON0) * COS * K).toFixed(1)), +(((LAT1 - lat) * K).toFixed(1))];
const ligne = (pts) => pts.map(([la, lo], i) => `${i ? 'L' : 'M'}${xy(la, lo).join(' ')}`).join(' ');

const COTE = [[45.62, -1.03], [45.575, -1.065], [45.45, -1.15], [45.3, -1.165], [45.15, -1.18], [45.0, -1.2], [44.85, -1.225], [44.7, -1.25], [44.635, -1.258]];
const COTE_SUD = [[44.6, -1.21], [44.5, -1.235], [44.42, -1.25]];
const BASSIN = [[44.636, -1.255], [44.69, -1.2], [44.74, -1.14], [44.73, -1.05], [44.67, -1.02], [44.63, -1.08], [44.61, -1.16], [44.6, -1.21]];
const ESTUAIRE = [[45.575, -1.065], [45.45, -0.96], [45.3, -0.82], [45.15, -0.71], [45.05, -0.62], [45.035, -0.565]];
const GARONNE = [[45.035, -0.565], [44.95, -0.545], [44.86, -0.55], [44.8, -0.52], [44.72, -0.44], [44.65, -0.3], [44.59, -0.13], [44.57, 0.0], [44.5, 0.15]];
const DORDOGNE = [[45.035, -0.565], [44.99, -0.45], [44.95, -0.35], [44.915, -0.24], [44.88, -0.06], [44.84, 0.15], [44.85, 0.35], [44.853, 0.483], [44.87, 0.62]];
export const CESTAS = xy(44.743, -0.681);

/* chantiers : numérotés ; visuels : anneaux. classe : variante de mise en page. */
export function carte(c, { chantiers = [], visuels = [], classe = '', effet = 'carte-des-chantiers' } = {}) {
  const [ox, oy] = xy(44.86, -1.262), [bx, by] = xy(44.555, -1.06), [gx, gy] = xy(44.64, -0.28), [dx, dy] = xy(44.95, 0.08);
  return html`<svg class="carte ${classe}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" data-fx="trace" data-visuel>
  <g class="carte-quadrillage">${brut(Array.from({ length: 9 }, (_, i) => `<line x1="${(i + 1) * 55}" y1="0" x2="${(i + 1) * 55}" y2="${H}"/>`).join('') + Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${(i + 1) * 55}" x2="${W}" y2="${(i + 1) * 55}"/>`).join(''))}</g>
  <path class="carte-cote" data-fx-trait d="${brut(ligne(COTE))}"/><path class="carte-cote" data-fx-trait d="${brut(ligne(COTE_SUD))}"/>
  <path class="carte-bassin" data-fx-trait d="${brut(ligne(BASSIN))} Z"/>
  <path class="carte-eau carte-eau--large" data-fx-trait d="${brut(ligne(ESTUAIRE))}"/>
  <path class="carte-eau" data-fx-trait d="${brut(ligne(GARONNE))}"/><path class="carte-eau" data-fx-trait d="${brut(ligne(DORDOGNE))}"/>
  <text class="carte-nom carte-nom--ocean" x="${ox}" y="${oy}" transform="rotate(-88 ${ox} ${oy})">${c.t('accueil.carte.ocean')}</text>
  <text class="carte-nom" x="${bx}" y="${by}">${c.t('accueil.carte.bassin')}</text>
  <text class="carte-nom" x="${gx}" y="${gy}">${c.t('accueil.carte.garonne')}</text>
  <text class="carte-nom" x="${dx}" y="${dy}">${c.t('accueil.carte.dordogne')}</text>
  <g class="carte-bureau" transform="translate(${brut(CESTAS.join(' '))})"><g class="carte-bureau-onde" data-effet="onde-depuis-cestas"><circle r="22"/></g><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></g>
  ${visuels.map((v) => { const [x, y] = xy(v.lat, v.lon); return html`<g class="carte-visuel" transform="translate(${x} ${y})"><g class="carte-point"><circle r="6"/></g></g>`; })}
  ${chantiers.map((p, i) => { const [x, y] = xy(p.lat, p.lon); return html`<g class="carte-chantier" data-point="${p.id}" transform="translate(${x} ${y})"><g class="carte-point" data-effet="${effet}"><circle class="carte-halo" r="16"/><circle r="11"/><text y="4.5">${String(i + 1)}</text></g></g>`; })}
</svg>`;
}
