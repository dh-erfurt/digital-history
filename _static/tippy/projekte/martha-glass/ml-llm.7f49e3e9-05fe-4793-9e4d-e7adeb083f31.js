selector_to_html = {"a[href=\"#maschinelles-lernen-und-llms\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Maschinelles Lernen und LLMs<a class=\"headerlink\" href=\"#maschinelles-lernen-und-llms\" title=\"Link to this heading\">#</a></h1><p>Neuere Verfahren lernen aus annotierten Beispielen, welche Emotionen ein Text ausdr\u00fcckt, oder nutzen gro\u00dfe Sprachmodelle, die ohne eigenes Training auf eine Anweisung hin klassifizieren. Dieser Block erprobt beide Zug\u00e4nge an den Tageb\u00fcchern und fragt, worin sie sich von lexikonbasierten Verfahren unterscheiden.</p>"}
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
