import { ItemView, WorkspaceLeaf, setIcon, Notice } from 'obsidian';
import { ObsipediaSettings } from './settings';
import { ISearchProvider } from './ISearchProvider';
import { WikipediaProvider } from './WikipediaProvider';
import { PonsProvider } from './PonsProvider';
import { CriscoProvider } from './CriscoProvider';
import { WikipediaService } from './WikipediaService';
import { t } from './i18n';

export const VIEW_TYPE_OBSIPEDIA = 'obsipedia-view';

export class ObsipediaView extends ItemView {
    private settings: ObsipediaSettings;
    private providers: ISearchProvider[] = [];
    private activeProvider: ISearchProvider;
    private activeLanguage: string;

    // Header Elements
    private headerEl: HTMLElement;
    private providerSelectEl: HTMLSelectElement;
    private langSelectEl: HTMLSelectElement;
    private searchInputEl: HTMLInputElement;
    // contentEl is inherited from ItemView

    constructor(leaf: WorkspaceLeaf, settings: ObsipediaSettings) {
        super(leaf);
        this.settings = settings;
        this.initializeProviders();
    }

    private initializeProviders() {
        // Initialize services
        const wikiService = new WikipediaService(this.settings.cacheEnabled);

        // Add Providers
        this.providers.push(new WikipediaProvider(wikiService, 'wikipedia', 'Wikipedia', 'book'));
        this.providers.push(new WikipediaProvider(wikiService, 'wiktionary', 'Wiktionary', 'book-a'));
        this.providers.push(new WikipediaProvider(wikiService, 'wikiquote', 'Wikiquote', 'quote'));
        this.providers.push(new WikipediaProvider(wikiService, 'wikisource', 'Wikisource', 'file-text'));
        this.providers.push(new PonsProvider());
        this.providers.push(new CriscoProvider());

        // Default
        this.activeProvider = this.providers[0];
        this.activeLanguage = 'fr'; // Default preference or settings
    }

    getViewType(): string {
        return VIEW_TYPE_OBSIPEDIA;
    }

    getDisplayText(): string {
        return t('view.displayName');
    }

    getIcon(): string {
        return 'search';
    }

    async onOpen(): Promise<void> {
        const container = this.containerEl.children[1] as HTMLElement;
        container.empty();
        container.addClass('obsipedia-main-view');

        // Header
        this.headerEl = container.createDiv({ cls: 'obsipedia-unified-header' });

        this.createHeader();

        // Content
        this.contentEl = container.createDiv({ cls: 'obsipedia-content' });

        this.showWelcome();
    }

    private createHeader(): void {
        this.headerEl.empty();

        // 1. Provider Select
        const providerContainer = this.headerEl.createDiv({ cls: 'obsipedia-select-container' });
        this.providerSelectEl = providerContainer.createEl('select', { cls: 'obsipedia-provider-select' });
        if (this.settings.defaultWiki) {
            // Try to restore default provider from settings if possible, or just default to first
        }

        this.providers.forEach(p => {
            const option = this.providerSelectEl.createEl('option', { value: p.id, text: p.displayName });
            // Simple selection logic
        });

        this.providerSelectEl.addEventListener('change', () => {
            const selectedId = this.providerSelectEl.value;
            const newProvider = this.providers.find(p => p.id === selectedId);
            if (newProvider) {
                this.setActiveProvider(newProvider);
            }
        });

        // 2. Language Select
        const langContainer = this.headerEl.createDiv({ cls: 'obsipedia-select-container' });
        this.langSelectEl = langContainer.createEl('select', { cls: 'obsipedia-lang-select' });

        this.langSelectEl.addEventListener('change', () => {
            this.activeLanguage = this.langSelectEl.value;
        });

        // 3. Search Input
        const searchContainer = this.headerEl.createDiv({ cls: 'obsipedia-search-field-container' });
        this.searchInputEl = searchContainer.createEl('input', {
            type: 'text',
            cls: 'obsipedia-search-input',
            placeholder: t('view.searchPlaceholder'),
        });

        this.searchInputEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        // 4. Search Button
        const searchBtn = this.headerEl.createEl('button', { cls: 'obsipedia-search-btn' });
        setIcon(searchBtn, 'search');
        searchBtn.addEventListener('click', () => {
            this.performSearch();
        });

        // Initial populate of languages
        this.updateLanguageOptions();
    }

    private updateLanguageOptions() {
        const langs = this.activeProvider.getSupportedLanguages();
        this.langSelectEl.empty();

        let foundActive = false;
        langs.forEach(l => {
            const opt = this.langSelectEl.createEl('option', { value: l.code, text: l.label });
            if (l.code === this.activeLanguage) {
                opt.selected = true;
                foundActive = true;
            }
        });

        if (!foundActive && langs.length > 0) {
            this.activeLanguage = langs[0].code;
            this.langSelectEl.value = this.activeLanguage;
        }

        // Disable if only 1 language? user might want to see it though.
    }

    private setActiveProvider(provider: ISearchProvider) {
        this.activeProvider = provider;
        this.updateLanguageOptions();
        // Update placeholder or icon if needed
        this.searchInputEl.placeholder = t('view.searchProviderPlaceholder', { provider: provider.displayName });

        // Automatically search if input is not empty? Maybe.
        if (this.searchInputEl.value.trim() !== "") {
            this.performSearch();
        } else {
            this.showWelcome();
        }
    }

    private async performSearch() {
        const query = this.searchInputEl.value.trim();
        if (!query) return;

        await this.activeProvider.search(query, this.activeLanguage, this.contentEl, this.app, this);
    }

    private showWelcome() {
        this.contentEl.empty();
        this.contentEl.createEl('div', { text: t('view.welcome') });
    }

    updateSettings(settings: ObsipediaSettings) {
        this.settings = settings;
        // Re-init services if needed logic
    }
}
