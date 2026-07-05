import { App, MarkdownRenderer, setIcon, Component, Menu } from 'obsidian';
import { ISearchProvider } from './ISearchProvider';
import { WikipediaService, WikiPage } from './WikipediaService';
import { t } from './i18n';

export class WikipediaProvider implements ISearchProvider {
    id: string;
    displayName: string;
    icon: string;
    private service: WikipediaService;
    private wikiType: string;

    constructor(service: WikipediaService, wikiType: string = 'wikipedia', displayName: string = 'Wikipedia', icon: string = 'book') {
        this.service = service;
        this.wikiType = wikiType;
        this.displayName = displayName;
        this.id = wikiType;
        this.icon = icon;
    }

    getSupportedLanguages(): { code: string; label: string }[] {
        return [
            { code: 'fr', label: 'FR' },
            { code: 'en', label: 'EN' },
            { code: 'de', label: 'DE' },
            { code: 'es', label: 'ES' },
            { code: 'it', label: 'IT' },
            { code: 'pt', label: 'PT' },
            { code: 'ru', label: 'RU' },
            { code: 'ja', label: 'JA' },
            { code: 'zh', label: 'ZH' }
        ];
    }

    async search(query: string, language: string, container: HTMLElement, app: App, component: Component): Promise<void> {
        container.empty();
        const loadingEl = container.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: t('search.searching') });

        const results = await this.service.search(query, this.wikiType, language);

        container.empty();
        if (results.length === 0) {
            container.createEl('p', { text: t('search.noResults'), cls: 'obsipedia-no-results' });
            return;
        }

        const resultsContainer = container.createDiv({ cls: 'obsipedia-results' });
        resultsContainer.createEl('h3', { text: t('search.resultsFor', { query }) });
        const resultsList = resultsContainer.createEl('div', { cls: 'obsipedia-results-list' });

        results.forEach(result => {
            const resultItem = resultsList.createDiv({ cls: 'obsipedia-result-item' });
            resultItem.createEl('h4', { text: result.title, cls: 'obsipedia-result-title' });
            resultItem.createEl('p', { text: result.snippet, cls: 'obsipedia-result-snippet' });

            resultItem.addEventListener('click', () => {
                this.loadPage(result.title, language, container, app, component);
            });
        });
    }

    private async loadPage(title: string, language: string, container: HTMLElement, app: App, component: Component): Promise<void> {
        container.empty();
        container.createDiv({ cls: 'obsipedia-loading' }).createEl('p', { text: t('article.loading') });

        const page = await this.service.getPage(title, this.wikiType, language, true);
        container.empty();

        if (!page) {
            container.createEl('p', { text: t('article.loadError'), cls: 'obsipedia-error' });
            return;
        }

        await this.displayPage(page, language, container, app, component);
    }

    private async displayPage(page: WikiPage, language: string, container: HTMLElement, app: App, component: Component): Promise<void> {
        const pageContainer = container.createDiv({ cls: 'obsipedia-page' });
        const pageHeader = pageContainer.createDiv({ cls: 'obsipedia-page-header' });

        pageHeader.createEl('h1', { text: page.title });

        const headerTop = pageHeader.createDiv({ cls: 'obsipedia-header-top' });

        const linkButton = headerTop.createEl('a', {
            cls: 'obsipedia-external-link-icon',
            href: page.url,
            attr: { 'target': '_blank' }
        });
        setIcon(linkButton, 'external-link');
        linkButton.setAttribute('title', t('article.openInBrowser'));

        // Page Menu Button
        if (page.sections && page.sections.length > 0) {
            const menuButton = headerTop.createEl('div', {
                cls: 'obsipedia-page-menu-icon clickable-icon',
                attr: { 'title': t('article.toc') }
            });
            setIcon(menuButton, 'list');
            menuButton.addEventListener('click', (event) => {
                const menu = new Menu();
                page.sections?.forEach(section => {
                    // Only show main sections (toclevel 1) or all? Let's show all with indentation.
                    const prefix = '  '.repeat(section.toclevel - 1);
                    menu.addItem((item) => {
                        item.setTitle(prefix + section.line)
                            .onClick(() => {
                                const headings = contentContainer.querySelectorAll('h1, h2, h3, h4, h5, h6');
                                for (let i = 0; i < headings.length; i++) {
                                    const h = headings[i] as HTMLElement;
                                    if (h.textContent?.includes(section.line)) {
                                        h.scrollIntoView({ behavior: 'smooth' });
                                        break;
                                    }
                                }
                            });
                    });
                });
                menu.showAtMouseEvent(event);
            });
        }

        // Search in Page Button
        const searchButton = headerTop.createEl('div', {
            cls: 'obsipedia-page-search-icon clickable-icon',
            attr: { 'title': t('article.searchInPage') }
        });
        setIcon(searchButton, 'search');

        const searchBar = pageHeader.createDiv({ cls: 'obsipedia-page-search-bar', attr: { style: 'display: none;' } });
        const searchInput = searchBar.createEl('input', {
            attr: { type: 'text', placeholder: t('article.searchPlaceholder') }
        });

        let currentMatchIndex = -1;
        let matches: HTMLElement[] = [];

        const performSearch = () => {
            const query = searchInput.value.toLowerCase();
            // Remove previous highlights
            contentContainer.querySelectorAll('.obsipedia-highlight').forEach(el => {
                const parent = el.parentNode;
                if (parent) {
                    parent.replaceChild(document.createTextNode(el.textContent || ''), el);
                    parent.normalize();
                }
            });
            matches = [];
            currentMatchIndex = -1;

            if (!query) return;

            const walk = document.createTreeWalker(contentContainer, NodeFilter.SHOW_TEXT, null);
            let node;
            const nodesToReplace = [];
            while (node = walk.nextNode()) {
                const text = node.textContent?.toLowerCase();
                if (text && text.includes(query)) {
                    nodesToReplace.push(node);
                }
            }

            nodesToReplace.forEach(node => {
                const text = node.textContent || '';
                const fragment = document.createDocumentFragment();
                let lastIdx = 0;
                let idx;
                const lowerText = text.toLowerCase();
                while ((idx = lowerText.indexOf(query, lastIdx)) !== -1) {
                    fragment.appendChild(document.createTextNode(text.substring(lastIdx, idx)));
                    const highlight = document.createElement('span');
                    highlight.classList.add('obsipedia-highlight');
                    highlight.textContent = text.substring(idx, idx + query.length);
                    fragment.appendChild(highlight);
                    matches.push(highlight);
                    lastIdx = idx + query.length;
                }
                fragment.appendChild(document.createTextNode(text.substring(lastIdx)));
                node.parentNode?.replaceChild(fragment, node);
            });

            if (matches.length > 0) {
                currentMatchIndex = 0;
                matches[0].classList.add('obsipedia-highlight-current');
                matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        };

        searchInput.addEventListener('input', performSearch);
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                if (matches.length > 0) {
                    matches[currentMatchIndex].classList.remove('obsipedia-highlight-current');
                    currentMatchIndex = (currentMatchIndex + 1) % matches.length;
                    matches[currentMatchIndex].classList.add('obsipedia-highlight-current');
                    matches[currentMatchIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else if (e.key === 'Escape') {
                searchBar.style.display = 'none';
                searchInput.value = '';
                performSearch();
            }
        });

        searchButton.addEventListener('click', () => {
            if (searchBar.style.display === 'none') {
                searchBar.style.display = 'flex';
                searchInput.focus();
            } else {
                searchBar.style.display = 'none';
                // Clean highlights
                searchInput.value = '';
                performSearch();
            }
        });



        if (page.thumbnail) {
            const thumbnailContainer = pageContainer.createDiv({ cls: 'obsipedia-thumbnail' });
            thumbnailContainer.createEl('img', { attr: { src: page.thumbnail, alt: page.title } });
        }

        if (page.extract) {
            pageContainer.createDiv({ cls: 'obsipedia-extract' }).createEl('p', { text: page.extract });
        }

        const contentContainer = pageContainer.createDiv({ cls: 'obsipedia-page-content' });

        await MarkdownRenderer.renderMarkdown(page.content, contentContainer, '', component);

        const wikiLinks = contentContainer.querySelectorAll('a[href^="wiki://"]');
        wikiLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href) {
                    const pageName = href.replace('wiki://', '').replace(/_/g, ' ');
                    this.loadPage(pageName, language, container, app, component);
                }
            });
        });
    }
}
