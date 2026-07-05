export type UILocale = 'fr' | 'en' | 'de' | 'es';

export interface ObsipediaSettings {
    uiLanguage: UILocale;
    defaultLanguage: string;
    defaultWiki: 'wikipedia' | 'wiktionary' | 'wikiquote' | 'wikisource';
    showImages: boolean;
    cacheEnabled: boolean;
    mobileDrawerNoPadding: boolean;
}

export const DEFAULT_SETTINGS: ObsipediaSettings = {
    uiLanguage: 'en',
    defaultLanguage: 'en',
    defaultWiki: 'wikipedia',
    showImages: true,
    cacheEnabled: true,
    mobileDrawerNoPadding: false
}
