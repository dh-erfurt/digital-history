# Historische Netzwerkanalyse
 
Historische Netzwerkanalyse ist ein methodischer Ansatz, der Beziehungen zwischen historischen Akteur\*innen, Orten oder Ereignissen systematisch untersucht. Dabei werden Netzwerke – also Verbindungen und Interaktionen – sichtbar gemacht und analysiert. So können Beziehungen und Zusammenhänge auch in großen Strukturen besser erkannt und untersucht werden.

In diesem Kapitel werden sowohl die theoretischen Grundlagen der Netzwerkanalyse und Fragen der Modellierung von Inhalten, um sie mittels Netzwerkanalyse untersuchen zu können, als auch ihre Anwendung in der Geschichtswissenschaft und hierfür nutzbare Werkzeuge vorgestellt.

## Grundbegriffe

Die Netzwerkanalyse stammt ursprünglich aus der Soziologie und beruht auf der mathematischen Graphentheorie {cite:p}`Wasserman1994`. Ein Netzwerk besteht aus Knoten, etwa Personen, Orten oder Institutionen, und Kanten, die Beziehungen zwischen ihnen darstellen, etwa Briefe, Verwandtschaft oder gemeinsame Mitgliedschaften. Kanten können gerichtet sein, wenn die Beziehung von einem Knoten zum anderen verläuft, wie bei einem Brief von einer Absenderin an einen Empfänger, oder ungerichtet, wie bei einer Ehe. Sie können außerdem gewichtet werden, etwa nach der Zahl der gewechselten Briefe.

Auf dieser Grundlage lassen sich die Struktur eines Netzwerks und die Position einzelner Knoten beschreiben. Zentralitätsmaße geben an, wie viele direkte Verbindungen ein Knoten hat (*Degree*) oder wie häufig er auf den kürzesten Wegen zwischen anderen Knoten liegt und damit eine vermittelnde Rolle einnimmt (*Betweenness*). Andere Verfahren erkennen Gruppen von Knoten, die untereinander dichter verbunden sind als mit dem übrigen Netzwerk. Dass gerade lose Verbindungen zwischen solchen Gruppen für die Verbreitung von Informationen bedeutsam sein können, hat Mark Granovetter in seinem viel zitierten Aufsatz über die „Stärke schwacher Beziehungen“ gezeigt {cite:p}`Granovetter1973`.

## Netzwerke in der Geschichtswissenschaft

Von Netzwerken ist in der Geschichtswissenschaft häufig die Rede, oft aber im übertragenen Sinn. Claire Lemercier hat dafür plädiert, Begriffe und Methoden der Netzwerkanalyse ernst zu nehmen und sie nicht nur metaphorisch zu verwenden {cite:p}`Lemercier2012`. Formale Verfahren machen explizit, welche Beziehungen untersucht werden, und erlauben es, Annahmen über Gruppen, Abhängigkeiten oder Vermittlerrollen an den Quellen zu überprüfen. Einen Überblick über Grundlagen und Anwendungsfelder der historischen Netzwerkforschung bietet das gleichnamige Handbuch {cite:p}`During2016`.

Ein vielzitiertes Beispiel ist die Studie von John Padgett und Christopher Ansell zum Aufstieg der Medici im Florenz des 15. Jahrhunderts {cite:p}`Padgett1993`. Sie zeigt, dass die Medici durch Heirats- und Geschäftsbeziehungen eine Position zwischen ansonsten kaum verbundenen Familien einnahmen und so an Einfluss gewannen. Neuere Projekte untersuchen etwa die Verbindungen zwischen den [Parlamentarierinnen der Weimarer Republik](https://doinghistory.hypotheses.org/tag/netzwerkanalyse) und den Themen, mit denen sie sich befassten.

## Von der Quelle zum Netzwerk

Bevor ein Netzwerk analysiert werden kann, muss es aus den Quellen [modelliert](../theorie/modellierung.md) werden. Dabei ist festzulegen, was als Knoten gilt, welche Art von Beziehung eine Kante darstellt und über welchen Zeitraum Beziehungen zusammengefasst werden. Aus einem Briefbuch lässt sich etwa ein Netzwerk von Absendern und Empfängern bilden, aber auch eines von Personen und den Orten, die in den Briefen genannt werden. Personen und Orte lassen sich in größeren Textbeständen mit Verfahren der {term}`Named Entity Recognition <NER>` erkennen (vgl. [NLP-Methoden](nlp-methoden-in-der-digital-history.md)). Für die Analyse werden die Beziehungen meist als Kantenliste erfasst, also als Tabelle, in der jede Zeile eine Verbindung zwischen zwei Knoten beschreibt, etwa im Format {term}`CSV`. Für umfangreiche und vielfach verknüpfte Daten eignen sich auch Graphdatenbanken (vgl. [Datenbanken](../theorie/datenbanken.md)).

Ein Netzwerk zeigt immer nur die Beziehungen, die überliefert und erfasst wurden. Fehlende Briefe, unvollständige Register oder die Entscheidung, bestimmte Personen nicht aufzunehmen, verändern seine Struktur und damit auch die berechneten Werte. Ein Knoten kann zentral erscheinen, weil seine Korrespondenz gut erhalten ist, und nicht, weil er tatsächlich besonders vernetzt war. Die Ergebnisse einer Netzwerkanalyse sind deshalb immer im Zusammenhang mit der Überlieferung und der Modellierung zu interpretieren.

## Werkzeuge

Für die Analyse und Visualisierung von Netzwerken ist die Open-Source-Software [Gephi](https://gephi.org) verbreitet {cite:p}`Bastian2009`. Mit [Palladio](https://hdlab.stanford.edu/palladio/) lassen sich Netzwerke ohne Installation im Browser aus Tabellen erzeugen, [nodegoat](https://nodegoat.net) verbindet die Erfassung von Daten mit ihrer Auswertung als Netzwerk, auf Karten und in Zeitleisten. Wer programmieren möchte, kann Netzwerke in [Python](../theorie/python.md) etwa mit der Bibliothek [NetworkX](https://networkx.org) berechnen. Weitere Werkzeuge finden sich unter [Hinweise zu Werkzeugen, Quellen und Projekten](hinweise-werkzeuge-quellen-projekte.md).

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
