/* Page 404 : le calque froissé. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="p404 fond-bleu" id="debut">
  <div>
    <p class="surtitre">404</p>
    <h1>${c.t('p404.titre')}</h1>
    <p data-info-cle>${c.t('p404.texte')}</p>
    <p class="p-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('p404.action'), attrs: 'data-action-principale' })} ${c.lien('contact', { classe: 'lien-fleche', texte: c.t('p404.lien') })}</p>
  </div>
  ${c.media({ nom: 'grok/calque-froisse', alt: c.s('p404.alt'), priorite: true, classe: 'p404-media', cadrage: '45% 50%', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="zoom"' })}
</section>
`;
