/* Carte schématique de Bordeaux et du Bassin (côte, bassin, estuaire, Garonne, Dordogne) en SVG, décorative (aria-hidden) :
   les liens et les textes utiles sont dans la liste HTML voisine. Projection simple (lon × cos 45°, lat), cadrée sur la zone
   d'intervention ; un lieu plus à l'est (Bergerac) se pose au bord droit, avec une flèche. */
import { html, brut } from '../../outils/gabarit.mjs';

const LON0 = -1.32, LON1 = -0.2, LAT1 = 45.12, LAT0 = 44.55, K = 620, COS = 0.707;
export const W = Math.round((LON1 - LON0) * COS * K), H = Math.round((LAT1 - LAT0) * K);
export const xy = (lat, lon) => [+(((lon - LON0) * COS * K).toFixed(1)), +(((LAT1 - lat) * K).toFixed(1))];
const ligne = (pts) => pts.map(([la, lo], i) => `${i ? 'L' : 'M'}${xy(la, lo).join(' ')}`).join(' ');

const COTE = [[45.62, -1.03], [45.575, -1.065], [45.45, -1.15], [45.3, -1.165], [45.15, -1.18], [45.0, -1.2], [44.85, -1.225], [44.7, -1.25], [44.635, -1.258]];
const COTE_SUD = [[44.6, -1.21], [44.5, -1.235], [44.42, -1.25]];
const BASSIN = [[44.636, -1.255], [44.69, -1.2], [44.74, -1.14], [44.73, -1.05], [44.67, -1.02], [44.63, -1.08], [44.61, -1.16], [44.6, -1.21]];
const ESTUAIRE = [[45.575, -1.065], [45.45, -0.96], [45.3, -0.82], [45.15, -0.71], [45.05, -0.62], [45.035, -0.565]];
const GARONNE = [[45.035, -0.565], [44.95, -0.545], [44.86, -0.55], [44.8, -0.52], [44.72, -0.44], [44.65, -0.3], [44.59, -0.13], [44.57, 0.0], [44.5, 0.15]];
const DORDOGNE = [[45.035, -0.565], [44.99, -0.45], [44.95, -0.35], [44.915, -0.24], [44.88, -0.06], [44.84, 0.15]];
export const CESTAS = xy(44.743, -0.681);
/* Communes de la zone d'intervention : côté de l'étiquette choisi pour qu'aucune ne touche sa voisine. */
const COMMUNES = [['Bordeaux', 44.837, -0.579, 'd'], ['Mérignac', 44.842, -0.645, 'g'], ['Pessac', 44.806, -0.631, 'g'], ['Canéjan', 44.763, -0.639, 'd'], ['Léognan', 44.729, -0.599, 'd'], ['Cestas', 44.743, -0.681, 'g']];

function pose(p) {
  let [x, y] = xy(p.lat, p.lon);
  const dehors = x > W - 18;
  if (dehors) x = W - 18;
  return { x, y, dehors };
}

/* chantiers : numérotés ; visuels : anneaux ; communes : true pour les noms de la zone. */
export function carte(c, { chantiers = [], visuels = [], communes = false, classe = '', effet = 'carte-des-chantiers' } = {}) {
  const [ox, oy] = xy(44.70, -1.268), [bx, by] = xy(44.665, -1.0), [gx, gy] = xy(44.615, -0.37), [dx, dy] = xy(44.985, -0.41);
  return html`<svg class="carte ${classe}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" data-fx="trace" data-visuel>
  <g class="carte-quadrillage">${brut(Array.from({ length: 9 }, (_, i) => `<line x1="${(i + 1) * 50}" y1="0" x2="${(i + 1) * 50}" y2="${H}"/>`).join('') + Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${(i + 1) * 50}" x2="${W}" y2="${(i + 1) * 50}"/>`).join(''))}</g>
  <path class="carte-cote" data-fx-trait d="${brut(ligne(COTE))}"/><path class="carte-cote" data-fx-trait d="${brut(ligne(COTE_SUD))}"/>
  <path class="carte-bassin" data-fx-trait d="${brut(ligne(BASSIN))} Z"/>
  <path class="carte-eau carte-eau--large" data-fx-trait d="${brut(ligne(ESTUAIRE))}"/>
  <path class="carte-eau" data-fx-trait d="${brut(ligne(GARONNE))}"/><path class="carte-eau" data-fx-trait d="${brut(ligne(DORDOGNE))}"/>
  <text class="carte-nom carte-nom--ocean" x="${ox}" y="${oy}" transform="rotate(-88 ${ox} ${oy})">${c.t('accueil.carte.ocean')}</text>
  <text class="carte-nom" x="${bx}" y="${by}">${c.t('accueil.carte.bassin')}</text>
  <text class="carte-nom" x="${W - 6}" y="${gy}" text-anchor="end">${c.t('accueil.carte.garonne')}</text>
  <text class="carte-nom" x="${W - 6}" y="${dy}" text-anchor="end">${c.t('accueil.carte.dordogne')}</text>
  ${communes ? COMMUNES.map(([n, la, lo, cote]) => { const [x, y] = xy(la, lo); return html`<g class="carte-commune" transform="translate(${x} ${y})"><circle r="3.5"/><text x="${cote === 'g' ? -8 : 8}" y="4.5" text-anchor="${cote === 'g' ? 'end' : 'start'}">${n}</text></g>`; }) : ''}
  <g class="carte-bureau" transform="translate(${brut(CESTAS.join(' '))})"><g class="carte-bureau-onde" data-effet="onde-depuis-cestas"><circle r="22"/></g><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></g>
  ${visuels.map((v) => { const { x, y } = pose(v); return html`<g class="carte-visuel" transform="translate(${x} ${y})"><g class="carte-point"><circle r="6"/></g></g>`; })}
  ${chantiers.map((p, i) => { const { x, y, dehors } = pose(p); return html`<g class="carte-chantier${dehors ? ' carte-chantier--dehors' : ''}" data-point="${p.id}" transform="translate(${x} ${y})">${dehors ? html`<path class="carte-fleche" d="M-44 0H-16M-24 -6L-16 0L-24 6"/><text class="carte-dehors" x="-12" y="28" text-anchor="end">${p.commune}</text>` : ''}<g class="carte-point" data-effet="${effet}"><circle class="carte-halo" r="16"/><circle r="11"/><text y="4.5">${String(i + 1)}</text></g></g>`; })}
</svg>`;
}
