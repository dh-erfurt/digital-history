# Konzepte und Formate
 
Dieses Kapitel soll in relevante Datenformate im Kontext *Data Scraping* und {term}`APIs <API>` einführen. Im Zentrum stehen dabei:
- Designprinzipien für Schnittstellen, vor allem das Representational State Transfer ({term}`REST`), ein Paradigma für die Softwarearchitektur von verteilten Systemen, das als REST APIs oder RESTful-API ein wichtiges Prinzip für die Bereitstellung von Forschungsdaten ist.
- Konzepte, mit denen strukturierte Daten angereichert werden, um die Bedeutung der Information anzureichern und für Maschinen leichter auswertbar zu machen (Semantic Web). Hierbei insbesondere {term}`RDF` (Resource Description Framework) zur Formulierung logischer Aussagen über Ressourcen, schema.org, ein Vokabular zur semantischen Auszeichnung von Inhalten auf Webseiten, das von den großen Suchmaschinen (Google, Microsoft, Yahoo, Yandex) entwickelt wird sowie weitere domänen- und fachspezifische Vokabulare.

## REST

Viele Web-APIs folgen dem Architekturstil *Representational State Transfer* (REST), den Roy Fielding in seiner Dissertation beschrieben hat {cite:p}`Fielding2000`. Ressourcen, etwa ein Datensatz zu einer Person oder einem Ort, werden darin über eindeutige {term}`URLs <URL>` angesprochen und mit den Methoden des {term}`HTTP`-Protokolls abgerufen oder verändert. Jede Anfrage enthält alle Informationen, die der Server zu ihrer Beantwortung benötigt, der Server speichert also keinen Zustand zwischen zwei Anfragen (vgl. [APIs](apis.md)).

Was das praktisch bedeutet, lässt sich an der [lobid-gnd-API](https://lobid.org/gnd/api) zeigen, die Einträge der Gemeinsamen Normdatei bereitstellt. Jeder Eintrag hat eine eigene URL, die sich wie eine Webseite im Browser aufrufen lässt. Der Datensatz zur Stadt Gotha ist unter folgender Adresse als {term}`JSON` abrufbar:

```text
https://lobid.org/gnd/4021652-4.json
```

Eine Suche wird ebenfalls über eine URL formuliert, deren Parameter nach dem Fragezeichen den Suchbegriff, eine Einschränkung auf Orte und das gewünschte Format angeben:

```text
https://lobid.org/gnd/search?q=Gotha&filter=type:PlaceOrGeographicName&format=json
```

Ob ein Mensch die Adresse im Browser aufruft oder ein Skript sie abfragt, macht für den Server keinen Unterschied. Diese Einfachheit ist ein Grund dafür, dass sich REST-APIs für die Bereitstellung von Forschungsdaten durchgesetzt haben.

## Datenformate

Die Antwort der API auf die erste Anfrage enthält unter anderem die folgenden Angaben, hier gekürzt wiedergegeben. Das Format ist die *JavaScript Object Notation* ([JSON](https://www.json.org/json-de.html)), die Daten als Paare von Schlüsseln und Werten darstellt. Werte können einfache Zeichenketten sein, aber auch Listen (in eckigen Klammern) oder weitere verschachtelte Objekte (in geschweiften Klammern):

```json
{
  "id": "https://d-nb.info/gnd/4021652-4",
  "preferredName": "Gotha",
  "variantName": ["Residenzstadt Gotha", "Stadt Gotha", "Gota"],
  "geographicAreaCode": [
    {"label": "Thüringen"}
  ]
}
```

Dieselben Angaben lassen sich auch in anderen Formaten ausdrücken. In [XML](../theorie/xml.md), das vor allem in Bibliotheken, Archiven und digitalen Editionen verbreitet ist und etwa für Metadatenstandards wie Dublin Core oder LIDO verwendet wird, werden sie durch Elemente ausgezeichnet:

```xml
<place id="https://d-nb.info/gnd/4021652-4">
  <preferredName>Gotha</preferredName>
  <variantName>Residenzstadt Gotha</variantName>
  <variantName>Stadt Gotha</variantName>
  <variantName>Gota</variantName>
  <region>Thüringen</region>
</place>
```

Tabellarische Daten werden häufig als {term}`CSV` (*Comma-Separated Values*) bereitgestellt. Jede Zeile entspricht einem Datensatz, die Werte sind durch Kommas getrennt. CSV-Dateien lassen sich mit Tabellenkalkulationsprogrammen öffnen, können aber keine verschachtelten Strukturen abbilden. Mehrere Namensvarianten müssen deshalb etwa mit einem weiteren Trennzeichen in einer Zelle zusammengefasst werden:

```text
id,preferredName,variantName,region
https://d-nb.info/gnd/4021652-4,Gotha,Residenzstadt Gotha|Stadt Gotha|Gota,Thüringen
```

Welches Format geeignet ist, hängt von der Struktur der Daten und ihrer weiteren Verwendung ab. JSON ist für den Datenaustausch im Web und die Verarbeitung mit Programmiersprachen wie [Python](../theorie/python.md) besonders verbreitet, {term}`XML` erlaubt eine genaue Validierung gegen ein Schema und CSV eignet sich für einfache, flache Tabellen.

## Semantic Web und Linked Data

Das Konzept des *Semantic Web* zielt darauf, Informationen im Web so zu beschreiben, dass nicht nur Menschen, sondern auch Maschinen ihre Bedeutung auswerten können {cite:p}`Berners-Lee2001`. Grundlage dafür ist das *Resource Description Framework* ([RDF](https://www.w3.org/RDF/)). Es formuliert Aussagen als Tripel aus Subjekt, Prädikat und Objekt. Subjekte, Prädikate und häufig auch Objekte werden dabei durch {term}`URIs <URI>` bezeichnet, sodass sich Aussagen aus unterschiedlichen Datenbeständen miteinander verknüpfen lassen. Die folgenden zwei Tripel besagen, dass der {term}`GND`-Eintrag zu Gotha den Namen „Gotha“ trägt und denselben Ort bezeichnet wie ein bestimmter Eintrag in Wikidata:

```text
<https://d-nb.info/gnd/4021652-4>  <https://schema.org/name>    "Gotha" .
<https://d-nb.info/gnd/4021652-4>  <https://schema.org/sameAs>  <http://www.wikidata.org/entity/Q6986> .
```

Über die zweite Aussage lassen sich Informationen aus beiden Datenbeständen zusammenführen, etwa die Namensvarianten der GND mit den Einwohnerzahlen aus Wikidata. Werden Daten nach diesen Prinzipien offen veröffentlicht, spricht man von *Linked Open Data* {cite:p}`Heath2011`. Abgefragt werden solche Daten mit der Abfragesprache [SPARQL](https://www.w3.org/TR/sparql11-query/).

Damit Aussagen einheitlich verstanden werden, greifen sie auf gemeinsame Vokabulare zurück. Neben [schema.org](https://schema.org) für die Auszeichnung von Webseiten werden im Kulturerbebereich fachspezifische Vokabulare und Ontologien verwendet, etwa [Dublin Core](https://dublincore.org) für einfache bibliographische Angaben oder das [CIDOC Conceptual Reference Model](https://cidoc-crm.org) zur Beschreibung von Objekten, Ereignissen und Akteuren. Normdaten wie die GND stehen ebenfalls als Linked Open Data zur Verfügung und dienen als Bezugspunkte, über die sich Personen, Orte und Körperschaften in verschiedenen Beständen eindeutig identifizieren lassen.

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
