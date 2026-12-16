selector_to_html = {"a[href=\"../abkuerzungen.html#term-KI\"]": "<dt id=\"term-KI\">KI</dt><dd><p>K\u00fcnstliche Intelligenz (vgl. <a class=\"reference internal\" href=\"../praxis/kuenstliche-intelligenz.html\"><span class=\"std std-doc\">K\u00fcnstliche Intelligenz</span></a>)</p></dd>", "a[href=\"#texte-schreiben-mit-ki\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Texte schreiben mit KI<a class=\"headerlink\" href=\"#texte-schreiben-mit-ki\" title=\"Link to this heading\">#</a></h1><p>Chatbots wie ChatGPT\u00a0und <a class=\"reference external\" href=\"https://mistral.ai\">Mistral</a>\u00a0haben neue Wege und Praktiken der Texterstellung er\u00f6ffnet. Als <a class=\"reference internal\" href=\"../abkuerzungen.html#term-KI\"><span class=\"xref std std-term\">KI</span></a>-basierte Sprachmodelle werden sie in vielf\u00e4ltigen Bereichen eingesetzt \u2013 in Unternehmen, im Marketing, im Journalismus und in der Wissenschaft.</p><p>Wesentliche\u00a0Einsatzfelder von KI beim Schreiben in verschiedenen Schreibphasen sind:</p>", "a[href=\"#literaturhinweise\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Literaturhinweise<a class=\"headerlink\" href=\"#literaturhinweise\" title=\"Link to this heading\">#</a></h2><p>Isabella Buck, Wissenschaftliches Schreiben mit KI. Konstanz, 2025 (1. Aufl.). <a class=\"reference external\" href=\"https://doi.org/10.36198/9783838563657\">https://doi.org/10.36198/9783838563657</a></p>", "a[href=\"#was-gilt-es-zu-beachten-produktiver-und-reflektierter-einsatz\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Was gilt es zu beachten? \u2013 Produktiver und reflektierter Einsatz<a class=\"headerlink\" href=\"#was-gilt-es-zu-beachten-produktiver-und-reflektierter-einsatz\" title=\"Link to this heading\">#</a></h2><p>KI-Systeme k\u00f6nnen Inhalte zwar sprachlich korrekt formulieren, sie sind aber inhaltlich nicht immer zuverl\u00e4ssig und erzeugen keine Erkenntnisse. Stattdessen kombinieren sie bestehende Informationen auf statistischer Grundlage und ohne Quellenbewusstsein oder Kontextverst\u00e4ndnis. Dadurch besteht die Gefahr von sachlichen Fehlern, unkritischen Darstellungen oder von ungewollten Plagiaten.</p><p>Um KI-gest\u00fctzte Tools sinnvoll zu nutzen, ist ein reflektierter Umgang n\u00f6tig. Hierf\u00fcr gilt insbesondere:</p>"}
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
