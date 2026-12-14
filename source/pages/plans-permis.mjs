/* Plans et permis : ouverture plein cadre (table à dessin) · les seuils en barres · le vrai dossier, planche par planche ·
   surfaces dessinées · FAQ · carte d'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'plans-permis', fichier: 'plans-permis' };

export default (c) => {
  const R = c.donnees.realisations;
  const S = (k) => c.t(`plans.seuils.${k}`);
  return html`
<section class="pp-ouv" id="debut">
  ${c.media({ nom: 'grok/table-a-dessin', alt: '', priorite: true, classe: 'pp-ouv-media', cadrage: '62% 50%', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <svg class="pp-crayon" viewBox="0 0 400 260" aria-hidden="true" data-fx="trace" data-visuel><path d="M20 230H380M50 230V120L150 60L250 120V230M250 230V140H350V230M250 140H350"/><path d="M250 248H350M250 242V254M350 242V254"/></svg>
  <div class="pp-ouv-texte fond-bleu" data-iris-centre>
    <p class="surtitre">${c.t('plans.tete.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('plans.tete.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('plans.tete.texte')}</p>
    <p class="p-actions">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('plans.tete.action'), attrs: 'data-action-principale' })} ${c.lien('accueil', { ancre: 'dossier', classe: 'lien-fleche', texte: c.t('plans.tete.action2') })}</p>
    <p class="ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('plans.tete.info')}</p>
  </div>
</section>

<section class="bloc-section fond-papier" id="seuils">
  <div class="conteneur">
    <div class="section-tete"><h2 data-anime="lignes">${S('titre')}</h2><p data-anime>${S('texte')}</p></div>
    <div class="seuils">
      ${[['zoneU', [['dp', 0, 33.333, 'dpCourt'], ['dp-ou', 33.333, 66.667, 'dpEtoile'], ['pc', 66.667, 100, 'pcCourt']]], ['horsU', [['dp', 0, 33.333, 'dpCourt'], ['pc', 33.333, 100, 'pcCourt']]]].map(([k, segs]) => html`<div class="seuil-col">
        <h3>${S(k)}</h3>
        <div class="regle" role="img" aria-label="${c.s(`plans.seuils.${k}`)} : ${segs.map((x) => c.s(`plans.seuils.${x[3]}`)).join(', ')}">
          <div class="regle-piste">${segs.map(([cls, de, a, txt]) => html`<span class="regle-seg ${cls}" style="--de:${de}%;--a:${a}%" data-effet="barres-des-seuils"><b>${S(txt)}</b></span>`)}</div>
          <div class="regle-graduations" aria-hidden="true"><span style="--x:0%">0</span><span style="--x:33.333%">20 m²</span><span style="--x:66.667%">40 m²</span><span style="--x:100%">60 m²</span></div>
        </div>
        <ul class="seuil-liste">
          ${k === 'zoneU' ? html`<li><strong>${S('jusque20')}</strong>&nbsp;: ${S('dp')}</li><li><strong>${S('de20a40')}</strong>&nbsp;: ${S('dpOuPc')}</li><li><strong>${S('plus40')}</strong>&nbsp;: ${S('pc')}</li>` : html`<li><strong>${S('jusque20')}</strong>&nbsp;: ${S('dp')}</li><li><strong>${S('plus20')}</strong>&nbsp;: ${S('pc')}</li>`}
        </ul>
      </div>`)}
    </div>
    <p class="seuil-etoile">${S('legendeEtoile')}</p>
    <p class="seuil-archi" data-anime><strong>${S('archi')}</strong></p>
    <p class="seuil-source">${S('source')} ${c.lien('accueil', { ancre: 'dossier', classe: 'lien-fleche', texte: S('lien') })}</p>
  </div>
</section>

<section class="bloc-section fond-bleu" id="dossier-permis">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre">${c.t('plans.dossier.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('plans.dossier.titre')}</h2>
      <p data-anime>${c.t('plans.dossier.texte')}</p>
    </div>
    <ul class="planches">
      ${R.pcmi.map((p, i) => html`<li id="planche-${i + 1}" data-effet="planches-qui-s-etalent"><button type="button" class="planche-bouton" data-planche="${i}" aria-label="${c.s('plans.dossier.ouvrir')} : ${p.code}, ${p.titre}">
        ${c.media({ nom: p.image, alt: '', sizes: '(max-width: 1000px) 45vw, 22vw' })}
        <span class="planche-code">${p.code}</span><span class="planche-titre">${p.titre}</span><span class="planche-texte">${p.texte}</span>
      </button></li>`)}
    </ul>
  </div>
  <div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('plans.dossier.titre')}" hidden>
    <div class="visionneuse-haut"><p data-visionneuse-titre></p><button type="button" data-visionneuse-fermer>${c.t('plans.dossier.fermer')}</button></div>
    <div class="visionneuse-scene" data-visionneuse-scene></div>
    <div class="visionneuse-bas"><button type="button" data-visionneuse-pas="-1" aria-label="${c.s('plans.dossier.precedente')}">←</button><button type="button" data-visionneuse-pas="1" aria-label="${c.s('plans.dossier.suivante')}">→</button></div>
  </div>
  <template data-planches>${brut(JSON.stringify(R.pcmi.map((p) => ({ src: `/assets/images/${p.image}-640.webp`, titre: `${p.code} · ${p.titre}` }))).replace(/</g, '\\u003c'))}</template>
</section>

<section class="bloc-section fond-papier" id="surfaces">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre">${c.t('plans.surfaces.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('plans.surfaces.titre')}</h2>
      <p data-anime>${c.t('plans.surfaces.texte')}</p>
    </div>
    <ul class="surfaces" data-anime="cascade">
      ${R.surfaces.map((s) => html`<li class="surface"><span class="surface-valeur">${s.valeur}<small>m²</small></span><span>${s.texte}</span></li>`)}
    </ul>
    <div class="surfaces-docs">
      ${c.media({ nom: 'dossier-ayguemorte', alt: c.s('plans.surfaces.legendeA'), sizes: '(max-width: 760px) 50vw, 40vw', legende: c.t('plans.surfaces.legendeA'), attrs: 'data-fx="zoom"' })}
      ${c.media({ nom: 'dossier-eysines', alt: c.s('plans.surfaces.legendeB'), sizes: '(max-width: 760px) 50vw, 40vw', legende: c.t('plans.surfaces.legendeB'), attrs: 'data-fx="zoom"' })}
    </div>
  </div>
</section>

<section class="bloc-section fond-bleu" id="faq">
  <div class="conteneur">
    <div class="faq-grille">
      <div class="faq-cote">
        <h2 data-anime="lignes">${c.t('plans.faq.titre')}</h2>
        <div class="faq-carte" data-anime>
          <p class="faq-carte-titre">${c.t('plans.faq.carteTitre')}</p>
          <p>${c.t('plans.faq.carteTexte')}</p>
          <p><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('plans.faq.carteAction')} · ${c.site.contact.telephone}</a></p>
        </div>
      </div>
      <div class="faq-liste" data-anime="cascade">
        ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
      </div>
    </div>
  </div>
</section>

<section class="appel-bande fond-papier" id="appel">
  <div class="conteneur">
    <div><h2 data-anime="lignes">${c.t('plans.appel.titre')}</h2><p>${c.t('plans.appel.texte')}</p></div>
    <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'formulaire', classe: 'bouton bouton--bleu', texte: c.t('plans.appel.action') })} <a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
