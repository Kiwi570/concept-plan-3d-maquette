/* Réalisations : ouverture « 13 » et mosaïque de rendus · projets filtrables · Carbon-Blanc en rangée qui glisse ·
   Caudéran en mur de photos · carte d'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisations', fichier: 'realisations' };

export default (c) => {
  const R = c.donnees.realisations;
  const tous = [...R.chantiers, ...R.visuels];
  const types = ['extension', 'surelevation', 'renovation', 'construction', 'visuel'];
  return html`
<section class="r-ouv fond-bleu" id="debut">
  <div class="r-ouv-texte">
    <p class="surtitre">${c.t('realisations.tete.surtitre')}</p>
    <span class="r-nombre" aria-hidden="true" data-compteur="13" data-effet="treize">${c.t('realisations.tete.nombre')}</span>
    <h1 data-anime="lignes">${c.t('realisations.tete.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('realisations.tete.texte')}</p>
    <p class="p-actions"><a class="bouton" href="#projets" data-sans-transition data-action-principale>${c.t('realisations.tete.action')}</a> <span class="ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('realisations.tete.info')}</span></p>
  </div>
  <ul class="mosaique" data-iris-centre>
    ${['v3d-gujan', 'real-carbon-blanc', 'v3d-gradignan', 'v3d-saint-medard'].map((n, i) => html`<li data-effet="mosaique-qui-se-pose">${c.media({ nom: n, alt: '', priorite: i < 2, sizes: '(max-width: 760px) 45vw, 26vw' })}</li>`)}
  </ul>
</section>

<section class="bloc-section fond-papier" id="projets">
  <div class="conteneur">
    <div class="section-tete"><h2 data-anime="lignes">${c.t('realisations.projets.titre')}</h2></div>
    <ul class="filtres" aria-label="${c.s('realisations.projets.filtres')}" data-filtres>
      <li><button type="button" data-filtre="tous" aria-pressed="true">${c.t('realisations.projets.tous')}</button></li>
      ${types.map((t) => html`<li><button type="button" data-filtre="${t}" aria-pressed="false">${R.types[t]}</button></li>`)}
    </ul>
    <ul class="grille-projets" data-grille-projets>
      ${tous.map((p) => html`<li class="projet${p.recit ? ' projet--grand' : ''}" id="projet-${p.id}" data-type="${p.type}">
        ${c.media({ nom: p.image, alt: '', sizes: p.recit ? '(max-width: 560px) 100vw, 60vw' : '(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 30vw', attrs: 'data-survol="incline" data-survol-force="4"' })}
        <span class="projet-type">${R.types[p.type]}</span>
        <h3>${p.titre}</h3>
        <p>${p.commune}${p.date ? html` · ${p.date}` : ''}</p>
        ${p.recit ? html`<a class="lien-fleche" href="#${p.id}" data-sans-transition>${c.t('realisations.projets.voir')}</a>` : ''}
      </li>`)}
    </ul>
    <p class="projets-vide" data-projets-vide hidden>${c.t('realisations.projets.vide')}</p>
  </div>
</section>

<section class="recit fond-bleu" id="carbon-blanc">
  <div class="conteneur recit-tete">
    <div><p class="surtitre">${c.t('realisations.carbon.surtitre')}</p><h2 data-anime="lignes">${c.t('realisations.carbon.titre')}</h2></div>
    <p data-anime>${c.t('realisations.carbon.texte')}</p>
  </div>
  <div class="rangee-cadre" data-galerie data-rangee-cadre tabindex="0" role="region" aria-label="${c.s('realisations.carbon.titre')}">
  <ul class="rangee" data-rangee data-effet="rangee-qui-glisse">
    ${[...R.carbonBlanc, { image: 'real-carbon-blanc', texte: c.s('realisations.carbon.texte') }].map((t, i) => html`<li>${c.media({ nom: t.image, alt: '', sizes: '(max-width: 760px) 78vw, 440px' })}<p><span class="rangee-num">${String(i + 1).padStart(2, '0')}</span>${t.texte}</p></li>`)}
  </ul>
  </div>
</section>

<section class="recit fond-papier" id="cauderan">
  <div class="conteneur">
    <div class="recit-tete">
      <div><p class="surtitre">${c.t('realisations.cauderan.surtitre')}</p><h2 data-anime="lignes">${c.t('realisations.cauderan.titre')}</h2></div>
      <p data-anime>${c.t('realisations.cauderan.texte')}</p>
    </div>
    <ul class="mur-photos" data-anime="cascade">
      ${R.cauderan.map((t) => html`<li>${c.media({ nom: t.image, alt: '', sizes: '(max-width: 760px) 100vw, 45vw' })}<p>${t.texte}</p></li>`)}
    </ul>
  </div>
</section>

<section class="appel-bande fond-bleu" id="appel">
  <div class="conteneur">
    <div><h2 data-anime="lignes">${c.t('realisations.appel.titre')}</h2><p>${c.t('realisations.appel.texte')}</p></div>
    <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('realisations.appel.action') })}</p>
  </div>
</section>
`;
};
