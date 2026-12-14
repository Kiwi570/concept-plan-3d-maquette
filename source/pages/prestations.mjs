/* Prestations : bandeau d'ouverture (titre géant, rendu de Gradignan, trois ancres) · trois projets · six étapes en tampons ·
   du plan au rendu (Montussan) · budget et matériaux · bande d'appel courte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'prestations', fichier: 'prestations' };

export default (c) => {
  const L = c.donnees.listes;
  const projets = [['renovation', 'v3d-eysines'], ['extension', 'cau-murs'], ['surelevation', 'presta-ossature']];
  return html`
<section class="p-ouv fond-bleu" id="debut">
  <h1 class="p-ouv-titre">${c.t('prestations.tete.titre')}</h1>
  <div class="p-ouv-texte">
    <p class="surtitre">${c.t('prestations.tete.surtitre')}</p>
    <p class="masque-ecran-bas">${c.t('prestations.tete.texte')}</p>
    <p class="p-actions">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('prestations.tete.action'), attrs: 'data-action-principale' })} <span class="ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('prestations.tete.info')}</span></p>
  </div>
  <ul class="p-ouv-ancres">
    ${projets.map(([k], i) => html`<li><a href="#${k}" data-sans-transition><b>${c.t(`prestations.trois.${k}.num`)}</b>${c.t(`prestations.trois.${k}.titre`)}</a></li>`)}
  </ul>
  <div class="p-ouv-bandeau">
    ${c.media({ nom: 'presta-ouverture', alt: c.s('prestations.tete.alt'), priorite: true, classe: 'p-ouv-media', cadrage: '50% 55%', sizes: '100vw', legende: c.t('prestations.tete.legende'), attrs: 'data-iris-centre data-effet="bandeau-qui-s-ouvre"' })}
  </div>
</section>

<section class="bloc-section fond-papier" id="projets">
  <div class="conteneur">
    <div class="section-tete"><h2 data-anime="lignes">${c.t('prestations.trois.titre')}</h2></div>
    <div class="projets3">
      ${projets.map(([k, img]) => html`<article class="projet3" id="${k}">
        ${c.media({ nom: img, alt: '', classe: 'projet3-media', sizes: '(max-width: 760px) 100vw, 50vw', legende: c.t(`prestations.trois.${k}.legende`), attrs: 'data-fx="parallaxe"' })}
        <div>
          <span class="projet3-num" aria-hidden="true" data-effet="numero-qui-glisse">${c.t(`prestations.trois.${k}.num`)}</span>
          <h3>${c.t(`prestations.trois.${k}.titre`)}</h3>
          <p>${c.t(`prestations.trois.${k}.texte`)}</p>
          <ul class="points">${L['points_' + k].map((p) => html`<li>${p}</li>`)}</ul>
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="bloc-section fond-bleu" id="etapes">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre">${c.t('prestations.etapes.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('prestations.etapes.titre')}</h2>
    </div>
    <ul class="etapes-temps" aria-hidden="true">${L.temps.map((t) => html`<li>${t}</li>`)}</ul>
    <ol class="etapes">
      ${L.etapes.map((e, i) => html`<li class="etape"><span class="etape-num" aria-hidden="true" data-effet="tampons-des-etapes">${String(i + 1).padStart(2, '0')}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
    </ol>
  </div>
</section>

<section class="bloc-section fond-papier" id="visualisation">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre">${c.t('prestations.rendu.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('prestations.rendu.titre')}</h2>
      <p data-anime>${c.t('prestations.rendu.texte')}</p>
    </div>
    <div class="plan-rendu">
      ${c.media({ nom: 'plan-montussan', alt: c.s('prestations.rendu.legendePlan'), sizes: '(max-width: 760px) 100vw, 35vw', legende: c.t('prestations.rendu.legendePlan') })}
      <svg class="plan-rendu-fleche" viewBox="0 0 80 40" aria-hidden="true" data-fx="trace" data-visuel><path d="M4 20H72M58 8L74 20L58 32"/></svg>
      ${c.media({ nom: 'v3d-montussan', alt: c.s('prestations.rendu.legendeRendu'), classe: 'plan-rendu-rendu', sizes: '(max-width: 760px) 100vw, 50vw', legende: c.t('prestations.rendu.legendeRendu'), attrs: 'data-effet="du-plan-au-rendu"' })}
    </div>
  </div>
</section>

<section class="bloc-section fond-bleu" id="budget">
  <div class="conteneur budget-grille">
    ${c.media({ nom: 'grok/echantillons-materiaux', alt: '', classe: 'budget-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('prestations.budget.titre')}</h2>
      <p data-anime>${c.t('prestations.budget.texte')}</p>
      <p data-anime class="p-actions">${c.lien('contact', { ancre: 'formulaire', params: 'type=renovation', classe: 'bouton', texte: c.t('prestations.budget.action') })} <a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
