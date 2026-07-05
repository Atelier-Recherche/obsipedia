import { requestUrl } from 'obsidian';

export class PonsService {

    async getTranslations(word: string, direction: 'fr-de' | 'de-fr'): Promise<string> {
        const url = this.getUrl(word, direction);
        try {
            const response = await requestUrl({
                url: url,
                method: 'GET'
            });
            return this.parseHtml(response.text, direction);
        } catch (error) {
            console.error("PonsService error", error);
            return "## Erreur de connexion\nImpossible de joindre Pons.";
        }
    }

    private getUrl(word: string, direction: 'fr-de' | 'de-fr'): string {
        const encoded = encodeURIComponent(word);
        if (direction === 'fr-de') {
            return `https://fr.pons.com/traduction/fran%C3%A7ais-allemand/${encoded}`;
        } else {
            return `https://fr.pons.com/traduction/allemand-fran%C3%A7ais/${encoded}`;
        }
    }

    private parseHtml(html: string, direction: 'fr-de' | 'de-fr'): string {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        let markdown = "";

        // Strategy: Use a generic iteration over relevant elements because PONS structure varies.
        // We look for 'dl' elements which seem to contain the translations in the new layout.
        // We also try to capture headers (H2, H3) that might define the context (e.g. "I. subst").

        // Attempt to find the main container to avoid sidebars
        // The main content is often in a 'main' tag or specific grid columns, but querying global DLs usually works if we filter.

        // Structure based on observation:
        // Groups of translations are often headed by an H3 or div with class 'rom' (roman numeral).
        // Then DLs.

        // Let's iterate over ALL elements in the main area to preserve order
        // We guess the main area is typically a div with many DLs.

        // Let's try to find ALL dl, h2, h3 in textual order.
        const allElements = doc.querySelectorAll('dl, h2, h3, div.rom');

        // We need to filter out irrelevant stuff (footer, header, navigation)
        // PONS translations often have 'data-e2e="translation"' on the dl?
        // Let's trust the 'dl' tag for now but check if it looks like a translation.

        let hasResults = false;

        allElements.forEach((el) => {
            const tagName = el.tagName.toLowerCase();
            const classList = el.classList;

            if (tagName === 'h2' || tagName === 'h3') {
                // Header - Check if it's relevant
                // Headers like "Parcourir le dictionnaire" are irrelevant.
                // Relevant headers often have classes like 'text-h5' or contain the word type.
                const text = el.textContent?.trim() || "";
                if (text &&
                    !text.includes("Parcourir") &&
                    !text.includes("Menu") &&
                    !text.includes("Dictionnaire") &&
                    !text.includes("Comment souhaitez-vous") &&
                    !text.includes("PONS avec des publicités") &&
                    !text.includes("PONS Pur") &&
                    !text.includes("dans le dictionnaire PONS")
                ) {
                    // Add as header, but maybe smaller
                    markdown += `### ${text}\n\n`;
                }
            } else if (tagName === 'div' && classList.contains('rom')) {
                // Roman numeral (I, II)
                const text = el.textContent?.trim() || "";
                markdown += `**${text}**\n\n`;
            } else if (tagName === 'dl') {
                // Check if valid translation
                const dt = el.querySelector('dt');
                const dd = el.querySelector('dd');

                if (dt && dd) {
                    // Source
                    let source = this.extractText(dt);
                    // Target
                    let target = this.extractText(dd);

                    if (source && target) {
                        markdown += `- **${source}** : ${target}\n`;
                        hasResults = true;
                    }
                }
            }
        });

        if (!hasResults || markdown.trim() === "") {
            // Fallback: try to just text dump if we found nothing specific? 
            // Or maybe we were too restrictive.
            // Let's try one more specific selector for the new Astro layout seen in logs
            const astroDls = doc.querySelectorAll('dl.translations');
            if (astroDls.length > 0 && !hasResults) {
                astroDls.forEach(dl => {
                    const dt = dl.querySelector('dt');
                    const dd = dl.querySelector('dd');
                    if (dt && dd) {
                        markdown += `- **${this.extractText(dt)}** : ${this.extractText(dd)}\n`;
                        hasResults = true;
                    }
                });
            }
        }

        if (markdown.trim() === "") {
            markdown = "Impossible de récupérer les traductions. La structure de la page a peut-être changé.";
            // Add link to open in browser
            markdown += `\n\n[Ouvrir dans le navigateur](${this.getUrl("search", direction)})`; // URL is rough but clickable
        } else {
            // Cleanup excess newlines
            markdown = markdown.replace(/\n{3,}/g, '\n\n');
        }

        return markdown;
    }

    private extractText(el: Element): string {
        // Remove interactive bits like buttons if any
        const clone = el.cloneNode(true) as Element;
        const buttons = clone.querySelectorAll('button, .tts-button, .audio');
        buttons.forEach(b => b.remove());

        // Also remove hidden stuff?
        // Pons often has clean text in span. The textContent usually includes everything.
        // Let's just take textContent and clean whitespace.
        let text = clone.textContent || "";
        text = text.replace(/\s+/g, ' ').trim();
        return text;
    }
}
