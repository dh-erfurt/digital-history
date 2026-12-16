selector_to_html = {"a[href=\"#uber-diese-open-educational-resource-oer\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcber diese Open Educational Resource (OER)<a class=\"headerlink\" href=\"#uber-diese-open-educational-resource-oer\" title=\"Link to this heading\">#</a></h2><p>Diese Ressource wurde f\u00fcr die Lehrveranstaltungen der Professur f\u00fcr Digital Humanities (Hybride Bildungs- und Kommunikationsr\u00e4ume) in Erfurt als Open Educational Resource (OER) erstellt.\nEs geht hier um einen \u00dcberblick \u00fcber Theorien, Methoden und Anwendungen der Digital Humanities, insbesondere der Digital History.</p><p>Diese OER ist \u201ework in progress\u201c.</p>", "a[href=\"#zitierhinweis\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zitierhinweis<a class=\"headerlink\" href=\"#zitierhinweis\" title=\"Link to this heading\">#</a></h2><p>Nina Brolich, Anna Neovesky, Digital History. Open Educational Resource, 2026, <a class=\"github reference external\" href=\"https://github.com/dh-erfurt/digital-history\">dh-erfurt/digital-history</a>.</p>", "a[href=\"#grundlagen-methoden-und-anwendungen-der-digital-history\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Grundlagen, Methoden und Anwendungen der Digital History<a class=\"headerlink\" href=\"#grundlagen-methoden-und-anwendungen-der-digital-history\" title=\"Link to this heading\">#</a></h1><h2>\u00dcber diese Open Educational Resource (OER)<a class=\"headerlink\" href=\"#uber-diese-open-educational-resource-oer\" title=\"Link to this heading\">#</a></h2><p>Diese Ressource wurde f\u00fcr die Lehrveranstaltungen der Professur f\u00fcr Digital Humanities (Hybride Bildungs- und Kommunikationsr\u00e4ume) in Erfurt als Open Educational Resource (OER) erstellt.\nEs geht hier um einen \u00dcberblick \u00fcber Theorien, Methoden und Anwendungen der Digital Humanities, insbesondere der Digital History.</p><p>Diese OER ist \u201ework in progress\u201c.</p>", "a[href=\"#lizenz\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Lizenz<a class=\"headerlink\" href=\"#lizenz\" title=\"Link to this heading\">#</a></h2><p>Die Texte und eigenen Abbildungen dieser OER stehen unter der Lizenz <a class=\"reference external\" href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.de\">CC BY-SA 4.0</a>, sofern nicht anders angegeben. Abbildungen Dritter sind in der jeweiligen Bildunterschrift mit ihrer eigenen Lizenz gekennzeichnet. Der Programmcode steht unter der <a class=\"reference external\" href=\"https://github.com/dh-erfurt/digital-history/blob/main/LICENSE\">GNU General Public License v3.0</a>.</p>", "a[href=\"#einsatz-von-ki\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Einsatz von KI<a class=\"headerlink\" href=\"#einsatz-von-ki\" title=\"Link to this heading\">#</a></h2><p>Die Texte dieser OER beruhen auf Lehrmaterialien, die wir selbst f\u00fcr unsere Lehrveranstaltungen erarbeitet haben. Teile dieser Texte wurden in fr\u00fcheren Fassungen mit ChatGPT (OpenAI) sprachlich \u00fcberarbeitet. Seit Dezember 2026 werden die Kapitel mit Claude Code (Claude Opus 5.5, Anthropic) auf Grundlage dieser Lehrmaterialien aktualisiert und erg\u00e4nzt. Claude Code wurde au\u00dferdem f\u00fcr die Pr\u00fcfung von Links und Literaturangaben sowie f\u00fcr Anpassungen an der technischen Umsetzung des Jupyter Books verwendet. Alle KI-gest\u00fctzten Inhalte wurden von uns gepr\u00fcft und \u00fcberarbeitet.</p>"}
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
