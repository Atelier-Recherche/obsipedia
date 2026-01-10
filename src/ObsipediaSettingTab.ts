import { App, PluginSettingTab, Setting } from 'obsidian';
import ObsipediaPlugin from '../main';

export class ObsipediaSettingTab extends PluginSettingTab {
    plugin: ObsipediaPlugin;

    constructor(app: App, plugin: ObsipediaPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;
        containerEl.empty();

        containerEl.createEl('h2', { text: 'Obsipedia Settings' });

        new Setting(containerEl)
            .setName('Default language')
            .setDesc('Default language for Wikipedia searches')
            .addDropdown(dropdown => dropdown
                .addOption('en', 'English')
                .addOption('fr', 'Français')
                .addOption('de', 'Deutsch')
                .addOption('es', 'Español')
                .addOption('it', 'Italiano')
                .addOption('pt', 'Português')
                .addOption('ru', 'Русский')
                .addOption('ja', '日本語')
                .addOption('zh', '中文')
                .setValue(this.plugin.settings.defaultLanguage)
                .onChange(async (value) => {
                    this.plugin.settings.defaultLanguage = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName('Default wiki')
            .setDesc('Default Wikimedia project to search')
            .addDropdown(dropdown => dropdown
                .addOption('wikipedia', 'Wikipedia')
                .addOption('wiktionary', 'Wiktionary')
                .addOption('wikiquote', 'Wikiquote')
                .addOption('wikisource', 'Wikisource')
                .setValue(this.plugin.settings.defaultWiki)
                .onChange(async (value) => {
                    this.plugin.settings.defaultWiki = value as any;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName('Show images')
            .setDesc('Display article thumbnails and images')
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.showImages)
                .onChange(async (value) => {
                    this.plugin.settings.showImages = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName('Enable cache')
            .setDesc('Cache loaded articles for faster access')
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.cacheEnabled)
                .onChange(async (value) => {
                    this.plugin.settings.cacheEnabled = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));
    }
}
