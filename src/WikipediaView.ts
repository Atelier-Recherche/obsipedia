import { ItemView, WorkspaceLeaf, MarkdownRenderer, setIcon } from 'obsidian';
import { WikipediaService, WikiPage } from './WikipediaService';
import { ObsipediaSettings } from './settings';

export const VIEW_TYPE_WIKIPEDIA = 'wikipedia-view';

export class WikipediaView extends ItemView {
    private service: WikipediaService;
    private settings: ObsipediaSettings;
    private currentPage: WikiPage | null = null;
    private headerEl: HTMLElement;

    constructor(leaf: WorkspaceLeaf, service: WikipediaService, settings: ObsipediaSettings) {
        super(leaf);
        this.service = service;
        this.settings = settings;
    }

    getViewType(): string {
        return VIEW_TYPE_WIKIPEDIA;
    }

    getDisplayText(): string {
        return 'Obsipedia';
    }

    getIcon(): string {
        return 'book-open';
    }

    async onOpen(): Promise<void> {
        const container = this.containerEl.children[1];
        container.empty();
        container.addClass('obsipedia-view');

        // Create header
        this.headerEl = container.createDiv({ cls: 'obsipedia-header' });
        this.createHeader();

        // Create content area
        this.contentEl = container.createDiv({ cls: 'obsipedia-content' });
        this.showWelcome();
    }

    private createHeader(): void {
        this.headerEl.empty();

        // Search input
        const searchContainer = this.headerEl.createDiv({ cls: 'obsipedia-search-container' });

        const searchInput = searchContainer.createEl('input', {
            type: 'text',
            placeholder: 'Search Wikipedia...',
            cls: 'obsipedia-search-input'
        });

        const searchButton = searchContainer.createEl('button', {
            cls: 'obsipedia-search-button'
        });
        setIcon(searchButton, 'search');

        const performSearch = async () => {
            const query = searchInput.value.trim();
            if (query) {
                await this.showSearchResults(query);
            }
        };

        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Wiki selector
        const wikiSelector = this.headerEl.createEl('select', {
            cls: 'obsipedia-wiki-selector'
        });

        const wikis = [
            { value: 'wikipedia', label: 'Wikipedia' },
            { value: 'wiktionary', label: 'Wiktionary' },
            { value: 'wikiquote', label: 'Wikiquote' },
            { value: 'wikisource', label: 'Wikisource' }
        ];

        wikis.forEach(wiki => {
            const option = wikiSelector.createEl('option', {
                value: wiki.value,
                text: wiki.label
            });
            if (wiki.value === this.settings.defaultWiki) {
                option.selected = true;
            }
        });

        wikiSelector.addEventListener('change', () => {
            this.settings.defaultWiki = wikiSelector.value as any;
        });

        // Language selector
        const langSelector = this.headerEl.createEl('select', {
            cls: 'obsipedia-lang-selector'
        });

        const languages = [
            { code: 'en', name: 'English' },
            { code: 'fr', name: 'Français' },
            { code: 'de', name: 'Deutsch' },
            { code: 'es', name: 'Español' },
            { code: 'it', name: 'Italiano' },
            { code: 'pt', name: 'Português' },
            { code: 'ru', name: 'Русский' },
            { code: 'ja', name: '日本語' },
            { code: 'zh', name: '中文' }
        ];

        languages.forEach(lang => {
            const option = langSelector.createEl('option', {
                value: lang.code,
                text: lang.name
            });
            if (lang.code === this.settings.defaultLanguage) {
                option.selected = true;
            }
        });

        langSelector.addEventListener('change', () => {
            this.settings.defaultLanguage = langSelector.value;
        });
    }

    private showWelcome(): void {
        this.contentEl.empty();

        const welcome = this.contentEl.createDiv({ cls: 'obsipedia-welcome' });
        welcome.createEl('h2', { text: 'Welcome to Obsipedia' });
        welcome.createEl('p', {
            text: 'Search for Wikipedia, Wiktionary, Wikiquote, or Wikisource articles using the search bar above.'
        });

        const features = welcome.createEl('ul');
        features.createEl('li', { text: 'Search across multiple Wikimedia projects' });
        features.createEl('li', { text: 'View articles in markdown format' });
        features.createEl('li', { text: 'Support for multiple languages' });
        features.createEl('li', { text: 'Mobile compatible' });
    }

