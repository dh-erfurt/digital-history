selector_to_html = {"a[href=\"#brief-5-gefalschtes-gold-aus-erfurt\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 5: Gef\u00e4lschtes Gold aus Erfurt<a class=\"headerlink\" href=\"#brief-5-gefalschtes-gold-aus-erfurt\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Lukas Severin Damm</p><p>Der N\u00fcrnberger Goldpr\u00fcfer hat Gold untersucht, das zwei N\u00fcrnberger B\u00fcrger von Erfurtern erhalten hatten. Bei der Schmelzprobe zeigte sich ein weit geringerer Feingehalt, als die Strichprobe angezeigt hatte. Der Rat teilt Erfurt die Namen der Lieferanten mit und stellt es der Stadt anheim, dagegen vorzugehen. Der Brief ist auf den 7. Juli 1450 datiert.</p>"}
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
