# Grundlagen Python
 
Python ist eine weit verbreitete Programmiersprache, die auf unterschiedlichen Betriebssystemen läuft. Ihre Syntax gilt als vergleichsweise leicht lesbar, weshalb sie häufig für den Einstieg in die Programmierung verwendet wird. Aufgrund ihrer Verbreitung gibt es zahlreiche Programmbibliotheken, die den Funktionsumfang erweitern, sowie viele Dokumentationen und Lernmaterialien.

In den Digital Humanities wird Python unter anderem für Textanalyse, Datenverarbeitung, Web Scraping, Visualisierung und Verfahren des maschinellen Lernens eingesetzt. Andere Sprachen sind dort ebenfalls verbreitet, etwa R für statistische Auswertungen oder {term}`XSLT` und XQuery für die Verarbeitung von {term}`XML`.

Dieses Kapitel gibt einen kurzen Überblick über Kernkonzepte. Eine ausführliche Einführung in Python mit Übungen bietet die Open Educational Resource [Python](https://dh-erfurt.github.io/python/) der Professur für Digital Humanities.

## Was ist Programmierung?

Programmierung bezeichnet die Tätigkeit, Computerprogramme zu erstellen. Ein Programm besteht aus einer Folge von Anweisungen, die den Regeln einer Programmiersprache folgen und einen Computer eine Aufgabe ausführen oder ein Problem lösen lassen. Da Computer nur einfache und eindeutige Anweisungen verarbeiten können, muss jede Aufgabe in entsprechend kleine Schritte zerlegt werden.

Anweisungen lassen sich auf unterschiedliche Weise aufbauen und strukturieren. Diese Programmierstile werden als *Programmierparadigmen* bezeichnet. Sie unterscheiden sich darin, wie sie statische Programmelemente wie Variablen, Objekte und Methoden sowie dynamische Elemente wie Zuweisungen und den Kontrollfluss eines Programms repräsentieren. Über das Schreiben von Code hinaus umfasst Programmieren das Testen und Dokumentieren, den Umgang mit Fehlern und Fehlermeldungen und nicht zuletzt ein Verständnis dafür, wie Software funktioniert. Gerade dieses Verständnis ist für die Werkzeugkritik in den Digital Humanities von Bedeutung (vgl. [Digitale Quellenkritik](../dh/digitale-quellenkritik.md)).

## Die Programmiersprache Python

Python wurde Anfang der 1990er Jahre von Guido van Rossum am Centrum Wiskunde & Informatica in den Niederlanden entwickelt, die erste Vollversion erschien 1994 ([History and License](https://docs.python.org/3/license.html)). Bei der Entwicklung stand die Lesbarkeit des Codes im Vordergrund, was sich in einer vergleichsweise kleinen Zahl von Schlüsselwörtern und der Strukturierung durch Einrückungen zeigt. Für die Digital Humanities sind unter den zahlreichen Programmbibliotheken etwa *pandas* für die Arbeit mit Tabellen, *lxml* für die Verarbeitung von XML und {term}`TEI` oder *spaCy* für die Sprachverarbeitung relevant (vgl. [NLP-Methoden in der Digital History](../praxis/nlp-methoden-in-der-digital-history.md)).

## Grundlegende Syntax

Der Einstieg in eine Programmiersprache beginnt traditionell mit einem Programm, das einen Text ausgibt:

```python
print("Hallo Welt!")
```

Werte lassen sich in *Variablen* speichern, die über einen Namen angesprochen werden. Mit `=` wird einer Variable ein Wert zugewiesen. Python erkennt dabei selbst, um welchen *Datentyp* es sich handelt, etwa um eine ganze Zahl (`int`), eine Dezimalzahl (`float`) oder eine Zeichenkette (`str`). Kommentare werden mit `#` eingeleitet und vom Programm ignoriert.

```python
# Angaben zu einem Brief
absender = "Rat der Stadt Nürnberg"
jahr = 1421

print(absender)
print(jahr + 1)
```

Mit Vergleichsoperatoren wie `>` oder `<` und der `if`-Anweisung lässt sich steuern, unter welcher Bedingung welcher Teil eines Programms ausgeführt wird:

```python
if jahr < 1500:
    print("Der Brief stammt aus dem Mittelalter.")
else:
    print("Der Brief stammt aus der Frühen Neuzeit oder später.")
```

Für Zeichenketten stellt Python zahlreiche *Methoden* bereit. Methoden sind Funktionen, die an ein Objekt gebunden sind und über einen Punkt aufgerufen werden:

```python
text = "Python ist eine weit verbreitete Programmiersprache."

print(text.count("e"))         # Wie oft kommt "e" vor?
print(text.replace(" ", "-"))  # Leerzeichen durch Bindestriche ersetzen
```

## Zeichenkodierung

Für die Arbeit mit historischen Texten ist ein Verständnis der Zeichenkodierung unerlässlich. Computer speichern jedes Zeichen als Folge von *Bits*, also von Werten, die nur 0 oder 1 sein können. Der Begriff geht auf einen Vorschlag von John W. Tukey zurück und wurde 1948 von Claude Shannon in die Informationstheorie eingeführt {cite:p}`Shannon1948`. Acht Bits bilden ein *Byte*. Eine Zeichenkodierung legt fest, welche Bitfolge für welches Zeichen steht.

Der in den 1960er Jahren entstandene *American Standard Code for Information Interchange* (ASCII) verwendet sieben Bits und kann damit 128 Zeichen darstellen, die lateinischen Buchstaben ohne Umlaute, Ziffern und Steuerzeichen. Der seit Ende der 1980er Jahre entwickelte Standard [Unicode](https://home.unicode.org) weist dagegen jedem Zeichen aller Schriftsysteme einen eindeutigen *Codepoint* zu, etwa U+00E4 für »ä«, und umfasst inzwischen weit über 100.000 Zeichen. Die verbreitetste Speicherform ist *{term}`UTF-8`*, die sich als Standard im Web durchgesetzt hat.

Fehler in der Kodierung führen zu falsch oder gar nicht dargestellten Zeichen. Bei historischen Texten kommt hinzu, dass sie Zeichen enthalten, die heute nicht mehr gebräuchlich sind, etwa das lange s (ſ) oder Abkürzungszeichen mittelalterlicher Handschriften. Für solche Zeichen gibt es eigene Unicode-Codepoints und ergänzende Empfehlungen wie die der [Medieval Unicode Font Initiative](https://mufi.info). Ob sie beibehalten oder normalisiert werden, ist eine Entscheidung der Datenmodellierung, die dokumentiert werden sollte (vgl. [Forschungsdaten](../praxis/forschungsdaten.md)).

## Ressourcen

- [Offizielle Python-Dokumentation](https://www.python.org/doc)
- [W3Schools Python Tutorial](https://www.w3schools.com/python) mit kurzen Erklärungen und Codebeispielen zum direkten Ausprobieren
- [openHPI: Python – schnell und intensiv Programmieren lernen](https://open.hpi.de/courses/python2024)
- [freeCodeCamp](https://www.freecodecamp.org) mit kostenfreien Tutorials und Artikeln

## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```
