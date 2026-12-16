# Grundlagen: KI und LLMs

Künstliche Intelligenz ist nicht nur ein bedeutendes und interdisziplinäres Teilgebiet der Informatik, sondern spätestens seit dem Aufkommen von {term}`KI`-Chatbots wie *ChatGPT* auch eines der meistdiskutierten gesellschaftlichen Themen. Um informiert und präzise über Chancen und Risiken sprechen zu können, ist es sinnvoll, zunächst zentrale Begrifflichkeiten zu klären und ein grundlegendes Verständnis der Funktionsweise von KI-Technologien zu entwickeln. Beides wird Gegenstand dieses Kapitels sein. 


## Begriffsabgrenzung
```{figure} ../img/ml-verortung.drawio.png
:alt: Ineinander verschachtelte Flächen: Künstliche Intelligenz enthält Machine Learning, darin liegt Deep Learning und darin wiederum LLMs
:name: begriffsabgrenzung-ki
:width: 600px
:align: left

KI-Chatbots wie *ChatGPT*, also *Large Language Models (LLMs)*, machen nur einen kleinen Teil der Technologien aus, die unter *Künstliche Intelligenz* fallen.
```
<br/>

Wenn von KI-Chatbots wie *ChatGPT* o. Ä. gesprochen wird, ist die Rede von *{term}`LLMs <LLM>` (Large Language Models)*. Diese machen aber nur einen kleinen Teil der Technologien und Konzepte aus, die unter den Schirm der *künstlichen Intelligenz* fallen, wie {numref}`begriffsabgrenzung-ki` zeigt.

*Künstliche Intelligenz* bezeichnet zunächst einmal nur das Ziel, dass Maschinen Aufgaben lösen, für die Menschen Intelligenz einsetzen. 

*Machine Learning* ({term}`ML`), eines der größten und schnellstwachsenden Forschungsgebiete der Informatik, ist ein Teilbereich von KI. ML-Algorithmen verwenden große Datensätze, um Muster zu erkennen und zu lernen, autonome Entscheidungen und Vorhersagen zu treffen {cite:p}`sarkarPracticalMachineLearning2018`. Neben ML stehen weitere Forschungsansätze, die unter *Künstliche Intelligenz* fallen, z. B. formale Logik, die aber heute seltener diskutiert werden. 

*Deep Learning* (DL) ist wiederum ein Teilbereich von *Machine Learning*, bei dem künstliche neuronale Netze mit vielen Schichten zum Einsatz kommen (die Funktionsweise wird im Folgenden noch näher erläutert). DL ist sehr leistungsfähig und bildet die Grundlage vieler aktueller KI-Anwendungen, erfordert aber auch erhebliche Mengen an Daten- und Rechenressourcen {cite:p}`janieschMachineLearningDeep2021`.

Ein besonders sichtbares Anwendungsfeld von DL ist die Verarbeitung natürlicher Sprache, wobei *LLMs* verwendet werden - tiefe neuronale Netze, die mit sehr großen Textmengen trainiert wurden und deren Ziel es ist, Sprache zu verstehen und zu erzeugen {cite:p}`changSurveyEvaluationLarge2024`.

## Wie funktioniert Deep Learning?

Was steckt nun eigentlich hinter KI-Anwendungen wie *ChatGPT*? Im Grunde zunächst: sehr viel Mathematik.

```{figure} ../img/ml-beispiel-grundprinzip.drawio.png
:alt: Das Bild eines Huhns geht als Input in einen Kasten, der das Modell darstellt. Pfeile führen zu den beiden möglichen Ausgaben Vogel und kein Vogel
:name: grundprinzip
:align: left

Grundprinzip Deep Learning: Input - Model - Output.
```
<br/>

{numref}`grundprinzip` veranschaulicht das Grundprinzip von Deep-Learning-Anwendungen. Ein *DL-Modell* bekommt einen Input, z. B. ein Bild eines Tiers, übergeben und trifft davon ausgehend eine Voraussage (*Prediction*), ob es sich bei diesem Tier um einen Vogel handelt – gibt also einen Output aus.

### Was ist ein Modell?

