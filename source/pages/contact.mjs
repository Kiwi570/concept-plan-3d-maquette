/* Contact : ouverture (coordonnées en grand, charpente) · formulaire prérempli par l'outil de l'accueil et carte de la zone. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/carte.mjs';

export const page = { cle: 'contact', fichier: 'contact' };

export default (c) => {
  const F = (k) => c.t(`contact.form.${k}`);
  const types = ['construction', 'renovation', 'extension', 'surelevation'];
  return html`
<section class="c-ouv fond-bleu" id="debut">
  <div class="c-ouv-texte">
    <p class="surtitre">${c.t('contact.tete.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('contact.tete.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('contact.tete.texte')}</p>
    <p class="p-actions"><a class="bouton" href="#formulaire" data-sans-transition data-action-principale>${c.t('contact.tete.action')}</a></p>
    <ul class="coord" data-anime="cascade">
      <li><span>${c.t('contact.tete.telephone')}</span><a href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a></li>
      <li><span>${c.t('contact.tete.email')}</span><a class="courriel" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></li>
      <li><span>${c.t('contact.tete.lieu')}</span><strong>${c.site.contact.adresse}</strong></li>
    </ul>
  </div>
  ${c.media({ nom: 'contact-ouverture', alt: c.s('contact.tete.alt'), priorite: true, classe: 'c-ouv-media', cadrage: '50% 40%', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
</section>

<section class="bloc-section fond-papier" id="formulaire">
  <div class="conteneur contact-grille">
    <div>
      <h2 data-anime="lignes">${F('titre')}</h2>
      <p data-anime>${F('texte')}</p>
      <form data-formulaire class="formulaire" action="#" novalidate>
        <p class="depuis-outil" data-depuis-outil hidden>${F('depuisOutil')}</p>
        <div class="champ"><label for="f-nom">${F('nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
        <div class="champ"><label for="f-prenom">${F('prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name"></div>
        <div class="champ"><label for="f-email">${F('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${F('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="f-commune">${F('commune')}</label><input id="f-commune" name="commune" autocomplete="address-level2"></div>
        <div class="champ"><label for="f-type">${F('type')}</label><select id="f-type" name="type">${types.map((t) => html`<option value="${t}"${t === 'extension' ? brut(' selected') : ''}>${c.t(`contact.form.types.${t}`)}</option>`)}</select></div>
        <div class="champ"><label for="f-surface">${F('surface')}</label><input id="f-surface" name="surface" type="number" inputmode="numeric" min="1" max="2000"></div>
        <div class="champ"><label for="f-existant">${F('existant')}</label><input id="f-existant" name="existant" type="number" inputmode="numeric" min="1" max="2000"></div>
        <div class="champ large"><label for="f-zone">${F('zone')}</label><select id="f-zone" name="zone"><option value="inconnu" selected>${c.t('contact.form.zones.inconnu')}</option><option value="u">${c.t('contact.form.zones.u')}</option><option value="hors">${c.t('contact.form.zones.hors')}</option></select></div>
        <div class="champ large"><label for="f-message">${F('message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
        <p class="mention-donnees large">${F('donnees')}</p>
        <p class="large"><button type="submit" class="bouton bouton--bleu">${F('envoyer')}</button></p>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
    </div>
    <aside>
      <h2 class="h3-like" data-anime="lignes">${c.t('contact.zone.titre')}</h2>
      <p>${c.t('contact.zone.texte')}</p>
      <div class="zone-carte">${carte(c, { chantiers: [], visuels: [], effet: 'onde-depuis-cestas' })}</div>
    </aside>
  </div>
</section>
`;
};
