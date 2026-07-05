import { ItemView, WorkspaceLeaf, MarkdownRenderer, setIcon } from 'obsidian';
import { CriscoService } from './CriscoService';

export const VIEW_TYPE_CRISCO = 'crisco-view';

export class CriscoView extends ItemView {
    private service: CriscoService;
    private headerEl: HTMLElement;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
        this.service = new CriscoService();
    }

    getViewType(): string {
        return VIEW_TYPE_CRISCO;
    }

    getDisplayText(): string {
        return 'Crisco Synonymes';
    }

    getIcon(): string {
        return 'search-list';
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

        const searchContainer = this.headerEl.createDiv({ cls: 'obsipedia-search-container' });

        const searchInput = searchContainer.createEl('input', {
            type: 'text',
            placeholder: 'Mot...',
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
    }

    private showWelcome(): void {
        this.contentEl.empty();
        const welcome = this.contentEl.createDiv({ cls: 'obsipedia-welcome' });
        welcome.createEl('h2', { text: 'Crisco Synonymes' });
        welcome.createEl('p', { text: 'Entrez un mot pour trouver ses synonymes.' });
    }

    private async showSearchResults(query: string): Promise<void> {
        this.contentEl.empty();
        const loadingEl = this.contentEl.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: 'Recherche...' });

        const markdown = await this.service.getSynonyms(query);

        this.contentEl.empty();
        const resultsContainer = this.contentEl.createDiv({ cls: 'obsipedia-results' });

        await MarkdownRenderer.renderMarkdown(
            markdown,
            resultsContainer,
            '',
            this
        );
    }
}
