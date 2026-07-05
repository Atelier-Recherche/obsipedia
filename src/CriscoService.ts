import { requestUrl } from 'obsidian';

export class CriscoService {

    async getSynonyms(word: string): Promise<string> {
        const url = `https://crisco4.unicaen.fr/des/synonymes/${encodeURIComponent(word)}`;
        try {
            const response = await requestUrl({
                url: url,
                method: 'GET'
            });
            return this.parseHtml(response.text, word);
        } catch (error) {
            console.error("CriscoService error", error);
            return "## Erreur de connexion\nImpossible de joindre Crisco.";
        }
    }

    private parseHtml(html: string, word: string): string {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Crisco links are usually clean.
        // We look for the main content.
        // Based on analysis, synonyms are links.

        const links = doc.querySelectorAll('a[href^="/des/synonymes/"]');
        const synonyms: string[] = [];

        links.forEach(link => {
            const text = link.textContent?.trim();
            if (text && text !== word && !text.includes("http")) {
                // Simple filter to avoid navigation links if they look like synonyms
                synonyms.push(`[${text}](https://crisco4.unicaen.fr/des/synonymes/${encodeURIComponent(text)})`);
            }
        });

        // Remove duplicates
        const unique = [...new Set(synonyms)];

        if (unique.length === 0) {
            return "Aucun synonyme trouvé.";
        }

        // Return as a list
        return `### Synonymes de ${word}\n\n` + unique.join(", ");
    }
}
