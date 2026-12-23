# Strikzy — site officiel

Strikzy s'appelait auparavant Flash eSport. Accroche : « Tous tes matchs esport en direct. »

Site statique (HTML, CSS, JavaScript en modules ES natifs), sans framework, sans bundler, sans étape de build.
Hébergé sur GitHub Pages, domaine `strikzy.gg`.

## Pages
- `index.html` — accueil (refonte du 24/12/2026) : `assets/css/accueil-v3.css`, `assets/js/accueil-v3.js`, images dans `assets/accueil/`, sans bibliothèque. L'ancien accueil 3D est dans l'historique Git (commit 0a556b9) ; ses fichiers restent dans `assets/` pour un retour en arrière
- toutes les autres pages (refonte du 24/12/2026) : `accueil-v3.css` + `assets/css/pages-v3.css` et `assets/js/pages-v3.js`. Les anciens styles (`tokens.css`, `base.css`, `pages.css`) et scripts (`site.js`, `app.js`…) ne sont plus chargés
- `telechargement.html` — téléchargement
- `faq.html` — questions fréquentes
- `contact.html` — contact (sert d'URL d'assistance App Store)
- `mentions-legales.html`, `privacy.html`, `cgu.html` — pages légales (URL de confidentialité App Store : https://strikzy.gg/privacy.html)
- `404.html` — page introuvable

## Organisation
- `assets/css/tokens.css` — la charte en variables CSS (seul endroit où des couleurs sont écrites)
- `assets/css/base.css` — gabarit commun (polices, en-tête, menu, boutons, pied de page)
- `assets/css/accueil.css`, `assets/css/pages.css` — accueil / pages secondaires
- `assets/js/demarrage.js` — choix du mode d'affichage de l'accueil et préchargeur
- `assets/js/accueil.js` — point d'entrée de l'accueil (charge le moteur 3D seulement si utile)
- `assets/js/app.js` — moteur 3D (Z tranché en verre et lame de la frappe, éclats, scroll lissé, modes allégé et statique)
- `assets/js/site.js` — comportements communs (menu mobile, boutons des stores)
- `assets/shapes/z.svg` — le Z tranché du logo : deux morceaux de verre et la lame (`id="lame"`)
- `assets/app/` — captures de l'app (remplaçables en gardant le même nom de fichier)
- `assets/vendor/` — Three.js r160 + SVGLoader, versions et empreintes dans `VERSIONS.md`

## Modes de l'accueil
- normal : scène 3D ; `?lite=1` force le mode allégé ; `?statique=1` force l'image fixe
- « mouvement réduit » (réglage du système) ou WebGL2 absent : image fixe du Z (`assets/img/z-poster.webp`) et simples fondus
- `?debug=1` : active les crochets de test (`window.__glassSite`)

## Activer les boutons des stores
App Store : en ligne depuis le 04/11/2026 (https://apps.apple.com/fr/app/id6800447821), badge écrit en dur dans `index.html` et `telechargement.html`.
Google Play : sur l'accueil, remplacer les deux liens « Android : deviens testeur » par le badge `assets/img/badges/google-play-fr.png` vers la fiche ; même chose sur `telechargement.html`, puis mettre à jour la FAQ. (Ancienne méthode, avant le 24/12 : renseigner son adresse dans `LIENS_STORES` (`assets/js/site.js`), puis retirer sa mention « Bientôt disponible » et mettre à jour la FAQ, la page Téléchargement et `operatingSystem` dans les données structurées de l'accueil.)

## Ne pas supprimer
- `CNAME` : relie le dépôt au domaine strikzy.gg
- `.nojekyll` : GitHub Pages sert les fichiers tels quels
- `assets/fonts/LICENSE-*`, `assets/vendor/licenses/` : licences obligatoires

## Règles
- Charte Strikzy : fond #000000, rouge #B00000 en accent seulement (traits, pastilles du direct), lame du Z #E0141A, surfaces #101010, texte secondaire #8A8A8A, rayon 8, Anton + Exo 2.
- Logo « Z tranché » : STRIKZY en Anton blanc, le Z coupé le long de sa diagonale en deux morceaux écartés, une lame rouge #E0141A dans la coupe ; trait incliné #B00000 avant ESPORT ; en SVG dans l'en-tête et le pied de page.
- Écriture : « Strikzy » dans le texte, « Strikzy » en nom complet, « STRIKZY » dans les logos. Toujours « en direct ».
- Identifiants techniques à ne jamais changer : bundle iOS `com.flashesport.mobile`, projet Firebase et URL des Cloud Functions.
- Aucun cookie, aucun script tiers, aucune ressource chargée depuis un autre domaine.
- CSP stricte sur toutes les pages : aucun script inline, aucun attribut `style=""`, aucun `onclick=""`.
- Les URL `/privacy.html`, `/cgu.html`, `/mentions-legales.html`, `/contact.html`, `/telechargement.html` ne doivent jamais changer.

## Aperçu local
Lancer un serveur statique dans ce dossier (par exemple `npx serve`), puis ouvrir l'adresse indiquée.
