# Digitale Quellenkritik

Hermeneutik ist die Methode des systematisierten und reflektierenden Lesens, Verstehens und Interpretierens von Texten. Sie wird in der Geschichtswissenschaft, aber auch in Literaturwissenschaft, Theologie, Philosophie und Rechtswissenschaft angewendet. Ein wichtiger Baustein ist dabei die Quellenkritik.

Die Digitalisierung und die Anwendung digitaler Methoden führen zu neuen Fragestellungen und Herangehensweisen. Zentrale Fragen sind dabei:
- Welche Anforderungen ergeben sich durch Digitalisierung und den Einsatz von digitalen Methoden an die „klassische“ historische Hermeneutik?
- Wie lässt sich Quellenkritik in digitalen Umgebungen, etwa bei digitalen Editionen, Datenbanken oder „born digital“-Quellen, methodisch angemessen durchführen?
- An welchen Stellen im Forschungsprozess und im wissenschaftlichen Arbeiten verändert der Einsatz digitaler Werkzeuge das Verständnis, die Interpretation und das Arbeiten mit historischen Quellen?
- Inwiefern beeinflussen algorithmische Verfahren, Datenmodellierung oder Visualisierungen die Interpretation?
- Welche Rollen spielen digitale Kompetenzen?

## Hermeneutik und digitale Hermeneutik

Die Hermeneutik als Lehre vom Verstehen und Auslegen von Texten und anderen Zeugnissen prägt die Geschichtswissenschaft seit dem 19. Jahrhundert. Wilhelm Dilthey verstand das Verstehen als Zugang zu historischer Erfahrung {cite:p}`Dilthey1900`. Grundlegend ist dabei die Figur des hermeneutischen Zirkels, in dem sich das Verständnis des Einzelnen und des Ganzen ebenso wechselseitig bedingen wie das Vorverständnis der Forschenden und die Quelle selbst {cite:p}`Gadamer1960`. Methodisch konkretisiert sich diese Haltung in der historisch-kritischen Methode mit ihren Arbeitsschritten Heuristik, Quellenkritik und Interpretation.

Die Digitalisierung betrifft dieses Arbeiten in mehrfacher Hinsicht. Quellen liegen zunehmend als Digitalisate oder als genuin digitale Zeugnisse (*born digital*) vor und werden mit Werkzeugen gesucht und ausgewertet, die immer häufiger auf {term}`KI` beruhen. Damit wandeln sich auch die Praktiken des Recherchierens, Schreibens und Publizierens. Zwischen Forschende und Quelle treten damit neue Vermittlungsinstanzen wie Benutzeroberflächen, Datenmodelle und Algorithmen. Eine digitale Hermeneutik versteht diese Instanzen als Teil des Verstehensprozesses und macht sie selbst zum Gegenstand der Reflexion {cite:p}`Hiltmann2022,Hiltmann2024`.

## Quellenkritik im Digitalen

Die Grundfragen der Quellenkritik bleiben auch im Digitalen bestehen: Wer hat eine Information erstellt und in welchem Umfeld? Mit welcher Absicht und für welche Zielgruppe ist sie entstanden? Lassen sich die Aussagen anhand von Belegen nachprüfen und stimmen sie mit unabhängigen Quellen überein? Diese Fragen richten sich heute nicht nur an historische Dokumente, sondern ebenso an Webseiten, Datenbanken oder die Ausgaben von KI-Chatbots.

Hinzu kommen Fragen, die sich aus dem Prozess der Digitalisierung und Erschließung ergeben:

- Was ist das Original und was das Digitalisat? Was geht bei der Digitalisierung verloren, etwa die Materialität oder der Überlieferungskontext, und was kommt hinzu, etwa Durchsuchbarkeit und Metadaten?
- Wer hat nach welchen Kriterien digitalisiert, ausgewählt und erschlossen?
- Welche Fehler bringen automatische Verfahren wie OCR und HTR, Normalisierung oder automatische Verschlagwortung mit sich?
- Welche Werkzeuge haben die Suche und Auswahl der Quellen geprägt, etwa eine Suchmaschine, eine Datenbank oder ein Chatbot?

Die Quellenkritik erweitert sich damit um eine Daten- und eine Werkzeugkritik. Kriterien für Letztere finden sich im Kapitel [KI-Werkzeuge einordnen und bewerten](../praxis/ki-werkzeugkritik.md), Fragen zur Dokumentation und Nachnutzbarkeit von Daten im Kapitel [Forschungsdaten](../praxis/forschungsdaten.md).

## Historische Daten

Historische Quellen weisen Eigenschaften auf, die ihre Überführung in Daten erschweren. In der Regel sind sie fragmentarisch überliefert, sodass das Erhaltene immer nur einen Ausschnitt dessen zeigt, was einmal existiert hat. Hinzu kommen Mehrdeutigkeiten, etwa bei Datierungen oder bei uneinheitlichen Schreibweisen von Personen- und Ortsnamen, sowie die Prägung durch das Medium, in dem eine Quelle entstanden und überliefert ist. Jede Datenmodellierung und jede digitale Analyse muss deshalb einen Umgang mit Lücken und Unsicherheiten finden, statt diese stillschweigend zu glätten.

## Close Reading und Distant Reading

Die klassische hermeneutische Praxis ist das *Close Reading*, die genaue und interpretierende Lektüre einzelner Texte. Unter dem Begriff *Distant Reading* hat Franco Moretti dem eine Analyse großer Textmengen mit computergestützten Verfahren gegenübergestellt, die Muster, Trends und Strukturen sichtbar macht, die bei der Einzellektüre verborgen bleiben {cite:p}`Moretti2013`. Der auf Martin Mueller zurückgehende Ansatz des *Scalable Reading* betont, dass beide Perspektiven einander nicht ausschließen {cite:p}`Weitin2017`. Vielmehr wechseln Forschende zwischen den Ebenen: Auffälligkeiten, die eine quantitative Analyse zutage fördert, werfen neue Fragen auf, die wiederum eine genaue Lektüre erfordern.

## Deterministische und probabilistische Werkzeuge

Für die Kritik digitaler Werkzeuge ist eine weitere Unterscheidung hilfreich. Deterministische Verfahren wie regelbasierte Systeme oder klassische Algorithmen liefern bei gleicher Eingabe stets dasselbe Ergebnis. Probabilistische Verfahren wie {term}`LLMs <LLM>` beruhen dagegen auf Wahrscheinlichkeiten, sodass ihre Ergebnisse auch bei identischer Eingabe variieren können. Das hat unmittelbare Folgen für das wissenschaftliche Arbeiten: Ergebnisse probabilistischer Werkzeuge lassen sich nicht ohne Weiteres reproduzieren und müssen daher sorgfältig dokumentiert und überprüft werden, bevor sie zitiert oder weiterverwendet werden.

## Digitale Kompetenzen

Die genannten Anforderungen setzen Kompetenzen voraus, die über den klassischen Methodenkanon der Geschichtswissenschaft hinausgehen. In der Diskussion finden sich dafür zahlreiche Begriffe, von *Information Literacy* und *Data Literacy* über *Search Literacy* und *Tool Literacy* bis zur *AI Literacy* {cite:p}`Long2020`. Gemeinsam ist ihnen die Einsicht, dass digitale Werkzeuge nicht nur bedient, sondern in ihrer Funktionsweise und ihren Grenzen verstanden werden müssen. Für den Einsatz von KI in der historischen Lehre hat etwa die American Historical Association [Leitlinien](https://www.historians.org/wp-content/uploads/2025/08/AHA-Artificial-Intelligence-in-History-Education.pdf) veröffentlicht.

## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```
