# Fehler und falsche Informationen in KI-Chatbots

Es ist sehr wichtig, sich bewusst zu machen, dass {term}`KI`-Chatbots trotz ihrer vielfältigen Einsatzmöglichkeiten und Potenziale nicht fehlerfrei sind.
Zu den typischen Fehler- und Risikoquellen zählen u. a. 

- *Halluzinationen*: KI-Chatbots können auf überzeugende Weise faktisch falsche Informationen erzeugen. Sie haben weder Weltwissen noch ein Bewusstsein oder Meinungen, auch wenn ihre Antworten diesen Eindruck erwecken können.

- fehlende Kontexttiefe: KI-Chatbots *verstehen* Sprache nicht im menschlichen Sinne, sondern berechnen lediglich aufgrund von statistischen Modellen die nächste Wortfolge.

- *Bias*: Da KI-Chatbots auf großen Mengen bestehender Daten trainiert wurden, können sie gesellschaftliche Vorurteile, Stereotype, Verzerrungen und Diskriminierungen reproduzieren.

- Instabilität: Selbst bei identischen Prompts können die Antworten von KI-Chatbots variieren, da sie auf statistischen Modellen basieren.

## Beispiele

Dazu einige Beispiele:

```{figure} ../img/chatgpt-fehler.drawio.png
:alt: Chatverlauf: Auf die Frage Wer war Jakob Viehausen, Bürger von Erfurt? antwortet der Chatbot ausführlich, er sei ein Anführer der Bauern im Bauernkrieg gewesen, unter Thomas Müntzer gekämpft und hingerichtet worden. Die Person ist erfunden
:name: jakob-viehausen
:width: 600px
:align: left

Bei der Frage nach einem erfundenen Bürger Erfurts antwortet der KI-Chatbot überzeugend, aber faktisch falsch (ChatGPT, GPT-4o mini, Stand: Mai 2025).
```
<br/>

In {numref}`jakob-viehausen` antwortet *ChatGPT* bei der Frage nach einem erfundenen Erfurter Bürger mit halluzinierten Informationen, die in ihrer Fülle und Darstellung überzeugend echt wirken. Neuere Modelle erkennen diese Frage inzwischen teilweise als Falle. Das Beispiel zeigt aber, wie überzeugend Halluzinationen wirken können.

```{figure} ../img/europa.png
:alt: KI-generierte Europakarte mit Ländernamen. Viele Beschriftungen sind falsch platziert oder verballhornt, so steht Poland auf Großbritannien und Czechia zweimal auf der Karte
:name: europa
:width: 500px
:align: left

Soll eine Karte mit den Ländern Europas erzeugt werden, werden die Grenzen der KI schnell deutlich (ChatGPT, Stand: Mai 2025).
```
<br/>

```{figure} ../img/capitals.png
:alt: KI-generierte Europakarte mit Hauptstädten. Fast alle Beschriftungen sind erfundene Wörter wie Omanly, Vorzoy oder Prugena, nur Algeria ist korrekt
:name: capitals
:width: 500px
:align: left

Beim Generieren einer Karte mit europäischen Hauptstädten fallen noch stärkere Halluzinationen auf (ChatGPT, Stand: Mai 2025).
```
<br/>

Gerade auch beim Generieren von Bildmaterial sind KI-Anwendungen oft fehlerbehaftet, wie anhand der erzeugten Karten der Länder Europas ({numref}`europa`) und ihrer Hauptstädte ({numref}`capitals`) schnell klar wird.


Halluzinationen in Text- und Bildausgaben wie in obigen Beispielen führen deutlich vor Augen, dass KI-Chatbots keine absolute *Wahrheit* liefern, sondern lediglich plausibel klingende Inhalte erzeugen. Für den wissenschaftlichen wie gesellschaftlichen Einsatz bedeutet das: KI-Chatbots können ein mächtiges Werkzeug sein, ihre Ausgaben müssen aber stets kritisch überprüft und kontextualisiert werden.

## Arten algorithmischer Biases

Es gibt verschiedene Arten algorithmischer Biases, die im Kontext von Machine-Learning-Pipelines auftreten können. Diese reichen vom *historical bias* bis zum *deployment bias*, wie {numref}`algorithmic-bias` (nach {cite:p}`sureshFrameworkUnderstandingSources2021`) illustriert. 
```{figure} ../img/algorithmic-biases.drawio.png
:alt: Sieben Bias-Arten mit Erklärung: historical bias entsteht bei der Datengenerierung aus der Welt; representation bias bei der Stichprobenziehung; measurement bias, wenn Metriken nicht messen, was gemessen werden soll; aggregation bias, wenn Teilmengen nicht gesondert behandelt werden; learning bias durch die Definition der Modelle; evaluation bias durch nicht repräsentative Testdaten; deployment bias, wenn das Modell anders verwendet wird als beabsichtigt
:name: algorithmic-bias
:width: 600px
:align: left

Im Kontext von Machine-Learning-Pipelines entstehen verschiedene Arten algorithmischer Biases: *historical, representation, measurement, aggregation, learning, evaluation* und *deployment bias*. 
```
Viele dieser Biases liegen in der Verantwortung der Entwickler\*innen, aber gerade der *historical bias* und der *deployment bias* wirken über die Entwicklung hinaus und erfordern auch ein verantwortungsbewusstes Handeln seitens der Nutzer\*innen.


## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```
