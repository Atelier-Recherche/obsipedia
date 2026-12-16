import { Plugin } from 'obsidian';
import { ObsipediaSettings, DEFAULT_SETTINGS } from './src/settings';
import { ObsipediaSettingTab } from './src/ObsipediaSettingTab';
import { ObsipediaView, VIEW_TYPE_OBSIPEDIA } from './src/ObsipediaView';
import { setLocale, t } from './src/i18n';

export default class ObsipediaPlugin extends Plugin {
    settings: ObsipediaSettings;

    async onload() {
        await this.loadSettings();
        setLocale(this.settings.uiLanguage);

        // Register view
        this.registerView(
            VIEW_TYPE_OBSIPEDIA,
            (leaf) => new ObsipediaView(leaf, this.settings)
        );

        // Add ribbon icon
        this.addRibbonIcon('search', t('ribbon.open'), () => {
            void this.activateView();
        });

        // Add command to open view
        this.addCommand({
            id: 'open-obsipedia',
            name: t('command.open'),
            callback: () => {
                void this.activateView();
            }
        });

        // Add settings tab
        this.addSettingTab(new ObsipediaSettingTab(this.app, this));

        this.updateMobileDrawerPadding();
    }

    onunload() {
        activeDocument.body.removeClass('obsipedia-mobile-no-drawer-padding');
        activeDocument.body.removeClass('obsipedia-view-open');
    }

    async activateView() {
        const { workspace } = this.app;

        let leaf = workspace.getLeavesOfType(VIEW_TYPE_OBSIPEDIA)[0];

        if (!leaf) {
            // Create new leaf in right sidebar
            const rightLeaf = workspace.getRightLeaf(false);
            if (rightLeaf) {
                leaf = rightLeaf;
                await leaf.setViewState({
                    type: VIEW_TYPE_OBSIPEDIA,
                    active: true,
                });
            }
        }

        if (leaf) {
            await workspace.revealLeaf(leaf);
        }
    }

    async loadSettings() {
        const data = await this.loadData() as Partial<ObsipediaSettings> | null;
        this.settings = { ...DEFAULT_SETTINGS, ...(data ?? {}) };
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }

    updateViewSettings() {
        // Update all open views with new settings
        this.app.workspace.getLeavesOfType(VIEW_TYPE_OBSIPEDIA).forEach((leaf) => {
            if (leaf.view instanceof ObsipediaView) {
                leaf.view.updateSettings(this.settings);
            }
        });
    }

    updateMobileDrawerPadding() {
        if (this.settings.mobileDrawerNoPadding) {
            activeDocument.body.addClass('obsipedia-mobile-no-drawer-padding');
        } else {
            activeDocument.body.removeClass('obsipedia-mobile-no-drawer-padding');
        }
    }
}
