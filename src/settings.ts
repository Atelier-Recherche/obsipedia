export interface ObsipediaSettings {
    defaultLanguage: string;
    defaultWiki: 'wikipedia' | 'wiktionary' | 'wikiquote' | 'wikisource';
    showImages: boolean;
    cacheEnabled: boolean;
}

export const DEFAULT_SETTINGS: ObsipediaSettings = {
    defaultLanguage: 'en',
    defaultWiki: 'wikipedia',
    showImages: true,
    cacheEnabled: true
}
