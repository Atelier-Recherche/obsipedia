<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsipedia.png" alt="Obsipedia" width="140" /></td>
<td align="left">
<h1 style="margin:0">WikiPanel</h1>
<p style="margin:0.25em 0 0"><strong>Obsipedia — Wikipedia and Wiktionary in Obsidian</strong><br/>Wikipedia · Wiktionary · side panel · mobile</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – book-making and research-tools association"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Developed by <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — book-making and research tools (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md"><b>English</b></a> ·
🇩🇪 <a href="README.de.md">Deutsch</a> ·
🇪🇸 <a href="README.es.md">Español</a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="l'Atelier website" /></a>
<a href="https://github.com/Atelier-Recherche/obsipedia"><img src="https://img.shields.io/badge/📦_Repository-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub repository" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Install-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Install via BRAT" /></a>
</p>

</div>

---

## 📸 Preview

| Search | Article |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Wikipedia search in the side panel" width="400" /> | <img src="readme-media/screen2.jpg" alt="Article shown in the side panel" width="400" /> |

---

## 📖 About

**Obsipedia** (Obsidian plugin **WikiPanel**, community ID **`wikipanel`**) is a side panel to search and display **Wikipedia**, **Wiktionary**, **Wikiquote**, and **Wikisource** pages. **Mobile-compatible (Android/iOS).**

The product name is **Obsipedia**; the name shown in Obsidian is **WikiPanel**; the plugin ID and install folder remain **`wikipanel`** (`.obsidian/plugins/wikipanel/`).

## 🗺️ Roadmap

- Multilingual UI (automatic and selectable)
- Wikipedia: clean up “edit” links
- More compact search row: language and engine (Wikipedia / Wiktionary, etc.) on the same line
- More compact table of contents, without a redundant title
- Allow hiding services in the panel from settings

## ✨ Features

- 🔍 **Multi-project search**: Wikipedia, Wiktionary, Wikiquote, Wikisource
- 🌍 **Multilingual support**: English, French, German, Spanish, Italian, Portuguese, Russian, Japanese, Chinese
- 📱 **Mobile-compatible**: works on Android and iOS without an embedded browser
- 📝 **Native rendering**: display as native Obsidian markdown
- 💾 **Smart cache**: article caching for faster access
- 🎨 **Adaptive UI**: follows Obsidian themes

## 📱 Mobile compatibility

This plugin is designed for Android/iOS mobile. Unlike Obsidian desktop (built-in Electron browser), mobile requires a different approach:

- ✅ Wikipedia REST API (no webview / iframe)
- ✅ Obsidian `requestUrl` (mobile-compatible)
- ✅ Native markdown rendering with `MarkdownRenderer`
- ✅ Responsive UI for small screens

## ⬇️ Install via BRAT (one click)

> **Plugin ID (Obsidian community)** : `wikipanel` — the folder under `.obsidian/plugins/` must be named **`wikipanel`**. Product name: **Obsipedia**; name in Obsidian: **WikiPanel**.

1. 🔌 Install **BRAT**: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Add this repo with *“Add Beta plugin”*:  
   `https://github.com/Atelier-Recherche/obsipedia`

> 💡 Our plugins may still be pending Obsidian community review; BRAT lets you try them now. See also 🌐 [l'Atelier](https://atelier.atechnologie.fr/).

**Release**: `.\Release-Plugin.ps1`, then submit on [community.obsidian.md](https://community.obsidian.md/account/plugins/).

### Manual installation

1. Download the plugin files
2. Copy the `wikipanel` folder into: `<vault>/.obsidian/plugins/`
3. Reload Obsidian
4. Enable the plugin in Settings → Community plugins (**WikiPanel** / Obsipedia)

### Development installation

```bash
# Clone the repo into your plugins folder
cd <vault>/.obsidian/plugins/
git clone https://github.com/Atelier-Recherche/obsipedia.git wikipanel
cd wikipanel

# Install dependencies
npm install

# Build the plugin
npm run build

# Or run in watch/dev mode
npm run dev
```

## 🚀 Usage

### Open the panel

- Click the 📖 icon in the ribbon
- Or use the command: `Ctrl/Cmd + P` → “Open WikiPanel”

### Search for an article

1. Select the Wiki project (Wikipedia, Wiktionary, etc.)
2. Choose the language
3. Enter your query in the search bar
4. Click a result to show the full article

### Settings

Open settings via: Settings → WikiPanel (Obsipedia)

- **Default language**: default language for searches
- **Default wiki**: default Wikimedia project
- **Show images**: enable / disable thumbnails
- **Enable cache**: cache articles for faster access

## 🏗️ Technical architecture

### Project structure

```
wikipanel/
├── main.ts                      # Plugin entry point
├── manifest.json                # Metadata (id: wikipanel, name: WikiPanel)
├── styles.css                   # CSS styles
├── src/
│   ├── WikipediaService.ts      # Wikipedia API service
│   ├── ObsipediaView.ts         # Main view
│   ├── ObsipediaSettingTab.ts   # Settings UI
│   └── settings.ts              # Configuration
├── package.json
├── tsconfig.json
└── esbuild.config.mjs
```

### Main components

#### WikipediaService

- Handles Wikipedia REST API calls
- Converts wikitext to markdown
- Caching system for performance
- Support for multiple Wikimedia projects

#### ObsipediaView

- Main user interface
- Search bar with language and project selectors
- Search results display
- Native markdown article rendering

#### ObsipediaSettingTab

- Configuration UI
- Language, project, image, and cache settings

## 🔌 Wikipedia API

The plugin uses the Wikipedia REST API:

- **Search**: `action=query&list=search`
- **Content**: `action=parse&prop=wikitext`
- **Metadata**: `action=query&prop=extracts|pageimages`

## 🛠️ Development

### Prerequisites

- Node.js 16+
- npm or yarn
- Obsidian installed

### Commands

```bash
# Install dependencies
npm install

# Development build (watch)
npm run dev

# Production build
npm run build

# TypeScript check
npx tsc --noEmit
```

### Testing

1. **Desktop**: copy the folder into `.obsidian/plugins/wikipanel/` and reload
2. **Mobile**: sync your vault with Obsidian Sync or copy files manually

## ⚠️ Known limitations

- Wikitext → markdown conversion may be imperfect for some articles
- Complex tables may not display correctly
- Some advanced Wikipedia features (references, notes) are simplified

## 🤝 Contributing

Contributions are welcome:

- Report bugs
- Suggest features
- Improve documentation
- Submit pull requests

## ✅ Obsidian community compliance

| Item | Detail |
| --- | --- |
| **License** | MIT — see [LICENSE](LICENSE) |
| **Network** | Yes — public Wikimedia REST APIs (Wikipedia, Wiktionary, Wikiquote, Wikisource) and optional services (CRICO, Pons) depending on engines enabled in settings. No telemetry. |
| **Files outside vault** | No |
| **Built-in auto-update** | No (Obsidian community catalog only) |
| **Account required** | No |
| **Payment** | No |

## 📜 License

MIT — see [LICENSE](LICENSE).

## 🔗 Resources

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repository** | [github.com/Atelier-Recherche/obsipedia](https://github.com/Atelier-Recherche/obsipedia) |
| 🪪 **Plugin ID** | `wikipanel` — folder `.obsidian/plugins/wikipanel/` |

---

**Note**: This plugin is not affiliated with the Wikimedia Foundation.

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · <b>🇬🇧 English</b> · <a href="README.de.md">🇩🇪 Deutsch</a> · <a href="README.es.md">🇪🇸 Español</a></sub>

</div>
