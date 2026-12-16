selector_to_html = {"a[href=\"#brief-6-klage-vor-einem-heimlichen-gericht\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 6: Klage vor einem heimlichen Gericht<a class=\"headerlink\" href=\"#brief-6-klage-vor-einem-heimlichen-gericht\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Ronja H\u00e4hnlein</p><p>Der N\u00fcrnberger B\u00fcrger Andres Volkmeir ist von dem Erfurter B\u00fcrger Hanns Wolper wegen einer Geldforderung vor ein heimliches Gericht geladen worden. Der N\u00fcrnberger Rat bittet Erfurt, seinen B\u00fcrger von dieser Klage abzubringen, und bietet an, dem Erfurter in N\u00fcrnberg zu seinem Recht zu verhelfen. Die Edition ordnet den Brief dem fr\u00fchen 15. Jahrhundert zu.</p>"}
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
