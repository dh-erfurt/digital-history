# Informationssuche
 
Das Internet ist eine zentrale Anlaufstelle für die Informationssuche. Während zu Beginn vor allem kuratierte Zugänge zu Webinhalten dominierten, setzten sich mit dem Aufstieg von Google Suchmaschinen durch, die Inhalte anhand ihrer zumeist linkbasierten Relevanz präsentieren. Mit der Veröffentlichung von ChatGPT stehen nicht mehr Informationen und die Webseiten, auf denen sie präsentiert werden, im Vordergrund, sondern Ergebnisse, die aus umfangreichen Datenbeständen generiert werden. In der Suche tritt, neben der Suche über *keywords* in Web-Suchmaschinen, das Stellen von natürlichsprachigen Anfragen in den Vordergrund.

Dieses Kapitel gibt einen Überblick zu wesentlichen Themen und Begriffen des Information Retrieval (dem Fachgebiet, das sich mit dem computergestützten Suchen nach komplexen Inhalten beschäftigt), zu zentralen Modellen der Informationssuche, des Rankings und der Relevanz von Suchergebnissen und zur Verortung der Informationssuche im wissenschaftlichen Arbeiten und Bewerten von Informationen, der Quellenkritik.

## Information Retrieval

Mit der Informationssuche befassen sich zahlreiche Disziplinen aus jeweils eigener Perspektive. Die Informatik entwickelt Informationssysteme, Suchmaschinen und Algorithmen, die Informationswissenschaft untersucht die Strukturierung und Organisation von Information, die Bibliothekswissenschaft deren Klassifikation und Katalogisierung. Psychologie, Linguistik, Kommunikationswissenschaft und die Forschung zur Mensch-Computer-Interaktion fragen nach Entscheidungsverhalten, nach der Sprache von Suchanfragen, nach der Rolle von Medien beim Zugang zu Information und nach der Gestaltung von Suchoberflächen.

Das *Information Retrieval* (IR) bezeichnet die computergestützte Suche nach komplexen Inhalten in großen, meist unstrukturierten Datenbeständen wie Textdokumenten. Klassische Anwendungsfälle sind die Suche in Bibliothekskatalogen oder im Web. Zentral ist dabei die Frage, welche Dokumente am besten zu einer Anfrage passen. Das IR beschäftigt sich deshalb mit der Repräsentation von Dokumenten und Anfragen, mit Verfahren für deren Abgleich (*Matching*), mit der Effizienz solcher Verfahren und mit der Evaluierung von Suchsystemen {cite:p}`Manning2008`.

## Modelle der Informationssuche

Viele grundlegende Modelle der Informationssuche entstanden in den 1980er und 1990er Jahren im Kontext der Literatursuche und damit auf Grundlage deutlich begrenzterer Suchsysteme als heute. Sie stützen sich teils auf theoretische Annahmen, vor allem aus der Psychologie, teils auf qualitative Untersuchungen, Befragungen und Beobachtungen von Nutzer\*innen.

Marcia J. Bates beschreibt die Suche mit dem Bild des *Berrypicking* als einen nicht linearen Prozess, der sich im Verlauf der Suche unter dem Eindruck gefundener Informationen und neuer Gedanken fortlaufend verändert {cite:p}`Bates1989`. Das Modell hat die Vorstellung der Suche im Internet wesentlich geprägt. Carol C. Kuhlthau nimmt die Perspektive der Suchenden ein und gliedert den Suchprozess in Phasen, denen jeweils eigene Aufgaben, Handlungen und Emotionen zugeordnet sind {cite:p}`Kuhlthau1991`. Thomas D. Wilson plädiert für eine interdisziplinäre Betrachtung des Informationsverhaltens und rückt die Mechanismen, die eine Suche auslösen, sowie Kontextfaktoren und intervenierende Variablen in den Blick {cite:p}`Wilson1997`. Kalervo Järvelin und Peter Ingwersen fordern schließlich, die Informationssuche stärker im Zusammenhang mit den übergeordneten Arbeitsaufgaben und den eingesetzten Technologien zu untersuchen {cite:p}`Jarvelin2004`.

