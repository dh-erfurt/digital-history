selector_to_html = {"a[href=\"#brief-10-ein-rechtsstreit-zwischen-josep-gans-und-seligmann\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Brief 10: Ein Rechtsstreit zwischen Josep Gans und Seligmann<a class=\"headerlink\" href=\"#brief-10-ein-rechtsstreit-zwischen-josep-gans-und-seligmann\" title=\"Link to this heading\">#</a></h1><p>Rat der Stadt N\u00fcrnberg an den Rat der Stadt Erfurt<br/>\nEdition: Oliver Schinz</p><p>Heinrich von Wissungrode der J\u00fcngere hat sich f\u00fcr den Juden Josep Gans an den N\u00fcrnberger Rat gewandt, der mit dem in N\u00fcrnberg ans\u00e4ssigen Juden Seligmann im Streit liegt. Der Rat gibt Seligmanns Darstellung wieder, die von der Gegenseite abweicht, und teilt mit, dass Seligmann bereit ist, sich vor Gericht in N\u00fcrnberg zu verantworten. Ein eigenes Datum ist nicht \u00fcberliefert, der Brief verweist auf das Datum des vorangehenden Eintrags.</p>"}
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