Zentral für diese Funktionsweise ist das Modell, das den Input verarbeitet und durch Training darauf optimiert wurde, möglichst akkurate *Predictions* basierend auf dem Input zu treffen. Ein Modell ist zunächst einmal ein mathematisches System. Künstliche neuronale Netze sind eine Art von Modellen, die bei *Deep Learning*-Anwendungen verwendet werden. 

```{figure} ../img/ml-beispiel-model-skizze.drawio.png
:alt: Das Huhnbild geht in ein neuronales Netz aus mehreren Schichten von Knoten, die jeweils mit allen Knoten der nächsten Schicht verbunden sind. Am Ende stehen die Ausgaben Vogel und kein Vogel
:name: skizze-modell
:align: left

Skizze Modell (neuronales Netzwerk)
```
<br/>

{numref}`skizze-modell` illustriert ein solches Netzwerk aus Knotenpunkten, die miteinander verbunden sind. Diese Knoten bekommen Informationen von anderen Knoten, rechnen etwas mit ihnen und geben im Anschluss das Ergebnis weiter. Diese Funktionsweise soll im Folgenden an einem Ausschnitt aus obigem Modell veranschaulicht werden.

```{figure} ../img/ml-beispiel-1.drawio.png
:alt: Neuronales Netz mit einem Eingabeknoten x, zwei Knoten in der ersten und zwei in der zweiten verborgenen Schicht und einem Ausgabeknoten y. Gewichte: von x 0,2 nach oben und 0,1 nach unten; von oben 0,3 nach oben und 0,5 nach unten; von unten 0,4 nach oben und 0,5 nach unten; zum Ausgang 0,3 von oben und 0,1 von unten
:name: ml-beispiel-ausschnitt
:align: left

Ausschnitt ML-Modell
```
<br/>

{numref}`ml-beispiel-ausschnitt` illustriert diesen Ausschnitt. Die Verbindungen zwischen den Knoten haben Gewichte, die bemessen, wie wichtig die jeweils weitergegebene Information für den Folgeknoten ist.

```{figure} ../img/ml-beispiel-2.drawio.png
:alt: Dasselbe Netz, der Eingabeknoten hat jetzt den Wert 19,8, zum Beispiel ein Pixelfarbwert aus einem Bild
:name: ml-beispiel-input
:align: left

Input
```
<br/>

In {numref}`ml-beispiel-input` bekommt der Modell-Ausschnitt nun einen numerischen Input übergeben. Das könnte z. B. ein Pixelfarbwert sein, wenn es um Bilderkennung geht. 

```{figure} ../img/ml-beispiel-3.drawio.png
:alt: Der obere Knoten der ersten Schicht erhält den Wert 3,96, berechnet als 0,2 mal 19,8
:name: ml-beispiel-1
:align: left

Erster Knoten wird berechnet
```
<br/>

Die Berechnung des ersten Knotens erfolgt als Summe der eingehenden Knotenverbindungen, entsprechend ihren Gewichtungen, wie in {numref}`ml-beispiel-1` gezeigt.

```{figure} ../img/ml-beispiel-4.drawio.png
:alt: Der untere Knoten der ersten Schicht erhält den Wert 1,98, berechnet als 0,1 mal 19,8
:name: ml-beispiel-2
:align: left

Zweiter Knoten wird berechnet
```
<br/>

Ebenso wird der zweite Knotenwert berechnet, s. {numref}`ml-beispiel-2`.

```{figure} ../img/ml-beispiel-5.drawio.png
:alt: Der obere Knoten der zweiten Schicht erhält den Wert 1,98, berechnet als 0,3 mal 3,96 plus 0,4 mal 1,98
:name: ml-beispiel-3
:align: left

Dritter Knoten wird berechnet
```
<br/>

Beim dritten Knotenwert gibt es zwei eingehende Verbindungen, die gewichtet summiert werden, wie in {numref}`ml-beispiel-3` gezeigt wird.

```{figure} ../img/ml-beispiel-6.drawio.png
:alt: Der untere Knoten der zweiten Schicht erhält den Wert 2,97, berechnet als 0,5 mal 3,96 plus 0,5 mal 1,98
:name: ml-beispiel-4
:align: left

Vierter Knoten wird berechnet
```
<br/>

Analog erfolgt die Berechnung des vierten Knotens in {numref}`ml-beispiel-4`.