Gemeinsam ist diesen Modellen, dass sie die Suche nicht als isolierte Anfrage an ein System verstehen. Sie berücksichtigen das Informationsbedürfnis und den kognitiven Zustand der Suchenden mit ihrem Vorwissen, ihren Erwartungen und Unsicherheiten, den sozialen, beruflichen oder situativen Kontext der Suche, die gewählten Suchstrategien sowie die Veränderung von Informationsbedarf und Suchverhalten im Verlauf der Zeit.

## Wie Web-Suchmaschinen funktionieren

Web-Suchmaschinen sind Computersysteme, die Inhalte aus dem World Wide Web erfassen, aufbereiten und über eine Benutzeroberfläche durchsuchbar machen {cite:p}`Lewandowski2015`. Ein *Crawler* sammelt dazu Inhalte, indem er Links von Seite zu Seite folgt, und legt sie in einem Datenspeicher ab. Ein *Indexer* bereitet diese Inhalte so auf, dass sie schnell durchsucht werden können. Eine weitere Komponente liefert zu einer Anfrage die passenden Ergebnisse aus dem Index. Eine Suchanfrage durchsucht also nie das Web selbst, sondern stets einen zuvor erstellten Index. Nur so lassen sich Ergebnisse in kurzer Zeit liefern und vorab nach Relevanz ordnen.

Daraus ergeben sich Grenzen: Inhalte, auf die keine Links verweisen, werden kaum erfasst, die Größe des Webs ist unbekannt und Inhalte ändern sich laufend, sodass kein Index vollständig und aktuell sein kann. Von Web-Suchmaschinen zu unterscheiden sind Plattformen wie YouTube oder Online-Shops, deren Suche sich auf Inhalte beschränkt, die auf die Plattform selbst hochgeladen wurden.

