<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsipedia.png" alt="Obsipedia" width="140" /></td>
<td align="left">
<h1 style="margin:0">WikiPanel</h1>
<p style="margin:0.25em 0 0"><strong>Obsipedia — Wikipedia y Wiktionary en Obsidian</strong><br/>Wikipedia · Wiktionary · panel lateral · móvil</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – asociación de fabricación de libros y herramientas de investigación"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Desarrollado por <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — fabricación de libros y herramientas de investigación (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md">English</a> ·
🇩🇪 <a href="README.de.md">Deutsch</a> ·
🇪🇸 <a href="README.es.md"><b>Español</b></a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="Sitio l'Atelier" /></a>
<a href="https://github.com/Atelier-Recherche/obsipedia"><img src="https://img.shields.io/badge/📦_Repositorio-GitHub-181717?style=for-the-badge&logo=github" alt="Repositorio GitHub" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Instalar-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Instalar vía BRAT" /></a>
</p>

</div>

---

## 📸 Vista previa

| Búsqueda | Artículo |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Búsqueda Wikipedia en el panel" width="400" /> | <img src="readme-media/screen2.jpg" alt="Artículo mostrado en el panel" width="400" /> |

---

## 📖 Acerca de

**Obsipedia** (plugin de Obsidian **WikiPanel**, ID de catálogo **`wikipanel`**) es un panel lateral para buscar y mostrar páginas de **Wikipedia**, **Wiktionary**, **Wikiquote** y **Wikisource**. **Compatible con móvil (Android/iOS).**

El nombre del producto es **Obsipedia**; el nombre mostrado en Obsidian es **WikiPanel**; el ID del plugin y la carpeta de instalación siguen siendo **`wikipanel`** (`.obsidian/plugins/wikipanel/`).

## 🗺️ Hoja de ruta

- Interfaz multilingüe (automática y seleccionable)
- Wikipedia: limpiar los enlaces «editar»
- Línea de búsqueda más compacta: idioma y motor (Wikipedia / Wiktionary, etc.) en la misma línea
- Índice más compacto, sin título superfluo
- Permitir ocultar servicios en el panel desde los ajustes

## ✨ Características

- 🔍 **Búsqueda multiproyecto**: Wikipedia, Wiktionary, Wikiquote, Wikisource
- 🌍 **Soporte multilingüe**: inglés, francés, alemán, español, italiano, portugués, ruso, japonés, chino
- 📱 **Compatible con móvil**: funciona en Android e iOS sin navegador integrado
- 📝 **Renderizado nativo**: visualización en markdown nativo de Obsidian
- 💾 **Caché inteligente**: almacenamiento en caché de artículos para un acceso rápido
- 🎨 **Interfaz adaptativa**: se adapta a los temas de Obsidian

## 📱 Compatibilidad móvil

Este plugin está pensado para funcionar en Android/iOS. A diferencia de Obsidian de escritorio (navegador Electron integrado), la versión móvil requiere otro enfoque:

- ✅ API REST de Wikipedia (sin webview / iframe)
- ✅ `requestUrl` de Obsidian (compatible con móvil)
- ✅ Renderizado markdown nativo con `MarkdownRenderer`
- ✅ Interfaz responsive adaptada a pantallas pequeñas

## ⬇️ Instalación vía BRAT (1 clic)

> **ID del plugin (catálogo Obsidian)** : `wikipanel` — la carpeta en `.obsidian/plugins/` debe llamarse **`wikipanel`**. Nombre del producto: **Obsipedia**; nombre en Obsidian: **WikiPanel**.

1. 🔌 Instalar **BRAT**: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Añadir este repositorio con *« Add Beta plugin »*:  
   `https://github.com/Atelier-Recherche/obsipedia`

