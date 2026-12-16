selector_to_html = {"a[href=\"#brief-15-geliehenes-silber\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 15: Geliehenes Silber<a class=\"headerlink\" href=\"#brief-15-geliehenes-silber\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Marco Smolenia</p><p>Der Erfurter B\u00fcrger Dietrich Weissenste hatte einem Studenten namens Thomas Pirkheimer Gegenst\u00e4nde aus Silber geliehen, die dieser nicht zur\u00fcckgegeben hat. Erfurt hatte sich deshalb an N\u00fcrnberg gewandt. Der Rat antwortet, Pirkheimer sei zurzeit nicht in der Stadt, und seine Angeh\u00f6rigen lehnten es ab, f\u00fcr ihn aufzukommen. Datiert ist der Brief auf den Dienstag nach dem Katharinentag, ein Jahr ist nicht angegeben.</p>"}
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
