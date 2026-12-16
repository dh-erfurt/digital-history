# Research Software Engineering (RSE)
 
Research Software Engineering ({term}`RSE`) ist ein interdisziplinäres Feld an der Schnittstelle zwischen Forschung und Softwareentwicklung. RSE beschreibt die systematische Entwicklung und Pflege von Software, die für den Einsatz in der Forschung genutzt oder erstellt wird.
Auch in den Digital Humanities gibt es entsprechende Communities, etwa die [AG Research Software Engineering im DHd-Verband](https://dh-rse.github.io), die „die Position von Softwareentwickler_innen in den Geistes- und Kulturwissenschaften stärken und ihre Forschungsbeiträge innerhalb der Digital Humanities besser sichtbar machen“ will.

## Forschungssoftware

Als Forschungssoftware gilt Software, die im Forschungsprozess entsteht oder für ihn eingesetzt wird. Das reicht von kurzen Skripten, mit denen Daten bereinigt oder ausgewertet werden, über Werkzeuge wie Transkriptions- oder Annotationsumgebungen bis zu Infrastrukturen, auf denen digitale Editionen oder Sammlungen veröffentlicht werden. In der Digital History ist Software damit häufig selbst Teil der Forschungsergebnisse: Wer etwa mit einem eigenen Skript ein Korpus auswertet, kann die Ergebnisse nur nachvollziehbar machen, wenn auch das Skript zugänglich und verständlich ist.

Forschungssoftware unterscheidet sich von kommerzieller Software vor allem in ihren Entstehungsbedingungen. Sie wird oft in befristeten Projekten von Forschenden entwickelt, die keine Ausbildung in der Softwareentwicklung haben, und nach Projektende häufig nicht weiter gepflegt. Eine Bestandsaufnahme für Deutschland beschreibt fehlende Stellen, Karrierewege und Finanzierung als zentrale Probleme für nachhaltige Forschungssoftware {cite:p}`Anzt2021`.

## Research Software Engineers

Die Bezeichnung *Research Software Engineer* entstand Anfang der 2010er Jahre in Großbritannien, um Personen sichtbar zu machen, die Forschungssoftware entwickeln, aber weder in klassischen wissenschaftlichen noch in reinen IT-Laufbahnen verortet sind. Cohen u. a. beschreiben das Feld anhand von vier Bereichen: der Softwareentwicklung selbst, dem Aufbau von Communities, der Aus- und Weiterbildung sowie der Wissenschaftspolitik, die Anerkennung und Stellen für RSE schaffen soll {cite:p}`Cohen2021`. In Deutschland vertritt der Verein [de-RSE](https://de-rse.org) diese Anliegen.

In Projekten der Digital History arbeiten Research Software Engineers mit Fachwissenschaftler\*innen und Einrichtungen wie Bibliotheken und Archiven zusammen. Ihre Aufgabe besteht nicht nur in der Umsetzung, sondern auch in der gemeinsamen [Modellierung](modellierung.md) von Daten und Arbeitsabläufen. Damit stehen sie an der Schnittstelle zwischen Geisteswissenschaften und Informatik, die für die Digital Humanities insgesamt prägend ist (vgl. [Digital Humanities und Digital History](../dh/digital-humanities-history.md)).

## Gute Praxis für Forschungssoftware

Auch wer nur gelegentlich eigene Skripte schreibt, etwa in [Python](python.md), kann einige Grundsätze der Softwareentwicklung übernehmen. Dazu gehören die Versionsverwaltung mit Git, eine Dokumentation, die erklärt, wofür der Code gedacht ist und wie er ausgeführt wird, sowie eine Lizenz, die regelt, ob und wie andere ihn nachnutzen dürfen.

In Anlehnung an die {term}`FAIR`-Prinzipien für Forschungsdaten {cite:p}`Wilkinson2016` wurden FAIR-Prinzipien für Forschungssoftware formuliert {cite:p}`Barker2022`. Sie berücksichtigen, dass Software ausführbar ist, sich weiterentwickelt und von anderer Software abhängt (vgl. [Forschungsdaten](../praxis/forschungsdaten.md)). Software soll außerdem wie andere Forschungsleistungen zitiert werden können {cite:p}`Smith2016`. Praktisch lässt sich das umsetzen, indem ein Repository mit einer Datei im [Citation File Format](https://citation-file-format.github.io) versehen und einzelne Versionen etwa über Zenodo mit einem {term}`DOI` archiviert werden.

## Zitierte Literatur

```{bibliography}
:filter: docname in docnames
```
