# Geographische Daten und Karten

Mit dem *Spatial Turn* hat sich in den Geisteswissenschaften ein Perspektivwechsel vollzogen, im Rahmen dessen Aspekte des Raums stärker in den Fokus gerückt wurden {cite:p}`Doring2008`, sodass mittlerweile auch von den *Spatial Humanities* die Rede ist {cite:p}`Bodenhamer2010,jannidisDigitalHumanitiesEinfuhrung2017`.

Dieses Kapitel widmet sich geographischen Daten und der digital gestützten Forschung mit und zu Karten. Es thematisiert, wie raumbezogene Informationen erhoben, strukturiert, analysiert und visualisiert werden können. Schwerpunkte liegen auf:
- Digitale Karten als Forschungsgegenstand und Werkzeug, insbesondere historische Karten, deren Digitalisierung, Georeferenzierung und Analyse
- Karten als Text-Bild-Objekte
- Techniken zur Verarbeitung und Visualisierung von Ortsinformationen, etwa durch Geoinformationssysteme {term}`GIS`, Mapping-Tools und webbasierte Anwendungen ([Leaflet.js](https://leafletjs.com))
- Verfahren zur (semantischen) Annotation von Ortsbezügen
- Theoretische und kritische Perspektiven auf Raumdarstellungen, einschließlich Fragen nach der Aussagekraft, Verzerrung und historischen Bedingtheit von Karten, Konzepten der kritischen Kartografie, zeitgeschichtliche Aspekte von Benennungen und sensible Metadaten

## Karten als historische Quellen

Karten sind keine neutralen Abbilder eines Raums. Jede Karte beruht auf Entscheidungen darüber, welcher Ausschnitt gezeigt, welche Projektion gewählt und welche Objekte aufgenommen, vereinfacht oder weggelassen werden. Mark Monmonier hat gezeigt, dass solche Generalisierungen und Verzerrungen unvermeidlich sind und sich zugleich gezielt einsetzen lassen {cite:p}`Monmonier1996`. John Brian Harley schlug vor, Karten wie Texte zu lesen und die Machtverhältnisse offenzulegen, die in sie eingeschrieben sind {cite:p}`Harley1989`. Karten sind demnach auch danach zu befragen, was sie auslassen, wer sie in Auftrag gab und welchem Zweck sie dienten. Das gilt ebenso für heutige Kartendienste, deren Darstellung von Datenquellen, Geschäftsmodellen und politischen Vorgaben abhängt.

Karten verbinden zudem bildliche und sprachliche Elemente. Ortsnamen, Legenden und Randbemerkungen tragen zur Bedeutung einer Karte bei. Øyvind Eide hat untersucht, wie sich räumliche Informationen beim Übergang zwischen Text und Karte verändern {cite:p}`Eide2021`. Für die digitale Arbeit ist dieser Befund wichtig, weil bei der Überführung einer Karte in Daten stets entschieden werden muss, welche ihrer Ebenen erfasst werden. Digitale Verfahren können die formale Analyse und Beschreibung einer Karte unterstützen, ersetzen aber nicht ihre Einordnung in den historischen Kontext {cite:p}`Oswalt2019`.

## Geodaten und Georeferenzierung

Unter Geodaten versteht man Informationen, die sich einem Ort auf der Erdoberfläche zuordnen lassen, meist über Koordinaten. Grundsätzlich lassen sich zwei Formen unterscheiden. **Rasterdaten** bestehen aus Bildpunkten. Ein Scan einer historischen Karte ist ein solches Rasterbild und enthält keine Information darüber, welche Pixel einen Fluss oder eine Stadt darstellen. **Vektordaten** beschreiben Objekte als Punkte, Linien und Flächen, denen Attribute wie Name oder Zeitraum zugeordnet werden können. Für den Austausch im Web ist dafür das Format [GeoJSON](https://geojson.org) verbreitet (vgl. [Formate](formate.md)). In digitalen Karten liegen die einzelnen Informationsschichten (*Layer*), etwa Gewässer, Verkehrswege oder Grenzen, technisch getrennt vor und lassen sich einzeln ein- und ausblenden oder mit weiteren Daten kombinieren.

Bei der Georeferenzierung wird eine digitalisierte Karte mit einem Koordinatensystem verknüpft {cite:p}`Hill2006`. Dazu werden Passpunkte auf der historischen Karte den entsprechenden Koordinaten einer heutigen Karte zugeordnet, sodass das Kartenbild entzerrt und mit anderen Geodaten überlagert werden kann. Eine Anleitung für das Geoinformationssystem QGIS bietet der *Programming Historian* {cite:p}`Clifford2013`. Bei historischen Karten bleibt das Ergebnis eine Annäherung. Die Abweichungen können aber selbst aufschlussreich sein, etwa für Fragen nach der Genauigkeit einer Karte oder nach ihren Vorlagen.

## Gazetteers und Benennungen

Ein Gazetteer ist ein Ortsverzeichnis, das Ortsnamen mit Koordinaten, Namensvarianten und gegebenenfalls Zeiträumen verbindet {cite:p}`Hill2006`. Gazetteers und Normdaten wie der [World Historical Gazetteer](https://whgazetteer.org), [GeoNames](https://www.geonames.org), die {term}`GND` oder Wikidata ermöglichen es, Ortsangaben aus Quellen eindeutig zu identifizieren und mit anderen Datenbeständen zu verknüpfen. Werden Ortsnamen zuvor automatisch in Texten erkannt, etwa mit [Named Entity Recognition](nlp-methoden-in-der-digital-history.md), spricht man von Geoparsing.

Ortsnamen sind dabei nicht neutral. Wer einen Ort benennt, beansprucht Deutungshoheit über den Raum, wie sich besonders deutlich an kolonialen Benennungen zeigt. So trug Kinshasa in der Kolonialzeit den Namen Léopoldville. Gazetteers bilden solche Namensvarianten teils mit Zeiträumen ab, bevorzugen aber zugleich bestimmte Sprachen. In Katalogen und Sammlungsdatenbanken wurden koloniale und andere diskriminierende Bezeichnungen bei der Digitalisierung oft ungeprüft übernommen. Orientierung für einen reflektierten Umgang damit bietet das Handbuch zur Erstellung diskriminierungsfreier Metadaten von Moritz Mähr und Noëlle Schnegg {cite:p}`Mahr2025`.

## Analyse und Visualisierung

Für räumliche Analysen werden Geoinformationssysteme (GIS) wie [QGIS](https://www.qgis.org) eingesetzt, in der Geschichtswissenschaft spricht man auch von *Historical GIS* {cite:p}`Gregory2007`. Sie ermöglichen es etwa, Kartenebenen zu überlagern, Entfernungen und Erreichbarkeit zu berechnen oder räumliche Veränderungen über die Zeit zu untersuchen. Für die Analyse großer Kartenbestände kommen zunehmend Verfahren der *Computer Vision* hinzu. Die Python-Bibliothek [MapReader](https://mapreader.readthedocs.io/en/latest) klassifiziert etwa Ausschnitte von Kartenbildern danach, ob sie Bebauung oder Eisenbahnlinien zeigen {cite:p}`Wood2024`.

Webbasierte Karten dienen häufig der Vermittlung von Ergebnissen. Mit dem [DARIAH-Geobrowser](https://geobrowser.de.dariah.eu) lassen sich Orte und Zeitangaben ohne Programmierung visualisieren, mit der JavaScript-Bibliothek [Leaflet](https://leafletjs.com) eigene interaktive Karten erstellen (vgl. [Webentwicklung](../theorie/webentwicklung.md)). Eine Übersicht über weitere Werkzeuge bietet die DigiTRiP-Redaktion {cite:p}`DigiTRiP-Redaktion2023`. Über die Darstellung von Punkten hinaus geht das Konzept des *Deep Mapping*, das Orte mit Texten, Bildern und Erinnerungen verbindet und den Raum als Erfahrungsraum erschließt {cite:p}`Bodenhamer2015`. Beispiele für Projekte sind die [Digitale Kartenwerkstatt Altes Reich (DigiKAR)](https://digikar.eu) und [Jüdisches Hamburg erzählen](https://juedisches-hamburg-erzaehlen.de/map).

Bei der Arbeit mit Geodaten ist zu bedenken, dass Koordinaten eine Genauigkeit suggerieren, die historische Quellen oft nicht hergeben. Wie unsichere oder umstrittene Ortsangaben behandelt wurden, sollte deshalb ebenso dokumentiert werden wie die Herkunft der verwendeten Daten.

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
