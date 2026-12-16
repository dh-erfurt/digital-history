# KI und ethische Fragen

Ob ein Werkzeug rechtlich genutzt werden darf, beantwortet noch nicht die Frage, ob seine Nutzung auch vertretbar ist. Rechtliche Regelungen wie Urheberrecht, Datenschutz oder der AI Act der Europäischen Union (vgl. [KI-Richtlinien an Universitäten](ki-uni-richtlinien.md)) setzen einen Rahmen, bleiben aber häufig hinter der technischen Entwicklung zurück. Ethische Abwägung beginnt dort, wo solche Regeln fehlen oder nicht ausreichen. Für den Einsatz von {term}`KI` in der Geschichtswissenschaft betrifft das vor allem die Daten, mit denen Modelle trainiert werden, die Verzerrungen, die sie wiedergeben, die Arbeit und die Ressourcen, die ihre Entwicklung erfordert, sowie die Frage, wie sich ihr Einsatz mit den Ansprüchen wissenschaftlicher Arbeit verträgt.

## Trainingsdaten

Große Sprachmodelle werden mit Textmengen trainiert, die zu einem großen Teil automatisiert aus dem Web gesammelt wurden, etwa über das Projekt Common Crawl (vgl. [KI und LLMs](ki-und-llms.md)). Diese Daten sind kaum kuratiert, zu einem großen Teil englischsprachig und enthalten Texte, deren Urheber\*innen der Verwendung nicht zugestimmt haben. Emily Bender und andere haben darauf hingewiesen, dass sich bei solchen Datenmengen kaum noch dokumentieren lässt, welche Perspektiven darin vertreten sind und welche fehlen {cite:p}`Bender2021`.

Für die Geschichtswissenschaft stellt sich die Frage nach der Einwilligung zudem bei eigenen Quellen. Wer etwa Oral-History-Interviews, Briefe oder Tagebücher mit einem KI-Werkzeug auswertet, gibt sie unter Umständen an einen Anbieter weiter, der sie für das Training weiterer Modelle verwenden darf. Menschen, die in den 1990er Jahren ein Interview gegeben haben, konnten eine solche Nutzung nicht vorhersehen. Neben dem Datenschutz der Lebenden sind dabei auch die Persönlichkeitsrechte Verstorbener und die Interessen ihrer Angehörigen zu berücksichtigen.

## Bias und Leerstellen

KI-Modelle geben die Verzerrungen ihrer Trainingsdaten wieder und können sie verstärken. Wie solche Verzerrungen an verschiedenen Stellen der Entwicklung eines Modells entstehen, ist unter [KI-Fehler an Beispielen](ki-fehler-beispiele.md) beschrieben. Safiya Umoja Noble hat am Beispiel von Suchmaschinen gezeigt, wie algorithmische Systeme rassistische und sexistische Stereotype reproduzieren {cite:p}`Noble2018`. Abeba Birhane betont, dass solche Verzerrungen keine bloß technischen Fehler sind, sondern gesellschaftliche Machtverhältnisse widerspiegeln {cite:p}`Birhane2026`.

Für die Geschichtswissenschaft kommt hinzu, dass auch die Überlieferung selbst nicht neutral ist. Michel-Rolph Trouillot hat beschrieben, wie Schweigen auf allen Stufen der Geschichtsschreibung entsteht: bei der Entstehung von Quellen, bei ihrer Archivierung, bei der Auswahl für Erzählungen und bei ihrer Deutung {cite:p}`Trouillot1995`. Ein Modell, das auf überlieferten Texten beruht, übernimmt diese Leerstellen. KI-Chatbots verdecken sie zudem häufig, weil sie auch dort flüssige Antworten erzeugen, wo es keine Quellen gibt (vgl. [KI und Erinnerungskultur](ki-erinnerungskultur.md)).

## Menschliche Arbeit und ökologische Kosten

KI-Systeme beruhen nicht nur auf Daten und Rechenleistung, sondern auch auf menschlicher Arbeit. Damit Modelle brauchbare und nicht anstößige Antworten geben, werden Trainingsdaten von Menschen annotiert und problematische Inhalte aussortiert. Diese sogenannte Klickarbeit wird häufig über Plattformen an Beschäftigte im Globalen Süden vergeben, oft für geringe Löhne und unter belastenden Bedingungen. Kate Crawford hat diese Arbeit ebenso wie den Abbau von Rohstoffen für die Hardware als Teil der materiellen Infrastruktur von KI beschrieben {cite:p}`Crawford2021`. Einblicke aus Sicht der Beschäftigten bietet das Projekt [Data Workers' Inquiry](https://data-workers.org).

Training und Nutzung von KI-Modellen verbrauchen außerdem Energie und Wasser für den Betrieb von Rechenzentren. Der Verbrauch hängt stark von der Aufgabe und vom Modell ab: Das Erzeugen von Bildern benötigt um ein Vielfaches mehr Energie als die Klassifikation von Texten und große, vielseitige Modelle verbrauchen für dieselbe Aufgabe mehr als kleine, spezialisierte {cite:p}`Luccioni2024`. Für die eigene Forschung folgt daraus, dass vor dem Einsatz eines Modells zu prüfen ist, ob die Fragestellung ihn erfordert und welches Modell für die Aufgabe ausreicht.

## Transparenz und wissenschaftliche Verantwortung

Die Ausgaben von KI-Chatbots sind probabilistisch und lassen sich deshalb nicht ohne Weiteres reproduzieren. Anbieter legen in der Regel weder ihre Trainingsdaten noch die Funktionsweise ihrer Modelle offen und verändern die Modelle ohne Ankündigung. Das steht im Widerspruch zu dem Anspruch, Forschungsergebnisse nachvollziehbar und überprüfbar zu machen. Offene Modelle, die lokal betrieben werden können, schaffen hier mehr Kontrolle (vgl. [Offene, lokale und gehostete Modelle](ki-modelle-betreiben.md)), beseitigen das Problem aber nicht vollständig.

Für den wissenschaftlichen Einsatz von KI bedeutet das, die Ergebnisse als Ausgangspunkt und nicht als Endpunkt zu behandeln, sie an den Quellen zu überprüfen und den Einsatz offenzulegen. Kriterien und Leitfragen, mit denen sich einzelne Werkzeuge auch unter ethischen Gesichtspunkten bewerten lassen, finden sich unter [KI-Werkzeuge einordnen und bewerten](ki-werkzeugkritik.md).

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
