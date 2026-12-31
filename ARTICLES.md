# Guide de publication des articles — educanimaux.fr

Ce fichier décrit comment écrire et publier un nouvel article. Il sert aux sessions
automatiques hebdomadaires comme à toute personne qui ajoute un article à la main.
Il n'est pas publié sur le site (seul le dossier `docs/` l'est).

## Rythme : 2 articles par semaine (lundi et jeudi), qui répondent à une question

Éduc'Animaux est un **site d'information indépendant, sans publicité ni affiliation** : aucun lien
commercial (Amazon ou autre), aucun bouton « Voir les prix », aucun contenu sponsorisé.
`tools/verifier_site.py` signale comme problème tout lien commercial.

Chaque lundi et chaque jeudi, on publie **1 article qui répond à une question précise** que les
propriétaires tapent vraiment dans Google (« Pourquoi mon chat… ? », « Comment apprendre à… ? »,
« Que faire quand… ? ») :
- sujet = le premier non coché de « Conseils à venir » (le reformuler en question si besoin),
  ou un sujet de « Guides pratiques à venir » une semaine sur deux, si la question y est plus utile ;
- **la question dans le titre** (60 caractères au plus si possible) et **la réponse directe dès
  le premier paragraphe** (2 ou 3 phrases), puis le détail pas à pas ;
- un encadré « En bref », une FAQ de 3 ou 4 questions voisines, le renvoi au vétérinaire,
  le paragraphe « Sources » en fin d'article ;
- liens internes : au moins 3 articles ou guides existants, et le glossaire (`glossaire.html`)
  ou les guides du langage corporel quand c'est pertinent.

## Procédure (pour chaque article)

1. Choisir le sujet comme indiqué ci-dessus.
   Vérifier dans `docs/conseils.html` qu'aucun article ne traite déjà ce sujet (sinon le cocher et passer au suivant).
2. Écrire le fichier source `articles/AAAA-MM-JJ-<slug>.html` (date du jour),
   au format décrit plus bas. Modèles : `docs/rappel-chien.html` (conseil),
   `docs/meilleur-harnais-chien.html` (guide pratique).
3. Publier : `python3 tools/publier_article.py articles/AAAA-MM-JJ-<slug>.html`
   .
4. Vérifier : `python3 tools/verifier_site.py` doit afficher « Aucun problème ».
5. Cocher les sujets dans les listes ci-dessous (`- [x]`) et ajouter les articles dans « Articles publiés ».
6. Commiter sur `main` et pousser (`git push origin main`). GitHub Pages met le site
   à jour automatiquement en 1 à 2 minutes.

## Langues

Les articles hebdomadaires sont publiés **en français, en anglais et en italien** : après l'article français,
écrire les traductions `articles/AAAA-MM-JJ-en-<slug>.html` et `articles/AAAA-MM-JJ-it-<slug>.html` (clé `lang: en` / `lang: it`,
même slug, catégorie Dog/Puppy/Cat ou Cane/Cucciolo/Gatto,
vouvoiement remplacé par « you » en anglais et le tutoiement en italien comme sur le reste du site italien),
puis les publier avec `tools/publier_article.py` . Méthode manuelle (ancienne) : créer
`docs/en/<slug>.html` et/ou `docs/it/<slug>.html` (même nom de fichier, contenu traduit, `lang` et adresses
`https://educanimaux.fr/en/…` ou `/it/…`),
ajouter la carte dans `docs/en/conseils.html` / `docs/it/conseils.html`, puis lancer `python3 tools/langues.py`.

## Photos

