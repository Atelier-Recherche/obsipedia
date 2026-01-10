import { Plugin } from 'obsidian';
import { WikipediaView, VIEW_TYPE_WIKIPEDIA } from './src/WikipediaView';
import { WikipediaService } from './src/WikipediaService';
import { ObsipediaSettings, DEFAULT_SETTINGS } from './src/settings';
import { ObsipediaSettingTab } from './src/ObsipediaSettingTab';

export default class ObsipediaPlugin extends Plugin {
    settings: ObsipediaSettings;
    private service: WikipediaService;

    async onload() {
        await this.loadSettings();

        // Initialize service
        this.service = new WikipediaService(this.settings.cacheEnabled);

        // Register view
        this.registerView(
            VIEW_TYPE_WIKIPEDIA,
            (leaf) => new WikipediaView(leaf, this.service, this.settings)
        );

        // Add ribbon icon
        this.addRibbonIcon('book-open', 'Open Obsipedia', () => {
            this.activateView();
        });

        // Add command to open view
        this.addCommand({
            id: 'open-obsipedia',
            name: 'Open Obsipedia panel',
            callback: () => {
                this.activateView();
            }
        });

        // Add settings tab
        this.addSettingTab(new ObsipediaSettingTab(this.app, this));
    }

    async onunload() {
        // Detach all views
        this.app.workspace.detachLeavesOfType(VIEW_TYPE_WIKIPEDIA);
    }

    async activateView() {
        const { workspace } = this.app;

        let leaf = workspace.getLeavesOfType(VIEW_TYPE_WIKIPEDIA)[0];

        if (!leaf) {
            // Create new leaf in right sidebar
            const rightLeaf = workspace.getRightLeaf(false);
            if (rightLeaf) {
                leaf = rightLeaf;
                await leaf.setViewState({
                    type: VIEW_TYPE_WIKIPEDIA,
                    active: true,
                });
            }
        }

        if (leaf) {
            workspace.revealLeaf(leaf);
        }
    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }

    updateViewSettings() {
        // Update all open views with new settings
        this.app.workspace.getLeavesOfType(VIEW_TYPE_WIKIPEDIA).forEach((leaf) => {
            if (leaf.view instanceof WikipediaView) {
                leaf.view.updateSettings(this.settings);
            }
        });
    }
}
