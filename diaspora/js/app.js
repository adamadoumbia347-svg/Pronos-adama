/* Sous le Baobab — logique du site (aucune dépendance).
   Les profils, rencontres et inscriptions ajoutés par le visiteur sont
   conservés dans son navigateur (localStorage). Pour un vrai site
   communautaire, remplacez `stock` par des appels à votre serveur. */
(function () {
  'use strict';

  // ---------- Données d'exemple ----------
  var RENCONTRES = [
    { id: 'e1', titre: 'Grand repas partagé de fin d\'année', ville: 'Paris', date: '2026-12-12', lieu: 'Salle des fêtes, 18e', theme: 'Convivialité', desc: 'Chacun apporte un plat de chez lui : thiéboudienne, ndolé, attiéké, mafé… et on fait le tour du continent à table.' },
    { id: 'e2', titre: 'Afterwork des entrepreneurs', ville: 'Bruxelles', date: '2026-11-26', lieu: 'Café du quartier Matonge', theme: 'Business & réseau', desc: 'Trois porteurs de projet présentent leur activité en cinq minutes, puis échanges libres autour d\'un verre.' },
    { id: 'e3', titre: 'Atelier CV et entretien d\'embauche', ville: 'Lyon', date: '2026-12-05', lieu: 'Maison des associations', theme: 'Entraide', desc: 'Des professionnels relisent votre CV et vous font passer un entretien blanc. Pensez à apporter votre CV imprimé.' },
    { id: 'e4', titre: 'Soirée contes et kora', ville: 'Montréal', date: '2026-12-19', lieu: 'Bibliothèque de quartier', theme: 'Culture', desc: 'Contes d\'Afrique de l\'Ouest pour petits et grands, accompagnés à la kora. Entrée libre, familles bienvenues.' },
    { id: 'e5', titre: 'Tournoi de foot à 7 inter-communautés', ville: 'Marseille', date: '2027-01-17', lieu: 'Stade municipal', theme: 'Sport', desc: 'Équipes mixtes tirées au sort pour mélanger les pays. Grillades à la mi-journée.' },
    { id: 'e6', titre: 'Accueil des nouveaux étudiants', ville: 'Paris', date: '2027-01-09', lieu: 'Cité universitaire', theme: 'Jeunesse & études', desc: 'Logement, titre de séjour, jobs étudiants : les anciens répondent à toutes vos questions.' },
    { id: 'e7', titre: 'Investir au pays : retours d\'expérience', ville: 'Genève', date: '2027-02-06', lieu: 'Espace de coworking', theme: 'Business & réseau', desc: 'Table ronde entre membres qui ont lancé une activité sur le continent : réussites, pièges, conseils pratiques.' },
    { id: 'e8', titre: 'Marché de créateurs', ville: 'Bruxelles', date: '2027-02-20', lieu: 'Halle couverte', theme: 'Culture', desc: 'Wax, bijoux, cosmétiques, livres : venez découvrir et soutenir les artisans de la diaspora.' }
  ];

  var MEMBRES = [
    { id: 'm1', nom: 'Aïssata D.', ville: 'Paris', origine: 'Mali', domaine: 'Santé', bio: 'Infirmière, bénévole auprès des nouveaux arrivants.', cherche: 'Bénévoles pour des permanences santé' },
    { id: 'm2', nom: 'Kwame A.', ville: 'Bruxelles', origine: 'Ghana', domaine: 'Tech & numérique', bio: 'Développeur, anime un club de code pour ados.', cherche: 'Mentors et salles pour les ateliers' },
    { id: 'm3', nom: 'Fatou N.', ville: 'Lyon', origine: 'Sénégal', domaine: 'Entrepreneuriat', bio: 'A ouvert un traiteur de cuisine sénégalaise.', cherche: 'Conseils en comptabilité' },
    { id: 'm4', nom: 'Jean-Marc K.', ville: 'Montréal', origine: 'Cameroun', domaine: 'Études & recherche', bio: 'Doctorant en agronomie, passionné de football.', cherche: 'Colocation et coéquipiers' },
    { id: 'm5', nom: 'Awa T.', ville: 'Marseille', origine: 'Côte d\'Ivoire', domaine: 'Arts & culture', bio: 'Styliste, travaille le wax et le bogolan.', cherche: 'Photographes et lieux d\'exposition' },
    { id: 'm6', nom: 'Samuel O.', ville: 'Genève', origine: 'Nigeria', domaine: 'Droit & finance', bio: 'Juriste, accompagne les projets d\'investissement.', cherche: 'Porteurs de projets au pays' },
    { id: 'm7', nom: 'Mariam B.', ville: 'Paris', origine: 'Burkina Faso', domaine: 'Artisanat & commerce', bio: 'Tient une épicerie de produits du Sahel.', cherche: 'Fournisseurs de karité' },
    { id: 'm8', nom: 'Patrick M.', ville: 'Bruxelles', origine: 'RD Congo', domaine: 'Arts & culture', bio: 'Musicien, donne des cours de rumba et de guitare.', cherche: 'Musiciens pour un groupe' }
  ];

  var PAYS = ['Afrique du Sud', 'Algérie', 'Angola', 'Bénin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cameroun', 'Centrafrique', 'Comores', 'Congo', 'Côte d\'Ivoire', 'Djibouti', 'Égypte', 'Érythrée', 'Eswatini', 'Éthiopie', 'Gabon', 'Gambie', 'Ghana', 'Guinée', 'Guinée-Bissau', 'Guinée équatoriale', 'Kenya', 'Lesotho', 'Liberia', 'Libye', 'Madagascar', 'Malawi', 'Mali', 'Maroc', 'Maurice', 'Mauritanie', 'Mozambique', 'Namibie', 'Niger', 'Nigeria', 'Ouganda', 'RD Congo', 'Rwanda', 'Sao Tomé-et-Principe', 'Sénégal', 'Seychelles', 'Sierra Leone', 'Somalie', 'Soudan', 'Soudan du Sud', 'Tanzanie', 'Tchad', 'Togo', 'Tunisie', 'Zambie', 'Zimbabwe'];

  var COULEURS = ['#b4472a', '#1f5c45', '#a8771a', '#6b3fa0', '#1d6a8c', '#9c2f55'];
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

  // ---------- Stockage local (tolérant aux pannes) ----------
  var stock = {
    lire: function (cle, defaut) {
      try { var v = JSON.parse(localStorage.getItem('baobab.' + cle)); return v == null ? defaut : v; }
      catch (e) { return defaut; }
    },
    ecrire: function (cle, valeur) {
      try { localStorage.setItem('baobab.' + cle, JSON.stringify(valeur)); } catch (e) { /* navigation privée */ }
    },
    vider: function () {
      try { ['profil', 'rencontres', 'participe'].forEach(function (c) { localStorage.removeItem('baobab.' + c); }); } catch (e) {}
    }
  };

  var monProfil = stock.lire('profil', null);
  var mesRencontres = stock.lire('rencontres', []);
  var participe = stock.lire('participe', []);

  // ---------- Outils ----------
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, texte) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (texte != null) n.textContent = texte;
    return n;
  }
  function aujourdhui() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function sansAccent(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function uniques(liste) {
    return liste.filter(function (v, i, a) { return v && a.indexOf(v) === i; })
      .sort(function (a, b) { return a.localeCompare(b, 'fr'); });
  }
  function remplir(select, valeurs) {
    var actuel = select.value;
    while (select.options.length > 1) select.remove(1);
    valeurs.forEach(function (v) { select.add(new Option(v, v)); });
    select.value = valeurs.indexOf(actuel) > -1 ? actuel : '';
  }
  function initiales(nom) {
    return nom.trim().split(/\s+/).slice(0, 2).map(function (m) { return m.charAt(0).toUpperCase(); }).join('');
  }

  function toutesRencontres() {
    var auj = aujourdhui();
    return RENCONTRES.map(function (r) { return Object.assign({ demo: true }, r); })
      .concat(mesRencontres)
      .filter(function (r) { return r.date >= auj; })
      .sort(function (a, b) { return a.date.localeCompare(b.date); });
  }
  function tousMembres() {
    var liste = MEMBRES.map(function (m) { return Object.assign({ demo: true }, m); });
    return monProfil ? [monProfil].concat(liste) : liste;
  }

  // ---------- Rencontres ----------
  function carteRencontre(r) {
    var c = el('article', 'card ev');
    var top = el('div', 'ev-top');
    var d = el('div', 'date');
    var p = r.date.split('-');
    d.append(el('b', '', MOIS[+p[1] - 1]), el('span', '', String(+p[2])));
    var t = el('div');
    t.append(el('h3', '', r.titre), el('p', 'meta', r.ville + ' · ' + r.lieu + ' · ' + p[0]));
    top.append(d, t);
    c.append(top);
    if (r.desc) c.append(el('p', 'desc', r.desc));

    var pied = el('div', 'ev-foot');
    var tags = el('div');
    tags.append(el('span', 'tag', r.theme));
    if (r.demo) tags.append(' ', el('span', 'tag demo', 'exemple'));
    if (r.moi) tags.append(' ', el('span', 'tag demo', 'ma rencontre'));
    var inscrit = participe.indexOf(r.id) > -1;
    var b = el('button', 'btn btn-sm' + (inscrit ? ' on' : ''), inscrit ? '✓ Je participe' : 'Je participe');
    b.type = 'button';
    b.setAttribute('aria-pressed', String(inscrit));
    b.addEventListener('click', function () {
      var i = participe.indexOf(r.id);
      if (i > -1) participe.splice(i, 1); else participe.push(r.id);
      stock.ecrire('participe', participe);
      afficherRencontres();
    });
    pied.append(tags, b);
    c.append(pied);
    return c;
  }

  function afficherRencontres() {
    var toutes = toutesRencontres();
    remplir($('#f-ville'), uniques(toutes.map(function (r) { return r.ville; })));
    remplir($('#f-theme'), uniques(toutes.map(function (r) { return r.theme; })));
    var ville = $('#f-ville').value, theme = $('#f-theme').value;
    var liste = toutes.filter(function (r) { return (!ville || r.ville === ville) && (!theme || r.theme === theme); });
    var zone = $('#liste-rencontres');
    zone.replaceChildren.apply(zone, liste.map(carteRencontre));
    $('#vide-rencontres').hidden = liste.length > 0;

    $('#stat-rencontres').textContent = toutes.length;
    $('#stat-villes').textContent = uniques(toutes.map(function (r) { return r.ville; })
      .concat(tousMembres().map(function (m) { return m.ville; }))).length;
  }

  // ---------- Membres ----------
  function carteMembre(m, i) {
    var c = el('article', 'card mb');
    var a = el('div', 'avatar', initiales(m.nom));
    a.style.background = COULEURS[i % COULEURS.length];
    a.setAttribute('aria-hidden', 'true');
    c.append(a, el('h3', '', m.nom), el('p', 'meta', m.ville));
    if (m.bio) c.append(el('p', 'bio', m.bio));
    if (m.cherche) {
      var ch = el('p', 'cherche');
      ch.append(el('b', '', 'Cherche : '), m.cherche);
      c.append(ch);
    }
    var tags = el('div', 'tags');
    tags.append(el('span', 'tag', m.origine), el('span', 'tag', m.domaine));
    if (m.demo) tags.append(el('span', 'tag demo', 'exemple'));
    if (m.moi) tags.append(el('span', 'tag demo', 'vous'));
    c.append(tags);
    return c;
  }

  function afficherMembres() {
    var tous = tousMembres();
    remplir($('#m-origine'), uniques(tous.map(function (m) { return m.origine; })));
    remplir($('#m-domaine'), uniques(tous.map(function (m) { return m.domaine; })));
    var q = sansAccent($('#m-q').value.trim()), o = $('#m-origine').value, d = $('#m-domaine').value;
    var liste = tous.filter(function (m) {
      var texte = sansAccent([m.nom, m.ville, m.origine, m.domaine, m.bio, m.cherche].join(' '));
      return (!q || texte.indexOf(q) > -1) && (!o || m.origine === o) && (!d || m.domaine === d);
    });
    var zone = $('#liste-membres');
    zone.replaceChildren.apply(zone, liste.map(carteMembre));
    $('#vide-membres').hidden = liste.length > 0;
    $('#stat-pays').textContent = uniques(tous.map(function (m) { return m.origine; })).length;

    $('#mon-profil').hidden = !monProfil;
    if (monProfil) $('#mon-nom').textContent = monProfil.nom;
  }

  // ---------- Formulaires ----------
  function brancher(form, enregistrer) {
    var err = form.querySelector('.err'), ok = form.querySelector('.ok');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ok.hidden = true;
      var d = {};
      new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
      var manque = Array.prototype.find.call(form.elements, function (c) { return c.required && !c.value.trim(); });
      var message = manque ? 'Merci de remplir tous les champs marqués d\'une étoile.' : enregistrer(d);
      if (message) {
        err.textContent = message; err.hidden = false;
        if (manque) manque.focus();
        return;
      }
      err.hidden = true; ok.hidden = false;
      form.reset();
    });
  }

  brancher($('#form-profil'), function (d) {
    monProfil = { id: 'moi', moi: true, nom: d.nom, ville: d.ville, origine: d.origine, domaine: d.domaine, bio: d.bio, cherche: d.cherche };
    stock.ecrire('profil', monProfil);
    afficherMembres(); afficherRencontres();
  });

  brancher($('#form-rencontre'), function (d) {
    if (d.date < aujourdhui()) return 'Choisissez une date à venir.';
    var r = { id: 'u' + Date.now(), moi: true, titre: d.titre, ville: d.ville, date: d.date, lieu: d.lieu, theme: d.theme, desc: d.desc };
    mesRencontres.push(r);
    participe.push(r.id);
    stock.ecrire('rencontres', mesRencontres);
    stock.ecrire('participe', participe);
    afficherRencontres();
  });

  $('#suppr-profil').addEventListener('click', function () {
    monProfil = null;
    stock.ecrire('profil', null);
    $('#form-profil .ok').hidden = true;
    afficherMembres(); afficherRencontres();
  });

  $('#reset').addEventListener('click', function () {
    if (!confirm('Effacer votre profil, vos rencontres et vos inscriptions sur cet appareil ?')) return;
    stock.vider();
    monProfil = null; mesRencontres = []; participe = [];
    afficherMembres(); afficherRencontres();
  });

  // ---------- Filtres, menu, démarrage ----------
  ['#f-ville', '#f-theme'].forEach(function (s) { $(s).addEventListener('change', afficherRencontres); });
  ['#m-origine', '#m-domaine'].forEach(function (s) { $(s).addEventListener('change', afficherMembres); });
  $('#m-q').addEventListener('input', afficherMembres);

  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    burger.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  $('#form-rencontre [name=date]').min = aujourdhui();
  PAYS.forEach(function (p) { $('#pays-liste').append(new Option(p)); });

  afficherMembres();
  afficherRencontres();
})();
