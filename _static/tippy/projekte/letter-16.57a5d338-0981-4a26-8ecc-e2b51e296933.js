selector_to_html = {"a[href=\"#brief-16-ladungen-vor-das-nurnberger-landgericht\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 16: Ladungen vor das N\u00fcrnberger Landgericht<a class=\"headerlink\" href=\"#brief-16-ladungen-vor-das-nurnberger-landgericht\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Pascal Ren\u00e9 S.</p><p>Erfurt hatte sich in drei Briefen dar\u00fcber beschwert, dass N\u00fcrnberger B\u00fcrger Erfurter vor das Landgericht des Burggraftums N\u00fcrnberg geladen hatten. Der Rat berichtet, was er daraufhin von den Beteiligten erfahren hat. Zwei von ihnen waren nicht in der Stadt, der dritte begr\u00fcndet seine Klage mit einer unbezahlten Schuld. Der Brief stammt aus Band 14 der Briefb\u00fccher und ist auf den Freitag nach dem Michaelistag datiert, ein Jahr ist nicht angegeben.</p>"}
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
