/* Accueil · direction « Bleu de tirage ». Plan : ouverture (planche cotée) · le moment « Quel dossier pour agrandir ? » ·
   trois façons de gagner de la place · jusqu'au chantier (Carbon-Blanc) · carte des réalisations · avis · appel final. */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/carte.mjs';
import { GEO_ORDI, geometrie } from '../gabarits/maison.mjs';

export const page = { cle: 'accueil', fichier: 'index' };

const DEFAUT = { mode: 'etendre', m2: 32, zoneU: true, existant: 110 };

function maison(c) {
  const g = geometrie(GEO_ORDI, DEFAUT.mode, DEFAUT.m2);
  const G = GEO_ORDI;
  return html`<svg class="maison" viewBox="0 0 ${G.W} ${G.H}" data-maison aria-hidden="true" focusable="false" data-visuel>
  <defs><pattern id="tuiles" width="6" height="6" patternUnits="userSpaceOnUse"><line x1="0" y1="5.5" x2="6" y2="5.5"/></pattern>
  <pattern id="hachures" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8"/></pattern></defs>
  <rect class="maison-terre" x="0" y="${G.sol}" width="${G.W}" height="${G.H - G.sol}" data-m="terre"/>
  <path class="maison-trait maison-sol" d="${brut(g.sol)}" data-m="sol"/>
  <path class="maison-fantome" d="${brut(g.fantome)}" data-m="fantome"/>
  <text class="maison-fantome-texte" x="${g.fantomeTexte[0]}" y="${g.fantomeTexte[1]}" data-m="fantomeTexte">${c.t('accueil.dossier.fantomeSur')}</text>
  <path class="maison-toit" d="${brut(g.toit)}" data-m="toit"/>
  <path class="maison-trait" d="${brut(g.maison)}" data-m="maison"/>
  <path class="maison-trait maison-fin" d="${brut(g.porte + ' ' + g.fenetres)}" data-m="ouvertures"/>
  <text class="maison-texte" x="${g.maisonTexte[0]}" y="${g.maisonTexte[1]}" data-m="maisonTexte">${c.t('accueil.dossier.existantCote')} · ${DEFAUT.existant} m²</text>
  <path class="maison-neuf" d="${brut(g.ext)}" data-m="ext"/>
  <path class="maison-trait maison-fin maison-jaune" d="${brut(g.extBaie)}" data-m="extBaie"/>
  <path class="maison-neuf" d="${brut(g.sur)}" data-m="sur"/>
  <path class="maison-neuf maison-neuf-toit" d="${brut(g.surToit)}" data-m="surToit"/>
  <path class="maison-trait maison-fin maison-jaune" d="${brut(g.surFenetres)}" data-m="surFenetres"/>
  <path class="maison-cote" d="${brut(g.cote)}" data-m="cote"/>
  <text class="maison-cote-texte" x="${g.coteX}" y="${g.coteY}" data-m="coteTexte">${g.longueur.toFixed(1).replace('.', ',')} m</text>
</svg>`;
}

const typoProfonde = (o) => (typeof o === 'string' ? typo(o) : Array.isArray(o) ? o.map(typoProfonde) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typoProfonde(v)])));
const verdictTexte = { dp: 'accueil.dossier.dp', pc: 'accueil.dossier.pc', pcArchi: 'accueil.dossier.pcArchi' };

