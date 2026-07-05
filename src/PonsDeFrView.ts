import { ItemView, WorkspaceLeaf, MarkdownRenderer, setIcon } from 'obsidian';
import { PonsService } from './PonsService';

export const VIEW_TYPE_PONS_DE_FR = 'pons-de-fr-view';

export class PonsDeFrView extends ItemView {
    private service: PonsService;
    private headerEl: HTMLElement;

    constructor(leaf: WorkspaceLeaf) {
        super(leaf);
        this.service = new PonsService();
    }

    getViewType(): string {
        return VIEW_TYPE_PONS_DE_FR;
    }

    getDisplayText(): string {
        return 'Pons GER > FR';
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
            placeholder: 'Deutsches Wort...',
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
        welcome.createEl('h2', { text: 'Pons Allemand > Français' });
        welcome.createEl('p', { text: 'Entrez un mot allemand pour obtenir la traduction.' });
    }

    private async showSearchResults(query: string): Promise<void> {
        this.contentEl.empty();
        const loadingEl = this.contentEl.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: 'Suche...' });

        const markdown = await this.service.getTranslations(query, 'de-fr');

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
