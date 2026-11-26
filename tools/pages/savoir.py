"""Pages de savoir (FR / EN / IT) : glossaire de l'éducation animale, langage corporel du chien et du chat.

Usage : python3 tools/pages/savoir.py
Le contenu est dans savoir_contenu_fr.py, savoir_contenu_en.py et savoir_contenu_it.py (même structure).
Les liens vers des pages absentes d'une langue sont retirés automatiquement (le texte reste).
"""
import html
import importlib
import json
import pathlib
import re
import sys
import unicodedata

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import creer_page  # noqa: E402

SITE = "https://educanimaux.fr/"
L = {
    "fr": dict(accueil="Accueil", chien=("chien.html", "Chien"), chat=("chat.html", "Chat"), methodes=("methodes.html", "Méthodes"),
               gloss_titre="Glossaire de l'éducation animale",
               gloss_desc="Renforcement positif, désensibilisation, signaux d'apaisement, socialisation : les mots de l'éducation bienveillante expliqués simplement.",
               gloss_lead="Les mots que vous croiserez sur Éduc'Animaux et chez les éducateurs, expliqués simplement, avec un lien vers le guide qui en parle.",
               plus="En savoir plus", meta="📖 Guide · Lecture 10 min", bref="En bref", sommaire="Sommaire", resume="Résumé : les signaux à connaître",
               cols=("Ce que vous voyez", "Ce que cela peut vouloir dire", "Que faire"), faq="Questions fréquentes", sources="Sources",
               aller="Pour aller plus loin", sante="<strong>Santé :</strong> un changement soudain de comportement (agressivité, cachettes, malpropreté, perte d'appétit) peut avoir une cause médicale, notamment la douleur. Consultez votre vétérinaire avant tout travail d'éducation.",
               menu="📚 Glossaire", gloss_note="Une définition manque ? Écrivez-nous depuis la page <a href=\"apropos.html#contact\">À propos</a>."),
    "en": dict(accueil="Home", chien=("chien.html", "Dog"), chat=("chat.html", "Cat"), methodes=("methodes.html", "Methods"),
               gloss_titre="Glossary of animal training",
               gloss_desc="Positive reinforcement, desensitisation, calming signals, socialisation: the words of kind, reward-based training explained simply.",
               gloss_lead="The words you will come across on Éduc'Animaux and with trainers, explained simply, with a link to the guide that covers them.",
               plus="Learn more", meta="📖 Guide · 10 min read", bref="In short", sommaire="Contents", resume="Summary: the signals to know",
               cols=("What you see", "What it may mean", "What to do"), faq="Frequently asked questions", sources="Sources",
               aller="Further reading", sante="<strong>Health:</strong> a sudden change in behaviour (aggression, hiding, house-soiling, loss of appetite) can have a medical cause, especially pain. See your vet before starting any training.",
               menu="📚 Glossary", gloss_note="A definition is missing? Write to us from the <a href=\"apropos.html#contact\">About</a> page."),
    "it": dict(accueil="Home", chien=("chien.html", "Cane"), chat=("chat.html", "Gatto"), methodes=("methodes.html", "Metodi"),
               gloss_titre="Glossario dell'educazione animale",
               gloss_desc="Rinforzo positivo, desensibilizzazione, segnali calmanti, socializzazione: le parole dell'educazione gentile spiegate in modo semplice.",
               gloss_lead="Le parole che troverai su Éduc'Animaux e dagli educatori, spiegate in modo semplice, con un link alla guida che ne parla.",
               plus="Scopri di più", meta="📖 Guida · Lettura 10 min", bref="In breve", sommaire="Indice", resume="Riepilogo: i segnali da conoscere",
               cols=("Cosa vedi", "Cosa può voler dire", "Cosa fare"), faq="Domande frequenti", sources="Fonti",
               aller="Per approfondire", sante="<strong>Salute:</strong> un cambiamento improvviso di comportamento (aggressività, nascondersi, sporcare in casa, perdita di appetito) può avere una causa medica, in particolare il dolore. Consulta il tuo veterinario prima di iniziare qualsiasi lavoro di educazione.",
               menu="📚 Glossario", gloss_note="Manca una definizione? Scrivici dalla pagina <a href=\"apropos.html#contact\">Chi siamo</a>."),
}
e = html.escape


def dossier(lang):
    return creer_page.dossier(lang)


def nettoyer_liens(s, lang):
    """Retire les liens internes vers des pages qui n'existent pas dans cette langue (garde le texte)."""
    def f(m):
        cible = m.group(1).split("#")[0]
        if cible.startswith(("http", "mailto:")) or not cible or (dossier(lang) / cible).exists() or cible in ("glossaire.html", "langage-corporel-chien.html", "langage-corporel-chat.html"):
            return m.group(0)
        return m.group(2)
    s = re.sub(r'<a href="([^"]+)">(.*?)</a>', f, s)
    return re.sub(r"(\s*·\s*)+$", "", re.sub(r"^(\s*·\s*)+", "", re.sub(r"(\s*·\s*){2,}", " · ", s)))


def cle_tri(t):
    return unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()


def fil(lang, parent, titre):
    t = L[lang]
    lien_parent = f' › <a href="{parent[0]}">{parent[1]}</a>' if (dossier(lang) / parent[0]).exists() else ""
    return f'<p class="breadcrumb"><a href="index.html">{t["accueil"]}</a>{lien_parent} › {titre}</p>'


