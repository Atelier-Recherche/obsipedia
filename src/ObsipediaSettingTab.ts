import { App, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import ObsipediaPlugin from '../main';
import { setLocale, t } from './i18n';
import type { ObsipediaSettings } from './settings';

type SettingKey = keyof ObsipediaSettings;

export class ObsipediaSettingTab extends PluginSettingTab {
    plugin: ObsipediaPlugin;

    constructor(app: App, plugin: ObsipediaPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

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
}