export default (c) => {
  const R = c.donnees.realisations, L = c.donnees.listes;
  const avis = c.donnees.avis;
  return html`
<section class="ouv ecran fond-bleu" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-surtitre">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span> <span class="ouv-ligne">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="ouv-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions">
      ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-fleche" href="#dossier" data-sans-transition>${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="planche" data-iris-centre>
    <span class="planche-coin planche-coin--hg" aria-hidden="true"></span><span class="planche-coin planche-coin--hd" aria-hidden="true"></span><span class="planche-coin planche-coin--bg" aria-hidden="true"></span><span class="planche-coin planche-coin--bd" aria-hidden="true"></span>
    <span class="planche-cote planche-cote--h" aria-hidden="true"></span><span class="planche-cote planche-cote--v" aria-hidden="true"></span>
    ${c.media({ nom: 'accueil-pool-house', alt: c.s('accueil.hero.alt'), priorite: true, classe: 'planche-media', cadrage: '50% 60%', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-effet="planche-qui-respire"' })}
    <span class="planche-balayage" aria-hidden="true"></span>
    <p class="planche-cartouche"><span>${c.t('accueil.hero.planche')}</span><span>${c.t('accueil.hero.cartouche')}</span></p>
  </div>
</section>

<section class="dossier fond-bleu" id="dossier" data-moment data-masque-barre>
  <div class="dossier-dessin">
    <div class="dossier-tete">
      <p class="surtitre">${c.t('accueil.dossier.surtitre')}</p>
      <h2 class="dossier-titre" data-anime="lignes">${c.t('accueil.dossier.titre')}</h2>
      <p class="dossier-intro">${c.t('accueil.dossier.texte')}</p>
    </div>
    <div class="dossier-modes" role="group" aria-label="${c.s('accueil.dossier.modes')}">
      <button type="button" class="mode" data-mode="etendre" aria-pressed="true">${c.t('accueil.dossier.etendre')}</button>
      <button type="button" class="mode" data-mode="surelever" aria-pressed="false">${c.t('accueil.dossier.surelever')}</button>
    </div>
    <div class="maison-cadre">
      ${maison(c)}
      <button type="button" class="poignee invite" data-poignee data-effet="maison-qui-grandit" role="slider" aria-label="${c.s('accueil.dossier.poignee')}" aria-valuemin="8" aria-valuemax="60" aria-valuenow="${DEFAUT.m2}" aria-valuetext="${DEFAUT.m2} m²" style="--px:${geometrie(GEO_ORDI, DEFAUT.mode, DEFAUT.m2).poignee[0] / GEO_ORDI.W * 100}%;--py:${geometrie(GEO_ORDI, DEFAUT.mode, DEFAUT.m2).poignee[1] / GEO_ORDI.H * 100}%"><span aria-hidden="true"></span></button>
      <p class="maison-m2" data-etiquette aria-hidden="true"><span data-m2-dessin>${DEFAUT.m2}</span>&nbsp;m² ${c.t('accueil.dossier.creeCote')}</p>
    </div>
  </div>
  <div class="dossier-panneau">
    <div class="verdict" aria-live="polite">
      <p class="verdict-titre">${c.t('accueil.dossier.verdict')}</p>
      <p class="tampon" data-tampon data-verdict="dp">${c.t(verdictTexte.dp)}</p>
      <p class="verdict-texte" data-verdict-texte>${c.t('accueil.dossier.dpTexte')}</p>
    </div>
    <div class="jauge" aria-hidden="true">
      <span class="jauge-rempli" data-jauge></span>
      <span class="jauge-repere" style="--a:33.333%"><b>20 m²</b></span><span class="jauge-repere" style="--a:66.667%" data-repere-40><b>40 m²</b></span>
    </div>
    <div class="reglages">
      <div class="reglage">
        <p class="reglage-nom" id="r-surface">${c.t('accueil.dossier.surface')}</p>
        <div class="pas"><button type="button" class="pas-bouton" data-pas="-2" aria-label="${c.s('accueil.dossier.moins')}">−</button><output class="pas-valeur" aria-labelledby="r-surface"><span data-m2>${DEFAUT.m2}</span>&nbsp;m²</output><button type="button" class="pas-bouton" data-pas="2" aria-label="${c.s('accueil.dossier.plus')}">+</button></div>
      </div>
      <div class="reglage">
        <p class="reglage-nom" id="r-existant">${c.t('accueil.dossier.existant')}</p>
        <div class="pas"><button type="button" class="pas-bouton" data-existant="-10" aria-label="${c.s('accueil.dossier.existantMoins')}">−</button><output class="pas-valeur" aria-labelledby="r-existant"><span data-existant-valeur>${DEFAUT.existant}</span>&nbsp;m²</output><button type="button" class="pas-bouton" data-existant="10" aria-label="${c.s('accueil.dossier.existantPlus')}">+</button></div>
      </div>
      <div class="reglage">
        <p class="reglage-nom" id="r-zone">${c.t('accueil.dossier.zone')}</p>
        <div class="bascule" role="group" aria-labelledby="r-zone"><button type="button" data-zone="u" aria-pressed="true">${c.t('accueil.dossier.oui')}</button><button type="button" data-zone="hors" aria-pressed="false">${c.t('accueil.dossier.non')}</button></div>
      </div>
    </div>
    <p class="total">${c.t('accueil.dossier.total')}&nbsp;: <strong><span data-total>${DEFAUT.existant + DEFAUT.m2}</span>&nbsp;m²</strong> <span class="total-seuil">/ 150 m²</span></p>
    <div class="pieces masque-ecran-bas">
      <p class="pieces-titre">${c.t('accueil.dossier.pieces')}</p>
      <ul class="pieces-liste" data-pieces data-dp="${brut(JSON.stringify(L.piecesDp).replace(/"/g, '&quot;'))}" data-pc="${brut(JSON.stringify(L.piecesPc).replace(/"/g, '&quot;'))}">${L.piecesDp.map((p) => html`<li>${p}</li>`)}</ul>
    </div>
    <p class="dossier-actions">${c.lien('contact', { ancre: 'formulaire', params: `type=extension&surface=${DEFAUT.m2}&zone=u&existant=${DEFAUT.existant}`, classe: 'bouton', texte: c.t('accueil.dossier.action'), attrs: 'data-lien-etude' })}</p>
    <p class="dossier-source masque-ecran-bas">${c.t('accueil.dossier.source')}</p>
  </div>
  <template data-textes-verdict>${brut(JSON.stringify(typoProfonde({ dp: [c.s('accueil.dossier.dp'), c.s('accueil.dossier.dpTexte')], pc: [c.s('accueil.dossier.pc'), c.s('accueil.dossier.pcTexte')], pcArchi: [c.s('accueil.dossier.pcArchi'), c.s('accueil.dossier.pcArchiTexte')], existant: c.s('accueil.dossier.existantCote'), fantome: { etendre: c.s('accueil.dossier.fantomeSur'), surelever: c.s('accueil.dossier.fantomeExt') } })).replace(/</g, '\\u003c'))}</template>
</section>

<section class="prestations-accueil fond-papier" id="prestations">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('accueil.prestations.titre')}</h2>
      <p data-anime>${c.t('accueil.prestations.texte')}</p>
    </div>
    <ul class="trois" data-anime="cascade">
      ${[['renover', 'v3d-eysines', 'renovation'], ['etendre', 'presta-etendre', 'extension'], ['surelever', 'presta-surelever', 'surelevation']].map(([k, img, ancre]) => html`<li class="carte-presta">
        ${c.media({ nom: img, alt: '', classe: 'carte-presta-media', ratio: '4 / 3', sizes: '(max-width: 760px) 90vw, 30vw', legende: c.t(`accueil.prestations.${k}.legende`) })}
        <span class="cote-trait" data-effet="cote-qui-mesure" aria-hidden="true"></span>
        <h3>${c.t(`accueil.prestations.${k}.titre`)}</h3>
        <p>${c.t(`accueil.prestations.${k}.texte`)}</p>
        ${c.lien('prestations', { ancre: ancre, classe: 'lien-fleche', texte: c.t('accueil.prestations.lien'), attrs: `aria-label="${c.s('accueil.prestations.lien')} : ${c.s(`accueil.prestations.${k}.titre`)}"` })}
      </li>`)}
    </ul>
  </div>
</section>

<section class="chantier fond-bleu" id="chantier">
  <div class="conteneur chantier-grille">
    <div class="chantier-texte">
      <p class="surtitre">${c.t('accueil.chantier.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.chantier.titre')}</h2>
      <p data-anime>${c.t('accueil.chantier.texte')}</p>
      <p data-anime>${c.lien('realisations', { ancre: 'carbon-blanc', classe: 'lien-fleche', texte: c.t('accueil.chantier.lien') })}</p>
    </div>
    <ol class="tirages">
      ${R.carbonBlanc.map((t, i) => html`<li class="tirage" style="--i:${i}" data-effet="tirages-qui-se-posent">${c.media({ nom: t.image, alt: '', classe: 'tirage-media', ratio: '4 / 3', sizes: '(max-width: 760px) 45vw, 22vw' })}<p class="tirage-legende"><span>${String(i + 1).padStart(2, '0')}</span> ${t.texte}</p></li>`)}
    </ol>
  </div>
</section>

<section class="realisations-carte fond-papier" id="realisations">
  <div class="conteneur carte-grille">
    <div class="carte-cadre">${carte(c, { chantiers: R.chantiers, visuels: R.visuels })}</div>
    <div class="carte-texte">
      <p class="surtitre">${c.t('accueil.carte.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.carte.titre')}</h2>
      <p data-anime>${c.t('accueil.carte.texte')}</p>
      <ol class="carte-liste">
        ${R.chantiers.map((p, i) => html`<li><a href="${c.url('realisations', 'projet-' + p.id)}" data-libelle="${c.libelle('realisations')}" data-vers-point="${p.id}"><span class="carte-num">${String(i + 1)}</span><span class="carte-lieu">${p.commune}</span><span class="carte-quoi">${R.types[p.type]} · ${p.date}</span></a></li>`)}
      </ol>
      <p class="carte-legende"><span class="leg leg--chantier" aria-hidden="true"></span>${c.t('accueil.carte.chantier')} <span class="leg leg--visuel" aria-hidden="true"></span>${c.t('accueil.carte.visuel')}</p>
      <p>${c.lien('realisations', { classe: 'lien-fleche', texte: c.t('accueil.carte.lien') })}</p>
    </div>
  </div>
</section>

<section class="avis fond-bleu" id="avis">
  <div class="conteneur">
    <div class="section-tete section-tete--large">
      <p class="surtitre">${c.t('accueil.avis.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
      <p data-anime>${c.t('accueil.avis.texte')}</p>
    </div>
    <ul class="calques" id="avis-liste">
      ${avis.map((a, i) => html`<li class="calque${i >= 6 ? ' calque--plus' : ''}" data-effet="avis-en-calques" style="--i:${i % 6}"${i >= 6 ? brut(' data-avis-plus hidden') : ''}><blockquote><p>«&nbsp;${a.texte}&nbsp;»</p></blockquote><p class="calque-qui"><strong>${a.nom}</strong><span>${a.projet}</span></p></li>`)}
    </ul>
    <p class="avis-plus"><button type="button" class="bouton bouton--contour" data-avis-bouton aria-expanded="false" aria-controls="avis-liste" data-plus="${c.s('accueil.avis.plus')}" data-moins="${c.s('accueil.avis.moins')}">${c.t('accueil.avis.plus')}</button></p>
  </div>
</section>

<section class="fin fond-jaune" id="fin">
  <div class="conteneur fin-grille">
    <div>
      <h2 class="fin-titre" data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions" data-anime>${c.lien('contact', { ancre: 'formulaire', classe: 'bouton bouton--bleu', texte: c.t('accueil.fin.action') })} <a class="fin-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="fin-zone" data-anime><strong>${c.t('accueil.fin.zoneTitre')}</strong> ${c.t('accueil.fin.zone')}</p>
    </div>
    <svg class="fin-dessin" viewBox="0 0 420 300" fill="none" aria-hidden="true" data-fx="trace" data-visuel>
      <path d="M30 262H400"/><path d="M60 262V170L150 108L240 170V262"/><path d="M40 184L150 96L260 184"/><path d="M240 262V186H352V262"/><path d="M240 186H352" stroke-dasharray="6 6"/><path d="M98 262V214H128V262"/><path d="M168 196H212V228H168Z"/><path d="M262 262V218H330V262"/><path d="M240 282H352M240 276V288M352 276V288"/>
    </svg>
  </div>
</section>
`;
};