def glossaire(lang, termes):
    t = L[lang]
    termes = sorted(termes, key=lambda x: cle_tri(x[1]))
    lettres = []
    for _, nom, _, _ in termes:
        l = cle_tri(nom)[0].upper()
        if l not in lettres:
            lettres.append(l)
    nav = " ".join(f'<a href="#lettre-{l}">{l}</a>' for l in lettres)
    items, vu = "", set()
    for slug, nom, definition, lien in termes:
        l = cle_tri(nom)[0].upper()
        if l not in vu:
            vu.add(l)
            items += ("        </dl>\n" if vu - {l} else "") + f'        <h2 class="gloss-lettre" id="lettre-{l}">{l}</h2>\n        <dl class="glossaire">\n'
        plus = f' <a href="{lien}">{t["plus"]} →</a>' if lien and (dossier(lang) / lien).exists() or lien in ("langage-corporel-chien.html", "langage-corporel-chat.html") else ""
        items += f'          <div class="gloss-terme"><dt id="{slug}">{nom}</dt><dd>{definition}{plus}</dd></div>\n'
    url = SITE + ("" if lang == "fr" else lang + "/") + "glossaire.html"
    donnees = {"@context": "https://schema.org", "@type": "DefinedTermSet", "@id": url + "#glossaire", "name": t["gloss_titre"], "url": url, "inLanguage": lang,
               "hasDefinedTerm": [{"@type": "DefinedTerm", "@id": f"{url}#{s}", "name": n, "url": f"{url}#{s}",
                                   "description": html.unescape(re.sub(r"<[^>]+>", "", d)), "inDefinedTermSet": url + "#glossaire"} for s, n, d, _ in termes]}
    corps = f"""    <section class="page-hero">
      <div class="container article">
        {fil(lang, t["methodes"], t["gloss_titre"])}
        <h1>📚 {t["gloss_titre"]}</h1>
        <p class="lead">{t["gloss_lead"]}</p>
        <p class="gloss-nav">{nav}</p>
{items}        </dl>
        <p class="small muted">{t["gloss_note"]}</p>
      </div>
    </section>
    <script type="application/ld+json">{json.dumps(donnees, ensure_ascii=False)}</script>"""
    creer_page.creer(lang, "glossaire", t["gloss_titre"], t["gloss_desc"], nettoyer_liens(corps, lang), menu=t["menu"])


def guide(lang, slug, c, parent):
    t = L[lang]
    sommaire = "".join(f'<li><a href="#{i}">{h}</a></li>' for i, h, _ in c["sections"])
    sommaire += f'<li><a href="#resume">{t["resume"]}</a></li><li><a href="#faq">{t["faq"]}</a></li>'
    sections = "".join(f'        <h2 id="{i}">{h}</h2>\n        {corps}\n' for i, h, corps in c["sections"])
    lignes = "".join(f"<tr><td>{a}</td><td>{b}</td><td>{d}</td></tr>" for a, b, d in c["tableau"])
    faq = "".join(f"        <h3>{q}</h3>\n        <p>{r}</p>\n" for q, r in c["faq"])
    sources = "".join(f"<li>{s}</li>" for s in c["sources"])
    corps = f"""    <section class="page-hero">
      <div class="container article">
        {fil(lang, parent, c["titre"].split(" :")[0].split(":")[0])}
        <h1>{c["titre"]}</h1>
        <p class="meta">{t["meta"]}</p>
        <div class="callout"><strong>{t["bref"]} :</strong> {c["bref"]}</div>
        <details class="toc-art" open><summary>{t["sommaire"]}</summary><ol>{sommaire}</ol></details>
{sections}        <h2 id="resume">{t["resume"]}</h2>
        <div class="table-wrap"><table><thead><tr><th>{t["cols"][0]}</th><th>{t["cols"][1]}</th><th>{t["cols"][2]}</th></tr></thead><tbody>{lignes}</tbody></table></div>
        <h2 id="faq">{t["faq"]}</h2>
{faq}        <div class="callout warn">{t["sante"]}</div>
        <p>{t["aller"]} : {c["liens"]}</p>
        <h2 id="sources">{t["sources"]}</h2>
        <ul class="sources small">{sources}</ul>
      </div>
    </section>"""
    if lang == "en":
        corps = corps.replace(f"<strong>{t['bref']} :</strong>", f"<strong>{t['bref']}:</strong>")
    if lang == "it":
        corps = corps.replace(f"<strong>{t['bref']} :</strong>", f"<strong>{t['bref']}:</strong>").replace(f"<p>{t['aller']} : ", f"<p>{t['aller']}: ")
    if lang == "en":
        corps = corps.replace(f"<p>{t['aller']} : ", f"<p>{t['aller']}: ")
    creer_page.creer(lang, slug, c["titre"], c["desc"], nettoyer_liens(corps, lang))


if __name__ == "__main__":
    for lang in ("fr", "en", "it"):
        try:
            m = importlib.import_module(f"savoir_contenu_{lang}")
        except ModuleNotFoundError:
            print(f"{lang} : contenu absent, ignoré")
            continue
        guide(lang, "langage-corporel-chien", m.CHIEN, L[lang]["chien"])
        guide(lang, "langage-corporel-chat", m.CHAT, L[lang]["chat"])
        glossaire(lang, m.GLOSSAIRE)
    creer_page.finir()
    print("savoir ok")
