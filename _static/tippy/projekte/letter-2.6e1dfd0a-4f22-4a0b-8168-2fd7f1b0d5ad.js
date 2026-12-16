selector_to_html = {"a[href=\"#brief-2-ladung-vor-ein-geistliches-gericht\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 2: Ladung vor ein geistliches Gericht<a class=\"headerlink\" href=\"#brief-2-ladung-vor-ein-geistliches-gericht\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Marius Barchet</p><p>Der N\u00fcrnberger Rat setzt sich bei der Stadt Erfurt f\u00fcr seine B\u00fcrgerin Anna, die Ehefrau Ulrich Sn\u00f6dins, ein. Ihr Vormund war auf Betreiben des Erfurter B\u00fcrgers Lutz M\u00fcllner in einer weltlichen Angelegenheit vor ein geistliches Gericht geladen worden, n\u00e4mlich vor den Propst des Stifts St. Augustin in Erfurt. N\u00fcrnberg bittet darum, die Ladung zur\u00fcckzunehmen.</p>"}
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
