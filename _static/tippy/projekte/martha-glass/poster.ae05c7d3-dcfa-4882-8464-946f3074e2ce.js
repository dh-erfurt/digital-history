selector_to_html = {"a[href=\"#ergebnisse-poster\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Ergebnisse: Poster<a class=\"headerlink\" href=\"#ergebnisse-poster\" title=\"Link to this heading\">#</a></h1><p>Im Seminar haben die Studierenden jeweils ein eigenes Selbstzeugnis zum Holocaust recherchiert und in einer Postersession vorgestellt. Jedes Poster stellt die Quelle in ihrem historischen Kontext vor und zeigt an kurzen Textbeispielen, wie die Schreibenden Gef\u00fchle ausdr\u00fccken. Abschlie\u00dfend wird das Selbstzeugnis mit dem Tagebuch von Martha Glass verglichen.</p>", "a[href=\"#miriam-feiners-tagebuch-19351939\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Miriam Feiners Tagebuch (1935\u20131939)<a class=\"headerlink\" href=\"#miriam-feiners-tagebuch-19351939\" title=\"Link to this heading\">#</a></h2><p>Tagebuch eines M\u00e4dchens, das 1928 mit seiner Familie nach Erfurt kam und 1938 ohne seine Eltern nach Pal\u00e4stina auswandern musste.</p>", "a[href=\"#zwischen-den-zeilen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zwischen den Zeilen<a class=\"headerlink\" href=\"#zwischen-den-zeilen\" title=\"Link to this heading\">#</a></h2><p>Emotionale Ausdrucksformen in einem Brief der Hamburger Orientalistin Hedwig Klein vom 2. November 1941.</p>", "a[href=\"#premier-combat\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Premier Combat<a class=\"headerlink\" href=\"#premier-combat\" title=\"Link to this heading\">#</a></h2><p>Jean Moulins Aufzeichnungen \u00fcber die Tage im Juni 1940, in denen die deutsche Wehrmacht nach Chartres vorr\u00fcckte.</p>", "a[href=\"#coping-zwischen-vertreibung-und-ungewissheit\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Coping zwischen Vertreibung und Ungewissheit<a class=\"headerlink\" href=\"#coping-zwischen-vertreibung-und-ungewissheit\" title=\"Link to this heading\">#</a></h2><p>Die \u201ePolenaktion\u201c von 1938 in den Erinnerungen des Hamburger Kantors Joseph Cysner.</p>", "a[href=\"#die-letzten-briefe-von-marianne-joachim\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Die letzten Briefe von Marianne Joachim<a class=\"headerlink\" href=\"#die-letzten-briefe-von-marianne-joachim\" title=\"Link to this heading\">#</a></h2><p>Briefe der Berlinerin Marianne Joachim (1921\u20131943), die zur Widerstandsgruppe um Herbert Baum geh\u00f6rte und in Berlin-Pl\u00f6tzensee hingerichtet wurde.</p>", "a[href=\"#renata-laqueur-tagebuch-aus-bergen-belsen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Renata Laqueur: Tagebuch aus Bergen-Belsen<a class=\"headerlink\" href=\"#renata-laqueur-tagebuch-aus-bergen-belsen\" title=\"Link to this heading\">#</a></h2><p>Tagebuch, das Renata Laqueur zwischen M\u00e4rz und Dezember 1944 im Konzentrationslager Bergen-Belsen f\u00fchrte.</p>"}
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