> 💡 Nuestros plugins pueden estar pendientes de validación en el catálogo de Obsidian; BRAT permite probarlos de inmediato. Véase también 🌐 [l'Atelier](https://atelier.atechnologie.fr/).

**Release**: `.\Release-Plugin.ps1`, luego envío en [community.obsidian.md](https://community.obsidian.md/account/plugins/).

### Instalación manual

1. Descargue los archivos del plugin
2. Copie la carpeta `wikipanel` en: `<vault>/.obsidian/plugins/`
3. Recargue Obsidian
4. Active el plugin en Ajustes → Plugins de la comunidad (**WikiPanel** / Obsipedia)

### Instalación para desarrollo

```bash
# Clone el repositorio en la carpeta de plugins
cd <vault>/.obsidian/plugins/
git clone https://github.com/Atelier-Recherche/obsipedia.git wikipanel
cd wikipanel

# Instale las dependencias
npm install

# Compile el plugin
npm run build

# O ejecute en modo desarrollo con recarga automática
npm run dev
```

## 🚀 Uso

### Abrir el panel

- Haga clic en el icono 📖 de la barra lateral
- O use el comando: `Ctrl/Cmd + P` → « Abrir WikiPanel » / « Open WikiPanel »

### Buscar un artículo

1. Seleccione el proyecto Wiki (Wikipedia, Wiktionary, etc.)
2. Elija el idioma
3. Introduzca su búsqueda en la barra
4. Haga clic en un resultado para mostrar el artículo completo

### Ajustes

Acceda a los ajustes vía: Ajustes → WikiPanel (Obsipedia)

- **Idioma por defecto**: idioma usado por defecto para las búsquedas
- **Wiki por defecto**: proyecto Wikimedia por defecto
- **Mostrar imágenes**: activar / desactivar las miniaturas
- **Activar la caché**: almacenar artículos en caché para un acceso más rápido

## 🏗️ Arquitectura técnica

### Estructura del proyecto

```
wikipanel/
├── main.ts                      # Punto de entrada del plugin
├── manifest.json                # Metadatos (id: wikipanel, name: WikiPanel)
├── styles.css                   # Estilos CSS
├── src/
│   ├── WikipediaService.ts      # Servicio API Wikipedia
│   ├── ObsipediaView.ts         # Vista principal
│   ├── ObsipediaSettingTab.ts   # Interfaz de ajustes
│   └── settings.ts              # Configuración
├── package.json
├── tsconfig.json
└── esbuild.config.mjs
```

### Componentes principales

#### WikipediaService

- Gestiona las llamadas a la API REST de Wikipedia
- Convierte wikitext a markdown
- Sistema de caché para optimizar el rendimiento
- Soporte de múltiples proyectos Wikimedia

#### ObsipediaView

- Interfaz de usuario principal
- Barra de búsqueda con selectores de idioma y proyecto
- Visualización de resultados de búsqueda
- Renderizado de artículos en markdown nativo

#### ObsipediaSettingTab

- Interfaz de configuración
- Ajustes de idioma, proyecto, imágenes y caché

## 🔌 API Wikipedia

El plugin utiliza la API REST de Wikipedia:

- **Búsqueda**: `action=query&list=search`
- **Contenido**: `action=parse&prop=wikitext`
- **Metadatos**: `action=query&prop=extracts|pageimages`

## 🛠️ Desarrollo

### Requisitos previos

- Node.js 16+
- npm o yarn
- Obsidian instalado

### Comandos

```bash
# Instalación de dependencias
npm install

# Compilación en modo desarrollo (watch)
npm run dev

# Compilación en modo producción
npm run build

# Comprobación TypeScript
npx tsc --noEmit
```

### Pruebas

1. **Escritorio**: copie la carpeta en `.obsidian/plugins/wikipanel/` y recargue
2. **Móvil**: sincronice su vault con Obsidian Sync o copie los archivos manualmente

## ⚠️ Limitaciones conocidas

- La conversión wikitext → markdown puede no ser perfecta para todos los artículos
- Las tablas complejas pueden no mostrarse correctamente
- Algunas funciones avanzadas de Wikipedia (referencias, notas) están simplificadas

## 🤝 Contribuir

Las contribuciones son bienvenidas:

- Informar de errores
- Proponer nuevas funciones
- Mejorar la documentación
- Enviar pull requests

## ✅ Conformidad con el catálogo Obsidian

| Elemento | Detalle |
| --- | --- |
| **Licencia** | MIT — ver [LICENSE](LICENSE) |
| **Red** | Sí — APIs REST públicas de Wikimedia (Wikipedia, Wiktionary, Wikiquote, Wikisource) y servicios opcionales (CRICO, Pons) según los motores activados en los ajustes. Sin telemetría. |
| **Archivos fuera del vault** | No |
| **Actualización automática integrada** | No (solo catálogo Obsidian) |
| **Cuenta requerida** | No |
| **Pago** | No |

## 📜 Licencia

MIT — ver [LICENSE](LICENSE).

## 🔗 Recursos

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repositorio** | [github.com/Atelier-Recherche/obsipedia](https://github.com/Atelier-Recherche/obsipedia) |
| 🪪 **ID del plugin** | `wikipanel` — carpeta `.obsidian/plugins/wikipanel/` |

---

**Nota**: Este plugin no está afiliado a la Wikimedia Foundation.

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · <a href="README.en.md">🇬🇧 English</a> · <a href="README.de.md">🇩🇪 Deutsch</a> · <b>🇪🇸 Español</b></sub>

</div>
