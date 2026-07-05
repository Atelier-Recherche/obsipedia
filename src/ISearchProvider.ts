
import { App, Component } from 'obsidian';

export interface ISearchProvider {
    id: string;
    displayName: string;
    icon: string;

    getSupportedLanguages(): { code: string; label: string }[];

    search(query: string, language: string, container: HTMLElement, app: App, component: Component): Promise<void>;
}
