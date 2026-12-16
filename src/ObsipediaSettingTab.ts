import { App, PluginSettingTab, Setting, SettingDefinitionItem } from 'obsidian';
import ObsipediaPlugin from '../main';
import { setLocale, t } from './i18n';
import type { ObsipediaSettings, UILocale } from './settings';

type SettingKey = keyof ObsipediaSettings;

export class ObsipediaSettingTab extends PluginSettingTab {
    plugin: ObsipediaPlugin;

    constructor(app: App, plugin: ObsipediaPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    // 1.13.0+: Obsidian calls this and skips display().
    getSettingDefinitions(): SettingDefinitionItem<SettingKey>[] {
        return [
            {
                name: t('settings.title'),
            },
            {
                name: t('settings.uiLanguage'),
                desc: t('settings.uiLanguageDesc'),
                control: {
                    type: 'dropdown',
                    key: 'uiLanguage',
                    options: {
                        fr: t('uiLang.fr'),
                        en: t('uiLang.en'),
                        de: t('uiLang.de'),
                        es: t('uiLang.es'),
                    },
                },
            },
            {
                name: t('settings.defaultLanguage'),
                desc: t('settings.defaultLanguageDesc'),
                control: {
                    type: 'dropdown',
                    key: 'defaultLanguage',
                    options: {
                        en: t('lang.en'),
                        fr: t('lang.fr'),
                        de: t('lang.de'),
                        es: t('lang.es'),
                        it: t('lang.it'),
                        pt: t('lang.pt'),
                        ru: t('lang.ru'),
                        ja: t('lang.ja'),
                        zh: t('lang.zh'),
                    },
                },
            },
            {
                name: t('settings.defaultWiki'),
                desc: t('settings.defaultWikiDesc'),
                control: {
                    type: 'dropdown',
                    key: 'defaultWiki',
                    options: {
                        wikipedia: t('wiki.wikipedia'),
                        wiktionary: t('wiki.wiktionary'),
                        wikiquote: t('wiki.wikiquote'),
                        wikisource: t('wiki.wikisource'),
                    },
                },
            },
            {
                name: t('settings.showImages'),
                desc: t('settings.showImagesDesc'),
                control: {
                    type: 'toggle',
                    key: 'showImages',
                },
            },
            {
                name: t('settings.enableCache'),
                desc: t('settings.enableCacheDesc'),
                control: {
                    type: 'toggle',
                    key: 'cacheEnabled',
                },
            },
            {
                name: t('settings.mobileDrawerNoPadding'),
                desc: t('settings.mobileDrawerNoPaddingDesc'),
                control: {
                    type: 'toggle',
                    key: 'mobileDrawerNoPadding',
                },
            },
        ];
    }

    async setControlValue(key: string, value: unknown): Promise<void> {
        await super.setControlValue(key, value);

        if (key === 'uiLanguage') {
            setLocale(String(value));
            this.update();
            return;
        }

        if (key === 'mobileDrawerNoPadding') {
            this.plugin.updateMobileDrawerPadding();
            return;
        }

        this.plugin.updateViewSettings();
    }

    // < 1.13.0: Obsidian calls this.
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
                    this.display();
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
