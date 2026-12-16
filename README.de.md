<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsipedia.png" alt="Obsipedia" width="140" /></td>
<td align="left">
<h1 style="margin:0">WikiPanel</h1>
<p style="margin:0.25em 0 0"><strong>Obsipedia — Wikipedia und Wiktionary in Obsidian</strong><br/>Wikipedia · Wiktionary · Seitenpanel · mobil</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – Verein für Buchherstellung und Forschungswerkzeuge"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Entwickelt von <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — Buchherstellung und Forschungswerkzeuge (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md">English</a> ·
🇩🇪 <a href="README.de.md"><b>Deutsch</b></a> ·
🇪🇸 <a href="README.es.md">Español</a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="Website l'Atelier" /></a>
<a href="https://github.com/Atelier-Recherche/obsipedia"><img src="https://img.shields.io/badge/📦_Repository-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub-Repository" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Installieren-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Installation über BRAT" /></a>
</p>

</div>

---

## 📸 Vorschau

| Suche | Artikel |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Wikipedia-Suche im Seitenpanel" width="400" /> | <img src="readme-media/screen2.jpg" alt="Artikel im Seitenpanel" width="400" /> |

---

## 📖 Überblick

**Obsipedia** (Obsidian-Plugin **WikiPanel**, Katalog-ID **`wikipanel`**) ist ein Seitenpanel zum Suchen und Anzeigen von Seiten aus **Wikipedia**, **Wiktionary**, **Wikiquote** und **Wikisource**. **Mobilkompatibel (Android/iOS).**

Der Produktname lautet **Obsipedia**; der Name in Obsidian ist **WikiPanel**; die Plugin-ID und der Installationsordner bleiben **`wikipanel`** (`.obsidian/plugins/wikipanel/`).

## 🗺️ Roadmap

- Mehrsprachige Oberfläche (automatisch und wählbar)
- Wikipedia: „Bearbeiten“-Links bereinigen
- Kompaktere Suchzeile: Sprache und Engine (Wikipedia / Wiktionary usw.) in einer Zeile
- Kompakteres Inhaltsverzeichnis ohne überflüssigen Titel
- Dienste im Panel über die Einstellungen ausblendbar machen

## ✨ Funktionen

- 🔍 **Multi-Projekt-Suche**: Wikipedia, Wiktionary, Wikiquote, Wikisource
- 🌍 **Mehrsprachig**: Englisch, Französisch, Deutsch, Spanisch, Italienisch, Portugiesisch, Russisch, Japanisch, Chinesisch
- 📱 **Mobilkompatibel**: funktioniert auf Android und iOS ohne eingebetteten Browser
- 📝 **Natives Rendering**: Anzeige als natives Obsidian-Markdown
- 💾 **Intelligenter Cache**: Artikel-Caching für schnelleren Zugriff
- 🎨 **Adaptive Oberfläche**: folgt Obsidian-Themes

## 📱 Mobilkompatibilität

Dieses Plugin ist für Android/iOS ausgelegt. Im Gegensatz zu Obsidian Desktop (integrierter Electron-Browser) braucht die Mobilversion einen anderen Ansatz:

- ✅ Wikipedia-REST-API (kein Webview / iframe)
- ✅ Obsidian-`requestUrl` (mobilkompatibel)
- ✅ Natives Markdown-Rendering mit `MarkdownRenderer`
- ✅ Responsive Oberfläche für kleine Bildschirme

## ⬇️ Installation über BRAT (1 Klick)

> **Plugin-ID (Obsidian-Katalog)** : `wikipanel` — der Ordner unter `.obsidian/plugins/` muss **`wikipanel`** heißen. Produktname: **Obsipedia**; Name in Obsidian: **WikiPanel**.

1. 🔌 **BRAT** installieren: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Dieses Repository mit *„Add Beta plugin“* hinzufügen:  
   `https://github.com/Atelier-Recherche/obsipedia`

