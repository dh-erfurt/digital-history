selector_to_html = {"a[href=\"../abkuerzungen.html#term-NLP\"]": "<dt id=\"term-NLP\">NLP</dt><dd><p>Natural Language Processing, computergest\u00fctzte Verarbeitung nat\u00fcrlicher Sprache (vgl. <a class=\"reference internal\" href=\"../praxis/natural-language-processing.html\"><span class=\"std std-doc\">Natural Language Processing</span></a>)</p></dd>", "a[href=\"#natural-language-processing\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Natural Language Processing<a class=\"headerlink\" href=\"#natural-language-processing\" title=\"Link to this heading\">#</a></h1><p><em>Natural Language Processing (<a class=\"reference internal\" href=\"../abkuerzungen.html#term-NLP\"><span class=\"xref std std-term\">NLP</span></a>)</em> ist eine Teildisziplin der Informatik, in der Methoden der k\u00fcnstlichen Intelligenz besonders relevant sind. Sie befasst sich damit, wie Computer nat\u00fcrliche Sprache interpretieren, analysieren und generieren k\u00f6nnen.</p><p>F\u00fcr die Digital Humanities ist <em>NLP</em> wesentlich, da es die automatisierte Verarbeitung gro\u00dfer Textmengen erm\u00f6glicht und so neue Perspektiven auf historische Quellen und kulturelle Artefakte er\u00f6ffnet. Typische <a class=\"reference internal\" href=\"../abkuerzungen.html#term-DH\"><span class=\"xref std std-term\">DH</span></a>-Methoden, die dem Bereich zugeordnet werden, sind z. B. <em>Named Entity Recognition</em>, <em>Topic Modelling</em> oder <em>Sentiment Analysis</em>, welche im Unterkapitel <a class=\"reference internal\" href=\"nlp-methoden-in-der-digital-history.html\"><span class=\"std std-doc\">NLP-Methoden in der Digital History</span></a> n\u00e4her vorgestellt werden.</p>", "a[href=\"../abkuerzungen.html#term-DH\"]": "<dt id=\"term-DH\">DH</dt><dd><p>Digital Humanities (vgl. <a class=\"reference internal\" href=\"../dh/digital-humanities-history.html\"><span class=\"std std-doc\">Digital Humanities und Digital History</span></a>)</p></dd>", "a[href=\"nlp-methoden-in-der-digital-history.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">NLP-Methoden in der Digital History<a class=\"headerlink\" href=\"#nlp-methoden-in-der-digital-history\" title=\"Link to this heading\">#</a></h1><p><em>Natural Language Processing (<a class=\"reference internal\" href=\"../abkuerzungen.html#term-NLP\"><span class=\"xref std std-term\">NLP</span></a>)</em> befasst sich damit, wie Computer nat\u00fcrliche Sprache interpretieren, analysieren und generieren k\u00f6nnen. F\u00fcr die Geschichtswissenschaft erm\u00f6glicht NLP neue M\u00f6glichkeiten der Erschlie\u00dfung gro\u00dfer Textmengen. Dabei reicht das Spektrum der Anwendungen von der Erkennung und Klassifizierung historischer Personen und Orte bis zur Analyse von Stimmungen, Schreibstilen oder sozialen Netzwerken.</p>", "a[href=\"computerlinguistische-grundlagen.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Grundlagen der Computerlinguistik<a class=\"headerlink\" href=\"#grundlagen-der-computerlinguistik\" title=\"Link to this heading\">#</a></h1><p>Zwar besch\u00e4ftigt sich die Computerlinguistik mit der computergest\u00fctzten Verarbeitung nat\u00fcrlicher Sprache prim\u00e4r zur Bearbeitung sprachtheoretischer Fragestellungen, ihre speziellen Methoden und Analyseverfahren lassen sich jedoch gewinnbringend in die Geschichtswissenschaft \u00fcbertragen. Sie erm\u00f6glichen es, gro\u00dfe Mengen historischer Texte systematisch und effizient zu analysieren.</p>"}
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
