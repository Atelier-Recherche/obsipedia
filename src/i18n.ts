export type UILocale = 'fr' | 'en' | 'de' | 'es';

export type TranslationKeys = {
    // Main & command
    'ribbon.open': string;
    'command.open': string;
    // Settings
    'settings.title': string;
    'settings.uiLanguage': string;
    'settings.uiLanguageDesc': string;
    'settings.defaultLanguage': string;
    'settings.defaultLanguageDesc': string;
    'settings.defaultWiki': string;
    'settings.defaultWikiDesc': string;
    'settings.showImages': string;
    'settings.showImagesDesc': string;
    'settings.enableCache': string;
    'settings.enableCacheDesc': string;
    'settings.mobileDrawerNoPadding': string;
    'settings.mobileDrawerNoPaddingDesc': string;
    // UI language options
    'uiLang.fr': string;
    'uiLang.en': string;
    'uiLang.de': string;
    'uiLang.es': string;
    // Content language options (for default language dropdown)
    'lang.en': string;
    'lang.fr': string;
    'lang.de': string;
    'lang.es': string;
    'lang.it': string;
    'lang.pt': string;
    'lang.ru': string;
    'lang.ja': string;
    'lang.zh': string;
    // Wiki names
    'wiki.wikipedia': string;
    'wiki.wiktionary': string;
    'wiki.wikiquote': string;
    'wiki.wikisource': string;
    // View
    'view.displayName': string;
    'view.searchPlaceholder': string;
    'view.searchProviderPlaceholder': string;
    'view.welcome': string;
    // Search / loading
    'search.searching': string;
    'search.translating': string;
    'search.synonyms': string;
    'search.noResults': string;
    'search.resultsFor': string;
    'article.loading': string;
    'article.loadError': string;
    'article.openInBrowser': string;
    'article.toc': string;
    'article.searchInPage': string;
    'article.searchPlaceholder': string;
    // WikipediaService
    'article.categories': string;
};

