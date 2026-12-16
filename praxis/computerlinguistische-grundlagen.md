# Grundlagen der Computerlinguistik 
Zwar beschäftigt sich die Computerlinguistik mit der computergestützten Verarbeitung natürlicher Sprache primär zur Bearbeitung sprachtheoretischer Fragestellungen, ihre speziellen Methoden und Analyseverfahren lassen sich jedoch gewinnbringend in die Geschichtswissenschaft übertragen. Sie ermöglichen es, große Mengen historischer Texte systematisch und effizient zu analysieren. 


## Textvorverarbeitung
Die Textvorverarbeitung stellt einen ersten entscheidenden Schritt dar: Unstrukturierte Textdaten werden so aufbereitet, dass sie maschinell auswertbar sind und weitere Analysen darauf durchgeführt werden können. 

### Tokenisierung
Zentral für die Textvorverarbeitung ist die Tokenisierung, also das Zerlegen eines Textes in kleinere Einheiten (*Tokens*), meistens auf Wortebene, wie in {numref}`tokenization` dargestellt. 

```{figure} ../img/tokenization.drawio.png
:alt: Der Satz The quick brown fox jumps over the lazy dog wird in neun einzelne Tokens zerlegt, eines pro Wort
:name: tokenization
:align: left

Tokenisierung des Satzes "The quick brown fox jumps over the lazy dog.", basierend auf Leerzeichen
```
<br/>

Gerade bei historischen Texten kann die Tokenisierung aufgrund von Variation in Rechtschreibung, Worttrennung etc. herausfordernd sein. 

### Normalisierung
Aufgrund dieser Heterogenitäten ist Normalisierung bei historischen Texten besonders relevant. Im Rahmen der Normalisierung werden historische oder individuelle Schreibweisen an eine standardisierte Norm angepasst (s. auch [Digitale Editionen](digitale-editionen.md)).

#### Beispiel [[Quelle]](https://zenodo.org/records/13881575)
| Original   | normalisierte Variante    |
| ----------- | ----------- |
| Eʒ ſind Burgermeiſter woꝛden her Peter haller   | Ez sind burgermeister worden her Peter Haller   |


## Morphologische Analyse
Die Morphologie, ein Teilgebiet der Grammatik, beschäftigt sich mit der inneren Struktur von Wörtern. 

### Lemmatisierung
Im Zuge der Lemmatisierung werden verschiedene Wortformen ihren Grundformen (*Lemma*) zugeordnet, wie in {numref}`lemmatization` ersichtlich. Dieser Schritt ist u. a. essenziell für Suchanfragen, Häufigkeitsauswertungen oder Themenmodellierung.

```{figure} ../img/lemmatization.drawio.png
:alt: Wortformen und ihre Lemmata: The wird zu the, quicker zu quick, foxes zu fox, were zu be, jumping zu jump; brown, over, the und dog bleiben unverändert
:name: lemmatization
:align: left

Lemmatisierung des Satzes "The quicker brown foxes were jumping over the dog."
```
<br/>

### Part-of-Speech-Tagging
Das Part-of-Speech-Tagging (*POS-Tagging*) weist jedem Wort eine Wortart zu (s. {numref}`pos-tagging`), was beispielsweise ermöglicht, Sprachwandelprozesse nachzuvollziehen. 
```{figure} ../img/pos-tagging.drawio.png
:alt: Jedem Wort des Satzes ist eine Wortart zugeordnet: The DET, quick ADJ, brown ADJ, fox N, jumps V, over PREP, the DET, lazy ADJ, dog N
:name: pos-tagging
:align: left

POS-Tagging am Beispiel des Satzes "The quick brown fox jumps over the lazy dog."
```
<br/>

## Syntax-Parsing
Beim Syntax-Parsing wird die grammatische Struktur eines Satzes ermittelt und die Beziehungen zwischen den einzelnen Satzteilen und Wörtern werden analysiert, wie in {numref}`syntax-parsing` illustriert.
```{figure} ../img/syntax-parsing.png
:alt: Syntaxbaum: Der Satz gliedert sich in eine Nominalphrase (The quick fox) und eine Verbalphrase. Diese besteht aus dem Verb jumps und einer Präpositionalphrase aus over und der Nominalphrase the lazy dog
:name: syntax-parsing
:align: left

Syntax-Parsing am Beispiel des Satzes "The quick fox jumps over the lazy dog."
```
<br/>


