selector_to_html = {"a[href=\"#ressourcen-fur-das-selbststudium\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Ressourcen f\u00fcr das Selbststudium<a class=\"headerlink\" href=\"#ressourcen-fur-das-selbststudium\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#fachverbande-und-netzwerke\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fachverb\u00e4nde und Netzwerke<a class=\"headerlink\" href=\"#fachverbande-und-netzwerke\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#zentrale-digitale-zeitschriften\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zentrale Digitale Zeitschriften<a class=\"headerlink\" href=\"#zentrale-digitale-zeitschriften\" title=\"Link to this heading\">#</a></h2>", "a[href=\"../abkuerzungen.html#term-TEI\"]": "<dt id=\"term-TEI\">TEI</dt><dd><p>Text Encoding Initiative, Standard zur Auszeichnung von Texten in XML (vgl. <a class=\"reference internal\" href=\"../praxis/digitale-editionen.html\"><span class=\"std std-doc\">Digitale Editionen</span></a>)</p></dd>", "a[href=\"#weiterfuhrende-ressourcen\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Weiterf\u00fchrende Ressourcen<a class=\"headerlink\" href=\"#weiterfuhrende-ressourcen\" title=\"Link to this heading\">#</a></h1><p>Hier finden Sie Hinweise zu hilfreichen Ressourcen, Publikationen und Werkzeugen der Digital Humanities und Digital History und zu interessanten Projekten.</p>", "a[href=\"#digitale-tools-und-plattformen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Digitale Tools und Plattformen<a class=\"headerlink\" href=\"#digitale-tools-und-plattformen\" title=\"Link to this heading\">#</a></h2><p><strong>Transkription</strong></p>", "a[href=\"../abkuerzungen.html#term-DH\"]": "<dt id=\"term-DH\">DH</dt><dd><p>Digital Humanities (vgl. <a class=\"reference internal\" href=\"../dh/digital-humanities-history.html\"><span class=\"std std-doc\">Digital Humanities und Digital History</span></a>)</p></dd>", "a[href=\"../abkuerzungen.html#term-NFDI\"]": "<dt id=\"term-NFDI\">NFDI</dt><dd><p>Nationale Forschungsdateninfrastruktur (vgl. <a class=\"reference internal\" href=\"../praxis/forschungsdaten.html\"><span class=\"std std-doc\">Forschungsdaten</span></a>)</p></dd>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
