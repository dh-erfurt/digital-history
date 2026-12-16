# Datenextraktion und Data Scraping
 
In den Digital Humanities sind viele relevante Quellen wie historische Zeitungen, Archive oder soziale Medien nur als unstrukturierter Text im Web verfügbar. Scraping-Techniken ermöglichen es, diese Inhalte automatisiert zu erfassen und in strukturierte Forschungsdaten zu überführen, z. B. in Form durchsuchbarer Textkorpora. Datenextraktion bzw. *Data Scraping* bildet somit häufig den ersten Schritt in {term}`DH`-Arbeitsprozessen und ermöglicht u. a. anschließende Bild- oder Textanalysen oder auch Visualisierungen.

Dieses Kapitel wird grundlegende Vorgehensweisen und Technologien vorstellen und dabei einen Fokus auf Programmierschnittstellen ({term}`APIs <API>`) und die Herausforderungen und Möglichkeiten bei der Formatierung und Strukturierung extrahierter Daten legen.

## Wege zu den Daten

Je nachdem, wie eine Quelle im Web bereitgestellt wird, kommen unterschiedliche Wege der Datenerhebung in Frage. Manche Einrichtungen bieten ihre Bestände als Datensätze zum Download an, etwa als {term}`CSV`- oder {term}`XML`-Dateien. Andere stellen eine Programmierschnittstelle bereit, über die sich gezielt einzelne Datensätze oder Teilbestände abfragen lassen (vgl. [APIs](apis.md)). Erst wenn beides fehlt, ist *Web Scraping* nötig, also das automatisierte Auslesen von Inhalten aus Webseiten. Downloads und Schnittstellen sind dem Scraping in der Regel vorzuziehen, weil sie Daten in einer dokumentierten Struktur liefern und von der anbietenden Einrichtung für die Nachnutzung vorgesehen sind.

## Web Scraping

Beim Web Scraping wird der {term}`HTML`-Quelltext einer Webseite abgerufen und anhand seiner Struktur ausgewertet (vgl. [Webentwicklung](../theorie/webentwicklung.md)). Gesuchte Inhalte wie Titel, Datumsangaben oder Fließtext lassen sich über ihre HTML-Elemente, Klassen oder Attribute ansteuern und in ein strukturiertes Format überführen. In [Python](../theorie/python.md) werden dafür häufig die Bibliotheken [Requests](https://requests.readthedocs.io) zum Abrufen der Seiten und [Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/) zum Auslesen des HTML verwendet {cite:p}`Mitchell2018`. Ein Scraper folgt dabei oft Links von einer Übersichtsseite zu den einzelnen Detailseiten und erfasst so einen ganzen Bestand.

Scraping ist fehleranfällig, weil es von der Gestaltung einer Webseite abhängt, die nicht für die maschinelle Auswertung gedacht ist. Ändert sich das Layout, funktioniert der Scraper unter Umständen nicht mehr. Inhalte, die erst im Browser per JavaScript nachgeladen werden, erscheinen zudem nicht im abgerufenen Quelltext. Für die Quellenkritik ist außerdem festzuhalten, wann und in welchem Zustand eine Seite erfasst wurde, da Webinhalte sich verändern oder verschwinden können.

## Rechtliche und ethische Fragen

Ob und in welchem Umfang Inhalte automatisiert erfasst werden dürfen, hängt vom Urheberrecht, von den Nutzungsbedingungen der jeweiligen Website und vom Datenschutz ab. Für die nicht kommerzielle wissenschaftliche Forschung erlaubt [§ 60d UrhG](https://www.gesetze-im-internet.de/urhg/__60d.html) das Text und Data Mining an rechtmäßig zugänglichen Werken. Websites können in der Datei `robots.txt` angeben, welche Bereiche von automatisierten Programmen nicht abgerufen werden sollen ([RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)). Diese Angaben sollten beachtet werden, ebenso wie eine angemessene Pause zwischen den Anfragen, um die Server der anbietenden Einrichtung nicht zu überlasten. Besondere Sorgfalt erfordern personenbezogene Daten, etwa beim Erfassen von Beiträgen aus sozialen Medien, da hier zusätzlich die Datenschutz-Grundverordnung zu berücksichtigen ist.

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
