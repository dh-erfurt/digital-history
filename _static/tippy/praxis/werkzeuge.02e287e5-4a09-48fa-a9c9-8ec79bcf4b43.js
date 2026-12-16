selector_to_html = {"a[href=\"../abkuerzungen.html#term-KI\"]": "<dt id=\"term-KI\">KI</dt><dd><p>K\u00fcnstliche Intelligenz (vgl. <a class=\"reference internal\" href=\"../praxis/kuenstliche-intelligenz.html\"><span class=\"std std-doc\">K\u00fcnstliche Intelligenz</span></a>)</p></dd>", "a[href=\"#ki-chatbots\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">KI-Chatbots<a class=\"headerlink\" href=\"#ki-chatbots\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#literaturrecherche\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Literaturrecherche<a class=\"headerlink\" href=\"#literaturrecherche\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#arbeit-mit-eigenen-dokumenten-und-daten\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Arbeit mit eigenen Dokumenten und Daten<a class=\"headerlink\" href=\"#arbeit-mit-eigenen-dokumenten-und-daten\" title=\"Link to this heading\">#</a></h2>", "a[href=\"ki-werkzeugkritik.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">KI-Werkzeuge einordnen und bewerten<a class=\"headerlink\" href=\"#ki-werkzeuge-einordnen-und-bewerten\" title=\"Link to this heading\">#</a></h1><h2>Wie bewertet man KI-Tools?<a class=\"headerlink\" href=\"#wie-bewertet-man-ki-tools\" title=\"Link to this heading\">#</a></h2><p>Wie bewertet man Technologien und digitale Werkzeuge allgemein?</p><p>\u00dcberlegen Sie: <strong>Welche Fragen k\u00f6nnen als Leitfragen f\u00fcr die Bewertung von Werkzeugen dienen?</strong></p>", "a[href=\"#werkzeuge\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Werkzeuge<a class=\"headerlink\" href=\"#werkzeuge\" title=\"Link to this heading\">#</a></h1><p>Mit der fortschreitenden Entwicklung von <a class=\"reference internal\" href=\"../abkuerzungen.html#term-KI\"><span class=\"xref std std-term\">KI</span></a>-Technologien entstehen immer wieder neue Werkzeuge, die den wissenschaftlichen Arbeitsprozess unterst\u00fctzen. Einige dieser Tools werden hier aufgelistet (Stand: Dezember 2026). Die Liste ist nicht zwingend als Empfehlung zu verstehen. Wie sich solche Werkzeuge einordnen und bewerten lassen, zeigt das Kapitel <a class=\"reference internal\" href=\"ki-werkzeugkritik.html\"><span class=\"std std-doc\">KI-Werkzeuge einordnen und bewerten</span></a>.</p>"}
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
