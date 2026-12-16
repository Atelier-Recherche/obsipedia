import { requestUrl, RequestUrlResponse } from 'obsidian';
import { t } from './i18n';

export interface WikiSearchResult {
    title: string;
    snippet: string;
    pageid: number;
}

export interface WikiPage {
    title: string;
    content: string;
    url: string;
    extract: string;
    thumbnail?: string;
    sections?: WikiSection[];
}

export interface WikiSection {
    toclevel: number;
    level: string;
    line: string;
    number: string;
    index: string;
    fromtitle: string;
    byteoffset: number;
    anchor: string;
}

interface MwSearchHit {
    title: string;
    snippet: string;
    pageid: number;
}

interface MwSearchResponse {
    query?: {
        search?: MwSearchHit[];
    };
}

interface MwCategory {
    '*': string;
}

interface MwParseResponse {
    error?: unknown;
    parse?: {
        text?: { '*': string };
        displaytitle?: string;
        categories?: MwCategory[];
        sections?: WikiSection[];
    };
}

interface MwPageInfo {
    extract?: string;
    thumbnail?: { source: string };
}

interface MwExtractResponse {
    query?: {
        pages?: Record<string, MwPageInfo>;
    };
}

export class WikipediaService {
    private cache: Map<string, WikiPage> = new Map();
    private cacheEnabled: boolean;

    constructor(cacheEnabled: boolean = true) {
        this.cacheEnabled = cacheEnabled;
    }

    private getApiUrl(wiki: string, language: string): string {
        const wikiDomains: Record<string, string> = {
            'wikipedia': 'wikipedia.org',
            'wiktionary': 'wiktionary.org',
            'wikiquote': 'wikiquote.org',
            'wikisource': 'wikisource.org'
        };

        const domain = wikiDomains[wiki] || 'wikipedia.org';
        return `https://${language}.${domain}/w/api.php`;
    }

    async search(query: string, wiki: string, language: string): Promise<WikiSearchResult[]> {
        const apiUrl = this.getApiUrl(wiki, language);

        try {
            const response: RequestUrlResponse = await requestUrl({
                url: `${apiUrl}?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`,
                method: 'GET',
            });

            const data = response.json as MwSearchResponse;

            if (data.query?.search) {
                return data.query.search.map((result) => ({
                    title: this.decodeHtmlEntities(result.title),
                    snippet: this.decodeHtmlEntities(this.stripHtml(result.snippet)),
                    pageid: result.pageid
                }));
            }

            return [];
        } catch (error) {
            console.error('Search error:', error);
            return [];
        }
    }

    async getPage(title: string, wiki: string, language: string, includeImages: boolean = true): Promise<WikiPage | null> {
        const cacheKey = `${wiki}-${language}-${title}`;

        if (this.cacheEnabled && this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey)!;
        }

        const apiUrl = this.getApiUrl(wiki, language);

