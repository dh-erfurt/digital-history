# Open Educational Resource „Digital History“

Website: [https://dh-erfurt.github.io/digital-history](https://dh-erfurt.github.io/digital-history/home.html)

Diese Open Educational Resource (OER) ist für die Lehrveranstaltungen der Professur für Digital Humanities (Hybride Bildungs- und Kommunikationsräume) an der Universität Erfurt entstanden. Sie gibt einen Überblick über Theorien, Methoden und Anwendungen der Digital Humanities mit Schwerpunkt auf der Digital History. Die OER wird laufend erweitert, einige Kapitel sind noch im Aufbau.

**Autorinnen:** [Nina Brolich](https://github.com/nina-bro), [Anna Neovesky](https://github.com/annaneo)

## Inhalt

- **Einführung:** Digital Humanities und Digital History, digitale Quellenkritik
- **Technologische Grundlagen:** Modellierung, Datenbanken, Informationssuche, XML und TEI, Webentwicklung, Python, Research Software Engineering
- **Methoden und Anwendungen:** digitale Editionen, Forschungsdaten, Datenextraktion, Natural Language Processing, Künstliche Intelligenz, Netzwerkanalyse, geographische Daten
- **Projekte:** Ergebnisse aus Seminaren, bisher die studentischen Briefeditionen aus den Nürnberger Briefbüchern (Wintersemester 2025/26) und das Projekt zur Sentiment- und Emotionsanalyse der Tagebücher von Martha Glass (Wintersemester 2026/27, im Aufbau)

## Zitierhinweis

Nina Brolich, Anna Neovesky, Digital History. Open Educational Resource, 2026, https://github.com/dh-erfurt/digital-history.

## Lizenz

Die Texte und eigenen Abbildungen dieser OER stehen unter der Lizenz [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt), sofern nicht anders angegeben. Abbildungen Dritter sind in der jeweiligen Bildunterschrift mit ihrer eigenen Lizenz gekennzeichnet.

Der Programmcode (Konfiguration, CSS, Codebeispiele) steht unter der [GNU General Public License v3.0](LICENSE). Teile basieren auf einem [Template von Yen-Chia Hsu](https://github.com/yenchiah/jupyter-book-template), das unter der [MIT-Lizenz](LICENSES/MIT-YenChiaHsu.txt) steht (Copyright (c) 2023 Yen-Chia Hsu). Diese Bestandteile bleiben unter ihrer ursprünglichen Lizenz.

## Einsatz von KI

Die Texte dieser OER beruhen auf Lehrmaterialien, die wir selbst für unsere Lehrveranstaltungen erarbeitet haben. Teile dieser Texte wurden in früheren Fassungen mit ChatGPT (OpenAI) sprachlich überarbeitet. Seit Dezember 2026 werden die Kapitel mit Claude Code (Claude Opus 5.5, Anthropic) auf Grundlage dieser Lehrmaterialien aktualisiert und ergänzt. Claude Code wurde außerdem für die Prüfung von Links und Literaturangaben sowie für Anpassungen an der technischen Umsetzung des Jupyter Books verwendet. Alle KI-gestützten Inhalte wurden von uns geprüft und überarbeitet.

## Lokal bauen und veröffentlichen

Die OER ist ein [Jupyter Book](https://jupyter-book.readthedocs.io/v1/) in Version 1. Version 2 ist ein anderes System und mit dieser Konfiguration nicht kompatibel, deshalb ist die Version in `requirements.txt` festgelegt.

Einmalig die Umgebung einrichten:

```bash
python -m venv jupyterbook-env
source jupyterbook-env/bin/activate
pip install -r requirements.txt ghp-import
```

Buch bauen (das Ergebnis liegt in `_build/html`):

```bash
jupyter-book build .
```

Die Website wird über den Branch `gh-pages` ausgeliefert. **Wichtig:** Die studentischen Editionen in `editionen/` sind nicht Teil des Jupyter-Book-Builds. Sie müssen vor dem Veröffentlichen in den Build kopiert werden, sonst fehlen sie anschließend auf der Website.

```bash
cp -r editionen _build/html/
ghp-import -n -p -f _build/html
```

Die Datei `references.bib` wird täglich automatisch aus der Zotero-Gruppenbibliothek aktualisiert (siehe `.github/workflows/zotero-export.yml`). Neue Literatur deshalb in Zotero eintragen und nicht direkt in der `.bib`-Datei.

Die Zitierschlüssel in den Kapiteln (z. B. `` {cite:p}`chenEntityrelationshipModelUnified1976` ``) müssen mit den Schlüsseln übereinstimmen, die Zotero exportiert. Ändert sich das Schlüsselformat in Zotero, schlägt die Zuordnung fehl. Der Build meldet das dann als Warnung `could not find bibtex key`.

## Hilfreiche Ressourcen und Inspiration

Für die Erstellung dieser OER waren folgende Ressourcen besonders hilfreich:

- **Tutorial von Yen-Chia Hsu:** [Jupyter-Book-Template Tutorial](https://yenchiah.me/jupyter-book-template/docs/home.html)
- **Offizielles Jupyter-Book-Tutorial:** [Your First Book](https://jupyter-book.readthedocs.io/v1/start/your-first-book.html)

Als Inspiration dienten außerdem die folgenden Jupyter Books:

- [**Melanie Althage, Martin Dröge, Torsten Hiltmann, Philipp Schneider**: *Python für Historiker:innen. Ein anwendungsorientierter und interaktiver Einstieg*, 20.07.2022](https://digital-history-berlin.github.io/Python-fuer-Historiker-innen/home.html)
- [**William Mattingly**: *Introduction to Named Entity Recognition*, 2021](https://ner.pythonhumanities.com/intro.html)
