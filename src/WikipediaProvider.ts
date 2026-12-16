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
        const resultsList = resultsContainer.createDiv({ cls: 'obsipedia-results-list' });

        results.forEach(result => {
            const resultItem = resultsList.createDiv({ cls: 'obsipedia-result-item' });
            resultItem.createEl('h4', { text: result.title, cls: 'obsipedia-result-title' });
            resultItem.createEl('p', { text: result.snippet, cls: 'obsipedia-result-snippet' });

            resultItem.addEventListener('click', () => {
                void this.loadPage(result.title, language, container, app, component);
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
            const menuButton = headerTop.createDiv({
                cls: 'obsipedia-page-menu-icon clickable-icon',
                attr: { 'title': t('article.toc') }
            });
            setIcon(menuButton, 'list');
            menuButton.addEventListener('click', (event) => {
                const menu = new Menu();
                page.sections?.forEach(section => {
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
        const searchButton = headerTop.createDiv({
            cls: 'obsipedia-page-search-icon clickable-icon',
            attr: { 'title': t('article.searchInPage') }
        });
        setIcon(searchButton, 'search');

        const searchBar = pageHeader.createDiv({ cls: 'obsipedia-page-search-bar is-hidden' });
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
                    parent.replaceChild(createFragment((frag) => {
                        frag.appendText(el.textContent || '');
                    }), el);
                    parent.normalize();
                }
            });
            matches = [];
            currentMatchIndex = -1;

            if (!query) return;

            const walk = activeDocument.createTreeWalker(contentContainer, NodeFilter.SHOW_TEXT, null);
            const nodesToReplace: Node[] = [];
            for (let node = walk.nextNode(); node; node = walk.nextNode()) {
                const text = node.textContent?.toLowerCase();
                if (text && text.includes(query)) {
                    nodesToReplace.push(node);
                }
            }

            nodesToReplace.forEach(node => {
                const text = node.textContent || '';
                const fragment = createFragment();
                let lastIdx = 0;
                let idx = text.toLowerCase().indexOf(query, lastIdx);
                const lowerText = text.toLowerCase();
                while (idx !== -1) {
                    if (lastIdx < idx) {
                        fragment.appendText(text.substring(lastIdx, idx));
                    }
                    const highlight = createSpan({
                        cls: 'obsipedia-highlight',
                        text: text.substring(idx, idx + query.length),
                    });
                    fragment.appendChild(highlight);
                    matches.push(highlight);
                    lastIdx = idx + query.length;
                    idx = lowerText.indexOf(query, lastIdx);
                }
                if (lastIdx < text.length) {
                    fragment.appendText(text.substring(lastIdx));
                }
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
                searchBar.addClass('is-hidden');
                searchInput.value = '';
                performSearch();
            }
        });

        searchButton.addEventListener('click', () => {
            if (searchBar.hasClass('is-hidden')) {
                searchBar.removeClass('is-hidden');
                searchInput.focus();
            } else {
                searchBar.addClass('is-hidden');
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

        await MarkdownRenderer.render(app, page.content, contentContainer, '', component);

        const wikiLinks = contentContainer.querySelectorAll('a[href^="wiki://"]');
        wikiLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href) {
                    const pageName = href.replace('wiki://', '').replace(/_/g, ' ');
                    void this.loadPage(pageName, language, container, app, component);
                }
            });
        });
    }
}
