selector_to_html = {"a[href=\"#brief-3-ein-kaufmann-unter-falschem-namen\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 3: Ein Kaufmann unter falschem Namen<a class=\"headerlink\" href=\"#brief-3-ein-kaufmann-unter-falschem-namen\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Lea Busch</p><p>N\u00fcrnberger B\u00fcrger hatten mit einem fremden Kaufmann Gesch\u00e4fte gemacht, der sich als Erfurter B\u00fcrger ausgab. Einer von ihnen, Hans Kitzingk, reiste mit ihm und wurde unterwegs ermordet. Der N\u00fcrnberger Rat schickt seinen Diener Hofsteter nach Erfurt, um die Angelegenheit zu besprechen. Die Edition datiert den Brief auf 1409.</p>"}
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
