# Von der Quelle zur webbasierten Präsentation

## Über das Seminar

Universität Erfurt, Professur für Digital Humanities\
Seminar „Von der historischen Quelle zur digitalen Präsentation: Datengestützte Forschung, Analyse und Methodik“\
Masterseminar im Wintersemester 2025/26\
Leitung: Anna Neovesky und Nina Brolich

Das Seminar führte in zentrale Themen und Methoden der Digital History ein. Im Mittelpunkt stand der Weg einer historischen Quelle bis zu ihrer Veröffentlichung als digitale Edition, den die Studierenden an jeweils einem eigenen Brief selbst gegangen sind. Ausgangspunkt war die Korrespondenz des Nürnberger Rates mit Erfurter Bürgern und Institutionen, die in den Nürnberger Briefbüchern des 15. Jahrhunderts überliefert ist. Für die praktische Arbeit erwarben die Studierenden außerdem Grundkenntnisse in der Webentwicklung und in der Programmierung mit Python. Vorkenntnisse in den Digital Humanities waren nicht erforderlich.

### Themen der Sitzungen

Die Tabelle nennt die Themen in der Reihenfolge des Seminars und verweist auf die zugehörigen Kapitel dieser OER.

| Thema | Kapitel in dieser OER |
|---|---|
| Digital History: Einführung | [Digital Humanities und Digital History](../dh/digital-humanities-history.md) |
| Digital History: Themen und Theorie | [Digital Humanities und Digital History](../dh/digital-humanities-history.md), [Digitale Quellenkritik](../dh/digitale-quellenkritik.md) |
| Das Praxisprojekt: Nürnberger Briefbücher und historische Daten | [Digitale Editionen](../praxis/digitale-editionen.md) |
| Grundlagen der Webentwicklung: HTML und CSS | [Grundlagen Webentwicklung](../theorie/webentwicklung.md) |
| Grundlagen der Programmierung mit Python | [Grundlagen Python](../theorie/python.md) |
| Datenmodellierung und Datenbanken | [Modellierung](../theorie/modellierung.md), [Datenbanken](../theorie/datenbanken.md) |
| XML und TEI | [XML](../theorie/xml.md) |
| Vom Scan zur Normalisierung | [Digitale Editionen](../praxis/digitale-editionen.md), [Grundlagen der Computerlinguistik](../praxis/computerlinguistische-grundlagen.md) |
| Named Entity Recognition | [NLP-Methoden in der Digital History](../praxis/nlp-methoden-in-der-digital-history.md) |
| Vom Text zu TEI | [XML](../theorie/xml.md) |
| Von XML zu HTML mit XSLT | [XML](../theorie/xml.md) |

## Datengrundlage

Datengrundlage bilden Erfurt betreffende Briefe der Bände 6 bis 14 der Nürnberger Briefbücher, die als Scan und automatisiert transkribiert zur Verfügung stehen. Jede\*r Studierende übernahm die Verantwortung für einen Brief. Die folgenden Abschnitte beschreiben die Arbeitsschritte vom Scan bis zur fertigen Webseite.

## Scan und Transkription
Zu Beginn des Praxisteils wird den Studierenden der Scan eines Briefes bereitgestellt. Anhand verschiedener OCR-Tools (frei zugängliche Online-Tools, Kraken) testen die Studierenden die Möglichkeiten automatisierter Transkription und identifizieren Herausforderungen, die mittelalterliche Handschriften mit sich bringen:
- verschiedene Schriften und Schreibstile (NBB: 10 Schreiber in den ersten 5 Briefbüchern)
- materialbedingte Schwierigkeiten: Beschädigungen, Verfärbungen etc.
- verkettete Buchstaben und Abkürzungen
- fehlende Standardisierung
- dekorative Elemente / Illustrationen
- Durchstreichungen


## Normalisierung
Den Studierenden wird eine automatisiert erstellte Transkription ihres Briefes zur Verfügung gestellt (s. {cite:t}`mayrDataefficientHandwrittenText2025`).
Sie überprüfen manuell die Transkription anhand der Scans und normalisieren im Anschluss den transkribierten Text, z. B. durch Ersetzen des Schaft-S. 