Nur wenige Anbieter betreiben einen eigenen umfassenden Webindex, allen voran Google und Microsoft mit Bing. Viele andere Suchmaschinen greifen auf diese Indizes zurück. Mit dem [European Search Perspective](https://www.eu-searchperspective.com) arbeiten europäische Suchmaschinen an einem eigenen Index. Daneben gibt es spezialisierte Suchsysteme für bestimmte Inhalte, für die Wissenschaft etwa BASE oder Semantic Scholar.

## Suchanfragen

Suchanfragen an Web-Suchmaschinen sind in der Regel kurz und unspezifisch und bestehen meist nur aus wenigen Wörtern. Je mehr Vorwissen Suchende zu einem Thema mitbringen, desto spezifischer formulieren sie ihre Anfragen {cite:p}`Lewandowski2015`. Nach Andrei Broder lassen sich drei Typen von Anfragen unterscheiden {cite:p}`Broder2002`. Bei *informationsorientierten* Anfragen möchten sich Nutzer\*innen zu einem Thema informieren und suchen meist mehrere Dokumente. Bei *navigationsorientierten* Anfragen soll eine bereits bekannte Website gefunden werden. *Transaktionsorientierte* Anfragen zielen auf eine Seite, auf der eine Handlung ausgeführt werden soll, etwa ein Kauf oder ein Download.

Welche Treffer ausgewählt werden, hängt stark von ihrer Position ab. Die ersten Treffer im sichtbaren Bereich erhalten die meisten Klicks {cite:p}`Joachims2005`, zumal Nutzer\*innen Texte im Web eher überfliegen als lesen {cite:p}`Nielsen1997`. Damit wird das Ranking zum zentralen Element jeder Suchmaschine.

## Ranking und Relevanz

Das Ranking von Suchergebnissen ist keine objektive Reihung. Es beruht auf von Menschen getroffenen Annahmen darüber, was relevant ist. {cite:t}`Lewandowski2015` unterscheidet sechs Gruppen von Rankingfaktoren: die Textstatistik, also den Abgleich von Anfrage und Dokument, die Popularität eines Dokuments, gemessen etwa an Verlinkungen oder Klicks, die Aktualität, die Lokalität mit Bezug auf Standort und Sprache, die Personalisierung anhand des bisherigen Suchverhaltens sowie technische Faktoren wie Ladezeit oder Verschlüsselung.

Einflussreich war der *PageRank*, den die Google-Gründer Sergey Brin und Lawrence Page Ende der 1990er Jahre entwickelten {cite:p}`Brin1998`. Er bewertet die Bedeutung einer Webseite anhand der Linkstruktur des Webs: Jeder Link auf eine Seite gilt als eine Art Empfehlung, wobei Links von selbst als wichtig bewerteten Seiten stärker gewichtet werden. Das Verfahren bevorzugt ältere, etablierte Seiten und lässt sich durch künstlich erzeugte Verlinkungen manipulieren. Heute ist es nur noch ein Faktor unter vielen.

Was Relevanz ist, wird in der Informationswissenschaft seit Langem diskutiert {cite:p}`Saracevic1975`. Grundsätzlich lassen sich zwei Relevanzbegriffe unterscheiden. Die *Nutzerrelevanz* bezeichnet die subjektive Einschätzung einzelner Suchender. Sie ist schwer messbar, kann sich im Verlauf einer Suche verändern und wird in der Praxis über das Nutzungsverhalten angenähert. Die *Systemrelevanz* ist die vom Algorithmus berechnete Einschätzung, die von einzelnen Nutzer\*innen weitgehend unabhängig ist. Suchsysteme zielen darauf, beide einander möglichst anzunähern. Wie gut ihnen das gelingt, wird mit unterschiedlichen Verfahren evaluiert: mit festen Dokumentsammlungen und Anfragen, deren Relevanz Expert\*innen bewertet haben, mit Nutzerstudien, mit der Auswertung von Klickverhalten und Verweildauer oder mit Blickverlaufsanalysen {cite:p}`Manning2008,Joachims2005`.

## Informationssuche mit KI

Mit {term}`KI`-Chatbots ist eine neue Form der Suchoberfläche hinzugekommen. Statt Schlüsselwörter einzugeben, formulieren Nutzer\*innen ihre Anfragen in natürlicher Sprache. Statt einer Liste von Links erhalten sie einen generierten Text. Die Suche verläuft dialogisch, lässt sich über weitere Anfragen verfeinern und kann sich auf vorangegangene Fragen beziehen. Dem stehen Herausforderungen gegenüber, die sich aus der Funktionsweise der Sprachmodelle ergeben: Antworten können falsch oder verzerrt sein und lassen häufig nicht erkennen, auf welchen Quellen sie beruhen. Kritisch wird zudem diskutiert, dass die dialogische Form die Suchenden dazu verleitet, eine einzelne generierte Antwort als abschließend zu betrachten, statt verschiedene Quellen zu sichten und gegeneinander abzuwägen {cite:p}`Shah2022` (vgl. [Fehler und falsche Informationen in KI-Chatbots](../praxis/ki-fehler-beispiele.md)).

In der Praxis verschwimmt die Grenze zwischen Websuche und KI zunehmend. Suchmaschinen stellen ihren Ergebnislisten generierte Zusammenfassungen voran, umgekehrt greifen KI-Chatbots für ihre Antworten auf die Websuche zurück. Für viele Nutzer\*innen werden solche Dialogsysteme zur ersten Anlaufstelle, weil sie direkte Antworten statt einer Sammlung von Links erwarten. Damit verschieben sich auch die Anforderungen an die Suchenden: Die Bewertung der gefundenen Informationen, die bei einer Trefferliste noch beim Öffnen und Vergleichen einzelner Seiten erfolgt, muss bei einer generierten Antwort bewusst nachgeholt werden (vgl. [Digitale Quellenkritik](../dh/digitale-quellenkritik.md)).

## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```
