# Forschungsdaten
 
Forschungsdaten sind Daten, die im Verlauf oder als Ergebnis wissenschaftlicher Vorhaben entstehen. Dazu zählen Messdaten, Laborwerte, audiovisuelle Informationen, Texte, Surveydaten, Objekte aus Sammlungen oder Proben, aber auch Testverfahren, wie Fragebögen, Software und Simulationen, wie die Deutsche Forschungsgemeinschaft ({term}`DFG`) in ihren Leitlinien zum Umgang mit Forschungsdaten ([DFG-Leitlinien zum Umgang mit Forschungsdaten](https://www.dfg.de/resource/blob/172112/leitlinien-forschungsdaten.pdf)) beschreibt.
Forschungsdaten bilden die Grundlage für viele wissenschaftliche Analysen, Erkenntnisse und Veröffentlichungen. 

Ein Kernkriterium für die Nachnutzbarkeit von Forschungsdaten ist, dass sie der Forschungscommunity offen, frei lizenziert und dokumentiert verfügbar gemacht werden – als *Open Data*. Zur Bereitstellung und Speicherung dieser Daten sind leistungsfähige Infrastrukturen (Forschungsdateninfrastrukturen) erforderlich.

Dieses Kapitel gibt einen Überblick zu Forschungsdaten in den Geisteswissenschaften, zu den Prinzipien guter Datenpraxis ({term}`FAIR` und CARE), zum Forschungsdatenmanagement sowie zu Leitlinien und Infrastrukturen.

## Forschungsdaten in den Geisteswissenschaften

Was in den Geisteswissenschaften als Forschungsdaten gilt, ist weniger eindeutig als in den Natur- oder Sozialwissenschaften. Eine verbreitete Bestimmung stellt deshalb nicht die Art der Daten, sondern ihren Entstehungs- und Verwendungszusammenhang in den Mittelpunkt: Daten werden zu Forschungsdaten, sobald sie im Kontext einer Forschungsfrage gesammelt, beschrieben, ausgewertet oder erzeugt und maschinenlesbar aufbewahrt werden {cite:p}`Oltersdorf2016`. Für die Geschichtswissenschaft sind das etwa Transkriptionen und digitale Editionen, Datenbanken zu Personen oder Orten, annotierte Korpora oder Metadaten zu Quellenbeständen.

Eng damit verbunden ist der Ansatz *Collections as Data*. Er versteht digitale Sammlungen von Archiven, Bibliotheken und Museen nicht nur als Bestände, die man einzeln betrachtet, sondern als strukturierte und offen zugängliche Daten. Erst in dieser Form lassen sie sich quantitativ auswerten, visualisieren, mit anderen Beständen vernetzen oder als Trainingsdaten für Verfahren des maschinellen Lernens nutzen {cite:p}`Padilla2019`.

## Die FAIR-Prinzipien

Damit Forschungsdaten von anderen nachgenutzt werden können, sollen sie nach den FAIR-Prinzipien bereitgestellt werden {cite:p}`Wilkinson2016`. Diese richten sich ausdrücklich an Menschen und Maschinen gleichermaßen:

- **Findable** (auffindbar): Die Daten haben einen dauerhaften Identifikator wie einen {term}`DOI`, sind mit aussagekräftigen Metadaten beschrieben und in Suchsystemen auffindbar.
- **Accessible** (zugänglich): Die Daten sind über offene, standardisierte Wege abrufbar. Die Metadaten bleiben auch dann erhalten, wenn die Daten selbst nicht mehr zugänglich sind.
- **Interoperable** (interoperabel): Die Daten liegen in offenen Formaten vor, folgen etablierten Standards wie {term}`TEI` und verwenden kontrollierte Vokabulare und Normdaten wie die {term}`GND`.
- **Reusable** (nachnutzbar): Die Daten haben eine klare Lizenz, ihre Herkunft (Provenienz) ist dokumentiert und sie entsprechen den Standards des jeweiligen Fachs.

FAIR ist dabei nicht gleichbedeutend mit offen. Auch Daten, deren Zugang etwa aus rechtlichen oder ethischen Gründen beschränkt ist, können FAIR sein, sofern ihre Metadaten auffindbar sind und die Bedingungen des Zugangs transparent geregelt werden.

Ein Beispiel sind die [TEI-Dateien der hybriden Edition der Nürnberger Briefbücher](https://doi.org/10.5281/zenodo.17193587) auf Zenodo. Sie sind über einen DOI dauerhaft adressierbar, liegen in einem offenen Standardformat vor und stehen unter der Lizenz CC BY 4.0. Es lohnt sich, an einem solchen Datensatz zu prüfen, welche der vier Prinzipien erfüllt sind und wo Lücken bleiben.

## Die CARE-Prinzipien

Die FAIR-Prinzipien beschreiben vor allem technische und organisatorische Anforderungen. Die CARE-Prinzipien ergänzen sie um die Perspektive derjenigen, über die Daten erhoben werden {cite:p}`Carroll2020`. Sie wurden im Kontext indigener Datensouveränität entwickelt und stehen für *Collective Benefit* (gemeinschaftlicher Nutzen), *Authority to Control* (Kontrollrecht), *Responsibility* (Verantwortung) und *Ethics* (Ethik). Für die Geschichtswissenschaft sind sie überall dort relevant, wo Daten Personen oder Gemeinschaften betreffen, deren Interessen bei der Bereitstellung berücksichtigt werden müssen, etwa bei Zeitzeug\*inneninterviews oder bei Quellen zur Verfolgung im Nationalsozialismus (vgl. [KI und Erinnerungskultur](ki-erinnerungskultur.md)).

## Forschungsdatenmanagement

Unter Forschungsdatenmanagement versteht man alle Maßnahmen, die dafür sorgen, dass Forschungsdaten während und nach einem Projekt nutzbar bleiben. Dazu gehören insbesondere:

- **Dokumentation:** Datenmodell, Erfassungsrichtlinien und Versionen werden so beschrieben, dass andere die Daten verstehen und einordnen können.
- **Datenqualität:** Vollständigkeit und Konsistenz der Daten werden geprüft, Personen, Orte und Körperschaften werden nach Möglichkeit mit Normdaten verknüpft.
- **Nachhaltigkeit:** Die Daten werden in offenen Formaten gespeichert und in Repositorien wie [Zenodo](https://zenodo.org) veröffentlicht, die persistente Identifikatoren (DOI, URN) vergeben.
- **Lizenzen:** Eine offene Lizenz wie CC0 oder CC BY legt fest, unter welchen Bedingungen die Daten nachgenutzt werden dürfen.
- **Datenmanagementpläne:** Viele Förderer erwarten bereits bei der Antragstellung einen Plan, wie mit den Daten im Projekt umgegangen wird.

## Leitlinien und Infrastrukturen

Den Rahmen für den Umgang mit Forschungsdaten setzen Leitlinien auf verschiedenen Ebenen. Der Kodex der Deutschen Forschungsgemeinschaft zur guten wissenschaftlichen Praxis {cite:p}`DeutscheForschungsgemeinschaft2019` behandelt Forschungsdaten unter anderem in den Leitlinien zu rechtlichen und ethischen Rahmenbedingungen (Leitlinie 10), zur Herstellung von öffentlichem Zugang zu Forschungsergebnissen (Leitlinie 13) und zur Archivierung (Leitlinie 17). Hinzu kommen die eingangs genannten Leitlinien der DFG zum Umgang mit Forschungsdaten sowie die Handlungsempfehlungen einzelner Hochschulen, an denen sich Forschende vor Ort orientieren können.

Für den Aufbau gemeinsamer Infrastrukturen hat sich in Deutschland die Nationale Forschungsdateninfrastruktur ({term}`NFDI`) etabliert. Für die Geschichtswissenschaft sind vor allem die Konsortien [NFDI4Memory](https://4memory.de) für die historisch arbeitenden Wissenschaften, [NFDI4Objects](https://www.nfdi4objects.net) für die Forschung zu materiellen Hinterlassenschaften und [Text+](https://text-plus.org) für text- und sprachbasierte Forschungsdaten relevant. Einen allgemeinen Einstieg in Fragen des Forschungsdatenmanagements bietet die Plattform [forschungsdaten.info](https://forschungsdaten.info).


## Literaturhinweise

Fabian Cremer, Marina Lemaire, Katrin Moeller, Clio-Guide: Forschungsdaten, in: Clio Guide – Ein Handbuch zu digitalen Ressourcen für die Geschichtswissenschaften, hrsg. von Silvia Daniel, Wilfried Enderle, Rüdiger Hohls, Thomas Meyer, Jens Prellwitz, Claudia Prinz, Annette Schuhmann, Silke Schwandt, 3. erw. und aktualisierte Aufl., Berlin 2023–2024, https://doi.org/10.60693/hqgv-qz86

Ulrich Herb, Heinz Pampel, E 10 Open Access. Grundlagen der Informationswissenschaft, edited by Rainer Kuhlen, Dirk Lewandowski, Wolfgang Semar and Christa Womser-Hacker, Berlin, Boston: De Gruyter Saur, 2023, pp. 715-726. https://doi.org/10.1515/9783110769043-061

Heike Neuroth, B 17 Forschungsdaten. Grundlagen der Informationswissenschaft, edited by Rainer Kuhlen, Dirk Lewandowski, Wolfgang Semar and Christa Womser-Hacker, Berlin, Boston: De Gruyter Saur, 2023, pp. 339-350. https://doi.org/10.1515/9783110769043-029.

Tobias Siebenlist, E 11 Open Data. Grundlagen der Informationswissenschaft, edited by Rainer Kuhlen, Dirk Lewandowski, Wolfgang Semar and Christa Womser-Hacker, Berlin, Boston: De Gruyter Saur, 2023, pp. 727-734. https://doi.org/10.1515/9783110769043-062

Informationsplattform zu Forschungsdaten, hrsg. von der Universität Konstanz, https://forschungsdaten.info

## Zitierte Literatur
```{bibliography}
:filter: docname in docnames
```