```python
import re

text = "hern Nyclaſen hopgarten Probſten des Stiffts cʒu ſant Auguſtin cʒu Erfforden"

normalized_text = re.sub("ſ", "s", text)

print(normalized_text)
``` 

Sie orientieren sich bei der Normalisierung an den Transkriptionsrichtlinien der digitalen Edition der Nürnberger Briefbücher (Band 2 bis 5). Bilder und Transkriptionen dieser Bände sind als [Datensatz](https://zenodo.org/records/13881575) veröffentlicht.

## Named Entity Recognition

Um das Konzept kennenzulernen, üben die Studierenden zunächst mit Wikipedia-Artikeln, für die aufgrund ihrer Verwendung von Standardsprache viele NER-Technologien gut funktionieren.
Die Studierenden versuchen zunächst, [Named Entity Recognition](../praxis/nlp-methoden-in-der-digital-history.md) mithilfe von ChatGPT o. Ä. durchzuführen. Darüber hinaus testen sie die NER-Funktionalität von `spaCy`.

```python
import spacy

nlp = spacy.load('de_core_news_sm')

text = "Erfurt ist seit 1991 ... Evangelischen Kirche in Mitteldeutschland."

doc = nlp(text)
for ent in doc.ents:
    print(ent.text, ent.start_char, ent.end_char, ent.label_)
```

Im Anschluss versuchen sie, NER für die historischen Briefe durchzuführen, und reflektieren mögliche Hürden. 

Es werden Möglichkeiten aufgezeigt, die Performance zu verbessern: 
- weitere Normalisierung des Textes
- spezialisierte Modelle, insbesondere `xlm-roberta`
- Finetuning des `spaCy`-Modells mit Trainingsdaten

## Text zu TEI
In einem nächsten Schritt geht es darum, die identifizierten Entitäten und diplomatischen und normalisierten Fassungen der Briefe in einem einheitlichen [TEI](../theorie/xml.md)-Format zu modellieren.
Die Studierenden stellen fest, welche Besonderheiten das Briefformat bei der Datenmodellierung mit sich bringt:
- Spezifika von Briefen:
    - Absender
    - Empfänger
    - erwähnte Orte/Personen/Organisationen (als Metadaten/im Text?)
- Einbindung des Facsimile (=Scan)
- Anrede/Grußformel
- zwei Textversionen: diplomatisch + normalisiert
- Wie gehen wir damit um, wenn ein Brief mehrere Seiten hat? (d.h. auch mehrere Facsimiles)

In Gruppenarbeit erarbeiten sie ein TEI-Template, das sich für Briefe des Nürnberger Rates eignet. 

## TEI zu HTML (mittels XSLT)
Zum Abschluss transformieren die Studierenden ihre Brief-XML-Dateien mittels [XSLT](../theorie/xml.md) in ein HTML-Format. 
Dazu lernen sie zunächst grundlegende Konzepte von XSLT kennen und üben anhand einfacher XML-Beispiele. 
Abschließend erstellen sie, aufbauend auf einem simplen XSL-Stylesheet für die Briefbücher-XMLs, individuelle Stylesheets und schaffen so eine digitale Präsentation ihres Briefes im HTML-Format.


## Ergebnisse
Die Editionen, die von den Studierenden erarbeitet wurden, finden sich in den nachfolgenden Kapiteln:

- [Brief 2: Ladung vor ein geistliches Gericht](letter-2.md)
- [Brief 3: Ein Kaufmann unter falschem Namen](letter-3.md)
- [Brief 5: Gefälschtes Gold aus Erfurt](letter-5.md)
- [Brief 6: Klage vor einem heimlichen Gericht](letter-6.md)
- [Brief 10: Ein Rechtsstreit zwischen Josep Gans und Seligmann](letter-10.md)
- [Brief 15: Geliehenes Silber](letter-15.md)
- [Brief 16: Ladungen vor das Nürnberger Landgericht](letter-16.md)