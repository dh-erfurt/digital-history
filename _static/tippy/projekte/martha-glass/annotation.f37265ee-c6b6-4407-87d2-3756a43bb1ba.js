selector_to_html = {"a[href=\"#annotation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Annotation<a class=\"headerlink\" href=\"#annotation\" title=\"Link to this heading\">#</a></h1><p>Bevor ein Verfahren Emotionen in Texten erkennen kann, muss festgelegt werden, was \u00fcberhaupt erkannt werden soll. In diesem Block geht es um die Auszeichnung der Tagebuchtexte in XML, um verschiedene Annotationsschemata f\u00fcr Sentimente und Emotionen und um die Frage, wie aus den Annotationen mehrerer Personen ein Goldstandard entsteht, an dem sich automatische Verfahren messen lassen.</p>"}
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