const translations: Record<UILocale, TranslationKeys> = {
    fr: {
        'ribbon.open': 'Ouvrir WikiPanel',
        'command.open': 'Ouvrir le panneau WikiPanel',
        'settings.title': 'Paramètres WikiPanel',
        'settings.uiLanguage': 'Langue de l\'interface',
        'settings.uiLanguageDesc': 'Langue des menus et textes du plugin',
        'settings.defaultLanguage': 'Langue par défaut',
        'settings.defaultLanguageDesc': 'Langue par défaut pour les recherches Wikimedia',
        'settings.defaultWiki': 'Wiki par défaut',
        'settings.defaultWikiDesc': 'Projet Wikimedia par défaut',
        'settings.showImages': 'Afficher les images',
        'settings.showImagesDesc': 'Afficher les vignettes et images des articles',
        'settings.enableCache': 'Activer le cache',
        'settings.enableCacheDesc': 'Mettre en cache les articles pour un accès plus rapide',
        'settings.mobileDrawerNoPadding': 'Supprimer le padding mobile du panneau',
        'settings.mobileDrawerNoPaddingDesc': 'Sur mobile, retire le padding en bas du drawer uniquement pour WikiPanel (évite la marge excessive)',
        'uiLang.fr': 'Français',
        'uiLang.en': 'English',
        'uiLang.de': 'Deutsch',
        'uiLang.es': 'Español',
        'lang.en': 'English',
        'lang.fr': 'Français',
        'lang.de': 'Deutsch',
        'lang.es': 'Español',
        'lang.it': 'Italiano',
        'lang.pt': 'Português',
        'lang.ru': 'Русский',
        'lang.ja': '日本語',
        'lang.zh': '中文',
        'wiki.wikipedia': 'Wikipedia',
        'wiki.wiktionary': 'Wiktionary',
        'wiki.wikiquote': 'Wikiquote',
        'wiki.wikisource': 'Wikisource',
        'view.displayName': 'WikiPanel',
        'view.searchPlaceholder': 'Rechercher...',
        'view.searchProviderPlaceholder': 'Rechercher {provider}...',
        'view.welcome': 'Choisissez un service et lancez une recherche.',
        'search.searching': 'Recherche...',
        'search.translating': 'Traduction...',
        'search.synonyms': 'Recherche de synonymes...',
        'search.noResults': 'Aucun résultat.',
        'search.resultsFor': 'Résultats pour "{query}"',
        'article.loading': 'Chargement...',
        'article.loadError': 'Erreur de chargement.',
        'article.openInBrowser': 'Ouvrir dans le navigateur',
        'article.toc': 'Sommaire',
        'article.searchInPage': 'Chercher dans la page',
        'article.searchPlaceholder': 'Chercher...',
        'article.categories': 'Catégories',
    },
    en: {
        'ribbon.open': 'Open WikiPanel',
        'command.open': 'Open WikiPanel',
        'settings.title': 'WikiPanel Settings',
        'settings.uiLanguage': 'Interface language',
        'settings.uiLanguageDesc': 'Language for plugin menus and labels',
        'settings.defaultLanguage': 'Default language',
        'settings.defaultLanguageDesc': 'Default language for Wikimedia searches',
        'settings.defaultWiki': 'Default wiki',
        'settings.defaultWikiDesc': 'Default Wikimedia project',
        'settings.showImages': 'Show images',
        'settings.showImagesDesc': 'Display article thumbnails and images',
        'settings.enableCache': 'Enable cache',
        'settings.enableCacheDesc': 'Cache loaded articles for faster access',
        'settings.mobileDrawerNoPadding': 'Remove mobile panel padding',
        'settings.mobileDrawerNoPaddingDesc': 'On mobile, removes bottom padding of the drawer for WikiPanel only (avoids excessive margin)',
        'uiLang.fr': 'Français',
        'uiLang.en': 'English',
        'uiLang.de': 'Deutsch',
        'uiLang.es': 'Español',
        'lang.en': 'English',
        'lang.fr': 'Français',
        'lang.de': 'Deutsch',
        'lang.es': 'Español',
        'lang.it': 'Italiano',
        'lang.pt': 'Português',
        'lang.ru': 'Русский',
        'lang.ja': '日本語',
        'lang.zh': '中文',
        'wiki.wikipedia': 'Wikipedia',
        'wiki.wiktionary': 'Wiktionary',
        'wiki.wikiquote': 'Wikiquote',
        'wiki.wikisource': 'Wikisource',
        'view.displayName': 'WikiPanel',
        'view.searchPlaceholder': 'Search...',
        'view.searchProviderPlaceholder': 'Search {provider}...',
        'view.welcome': 'Select a service and search.',
        'search.searching': 'Searching...',
        'search.translating': 'Translating...',
        'search.synonyms': 'Searching for synonyms...',
        'search.noResults': 'No results.',
        'search.resultsFor': 'Results for "{query}"',
        'article.loading': 'Loading...',
        'article.loadError': 'Load error.',
        'article.openInBrowser': 'Open in browser',
        'article.toc': 'Table of contents',
        'article.searchInPage': 'Search in page',
        'article.searchPlaceholder': 'Search...',
        'article.categories': 'Categories',
    },
    de: {
        'ribbon.open': 'WikiPanel öffnen',
        'command.open': 'WikiPanel öffnen',
        'settings.title': 'WikiPanel-Einstellungen',
        'settings.uiLanguage': 'Oberflächensprache',
        'settings.uiLanguageDesc': 'Sprache für Menüs und Beschriftungen des Plugins',
        'settings.defaultLanguage': 'Standardsprache',
        'settings.defaultLanguageDesc': 'Standardsprache für Wikimedia-Suchen',
        'settings.defaultWiki': 'Standard-Wiki',
        'settings.defaultWikiDesc': 'Standard-Wikimedia-Projekt',
        'settings.showImages': 'Bilder anzeigen',
        'settings.showImagesDesc': 'Vorschaubilder und Bilder der Artikel anzeigen',
        'settings.enableCache': 'Cache aktivieren',
        'settings.enableCacheDesc': 'Geladene Artikel zwischenspeichern für schnelleren Zugriff',
        'settings.mobileDrawerNoPadding': 'Abstand des mobilen Panels entfernen',
        'settings.mobileDrawerNoPaddingDesc': 'Auf dem Handy wird der untere Abstand der Schublade nur für WikiPanel entfernt (vermeidet übermäßigen Rand)',
        'uiLang.fr': 'Français',
        'uiLang.en': 'English',
        'uiLang.de': 'Deutsch',
        'uiLang.es': 'Español',
        'lang.en': 'English',
        'lang.fr': 'Français',
        'lang.de': 'Deutsch',
        'lang.es': 'Español',
        'lang.it': 'Italiano',
        'lang.pt': 'Português',
        'lang.ru': 'Русский',
        'lang.ja': '日本語',
        'lang.zh': '中文',
        'wiki.wikipedia': 'Wikipedia',
        'wiki.wiktionary': 'Wiktionary',
        'wiki.wikiquote': 'Wikiquote',
        'wiki.wikisource': 'Wikisource',
        'view.displayName': 'WikiPanel',
        'view.searchPlaceholder': 'Suchen...',
        'view.searchProviderPlaceholder': '{provider} durchsuchen...',
        'view.welcome': 'Wählen Sie einen Dienst und suchen Sie.',
        'search.searching': 'Suche...',
        'search.translating': 'Übersetzung...',
        'search.synonyms': 'Synonymsuche...',
        'search.noResults': 'Keine Ergebnisse.',
        'search.resultsFor': 'Ergebnisse für "{query}"',
        'article.loading': 'Laden...',
        'article.loadError': 'Ladefehler.',
        'article.openInBrowser': 'Im Browser öffnen',
        'article.toc': 'Inhaltsverzeichnis',
        'article.searchInPage': 'Auf der Seite suchen',
        'article.searchPlaceholder': 'Suchen...',
        'article.categories': 'Kategorien',
    },
    es: {
        'ribbon.open': 'Abrir WikiPanel',
        'command.open': 'Abrir WikiPanel',
        'settings.title': 'Configuración de WikiPanel',
        'settings.uiLanguage': 'Idioma de la interfaz',
        'settings.uiLanguageDesc': 'Idioma de los menús y etiquetas del complemento',
        'settings.defaultLanguage': 'Idioma por defecto',
        'settings.defaultLanguageDesc': 'Idioma por defecto para búsquedas en Wikimedia',
        'settings.defaultWiki': 'Wiki por defecto',
        'settings.defaultWikiDesc': 'Proyecto Wikimedia por defecto',
        'settings.showImages': 'Mostrar imágenes',
        'settings.showImagesDesc': 'Mostrar miniaturas e imágenes de los artículos',
        'settings.enableCache': 'Activar caché',
        'settings.enableCacheDesc': 'Almacenar en caché los artículos cargados para un acceso más rápido',
        'settings.mobileDrawerNoPadding': 'Quitar el relleno del panel en móvil',
        'settings.mobileDrawerNoPaddingDesc': 'En móvil, quita el relleno inferior del cajón solo para WikiPanel (evita el margen excesivo)',
        'uiLang.fr': 'Français',
        'uiLang.en': 'English',
        'uiLang.de': 'Deutsch',
        'uiLang.es': 'Español',
        'lang.en': 'English',
        'lang.fr': 'Français',
        'lang.de': 'Deutsch',
        'lang.es': 'Español',
        'lang.it': 'Italiano',
        'lang.pt': 'Português',
        'lang.ru': 'Русский',
        'lang.ja': '日本語',
        'lang.zh': '中文',
        'wiki.wikipedia': 'Wikipedia',
        'wiki.wiktionary': 'Wiktionary',
        'wiki.wikiquote': 'Wikiquote',
        'wiki.wikisource': 'Wikisource',
        'view.displayName': 'WikiPanel',
        'view.searchPlaceholder': 'Buscar...',
        'view.searchProviderPlaceholder': 'Buscar en {provider}...',
        'view.welcome': 'Selecciona un servicio y busca.',
        'search.searching': 'Buscando...',
        'search.translating': 'Traduciendo...',
        'search.synonyms': 'Buscando sinónimos...',
        'search.noResults': 'Sin resultados.',
        'search.resultsFor': 'Resultados para "{query}"',
        'article.loading': 'Cargando...',
        'article.loadError': 'Error al cargar.',
        'article.openInBrowser': 'Abrir en el navegador',
        'article.toc': 'Tabla de contenidos',
        'article.searchInPage': 'Buscar en la página',
        'article.searchPlaceholder': 'Buscar...',
        'article.categories': 'Categorías',
    },
};

let currentLocale: UILocale = 'en';

export function setLocale(locale: string): void {
    if (locale === 'fr' || locale === 'en' || locale === 'de' || locale === 'es') {
        currentLocale = locale;
    }
}

export function getLocale(): UILocale {
    return currentLocale;
}

export function t(key: keyof TranslationKeys, params?: Record<string, string>): string {
    const fallback = translations['en'][key];
    const localized = translations[currentLocale][key];
    let str = localized ?? fallback ?? String(key);
    if (params) {
        for (const k of Object.keys(params)) {
            const v = params[k];
            str = str.split(`{${k}}`).join(v);
        }
    }
    return str;
}
