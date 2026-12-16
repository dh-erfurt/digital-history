# Grundlagen Webentwicklung
 
Webentwicklung ist nicht nur ein technisches Mittel zur Präsentation geisteswissenschaftlicher Inhalte, sondern sie beeinflusst auch, *wie* Wissen dargestellt, vermittelt und rezipiert wird. Dementsprechend sind Grundkenntnisse in der Webentwicklung für digitale Geisteswissenschaftler\*innen unumgänglich.

Das Kapitel gibt eine Einführung in {term}`HTML` und {term}`CSS`.

## Das World Wide Web

Das World Wide Web geht auf einen Vorschlag zurück, den Tim Berners-Lee 1989 am Forschungszentrum CERN vorlegte ([Information Management: A Proposal](https://www.w3.org/History/1989/proposal.html)). 1991 ging dort die [erste Website](http://info.cern.ch/hypertext/WWW/TheProject.html) online. Das Web beruht auf drei Basiskomponenten: der Auszeichnungssprache HTML für die Dokumente, dem Übertragungsprotokoll {term}`HTTP` und den Uniform Resource Identifiers ({term}`URIs <URI>`), mit denen sich Ressourcen eindeutig adressieren lassen. Sein wesentliches Kennzeichen sind Hyperlinks, über die ein Dokument auf ein anderes verweisen kann, auch wenn dieses auf einem anderen Server liegt. Die lineare Struktur des Textes wird dadurch zugunsten eines Netzwerks von Informationen aufgebrochen.

## HTML

Die *Hypertext Markup Language* (HTML) bezeichnete Dave Raggett, einer ihrer frühen Entwickler, als „publishing language of the World Wide Web“ ([Raggett on HTML 4](https://www.w3.org/People/Raggett/book4/ch01.html)). HTML ist eine textbasierte Auszeichnungssprache, die die Struktur eines Dokuments beschreibt, nicht aber sein Aussehen. Webbrowser interpretieren den HTML-Code und stellen die Inhalte entsprechend dar. Die Sprache wird heute als *HTML Living Standard* von der Web Hypertext Application Technology Working Group (WHATWG) gepflegt ([HTML-Spezifikation](https://html.spec.whatwg.org)). Wie in {term}`XML` gilt, dass Elemente ineinander geschachtelt sein können, sich aber nicht überschneiden dürfen. Anders als in XML sind die Namen der Elemente jedoch fest vorgegeben (vgl. [XML und TEI](xml.md)).

Jedes HTML-Dokument folgt einem Grundgerüst. Der Kopfbereich (`<head>`) enthält Informationen über das Dokument, etwa Zeichenkodierung und Titel, die vor allem der automatischen Verarbeitung dienen. Der Körper (`<body>`) enthält den sichtbaren Inhalt:

```html
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Historische Dokumente</title>
  </head>
  <body>
    <h1>Historische Dokumente</h1>
    <p>Eine Auswahl von Quellen aus dem Stadtarchiv.</p>
    <ul>
      <li>Urkunden</li>
      <li>Briefe</li>
    </ul>
    <p>Mehr dazu auf der <a href="https://www.uni-erfurt.de">Website der Universität Erfurt</a>.</p>
  </body>
</html>
```

Die Angabe `lang="de"` teilt Suchmaschinen und Screenreadern die Sprache des Dokuments mit, `charset="UTF-8"` die Zeichenkodierung (vgl. [Grundlagen Python](python.md)). Überschriften werden mit `<h1>` bis `<h6>` ausgezeichnet, Absätze mit `<p>`, Listen mit `<ul>` oder `<ol>` und Links mit `<a>`, wobei das Attribut `href` das Ziel angibt. Für eine barrierearme Gestaltung sollte der Linktext das Ziel klar benennen, statt nur „hier klicken“ zu lauten.

### Semantisches HTML

Neben Elementen, die nur der Gliederung oder Gestaltung dienen wie `<div>` und `<span>`, kennt HTML *semantische* Elemente, die den Inhalt näher beschreiben. `<header>` und `<footer>` kennzeichnen Kopf- und Fußbereich, `<nav>` die Navigation, `<main>` den Hauptinhalt einer Seite, `<section>` einen thematisch abgeschlossenen Abschnitt und `<article>` einen eigenständigen Inhalt. Ein solches Markup erleichtert es Screenreadern, sich auf einer Seite zu orientieren, und verbessert die automatische Verarbeitung durch Suchmaschinen. Zugleich macht es den Code für andere nachvollziehbarer. Ergänzend beschreibt die Spezifikation [WAI-ARIA](https://www.w3.org/WAI/standards-guidelines/aria/) Attribute, mit denen sich Elemente für assistive Technologien zusätzlich kennzeichnen lassen.

## CSS

Die *Cascading Style Sheets* (CSS) legen fest, wie die Elemente eines Dokuments dargestellt werden ([W3C: Cascading Style Sheets](https://www.w3.org/Style/CSS)). Die Trennung von Struktur und Gestaltung hält den HTML-Code übersichtlich und erlaubt eine zentrale Pflege des Layouts. Zudem lässt sich dasselbe Dokument auf diese Weise für verschiedene Ausgabemedien unterschiedlich gestalten. CSS kann zwar direkt im HTML-Element angegeben werden, üblicherweise wird es aber in einer eigenen Datei abgelegt und im Kopfbereich eingebunden:

```html
<link rel="stylesheet" href="css/style.css">
```

Eine CSS-Regel besteht aus einem *Selektor*, der bestimmt, welche Elemente gestaltet werden, und einer oder mehreren Eigenschaften mit ihren Werten. Ein Element-Selektor wählt alle Elemente eines Typs aus, ein Klassen-Selektor (`.name`) alle Elemente mit einem bestimmten `class`-Attribut und ein ID-Selektor (`#name`) ein einzelnes Element mit einem bestimmten `id`-Attribut:

```css
h1 {
  color: #333333;
}

.ortsname {
  background-color: yellow;
}

#einleitung {
  font-size: 1.2rem;
}
```

Farben lassen sich über vordefinierte Namen, als Hexadezimalwerte oder als RGB-Werte angeben. Da Browser einzelne CSS-Eigenschaften unterschiedlich unterstützen, kann dieselbe Seite in verschiedenen Browsern leicht abweichend aussehen. Welche Eigenschaften wo unterstützt werden, zeigt die Übersicht [Can I use](https://caniuse.com).

## Webtechnologien in den Digital Humanities

Für die Digital Humanities sind HTML und CSS vor allem deshalb relevant, weil digitale Editionen, Sammlungen und Projektwebsites in aller Regel im Browser präsentiert werden. Auf welchem Weg aus kodierten Quellen eine Webansicht entsteht, unterscheidet sich je nach Projekt. Lange verbreitet war die Umwandlung von {term}`TEI`-Dokumenten in HTML mithilfe von {term}`XSLT`. Daneben kommen heute eigens entwickelte Webanwendungen und Publikationsumgebungen wie [TEI Publisher](https://tei-publisher.org) zum Einsatz, außerdem Bibliotheken wie [CETEIcean](https://github.com/TEIC/CETEIcean), die TEI-Dokumente unmittelbar im Browser darstellen (vgl. [XML und TEI](xml.md)). Unabhängig vom gewählten Weg bleiben Grundkenntnisse in HTML und CSS nötig, um die Darstellung anzupassen, Barrierefreiheit zu gewährleisten und die Präsentation einer Edition kritisch beurteilen zu können. Wie Studierende eigene Briefeditionen als Webseiten umgesetzt haben, zeigt das Projekt [Von der Quelle zur webbasierten Präsentation](../projekte/scan-zu-html.md).

## Ressourcen

- [HTML-Spezifikation der WHATWG](https://html.spec.whatwg.org)
- [SELFHTML](https://wiki.selfhtml.org/wiki/HTML) mit deutschsprachigen Tutorials zu HTML und CSS
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML) von Mozilla
- [Markup Validation Service](https://validator.w3.org) des W3C zur Prüfung von HTML-Dokumenten
