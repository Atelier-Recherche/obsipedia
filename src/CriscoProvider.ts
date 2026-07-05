import { App, MarkdownRenderer, Component } from 'obsidian';
import { ISearchProvider } from './ISearchProvider';
import { CriscoService } from './CriscoService';
import { t } from './i18n';

export class CriscoProvider implements ISearchProvider {
    id = 'crisco';
    displayName = 'Crisco';
    icon = 'search-list';
    private service: CriscoService;

    constructor() {
        this.service = new CriscoService();
    }

    getSupportedLanguages(): { code: string; label: string }[] {
        return [
            { code: 'fr', label: 'FR' }
        ];
    }

    async search(query: string, language: string, container: HTMLElement, app: App, component: Component): Promise<void> {
        container.empty();
        const loadingEl = container.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: t('search.synonyms') });

        const markdown = await this.service.getSynonyms(query);

        container.empty();
        const resultsContainer = container.createDiv({ cls: 'obsipedia-results' });

        await MarkdownRenderer.renderMarkdown(
            markdown,
            resultsContainer,
            '',
            component
        );
    }
}