```{figure} ../img/ml-beispiel-7.drawio.png
:alt: Der Ausgabeknoten erhält den Wert 0,891, berechnet als 0,3 mal 1,98 plus 0,1 mal 2,97
:name: ml-beispiel-output
:align: left

Output
```
<br/>

Auch der Endknoten wird in {numref}`ml-beispiel-output` genauso berechnet. Dieser Wert könnte jetzt z. B. eine Aussage darüber machen, mit welcher Wahrscheinlichkeit es sich bei dem Bild um einen Vogel handelt – in diesem Beispiel mit 89,1 Prozent. 

Modelle erhalten also einen Input, stellen einige Berechnungen damit an und geben einen entsprechenden Output aus. 

### Wie funktioniert das Training des Modells?

Was macht dieses Prinzip nun *intelligent*, d. h., wie kann sich das Modell selbst verbessern?

```{figure} ../img/ml-beispiel-training.drawio.png
:alt: Das Huhnbild geht in das Modell, das Vogel oder kein Vogel ausgibt. Die Ausgabe wird auf Richtigkeit geprüft, und ein Pfeil führt von dieser Prüfung zurück zum Modell
:name: trainingsmechanismus
:align: left

Visualisierung des Trainingsmechanismus
```
<br/>

Im Trainingsprozess des Modells macht es immer wieder *Predictions*, basierend auf verschiedenen Input-Daten. Diese *Prediction* wird dann überprüft und, falls sie falsch war, werden die Gewichte des Modells angepasst. Das erfolgt durch den Algorithmus selbst – an dieser Stelle *lernt die Maschine*. Dieser Prozess wird in {numref}`trainingsmechanismus` dargestellt.

Um das Modell so zu trainieren, dass es möglichst akkurate *Predictions* trifft, braucht man eine große Menge an Trainingsdaten, bei denen die „Lösung“ (d. h., ist es ein Vogel?) schon bekannt ist. Mit genügend Wiederholungen des Trainingsvorgangs kann sich das Modell dann für seine Aufgabe optimieren.

Das macht deutlich, dass die Auswahl der Trainingsdaten entscheidend ist – sie sollten möglichst heterogen und vielfältig sein, damit das Modell auf unbekannten Daten gut *generalisieren* kann.

### Wie funktionieren LLMs?
Wie oben beschrieben sind LLMs *Large Language Models*, also sehr große neuronale Netze, die mit erheblichen Mengen an Daten darauf trainiert werden, mit Sprache umzugehen und Sprache zu erzeugen. Insbesondere lernen LLMs:
- wie Wörter typischerweise aufeinander folgen
- welche Sätze Sinn ergeben
- wie Fragen und Antworten zusammenhängen

Das LLM generiert die Ausgabe Textbaustein für Textbaustein (sogenannte *Tokens*, meist Wörter oder Wortteile), d. h. für jeden Textbaustein wird vorhergesagt, welcher darauffolgende am wahrscheinlichsten ist.

Damit aus einem solchen Modell ein Chatbot wird, der Anweisungen befolgt, wird es anschließend mit Beispieldialogen und menschlichen Bewertungen nachtrainiert.


## Fazit

ML ist abhängig von seiner Datenbasis und kann Biases seiner Trainingsdaten reproduzieren und verstärken.

ML-Modelle sind statistische Systeme → Die *wahrscheinlichste* Antwort wird zurückgegeben.

ML basiert oft auf sehr großen Modellen und benötigt entsprechende Ressourcen (Rechenleistung, Energie, Datenmengen).

Neben kommerziellen Diensten gibt es offene Modelle, die sich lokal betreiben lassen. Das ist relevant, wenn mit unveröffentlichten Quellen oder personenbezogenen Daten gearbeitet wird (vgl. [Offene, lokale und gehostete Modelle](ki-modelle-betreiben.md)).


## Quellen und weiterführende Links

Es gibt viele gute Online-Ressourcen, die KI definieren und ihre Funktionsweise anschaulich erläutern, z. B. Erklärvideos (etwa [dieses](https://youtu.be/LPZh9BOjkQs)) oder Online-Kurse (etwa beim [KI-Campus](https://ki-campus.org/lernangebote/kurse/ki-fuer-alle-1)).

## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```