        try {
            // Get page HTML content with categories and sections
            const contentResponse: RequestUrlResponse = await requestUrl({
                url: `${apiUrl}?action=parse&page=${encodeURIComponent(title)}&prop=text|displaytitle|categories|sections&format=json&origin=*`,
                method: 'GET',
            });

            const contentData = contentResponse.json as MwParseResponse;

            if (contentData.error || !contentData.parse?.text) {
                console.error('Page not found:', contentData.error);
                return null;
            }

            // Get extract and thumbnail
            const extractResponse: RequestUrlResponse = await requestUrl({
                url: `${apiUrl}?action=query&titles=${encodeURIComponent(title)}&prop=extracts|pageimages&exintro=1&explaintext=1&piprop=thumbnail&pithumbsize=300&format=json&origin=*`,
                method: 'GET',
            });

            const extractData = extractResponse.json as MwExtractResponse;
            const pages = extractData.query?.pages ?? {};
            const pageId = Object.keys(pages)[0];
            const pageInfo: MwPageInfo = pages[pageId] ?? {};

            // Get HTML content and categories
            const html = contentData.parse.text['*'];
            const categories = contentData.parse.categories || [];

            // Convert HTML to markdown preserving links and info
            const markdown = this.htmlToMarkdown(html, language, wiki, categories);

            const page: WikiPage = {
                title: this.stripHtml(this.decodeHtmlEntities(contentData.parse.displaytitle || title)),
                content: markdown,
                url: `https://${language}.${wiki === 'wikipedia' ? 'wikipedia.org' : wiki + '.org'}/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
                extract: pageInfo.extract || '',
                thumbnail: includeImages && pageInfo.thumbnail ? pageInfo.thumbnail.source : undefined,
                sections: contentData.parse.sections || []
            };

            if (this.cacheEnabled) {
                this.cache.set(cacheKey, page);
            }

            return page;
        } catch (error) {
            console.error('Error fetching page:', error);
            return null;
        }
    }

    private htmlToMarkdown(html: string, language: string, wiki: string, categories: MwCategory[]): string {
        // Decode HTML entities FIRST
        let text = this.decodeHtmlEntities(html);

        // Filter categories to keep only meaningful ones (exclude technical categories)
        const meaningfulCategories = categories
            .map((cat) => cat['*'])
            .filter((catName: string) => {
                // Exclude technical categories
                return !catName.startsWith('Page_utilisant') &&
                    !catName.startsWith('Article_') &&
                    !catName.startsWith('Portail:') &&
                    !catName.startsWith('Wikipédia:') &&
                    !catName.includes('_à_') &&
                    !catName.includes('Page_pointant') &&
                    !catName.includes('Bon_article') &&
                    !catName.includes('Article_de_qualité');
            })
            .map((catName: string) => catName.replace(/_/g, ' ')); // Replace underscores with spaces

        // Add categories box at the top if meaningful categories exist
        let categoriesBox = '';
        if (meaningfulCategories.length > 0) {
            categoriesBox = '> **' + t('article.categories') + '** : ' + meaningfulCategories.join(', ') + '\n\n';
        }

        // Remove script, style, and navigation elements
        text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
        text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
        text = text.replace(/<div[^>]*class="[^"]*navbox[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
        text = text.replace(/<div[^>]*class="[^"]*reflist[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
        // Remove infoboxes more aggressively (including the one showing as raw HTML)
        text = text.replace(/<table[^>]*class="[^"]*infobox[^"]*"[^>]*>[\s\S]*?<\/table>/gi, '');
        text = text.replace(/<aside[^>]*class="[^"]*infobox[^"]*"[^>]*>[\s\S]*?<\/aside>/gi, '');
        text = text.replace(/<div[^>]*class="[^"]*infobox[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');

        // Remove disambiguation notices (Aide:Redirection, etc.)
        text = text.replace(/<div[^>]*class="[^"]*hatnote[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
        text = text.replace(/<div[^>]*class="[^"]*dablink[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');

        // Remove the duplicate categories paragraph that Wikipedia includes
        text = text.replace(/<p[^>]*>\s*<strong>Catégories<\/strong>\s*:[\s\S]*?<\/p>/gi, '');

        // Remove edit sections
        text = text.replace(/<span[^>]*class="[^"]*mw-editsection[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');

        // Convert Wikipedia internal links to markdown FIRST (before other conversions)
        // Format: <a href="/wiki/Page_Title" title="Page Title">Link Text</a>
        text = text.replace(
            /<a[^>]*href="\/wiki\/([^"#]+)"[^>]*title="([^"]*)"[^>]*>(.*?)<\/a>/gi,
            (_match: string, pageName: string, title: string, linkText: string): string => {
                // Skip "Aide:" namespace links
                if (pageName.startsWith('Aide:') || pageName.startsWith('Help:')) {
                    return this.stripHtml(linkText) || title;
                }
                // Use the link text, fallback to title
                const displayText = this.stripHtml(linkText) || title;
                // Store the page name for navigation (will be handled in the view)
                return `[${displayText}](wiki://${pageName})`;
            }
        );

        // Convert external links
        text = text.replace(/<a[^>]*href="(https?:\/\/[^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)');

        // Convert br tags intelligently:
        // - After labels (Naissance, Décès, etc.) -> use newline with label formatting
        // - Otherwise -> use space to avoid breaking flow
        text = text.replace(/(Naissance|Décès|Sépulture|Nationalité|Formation|École\/tradition|Principaux intérêts|Idées remarquables|Œuvres principales|Influencé par|A influencé|Adjectifs dérivés|Père|Mère|Signature|Nom de naissance|Époque|Nationalités)\s*<br\s*\/?>/gi, '\n\n**$1** : ');
        // Add newline before labels that don't have br after them
        text = text.replace(/([^\n])(Naissance|Décès|Sépulture|Nationalité|Formation|École\/tradition|Principaux intérêts|Idées remarquables|Œuvres principales|Influencé par|A influencé|Adjectifs dérivés|Père|Mère|Signature|Nom de naissance|Époque|Nationalités)(?!\s*:)/gi, '$1\n\n**$2**');
        // Convert remaining br tags to spaces
        text = text.replace(/<br\s*\/?>/gi, ' ');

        // Convert bold and italic (before paragraphs)
        text = text.replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**');
        text = text.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**');
        text = text.replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*');
        text = text.replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*');

        // Convert headings (preserve content)
        text = text.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n'); // Keep H1 conversion
        text = text.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '\n## $1\n');
        text = text.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '\n### $1\n');
        text = text.replace(/<h4[^>]*>(.*?)<\/h4>/gi, '\n#### $1\n');

