import { App, PluginSettingTab, Setting } from 'obsidian';
import ObsipediaPlugin from '../main';
import { setLocale, t } from './i18n';
import type { ObsipediaSettings, UILocale } from './settings';

export class ObsipediaSettingTab extends PluginSettingTab {
    plugin: ObsipediaPlugin;

    constructor(app: App, plugin: ObsipediaPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;
        containerEl.empty();

        new Setting(containerEl)
            .setName(t('settings.title'))
            .setHeading();

        new Setting(containerEl)
            .setName(t('settings.uiLanguage'))
            .setDesc(t('settings.uiLanguageDesc'))
            .addDropdown(dropdown => dropdown
                .addOption('fr', t('uiLang.fr'))
                .addOption('en', t('uiLang.en'))
                .addOption('de', t('uiLang.de'))
                .addOption('es', t('uiLang.es'))
                .setValue(this.plugin.settings.uiLanguage)
                .onChange(async (value) => {
                    this.plugin.settings.uiLanguage = value as UILocale;
                    setLocale(value);
                    await this.plugin.saveSettings();
                    this.display(); // Refresh to show all labels in new language
                }));

        new Setting(containerEl)
            .setName(t('settings.defaultLanguage'))
            .setDesc(t('settings.defaultLanguageDesc'))
            .addDropdown(dropdown => dropdown
                .addOption('en', t('lang.en'))
                .addOption('fr', t('lang.fr'))
                .addOption('de', t('lang.de'))
                .addOption('es', t('lang.es'))
                .addOption('it', t('lang.it'))
                .addOption('pt', t('lang.pt'))
                .addOption('ru', t('lang.ru'))
                .addOption('ja', t('lang.ja'))
                .addOption('zh', t('lang.zh'))
                .setValue(this.plugin.settings.defaultLanguage)
                .onChange(async (value) => {
                    this.plugin.settings.defaultLanguage = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName(t('settings.defaultWiki'))
            .setDesc(t('settings.defaultWikiDesc'))
            .addDropdown(dropdown => dropdown
                .addOption('wikipedia', t('wiki.wikipedia'))
                .addOption('wiktionary', t('wiki.wiktionary'))
                .addOption('wikiquote', t('wiki.wikiquote'))
                .addOption('wikisource', t('wiki.wikisource'))
                .setValue(this.plugin.settings.defaultWiki)
                .onChange(async (value) => {
                    this.plugin.settings.defaultWiki = value as ObsipediaSettings['defaultWiki'];
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName(t('settings.showImages'))
            .setDesc(t('settings.showImagesDesc'))
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.showImages)
                .onChange(async (value) => {
                    this.plugin.settings.showImages = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName(t('settings.enableCache'))
            .setDesc(t('settings.enableCacheDesc'))
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.cacheEnabled)
                .onChange(async (value) => {
                    this.plugin.settings.cacheEnabled = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateViewSettings();
                }));

        new Setting(containerEl)
            .setName(t('settings.mobileDrawerNoPadding'))
            .setDesc(t('settings.mobileDrawerNoPaddingDesc'))
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.mobileDrawerNoPadding)
                .onChange(async (value) => {
                    this.plugin.settings.mobileDrawerNoPadding = value;
                    await this.plugin.saveSettings();
                    this.plugin.updateMobileDrawerPadding();
                }));
    }
}
