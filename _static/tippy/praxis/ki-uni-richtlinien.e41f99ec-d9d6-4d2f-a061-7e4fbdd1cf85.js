selector_to_html = {"a[href=\"../abkuerzungen.html#term-KI\"]": "<dt id=\"term-KI\">KI</dt><dd><p>K\u00fcnstliche Intelligenz (vgl. <a class=\"reference internal\" href=\"../praxis/kuenstliche-intelligenz.html\"><span class=\"std std-doc\">K\u00fcnstliche Intelligenz</span></a>)</p></dd>", "a[href=\"#beispiele-fur-weitere-richtlinien\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiele f\u00fcr weitere Richtlinien<a class=\"headerlink\" href=\"#beispiele-fur-weitere-richtlinien\" title=\"Link to this heading\">#</a></h2><p><strong>Offene und eigenverantwortliche Tool-Nutzung im Rahmen von Lehrveranstaltungen:</strong>\nChristian Spannagel, \u201eRules for Tools\u201c, Version 2.3 (3. Januar 2025),\n<a class=\"github reference external\" href=\"https://github.com/dunkelmunkel/scientific-work/blob/main/rulesfortools/rulesfortools.pdf\">dunkelmunkel/scientific-work</a></p>", "a[href=\"#freigabeerklarung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Freigabeerkl\u00e4rung<a class=\"headerlink\" href=\"#freigabeerklarung\" title=\"Link to this heading\">#</a></h2><p>Die Universit\u00e4t Erfurt stellt eine <a class=\"reference external\" href=\"https://www.uni-erfurt.de/studium/studienservices/digitales-lernen-lehren/neue-ki-freigabeerklaerung-orientierungshilfen\">Freigabeerkl\u00e4rung als anpassbare Vorlage</a> zur Verf\u00fcgung. Darin legen Lehrende fest, in welchem Umfang und unter welchen Bedingungen KI-Tools in Lehrveranstaltungen und Pr\u00fcfungen genutzt werden d\u00fcrfen. Seit dem Wintersemester 2026/27 ist ausschlie\u00dflich diese Fassung zu verwenden.</p><p>Lesen Sie die Erkl\u00e4rung und \u00fcberlegen Sie:</p>", "a[href=\"#ki-richtlinien-an-der-universitat\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">KI-Richtlinien an der Universit\u00e4t<a class=\"headerlink\" href=\"#ki-richtlinien-an-der-universitat\" title=\"Link to this heading\">#</a></h1><p>Um einen verantwortungsvollen und transparenten Umgang mit <a class=\"reference internal\" href=\"../abkuerzungen.html#term-KI\"><span class=\"xref std std-term\">KI</span></a>-Systemen sicherzustellen, werden an vielen Universit\u00e4ten  KI-Richtlinien erarbeitet. Diese sollen Orientierung bieten und wissenschaftliche  Grundprinzipien \u2013 wie wissenschaftliche Integrit\u00e4t, Fairness und Datenschutz \u2013 sicherstellen.</p><p>Die Universit\u00e4t Erfurt hat 2025 sowohl f\u00fcr Studierende als auch f\u00fcr Lehrende Richtlinien verfasst:</p>"}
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