        // Convert paragraphs (after links and br are converted)
        text = text.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n\n');

        // Convert lists
        text = text.replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n');
        text = text.replace(/<\/?[uo]l[^>]*>/gi, '\n');

        // Handle figures and images (preserve captions)
        text = text.replace(/<figure[^>]*>[\s\S]*?<figcaption[^>]*>(.*?)<\/figcaption>[\s\S]*?<\/figure>/gi, '\n> 🖼️ *$1*\n\n');

        // Remove sup tags (references)
        text = text.replace(/<sup[^>]*class="[^"]*reference[^"]*"[^>]*>.*?<\/sup>/gi, '');
        text = text.replace(/<sup[^>]*>.*?<\/sup>/gi, '');

        // Remove remaining spans but keep content
        text = text.replace(/<span[^>]*>(.*?)<\/span>/gi, '$1');

        // Remove all other HTML tags (add space for closing tags to preserve word boundaries)
        text = text.replace(/<\/[^>]+>/g, ' '); // Closing tags -> space
        text = text.replace(/<[^>]+>/g, ''); // Opening/self-closing tags -> remove

        // Clean up extra whitespace
        text = text.replace(/\n{3,}/g, '\n\n');
        text = text.replace(/[ \t]+/g, ' '); // Multiple spaces to single space
        text = text.trim();

        return categoriesBox + text;
    }

    private basicWikitextToMarkdown(wikitext: string): string {
        let text = wikitext;

        // Remove categories (at the end of articles)
        text = text.replace(/\[\[Catégorie:.*?\]\]/gi, '');
        text = text.replace(/\[\[Category:.*?\]\]/gi, '');

        // Remove image/file syntax (vignette|..., thumb|..., File:..., Fichier:...)
        text = text.replace(/\[\[(Fichier|File|Image):[^\]]*\]\]/gi, '');
        text = text.replace(/vignette\|[^\n]*/gi, ''); // vignette|...
        text = text.replace(/thumb\|[^\n]*/gi, ''); // thumb|...

        // Remove infoboxes and templates at the start (usually {{Infobox ...}})
        text = text.replace(/\{\{[Ii]nfobox[\s\S]*?\n\}\}/g, '');
        text = text.replace(/\{\{[^}]*\}\}/g, ''); // Remove all other templates

        // Convert headings
        text = text.replace(/======\s*(.*?)\s*======/g, '###### $1');
        text = text.replace(/=====\s*(.*?)\s*=====/g, '##### $1');
        text = text.replace(/====\s*(.*?)\s*====/g, '#### $1');
        text = text.replace(/===\s*(.*?)\s*===/g, '### $1');
        text = text.replace(/==\s*(.*?)\s*==/g, '## $1');

        // Convert bold and italic
        text = text.replace(/'''(.*?)'''/g, '**$1**');
        text = text.replace(/''(.*?)''/g, '*$1*');

        // Convert links
        text = text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2'); // [[link|text]] -> text
        text = text.replace(/\[\[([^\]]+)\]\]/g, '$1'); // [[link]] -> link

        // Convert external links
        text = text.replace(/\[([^\s\]]+)\s+([^\]]+)\]/g, '[$2]($1)'); // [url text] -> [text](url)

        // Remove references
        text = text.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
        text = text.replace(/<ref[^>]*\/>/gi, '');

        // Clean up extra whitespace and pipes from templates
        text = text.replace(/^\|.*$/gm, ''); // Remove lines starting with |
        text = text.replace(/\n{3,}/g, '\n\n');
        text = text.trim();

        return text;
    }

    private stripHtml(html: string): string {
        return html.replace(/<[^>]+>/g, '');
    }

    private decodeHtmlEntities(text: string): string {
        const entities: Record<string, string> = {
            '&amp;': '&',
            '&lt;': '<',
            '&gt;': '>',
            '&quot;': '"',
            '&#039;': "'",
            '&nbsp;': ' '
        };

        return text.replace(/&[^;]+;/g, (entity) => entities[entity] || entity);
    }

    clearCache(): void {
        this.cache.clear();
    }

    setCacheEnabled(enabled: boolean): void {
        this.cacheEnabled = enabled;
        if (!enabled) {
            this.clearCache();
        }
    }
}