    private async showSearchResults(query: string): Promise<void> {
        this.contentEl.empty();

        const loadingEl = this.contentEl.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: 'Searching...' });

        const results = await this.service.search(
            query,
            this.settings.defaultWiki,
            this.settings.defaultLanguage
        );

        this.contentEl.empty();

        if (results.length === 0) {
            this.contentEl.createEl('p', {
                text: 'No results found.',
                cls: 'obsipedia-no-results'
            });
            return;
        }

        const resultsContainer = this.contentEl.createDiv({ cls: 'obsipedia-results' });
        resultsContainer.createEl('h3', { text: `Search results for "${query}"` });

        const resultsList = resultsContainer.createEl('div', { cls: 'obsipedia-results-list' });

        results.forEach(result => {
            const resultItem = resultsList.createDiv({ cls: 'obsipedia-result-item' });

            const titleEl = resultItem.createEl('h4', {
                text: result.title,
                cls: 'obsipedia-result-title'
            });

            resultItem.createEl('p', {
                text: result.snippet,
                cls: 'obsipedia-result-snippet'
            });

            resultItem.addEventListener('click', async () => {
                await this.loadPage(result.title);
            });
        });
    }

    async loadPage(title: string): Promise<void> {
        this.contentEl.empty();

        const loadingEl = this.contentEl.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: 'Loading article...' });

        const page = await this.service.getPage(
            title,
            this.settings.defaultWiki,
            this.settings.defaultLanguage,
            this.settings.showImages
        );

        this.contentEl.empty();

        if (!page) {
            this.contentEl.createEl('p', {
                text: 'Failed to load article.',
                cls: 'obsipedia-error'
            });
            return;
        }

        this.currentPage = page;
        await this.displayPage(page);
    }

    private async displayPage(page: WikiPage): Promise<void> {
        const pageContainer = this.contentEl.createDiv({ cls: 'obsipedia-page' });

        // Page header
        const pageHeader = pageContainer.createDiv({ cls: 'obsipedia-page-header' });

        // Header top row with back button and external link
        const headerTop = pageHeader.createDiv({ cls: 'obsipedia-header-top' });

        // Back button
        const backButton = headerTop.createEl('button', { cls: 'obsipedia-back-button' });
        setIcon(backButton, 'arrow-left');
        backButton.addEventListener('click', () => {
            this.showWelcome();
        });

        // External link button (icon only, top-right)
        const linkButton = headerTop.createEl('a', {
            cls: 'obsipedia-external-link-icon',
            href: page.url,
            attr: {
                'aria-label': 'Open in browser',
                'target': '_blank'
            }
        });
        setIcon(linkButton, 'external-link');

        // Title
        pageHeader.createEl('h1', { text: page.title });

        // Thumbnail
        if (page.thumbnail && this.settings.showImages) {
            const thumbnailContainer = pageContainer.createDiv({ cls: 'obsipedia-thumbnail' });
            thumbnailContainer.createEl('img', {
                attr: { src: page.thumbnail, alt: page.title }
            });
        }

        // Extract
        if (page.extract) {
            const extractEl = pageContainer.createDiv({ cls: 'obsipedia-extract' });
            extractEl.createEl('p', { text: page.extract });
        }

        // Content
        const contentContainer = pageContainer.createDiv({ cls: 'obsipedia-page-content' });

        // Render markdown content
        await MarkdownRenderer.renderMarkdown(
            page.content,
            contentContainer,
            '',
            this
        );

        // Extract headings for table of contents
        const headings = contentContainer.querySelectorAll('h2, h3');
        if (headings.length > 0) {
            // Create sticky table of contents
            const tocContainer = pageContainer.createDiv({ cls: 'obsipedia-toc' });
            const tocTitle = tocContainer.createEl('div', { cls: 'obsipedia-toc-title', text: 'Sommaire' });
            const tocList = tocContainer.createDiv({ cls: 'obsipedia-toc-list' });

            headings.forEach((heading, index) => {
                const headingText = heading.textContent || '';
                const headingId = `section-${index}`;
                heading.setAttribute('id', headingId);

                const tocItem = tocList.createEl('a', {
                    cls: `obsipedia-toc-item obsipedia-toc-${heading.tagName.toLowerCase()}`,
                    text: headingText
                });

                tocItem.addEventListener('click', (e) => {
                    e.preventDefault();
                    heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            });

            // Insert TOC before content
            pageContainer.insertBefore(tocContainer, contentContainer);
        }

        // Make Wikipedia links clickable for navigation
        const wikiLinks = contentContainer.querySelectorAll('a[href^="wiki://"]');
        wikiLinks.forEach((link) => {
            link.addEventListener('click', async (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href) {
                    // Extract page name from wiki://Page_Name
                    const pageName = href.replace('wiki://', '').replace(/_/g, ' ');
                    await this.loadPage(pageName);
                }
            });
        });
    }
    async onClose(): Promise<void> {
        // Cleanup
    }

    updateSettings(settings: ObsipediaSettings): void {
        this.settings = settings;
        this.service.setCacheEnabled(settings.cacheEnabled);
    }
}
