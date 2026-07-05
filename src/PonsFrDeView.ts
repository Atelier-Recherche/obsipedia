import { ItemView, WorkspaceLeaf, MarkdownRenderer, setIcon } from 'obsidian';
import { PonsService } from './PonsService';

export const VIEW_TYPE_PONS_FR_DE = 'pons-fr-de-view';

export class PonsFrDeView extends ItemView {
    private service: PonsService;
    private headerEl: HTMLElement;


    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
        this.service = new PonsService();
    }

    getViewType(): string {
        return VIEW_TYPE_PONS_FR_DE;
    }

    getDisplayText(): string {
        return 'Pons FR > GER';
    }

    getIcon(): string {
        return 'languages';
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
            placeholder: 'Mot français...',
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
        welcome.createEl('h2', { text: 'Pons Français > Allemand' });
        welcome.createEl('p', { text: 'Entrez un mot français pour obtenir la traduction.' });
    }

    private async showSearchResults(query: string): Promise<void> {
        this.contentEl.empty();
        const loadingEl = this.contentEl.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: 'Recherche...' });

        const markdown = await this.service.getTranslations(query, 'fr-de');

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
