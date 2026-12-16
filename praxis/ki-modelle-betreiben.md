# Offene, lokale und gehostete Modelle

Die bekanntesten {term}`KI`-Chatbots werden von kommerziellen Anbietern betrieben. Wer sie nutzt, überträgt Eingaben und hochgeladene Dateien an deren Server, häufig außerhalb der Europäischen Union. Für die Arbeit mit unveröffentlichten Quellen, personenbezogenen Daten oder urheberrechtlich geschützten Texten ist das problematisch (vgl. [KI und ethische Fragen](ki-ethik.md)). Alternativen bieten offene Modelle, die sich auf dem eigenen Rechner betreiben lassen, und Angebote wissenschaftlicher Rechenzentren.

## Was heißt „offen“?

Als offen werden KI-Modelle bezeichnet, deren Modellgewichte frei heruntergeladen werden können. Das bedeutet nicht, dass auch die Trainingsdaten, der Code für das Training oder eine ausführliche Dokumentation zugänglich sind. Andreas Liesenfeld und Mark Dingemanse haben gezeigt, dass viele als „Open Source“ beworbene Modelle nur in Teilen offen sind, und sprechen von *Open-Washing* {cite:p}`Liesenfeld2024`. Wie offen einzelne Modelle tatsächlich sind, lässt sich im [European Open Source AI Index](https://osai-index.eu) nachsehen, der Modelle anhand mehrerer Kriterien wie Verfügbarkeit von Daten, Code, Gewichten, Dokumentation und Lizenz vergleicht.

## Lokaler Betrieb

Offene Modelle lassen sich mit Programmen wie [Ollama](https://ollama.com) oder [LM Studio](https://lmstudio.ai) auf dem eigenen Rechner ausführen. Die Daten verlassen den Rechner dabei nicht. Außerdem bleibt das Modell in derselben Version verfügbar, sodass sich Ergebnisse besser nachvollziehen lassen als bei Diensten, deren Modelle ohne Ankündigung verändert werden. Allerdings hängt die Größe der nutzbaren Modelle vom Arbeitsspeicher und von der Grafikkarte ab. Auf gewöhnlichen Laptops laufen meist nur kleinere Modelle, die bei komplexen Aufgaben schwächere Ergebnisse liefern als große kommerzielle Modelle. Für viele klar umrissene Aufgaben, etwa das Klassifizieren oder Extrahieren von Informationen, reichen sie aber aus.

## Wissenschaftliche Infrastrukturen

Zwischen kommerziellen Diensten und dem eigenen Rechner stehen Angebote wissenschaftlicher Rechenzentren. Die Gesellschaft für wissenschaftliche Datenverarbeitung Göttingen (GWDG) betreibt mit [Chat AI](https://docs.ai.gwdg.de/) einen Dienst, über den Angehörige teilnehmender Hochschulen offene Modelle nutzen können, die auf Servern der GWDG laufen. Die Anmeldung erfolgt über die AcademicCloud, an der Universität Erfurt mit der Universitäts-E-Mail-Adresse (vgl. [KI-Richtlinien an Universitäten](ki-uni-richtlinien.md)). Neben der Weboberfläche gibt es eine Programmierschnittstelle ({term}`API`), über die sich die Modelle auch für eigene Auswertungen, etwa in [Python](../theorie/python.md), ansprechen lassen. Zu beachten ist, dass Chat AI zusätzlich kommerzielle Modelle externer Anbieter zugänglich macht. Für diese gelten andere Bedingungen als für die bei der GWDG betriebenen offenen Modelle.

## Abwägung

Welche Form sich eignet, hängt von den Daten und der Aufgabe ab. Bei sensiblen oder unveröffentlichten Quellen sprechen Datenschutz und Kontrolle für lokale Modelle oder für offene Modelle auf wissenschaftlicher Infrastruktur. Soll ein Verfahren als Methode eingesetzt und dokumentiert werden (vgl. [KI als Werkzeug und als Methode](ki-in-geschichte.md)), ist eine feste, offen verfügbare Modellversion ebenfalls von Vorteil. Kommerzielle Modelle sind dagegen oft leistungsfähiger, insbesondere bei längeren Texten und komplexen Aufgaben. In jedem Fall lohnt es sich zu prüfen, welches Modell für die Aufgabe ausreicht, da kleinere Modelle auch weniger Energie verbrauchen.

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