## Semantische Verfahren
Semantische Verfahren stehen syntaktischen, sich auf grammatische Eigenschaften beziehenden, rein formalen Verfahren gegenüber, indem sie sich mit der Bedeutung von Wörtern und ihren Beziehungen zueinander befassen. Sie sind daher zentral auch für quantitative Ansätze in der Geschichtswissenschaft, da sie ein tiefergehendes Verständnis der inhaltlichen Zusammenhänge von Texten ermöglichen. 

### Kookkurrenzen und Kollokationen
*Kookkurrenz* bezeichnet das gemeinsame Auftreten zweier Wörter, je nach Untersuchungskontext entweder in direkter Nachbarschaft oder innerhalb eines Satzes. Eine *Kollokation* ist hierbei eine feste oder häufig wiederkehrende Wortverbindung (z. B. *Katze* und *miauen*). Durch die Analyse von Kookkurrenzen lassen sich Schlüsselbegriffe und thematische Assoziationen herausarbeiten. 



### Wortvektoren und Embeddings
Wortvektoren und Embeddings gehören zur semantischen Modellierung. Sie ordnen jedem Wort einen mehrdimensionalen Vektor zu, der dessen Bedeutung numerisch repräsentiert. So können semantische Ähnlichkeiten und Bedeutungsverschiebungen quantitativ erfasst werden. {numref}`word2vec` visualisiert beispielsweise Wortvektoren zu den Themenfeldern *Natur*, *Kunst* und *Mensch* aus einem Romankorpus {cite:p}`schumacherWord2vec2023`.

```{figure} ../img/word2vec.png
:alt: Streudiagramm mit Wörtern aus Romanen der Jahre 1780 bis 1850, farbig nach den Themenfeldern Natur, Kunst und Mensch. Wörter aus demselben Themenfeld liegen meist nah beieinander, etwa Mensch-Wörter wie Volk, Soldat und Dichter links, Kunst-Wörter wie Malerei, Philosophie und Sprache unten in der Mitte
:name: word2vec
:align: left

Visualisierung der Wortvektoren zu den Themenfeldern *Natur*, *Kunst* und *Mensch* innerhalb eines Romankorpus, Graphik erstellt von Mareike Schumacher {cite:p}`schumacherWord2vec2023`, Lizenz CC BY-SA 3.0.
```
<br/>

## Korpora
Korpora sind strukturierte Sammlungen von Texten, die als Grundlage für computerlinguistische Analysen dienen. Dabei sind neben der reinen Textmenge auch die Qualität und Art der Annotationen entscheidend: Morphologische, syntaktische oder semantische Annotationen bereichern die Korpora um linguistische Metainformationen, die auch historische Auswertungen unterstützen können. Die Bereitstellung der Daten in standardisierten Formaten (wie z. B. [XML](../theorie/xml.md) oder {term}`JSON`), angereichert mit aussagekräftigen Metadaten, ist essenziell, um die Nachvollziehbarkeit und Wiederverwendbarkeit der Daten gemäß den {term}`FAIR`-Prinzipien (s. [Forschungsdaten](forschungsdaten.md)) zu gewährleisten.

Digitale Ressourcen, die (historische) Korpora zur Verfügung stellen, sind u. a.: 
- [Deutsches Textarchiv](https://www.deutschestextarchiv.de/)
- [Digitales Wörterbuch der deutschen Sprache](https://www.dwds.de/)
- [Corpus of Historical American English](https://www.english-corpora.org/coha/)

## Literatur und weiterführende Informationen
- Melanie Andresen. Computerlinguistische Methoden für die Digital Humanities: eine Einführung für Geisteswissenschaftler:innen. Narr Francke Attempto 2024.
- Word Embeddings in NLP: https://www.geeksforgeeks.org/nlp/word-embeddings-in-nlp/

### Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```