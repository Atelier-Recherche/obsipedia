# WikiPanel

Panneau latéral pour rechercher et afficher des pages Wikipedia, Wiktionary, Wikiquote et Wikisource. **Compatible mobile (Android/iOS).**

## Roadmap
- interface multilingue (automatique et selectable)
- wikipedia nettoyer les "modifier"
- ligne de recherche plus compacte avec la langue et le moteur de recherche (wikipedia/wikidicionary ect...) sur la même ligne
- pareille pour le sommaine ne pas mettre de titre et étre plus compacte
- permettre de masquer des service dans le panneau depuis les paramétres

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

### Catalogue Obsidian / BRAT

- **ID plugin** : `wikipanel` — dossier `.obsidian/plugins/wikipanel/`
- **Dépôt** : [github.com/Morglaf/obsipedia](https://github.com/Morglaf/obsipedia)
- **Release** : `.\Release-Plugin.ps1` puis soumission sur [community.obsidian.md](https://community.obsidian.md/account/plugins/)

### Installation manuelle

1. Téléchargez les fichiers du plugin
2. Copiez le dossier `wikipanel` dans votre dossier de plugins : `<vault>/.obsidian/plugins/`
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
- Ou utilisez la commande : `Ctrl/Cmd + P` → « Ouvrir WikiPanel »

### Rechercher un article

1. Sélectionnez le projet Wiki (Wikipedia, Wiktionary, etc.)
2. Choisissez la langue
3. Entrez votre recherche dans la barre de recherche
4. Cliquez sur un résultat pour afficher l'article complet

### Paramètres

Accédez aux paramètres via : Paramètres → WikiPanel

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

## Conformité catalogue Obsidian

| Élément | Détail |
| --- | --- |
| **Licence** | MIT — voir [LICENSE](LICENSE) |
| **Réseau** | Oui — API REST publiques Wikimedia (Wikipedia, Wiktionary, Wikiquote, Wikisource) et services optionnels (CRICO, Pons) selon les moteurs activés dans les paramètres. Aucune télémétrie. |
| **Fichiers hors vault** | Non |
| **Mise à jour auto intégrée** | Non (catalogue Obsidian uniquement) |
| **Compte requis** | Non |
| **Paiement** | Non |

## Licence

MIT — voir [LICENSE](LICENSE).

## Auteur

[l'Atelier](https://atelier.atechnologie.fr/)

---

**Note** : Ce plugin n'est pas affilié à la Wikimedia Foundation.
