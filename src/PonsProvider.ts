import { App, MarkdownRenderer, Component } from 'obsidian';
import { ISearchProvider } from './ISearchProvider';
import { PonsService } from './PonsService';
import { t } from './i18n';

export class PonsProvider implements ISearchProvider {
    id = 'pons';
    displayName = 'Pons';
    icon = 'languages';
    private service: PonsService;

    constructor() {
        this.service = new PonsService();
    }

    getSupportedLanguages(): { code: string; label: string }[] {
        return [
            { code: 'fr', label: 'FR > DE' },
            { code: 'de', label: 'DE > FR' }
        ];
    }

    async search(query: string, language: string, container: HTMLElement, app: App, component: Component): Promise<void> {
        container.empty();
        const loadingEl = container.createDiv({ cls: 'obsipedia-loading' });
        loadingEl.createEl('p', { text: t('search.translating') });

        // Map language code to direction
        const direction = language === 'fr' ? 'fr-de' : 'de-fr';

        const markdown = await this.service.getTranslations(query, direction);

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