> 💡 Unsere Plugins können noch auf die Validierung im Obsidian-Katalog warten; mit BRAT können Sie sie sofort testen. Siehe auch 🌐 [l'Atelier](https://atelier.atechnologie.fr/).

**Release**: `.\Release-Plugin.ps1`, danach Einreichung auf [community.obsidian.md](https://community.obsidian.md/account/plugins/).

### Manuelle Installation

1. Plugin-Dateien herunterladen
2. Ordner `wikipanel` nach `<vault>/.obsidian/plugins/` kopieren
3. Obsidian neu laden
4. Plugin unter Einstellungen → Community-Plugins aktivieren (**WikiPanel** / Obsipedia)

### Installation für die Entwicklung

```bash
# Repository in den Plugin-Ordner klonen
cd <vault>/.obsidian/plugins/
git clone https://github.com/Atelier-Recherche/obsipedia.git wikipanel
cd wikipanel

# Abhängigkeiten installieren
npm install

# Plugin bauen
npm run build

# Oder Entwicklungsmodus mit Watch
npm run dev
```

## 🚀 Nutzung

### Panel öffnen

- Auf das 📖-Symbol in der Seitenleiste klicken
- Oder Befehl: `Ctrl/Cmd + P` → „WikiPanel öffnen“ / „Open WikiPanel“

### Artikel suchen

1. Wiki-Projekt wählen (Wikipedia, Wiktionary usw.)
2. Sprache wählen
3. Suchbegriff eingeben
4. Auf ein Ergebnis klicken, um den vollständigen Artikel anzuzeigen

### Einstellungen

Einstellungen öffnen über: Einstellungen → WikiPanel (Obsipedia)

- **Standardsprache**: Standardsprache für Suchen
- **Standard-Wiki**: Standard-Wikimedia-Projekt
- **Bilder anzeigen**: Miniaturansichten ein-/ausschalten
- **Cache aktivieren**: Artikel für schnelleren Zugriff zwischenspeichern

## 🏗️ Technische Architektur

### Projektstruktur

```
wikipanel/
├── main.ts                      # Plugin-Einstiegspunkt
├── manifest.json                # Metadaten (id: wikipanel, name: WikiPanel)
├── styles.css                   # CSS-Styles
├── src/
│   ├── WikipediaService.ts      # Wikipedia-API-Dienst
│   ├── ObsipediaView.ts         # Hauptansicht
│   ├── ObsipediaSettingTab.ts   # Einstellungsoberfläche
│   └── settings.ts              # Konfiguration
├── package.json
├── tsconfig.json
└── esbuild.config.mjs
```

### Hauptkomponenten

#### WikipediaService

- Verwaltet Aufrufe der Wikipedia-REST-API
- Wandelt Wikitext in Markdown um
- Cache-System zur Leistungsoptimierung
- Unterstützung mehrerer Wikimedia-Projekte

#### ObsipediaView

- Hauptbenutzeroberfläche
- Suchleiste mit Sprach- und Projektauswahl
- Anzeige der Suchergebnisse
- Natives Markdown-Rendering der Artikel

#### ObsipediaSettingTab

- Konfigurationsoberfläche
- Einstellungen für Sprache, Projekt, Bilder und Cache

## 🔌 Wikipedia-API

Das Plugin nutzt die Wikipedia-REST-API:

- **Suche**: `action=query&list=search`
- **Inhalt**: `action=parse&prop=wikitext`
- **Metadaten**: `action=query&prop=extracts|pageimages`

## 🛠️ Entwicklung

### Voraussetzungen

- Node.js 16+
- npm oder yarn
- Obsidian installiert

### Befehle

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsbuild (Watch)
npm run dev

# Produktionsbuild
npm run build

# TypeScript-Prüfung
npx tsc --noEmit
```

### Tests

1. **Desktop**: Ordner nach `.obsidian/plugins/wikipanel/` kopieren und neu laden
2. **Mobil**: Vault mit Obsidian Sync synchronisieren oder Dateien manuell kopieren

## ⚠️ Bekannte Einschränkungen

- Die Umwandlung Wikitext → Markdown kann bei manchen Artikeln unvollständig sein
- Komplexe Tabellen werden ggf. nicht korrekt dargestellt
- Einige fortgeschrittene Wikipedia-Funktionen (Referenzen, Anmerkungen) sind vereinfacht

## 🤝 Mitwirken

Beiträge sind willkommen:

- Fehler melden
- Funktionen vorschlagen
- Dokumentation verbessern
- Pull Requests einreichen

## ✅ Obsidian-Katalog-Konformität

| Element | Detail |
| --- | --- |
| **Lizenz** | MIT — siehe [LICENSE](LICENSE) |
| **Netzwerk** | Ja — öffentliche Wikimedia-REST-APIs (Wikipedia, Wiktionary, Wikiquote, Wikisource) und optionale Dienste (CRICO, Pons) je nach in den Einstellungen aktivierten Engines. Keine Telemetrie. |
| **Dateien außerhalb des Vaults** | Nein |
| **Integrierte Auto-Updates** | Nein (nur Obsidian-Katalog) |
| **Konto erforderlich** | Nein |
| **Zahlung** | Nein |

## 📜 Lizenz

MIT — siehe [LICENSE](LICENSE).

## 🔗 Ressourcen

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repository** | [github.com/Atelier-Recherche/obsipedia](https://github.com/Atelier-Recherche/obsipedia) |
| 🪪 **Plugin-ID** | `wikipanel` — Ordner `.obsidian/plugins/wikipanel/` |

---

**Hinweis**: Dieses Plugin ist nicht mit der Wikimedia Foundation verbunden.

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · <a href="README.en.md">🇬🇧 English</a> · <b>🇩🇪 Deutsch</b> · <a href="README.es.md">🇪🇸 Español</a></sub>

</div>
