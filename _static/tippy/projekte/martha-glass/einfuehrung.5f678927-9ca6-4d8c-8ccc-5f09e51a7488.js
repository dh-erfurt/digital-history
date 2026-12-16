selector_to_html = {"a[href=\"#einfuhrung\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Einf\u00fchrung<a class=\"headerlink\" href=\"#einfuhrung\" title=\"Link to this heading\">#</a></h1><p>Der erste Block legt die Grundlagen f\u00fcr die computergest\u00fctzte Analyse. Er behandelt Selbstzeugnisse als historische Quellengattung und f\u00fchrt in den historischen Kontext der Tageb\u00fccher von Martha Glass ein. Au\u00dferdem kl\u00e4rt er, was unter Sentimenten und Emotionen zu verstehen ist und wie sich diese Begriffe f\u00fcr computergest\u00fctzte Verfahren fassen lassen.</p>"}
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
