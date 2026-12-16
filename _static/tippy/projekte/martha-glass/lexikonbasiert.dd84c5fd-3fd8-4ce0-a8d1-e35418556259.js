selector_to_html = {"a[href=\"#lexikonbasierte-verfahren\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Lexikonbasierte Verfahren<a class=\"headerlink\" href=\"#lexikonbasierte-verfahren\" title=\"Link to this heading\">#</a></h1><p>Lexikonbasierte Verfahren ordnen einzelnen W\u00f6rtern feste Werte f\u00fcr Sentimente oder Emotionen zu und berechnen daraus einen Wert f\u00fcr den ganzen Text. Dieser Block stellt g\u00e4ngige Sentiment- und Emotionslexika vor, wendet sie auf die Tageb\u00fccher an und vergleicht die Ergebnisse mit dem Goldstandard.</p>"}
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