Pour ajouter une vraie photo à une page : déposer l'original dans `tools/photos/originaux/<slug>.jpg`, son crédit dans
`tools/photos/credits.json`, puis lancer `python3 tools/photos.py` (voir l'en-tête du script). Seulement des photos
libres de droits (Creative Commons avec crédit) ou appartenant au site.

## Format du fichier source

```
slug: proprete-chiot
titre: Propreté du chiot : la méthode pour qu'il soit propre rapidement
titre_court: Rendre son chiot propre
description: 150-160 caractères, avec le mot-clé principal, qui donne envie de cliquer.
resume: Une phrase affichée sur la carte de la page Conseils.
icone: 🚽
categorie: Chiot
date: 2026-10-15
---
    <section class="page-hero">
      <div class="container article">
        <p class="breadcrumb"><a href="index.html">Accueil</a> › <a href="conseils.html">Conseils</a> › Fil d'Ariane court</p>
        <h1>Même texte que « titre »</h1>
        <p class="meta">🐕 Chien · Niveau débutant · Lecture 5 min</p>
        <p class="lead">Introduction de 2-3 phrases qui reprend le problème du lecteur.</p>
        <h2>…</h2>
        …
      </div>
    </section>
```

`categorie` : Chien, Chiot, Chat, Chaton, Lapin, Rongeur, Furet ou Oiseau.

## Règles de rédaction

- **Français**, tutoiement interdit : on vouvoie le lecteur. Ton chaleureux, concret, sans jargon.
- **800 à 1 300 mots**, 5 à 8 intertitres `<h2>`, paragraphes courts, listes à puces.
- **Méthodes bienveillantes uniquement** (renforcement positif, gestion de l'environnement,
  désensibilisation…). Ne jamais recommander de punition physique, de collier étrangleur,
  à pointes, électrique ou anti-aboiement, ni la théorie de la « dominance ».
- **Exactitude** : pas de chiffres inventés, pas de promesse de résultat garanti.
  Pour tout ce qui touche à la santé (malpropreté soudaine, agressivité, douleur, perte d'appétit…),
  conseiller de consulter un vétérinaire.
- Terminer par une boîte `<div class="callout"><strong>À retenir :</strong> …</div>`, et
  ajouter un `<div class="callout warn">` pour ce qu'il ne faut pas faire quand c'est utile.
- **Maillage interne** : au moins 3 liens vers d'autres pages du site — méthodes
  (`methodes.html#renforcement-positif`, `#clicker`, `#leurre`, `#capture`, `#faconnage`,
  `#ciblage`, `#desensibilisation`, `#gestion`, `#socialisation`, `#cooperative-care`,
  `#premack`, `#rien-gratuit`, `#lat`, `#bat`, `#imitation`, `#modele-rival`, `#extinction`,
  `#aversif`), guides (`chien.html`, `chat.html`, `nac.html`) et autres articles.
  Finir par un paragraphe « Pour aller plus loin : … ».

## Guides pratiques (« Quel … choisir ? », « Comprendre … »)

- Slug existant conservé (`meilleur-…`) pour les anciens guides ; pour les nouveaux, un slug descriptif
  (ex. `choisir-laisse-chien`, `langage-corporel-chat`). `<p class="meta">… · Guide pratique · Lecture N min</p>`.
- **900 à 1 400 mots** : une boîte `callout` « En bref » en haut, les critères, **un tableau comparatif par type**
  (`<div class="table-wrap"><table>…`), une section par type, le bon usage, les erreurs à éviter, « À retenir ».
- Comparer des **types** de matériel et dire honnêtement pour qui chacun convient, avec les limites.
  **Aucune marque, aucun prix, aucun lien marchand**, pas de faux tests (« nous avons testé… »).

## Encadrés d'information

Pour présenter un type de matériel utile, utiliser un encadré **sans lien** :

```html
        <div class="info-box">
          <span class="icon">🦺</span>
          <div><strong>Nom générique du matériel</strong><p>Pourquoi il est utile ici, en une phrase honnête.</p></div>
        </div>
```

## Règles SEO (Google)

- **Contenu utile et fiable (E-E-A-T)** : répondre vraiment à la question du lecteur, avec des étapes concrètes,
  des exemples, les limites et le renvoi au vétérinaire pour la santé. Pas de remplissage, pas de chiffres inventés.
- **Sources** : terminer par un paragraphe `<p class="small muted">Sources : …</p>` citant des références réelles
  (AVSAB, International Cat Care, RSPCA, ASPCA, articles scientifiques connus…) quand le sujet s'y prête.
- **Structure** : un seul `<h1>`, 5 à 8 `<h2>`, une boîte « En bref » (réponse directe), une FAQ courte si utile,
  « À retenir », titres ≤ 65 caractères et descriptions de 70 à 160 caractères (vérifié par `tools/verifier_site.py`).
- **Maillage interne** : 3 liens minimum vers le glossaire, les méthodes, les guides et les articles proches.
- Jamais de mention d'outil d'écriture automatique ni du nom de l'auteur sur le site.

## Conseils à venir

Les sessions du lundi et du jeudi prennent le premier sujet non coché. On peut réordonner ou ajouter des sujets librement.

- [x] Propreté du chiot : la méthode pour qu'il soit propre rapidement
- [x] Chien qui aboie quand il est seul : comprendre et agir
- [x] Chat qui fait pipi hors de sa litière : causes et solutions (2026-10-23)
- [x] Chat qui miaule la nuit : pourquoi et comment dormir enfin (2026-10-23)
- [x] Apprendre « assis », « couché » et « pas bouger » à son chien (2026-10-26)
- [x] Le clicker training expliqué aux débutants (chien et chat) (2026-11-02)
- [x] Chien qui saute sur les gens : la méthode douce (2026-11-12)
- [x] Chien qui a peur des pétards et de l'orage
- [x] Habituer son chat à la caisse de transport et à la voiture (2026-11-12)
- [x] Rendre son lapin propre : bac à litière et astuces (2026-11-30)
- [x] Chiot qui pleure la nuit : que faire ?
- [x] Chien qui mange tout dehors : apprendre « laisse »
- [x] Présenter un nouveau chat à son chat
- [x] Chien et chat : les faire cohabiter sereinement
- [x] Apprendre à son perroquet à monter sur la main
- [ ] Couper les griffes de son chien sans stress
- [ ] Chien réactif en laisse face aux autres chiens
- [ ] Occuper son chien en appartement : 10 jeux d'intelligence
- [ ] Chaton qui mord et griffe en jouant
- [ ] Adopter un chien adulte : les premières semaines

## Guides pratiques à venir

Une semaine sur deux, on peut traiter le premier non coché, sous forme de question. Sans aucun lien marchand.

- [x] Quel harnais choisir pour son chien ? (`meilleur-harnais-chien.html`)
- [x] Quel griffoir choisir pour son chat ? (`meilleur-griffoir-chat.html`)
- [x] Quel clicker choisir ? (`meilleur-clicker.html`)
- [x] Jouets d'occupation pour chien seul : tapis de fouille, jouets à remplir… lequel choisir ? (chien qui aboie seul)
- [x] Quelle caméra pour surveiller son chien ou son chat ? (chien qui aboie seul)
- [x] Quelle litière choisir pour son chat ? (pipi hors litière) (2026-10-23)
- [x] Quel bac ou maison de toilette choisir pour son chat ? (pipi hors litière) (2026-12-07)
- [x] Quelles friandises d'éducation choisir pour son chien ? (assis, couché, pas bouger) (2026-10-26)
- [x] Quelle pochette à friandises choisir ? (clicker training) (2026-10-26)
- [x] Quelle laisse choisir pour son chien ? (chien qui saute sur les gens / marche en laisse) (2026-12-24)
- [x] Quelle longe choisir pour travailler le rappel ? (rappel) (2026-12-31)
- [ ] Peur des pétards et de l'orage : quels accessoires peuvent aider ? (peur des pétards)
- [ ] Quelle caisse de transport choisir pour son chat ? (caisse de transport)
- [ ] Quel bac à litière et quel foin pour son lapin ? (lapin propre)
- [ ] Quels jouets à mâcher pour un chiot ? (chiot qui pleure la nuit / chiot qui mord)
- [ ] Quel parc ou quelle cage pour un chiot ? (chiot qui pleure la nuit)
- [x] Quelle muselière panier choisir (et comment l'habituer en douceur) ? (chien qui mange tout dehors) (2026-12-17)
- [x] Quels jouets choisir pour un chat d'intérieur ? (présenter un nouveau chat / chaton qui mord) (2026-11-02)
- [ ] Quel arbre à chat choisir ? (chien et chat)
- [ ] Quels jouets et perchoirs pour un perroquet ? (perroquet sur la main)
- [ ] Quel coupe-griffes choisir pour son chien ? (couper les griffes)
- [ ] Quelle gamelle anti-glouton choisir ? (chien réactif / occuper son chien)
- [x] Quels jeux d'intelligence pour chien ? (occuper son chien en appartement) (2026-11-02)
- [ ] Quel lit ou panier pour un chien adopté adulte ? (adopter un chien adulte)

Quand une liste est presque vide, ajouter 6 nouveaux sujets utiles et non traités.

## Articles publiés

- 2026-12-31 — Quelle longe choisir pour travailler le rappel ? (`choisir-longe-chien.html`, FR/EN/IT)
- 2026-12-28 — Comment apprendre à son perroquet à monter sur la main ? (`perroquet-monter-sur-la-main.html`, FR/EN/IT)
- 2026-12-24 — Quelle laisse choisir pour son chien ? (`choisir-laisse-chien.html`, FR/EN/IT)
- 2026-12-23 — Chien et chat : comment les faire cohabiter sereinement ? (`chien-chat-cohabiter.html`, FR/EN/IT)
- 2026-12-17 — Quelle muselière choisir pour son chien, et comment l'habituer ? (`choisir-museliere-chien.html`, FR/EN/IT)
- 2026-12-16 — Comment présenter un nouveau chat à son chat ? (`presenter-nouveau-chat.html`, FR/EN/IT)
- 2026-12-10 — Chien qui mange tout dehors : comment lui apprendre « laisse » ? (`chien-mange-tout-dehors.html`, FR/EN/IT)
- 2026-12-07 — Quel bac à litière choisir pour son chat ? Le guide (`choisir-bac-litiere-chat.html`, FR/EN/IT)
- 2026-12-03 — Chiot qui pleure la nuit : pourquoi, et que faire ? (`chiot-pleure-la-nuit.html`, FR/EN/IT)
- 2026-11-30 — Comment rendre son lapin propre ? La méthode du bac à litière (`lapin-propre-litiere.html`, FR/EN/IT)
- 2026-10-15 — Comment apprendre le rappel à son chien en 7 étapes (`rappel-chien.html`)
- 2026-10-15 — Chien qui tire en laisse : la méthode pour qu'il arrête (`marche-en-laisse.html`)
- 2026-10-15 — Chat qui griffe le canapé : 6 solutions qui marchent (`chat-griffe-canape.html`)
- 2026-10-15 — Mon chiot mord : que faire ? (`chiot-mord.html`)
- 2026-10-15 — Propreté du chiot : la méthode pour qu'il soit propre rapidement (`proprete-chiot.html`)
- 2026-10-16 — Quel clicker choisir pour éduquer son animal ? (`meilleur-clicker.html`)
- 2026-10-16 — Quel griffoir choisir pour son chat ? Le comparatif (`meilleur-griffoir-chat.html`)
- 2026-10-16 — Quel harnais choisir pour son chien ? Le comparatif (`meilleur-harnais-chien.html`)
- 2026-10-16 — Idées cadeaux de Noël pour chien et chat : 15 cadeaux utiles qui leur font plaisir (`idees-cadeaux-noel-chien-chat.html`)
- 2026-10-16 — Black Friday 2026 pour chien et chat : quoi acheter (et quoi éviter) (`black-friday-animaux.html`)
- 2026-10-16 — Accueillir un chiot : la liste complète du matériel (`kit-accueil-chiot.html`)
- 2026-10-19 — Quels jouets d'occupation choisir pour un chien seul ? Le comparatif (`meilleurs-jouets-occupation-chien.html`)
- 2026-10-19 — Quelle caméra choisir pour surveiller son chien ou son chat ? Le comparatif (`meilleure-camera-animaux.html`)
- 2026-10-19 — Chien qui aboie quand il est seul : comprendre et agir (`chien-aboie-seul.html`)
- 2026-10-23 — Chat qui fait pipi hors de la litière : causes et solutions (`chat-urine-hors-litiere.html`, + EN/IT)
- 2026-10-23 — Chat qui miaule la nuit : pourquoi et comment dormir enfin (`chat-miaule-la-nuit.html`, + EN/IT)
- 2026-10-23 — Quelle litière choisir pour son chat ? Le comparatif (`meilleure-litiere-chat.html`, + EN/IT)
- 2026-10-26 — Quelles friandises d'éducation pour son chien ? Le comparatif (`meilleures-friandises-education-chien.html`)
- 2026-10-26 — Quelle pochette à friandises choisir ? Le comparatif (`meilleure-pochette-friandises.html`)
- 2026-10-26 — Apprendre « assis », « couché » et « pas bouger » à son chien (`apprendre-assis-couche-pas-bouger.html`)
- 2026-10-27 — Noël : les dangers pour votre chien et votre chat (`noel-dangers-chien-chat.html`)
- 2026-10-27 — Chien qui a peur des pétards et de l'orage : comment l'aider (`chien-peur-petards-orage.html`)
- 2026-10-31 — Chien et froid : faut-il le couvrir en hiver ? (`chien-froid-hiver.html`)
- 2026-10-31 — Adopter un chiot à Noël : bonne idée ou fausse bonne idée ? (`adopter-chiot-noel.html`)
- 2026-10-31 — Chat en hiver : froid, chauffage et dangers à connaître (`chat-hiver-froid-chauffage.html`)
- 2026-11-02 — Clicker training : le guide pour débutants (chien et chat) (`clicker-training-debutant.html`, + EN/IT)
- 2026-11-02 — Quels jeux d'intelligence pour chien ? Le comparatif (`meilleurs-jeux-intelligence-chien.html`, + EN/IT)
- 2026-11-02 — Quels jouets choisir pour un chat d'intérieur ? (`meilleurs-jouets-chat-interieur.html`, + EN/IT)
- 2026-11-12 — Chien qui saute sur les gens : la méthode douce (`chien-saute-sur-les-gens.html`)
- 2026-11-12 — Habituer son chat à la caisse de transport et à la voiture (`chat-caisse-transport-voiture.html`)
