# Obsipedia

Un plugin Obsidian pour rechercher et afficher des pages Wikipedia, Wiktionary, Wikiquote et Wikisource directement dans Obsidian. **Compatible avec Obsidian mobile (Android/iOS)**.

## Roadmap
- interface multilingue
- 


## Caractéristiques

- 🔍 **Recherche multi-projets** : Wikipedia, Wiktionary, Wikiquote, Wikisource
- 🌍 **Support multilingue** : Anglais, Français, Allemand, Espagnol, Italien, Portugais, Russe, Japonais, Chinois
- 📱 **Compatible mobile** : Fonctionne sur Android et iOS sans navigateur intégré
- 📝 **Rendu natif** : Affichage en markdown natif Obsidian
- 💾 **Cache intelligent** : Mise en cache des articles pour un accès rapide
- 🎨 **Interface adaptative** : S'adapte aux thèmes Obsidian

## Compatibilité Mobile

Ce plugin est spécialement conçu pour fonctionner sur mobile Android/iOS. Contrairement à la version desktop d'Obsidian qui dispose d'un navigateur Electron intégré, la version mobile nécessite une approche différente :

- ✅ Utilise l'API REST de Wikipedia (pas de webview/iframe)
- ✅ Utilise `requestUrl` d'Obsidian (compatible mobile)
- ✅ Rendu en markdown natif avec `MarkdownRenderer`
- ✅ Interface responsive adaptée aux petits écrans

## Installation

### Installation manuelle

1. Téléchargez les fichiers du plugin
2. Copiez le dossier `obsipedia` dans votre dossier de plugins : `<vault>/.obsidian/plugins/`
3. Rechargez Obsidian
4. Activez le plugin dans Paramètres → Plugins communautaires

### Installation pour développement

```bash
# Clonez le dépôt dans votre dossier de plugins
cd <vault>/.obsidian/plugins/
git clone <repository-url> obsipedia
cd obsipedia

# Installez les dépendances
npm install

# Compilez le plugin
npm run build

# Ou lancez en mode développement avec rechargement automatique
npm run dev
```

## Utilisation

### Ouvrir le panneau

- Cliquez sur l'icône 📖 dans la barre latérale
- Ou utilisez la commande : `Ctrl/Cmd + P` → "Open Obsipedia panel"

### Rechercher un article

1. Sélectionnez le projet Wiki (Wikipedia, Wiktionary, etc.)
2. Choisissez la langue
3. Entrez votre recherche dans la barre de recherche
4. Cliquez sur un résultat pour afficher l'article complet

### Paramètres

Accédez aux paramètres via : Paramètres → Obsipedia

- **Langue par défaut** : Langue utilisée par défaut pour les recherches
- **Wiki par défaut** : Projet Wikimedia par défaut
- **Afficher les images** : Activer/désactiver l'affichage des miniatures
- **Activer le cache** : Mettre en cache les articles pour un accès plus rapide

## Architecture Technique

### Structure du projet

```
obsipedia/
├── main.ts                      # Point d'entrée du plugin
├── manifest.json                # Métadonnées du plugin
├── styles.css                   # Styles CSS
├── src/
│   ├── WikipediaService.ts      # Service API Wikipedia
│   ├── WikipediaView.ts         # Vue principale
│   ├── ObsipediaSettingTab.ts   # Interface de paramètres
│   └── settings.ts              # Configuration
├── package.json
├── tsconfig.json
└── esbuild.config.mjs
```

### Composants principaux

#### WikipediaService
- Gère les appels à l'API REST de Wikipedia
- Convertit le wikitext en markdown
- Système de cache pour optimiser les performances
- Support de multiples projets Wikimedia

#### WikipediaView
- Interface utilisateur principale
- Barre de recherche avec sélecteurs de langue et projet
- Affichage des résultats de recherche
- Rendu des articles en markdown natif

#### ObsipediaSettingTab
- Interface de configuration
- Paramètres de langue, projet, images et cache

## API Wikipedia

Le plugin utilise l'API REST de Wikipedia :

- **Recherche** : `action=query&list=search`
- **Contenu** : `action=parse&prop=wikitext`
- **Métadonnées** : `action=query&prop=extracts|pageimages`

## Développement

### Prérequis

- Node.js 16+
- npm ou yarn
- Obsidian installé

### Commandes

```bash
# Installation des dépendances
npm install

# Compilation en mode développement (watch mode)
npm run dev

# Compilation en mode production
npm run build

# Vérification TypeScript
npx tsc --noEmit
```

### Tests

Pour tester le plugin :

1. **Desktop** : Copiez le dossier dans `.obsidian/plugins/` et rechargez
2. **Mobile** : Synchronisez votre vault avec Obsidian Sync ou copiez manuellement

## Limitations connues

- La conversion wikitext → markdown peut ne pas être parfaite pour tous les articles
- Les tableaux complexes peuvent ne pas s'afficher correctement
- Certaines fonctionnalités avancées de Wikipedia (références, notes) sont simplifiées

## Contribuer

Les contributions sont les bienvenues ! N'hésitez pas à :

- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation
- Soumettre des pull requests

## Licence

MIT

## Auteur

Gabu

---

**Note** : Ce plugin n'est pas affilié à la Wikimedia Foundation.
